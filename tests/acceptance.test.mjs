import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { fixture } from './helpers/app-fixture.mjs';
import { test } from 'node:test';

const configuredStep = process.env.WORKSHOP_STEP ?? '2';
assert.ok(['2', '3', '4', '5', '6'].includes(configuredStep), 'WORKSHOP_STEP deve ser um inteiro entre 2 e 6.');
const step = Number(configuredStep);
async function request(api) {
  const customer = await api('customers', 'POST', { name: 'Cliente fictício', email: 'cliente@example.test' }, 201);
  return api('requests', 'POST', { customerId: customer.id, description: 'Manutenção preventiva' }, 201);
}
async function quote(api, input = {}) {
  const service = await request(api);
  const validity = step >= 5 ? { validUntil: '2030-06-15' } : {};
  return api('quotes', 'POST', { requestId: service.id, amountCents: 125050, ...validity, ...input }, 201);
}
test('etapa 2: cadastro, vínculo, erros e persistência após reabrir SQLite', async () => fixture(async ({ api, restart }) => {
  assert.deepEqual(await api('customers'), []);
  assert.deepEqual(await api('requests'), []);
  await api('customers', 'POST', { name: ' ', email: 'x@example.test' }, 400);
  await api('customers', 'POST', { name: 'Cliente Exemplo', email: 'inválido' }, 400);
  const customer = await api('customers', 'POST', { name: ' Cliente Exemplo ', email: 'cliente@example.test' }, 201);
  assert.ok(Number.isSafeInteger(customer.id) && customer.id > 0);
  assert.equal(customer.name, 'Cliente Exemplo');
  await api('requests', 'POST', { customerId: 99999, description: 'Serviço' }, 404);
  await api('requests', 'POST', { customerId: customer.id, description: ' ' }, 400);
  const service = await api('requests', 'POST', { customerId: customer.id, description: 'Pintura da sala' }, 201);
  await restart();
  assert.equal((await api('customers'))[0].email, 'cliente@example.test');
  assert.equal((await api('requests'))[0].id, service.id);
  assert.equal((await api('requests'))[0].customerId, customer.id);
}));
if (step >= 3) {
  test('etapa 3: dinheiro, transições, edição livre e persistência', async () => fixture(async ({ api, restart }) => {
    const item = await quote(api);
    assert.equal(item.status, 'draft');
    const service = await request(api);
    for (const amount of [0, -1, 0.5, Number.MAX_SAFE_INTEGER + 1, '100']) {
      await api('quotes', 'POST', { requestId: service.id, amountCents: amount }, 400);
    }
    await api('quotes', 'POST', { requestId: 99999, amountCents: 1 }, 404);
    await api(`quotes/${item.id}/transition`, 'POST', { status: 'approved' }, 409);
    for (const status of ['draft', 'sent', 'approved']) {
      if (status !== 'draft') await api(`quotes/${item.id}/transition`, 'POST', { status });
      const edited = await api(`quotes/${item.id}`, 'PATCH', { amountCents: 99999 });
      assert.equal(edited.status, status);
      assert.equal(edited.amountCents, 99999);
    }
    await api(`quotes/${item.id}/transition`, 'POST', { status: 'sent' }, 409);
    await api(`quotes/${item.id}`, 'PATCH', { status: 'draft' }, 400);
    const rejected = await quote(api);
    await api(`quotes/${rejected.id}/transition`, 'POST', { status: 'sent' });
    await api(`quotes/${rejected.id}/transition`, 'POST', { status: 'rejected' });
    assert.equal((await api(`quotes/${rejected.id}`, 'PATCH', { amountCents: 101 })).status, 'rejected');
    await api('quotes/99999', 'GET', undefined, 404);
    await restart();
    assert.equal((await api(`quotes/${item.id}`)).status, 'approved');
    assert.equal((await api(`quotes/${item.id}`)).amountCents, 99999);
    assert.equal((await api('quotes')).length, 2);
  }));
}
if (step >= 4) {
  test('etapa 4: pendências incluem hoje/atrasados e excluem outros casos', async () => fixture(async ({ api }) => {
    const ids = [];
    for (const [contact, status] of [
      ['2030-06-14', 'sent'], ['2030-06-15', 'sent'], ['2030-06-16', 'sent'],
      [null, 'sent'], ['2030-06-14', 'draft'], ['2030-06-14', 'approved'], ['2030-06-14', 'rejected']
    ]) {
      const item = await quote(api);
      await api(`quotes/${item.id}`, 'PATCH', { nextContactOn: contact });
      if (status !== 'draft') await api(`quotes/${item.id}/transition`, 'POST', { status: 'sent' });
      if (['approved', 'rejected'].includes(status)) await api(`quotes/${item.id}/transition`, 'POST', { status });
      ids.push(item.id);
    }
    assert.deepEqual((await api('quotes?followUp=due')).map(item => item.id), ids.slice(0, 2));
    for (const date of ['2030-02-30', '2030-02-29', '2030-6-15', '2030-00-10', '']) {
      await api(`quotes/${ids[0]}`, 'PATCH', { nextContactOn: date }, 400);
    }
    await api(`quotes/${ids[0]}`, 'PATCH', { nextContactOn: '2032-02-29' });
    assert.deepEqual((await api('quotes?followUp=due')).map(item => item.id), [ids[1]]);
    await api(`quotes/${ids[0]}`, 'PATCH', { nextContactOn: null });
    assert.deepEqual((await api('quotes?followUp=due')).map(item => item.id), [ids[1]]);
  }));
}
if (step >= 5) {
  test('etapa 5: migração do banco anterior preserva dados e não renova a validade', async () => {
    const source = new URL('./fixtures/pre-validity.sql', import.meta.url);
    assert.ok(existsSync(source),
      'Crie tests/fixtures/pre-validity.sql com o esquema da etapa 4 e os dados fictícios de docs/contract.md.');
    const legacySQL = await readFile(source, 'utf8');
    await fixture(async ({ api, setToday, restart }) => {
      const originals = [
        { id: 1, amountCents: 10000, status: 'draft', nextContactOn: null },
        { id: 2, amountCents: 125050, status: 'sent', nextContactOn: '2030-06-14' },
        { id: 3, amountCents: 20000, status: 'approved', nextContactOn: '2030-06-15' },
        { id: 4, amountCents: 30000, status: 'rejected', nextContactOn: '2030-06-16' }
      ];
      for (const day of ['2030-06-15', '2030-06-16', '2030-06-17']) {
        if (day !== '2030-06-15') {
          setToday(day);
          await restart();
        }
        const customers = await api('customers');
        assert.equal(customers.length, 1);
        assert.equal(customers[0].id, 1);
        assert.equal(customers[0].name, 'Ana');
        assert.equal(customers[0].email, 'ana@example.test');
        const requests = await api('requests');
        assert.equal(requests.length, 1);
        assert.equal(requests[0].id, 1);
        assert.equal(requests[0].customerId, 1);
        assert.equal(requests[0].description, 'Manutenção da sala comercial');
        const quotes = await api('quotes');
        assert.equal(quotes.length, originals.length);
        for (const original of originals) {
          const listed = quotes.find(item => item.id === original.id);
          const detailed = await api(`quotes/${original.id}`);
          const expected = {
            ...original,
            requestId: 1,
            validUntil: original.status === 'draft' ? null : '2030-06-15',
            effectiveStatus: original.status === 'sent' && day > '2030-06-15' ? 'expired' : original.status
          };
          for (const result of [listed, detailed]) {
            assert.ok(result, `Orçamento ${original.id} preservado em ${day}.`);
            for (const [field, value] of Object.entries(expected)) {
              assert.equal(result[field], value, `Orçamento ${original.id}, ${field}, ${day}.`);
            }
          }
        }
        assert.deepEqual((await api('quotes?followUp=due')).map(item => item.id), [2]);
        assert.deepEqual((await api('quotes?status=expired')).map(item => item.id),
          day === '2030-06-15' ? [] : [2]);
      }
    }, { legacySQL });
  });
  test('etapa 5: relógio padrão usa o calendário de São Paulo, não o UTC do servidor', async t => {
    const originalTimezone = process.env.TZ;
    process.env.TZ = 'UTC';
    t.after(() => {
      if (originalTimezone === undefined) delete process.env.TZ;
      else process.env.TZ = originalTimezone;
    });
    t.mock.timers.enable({ apis: ['Date'], now: new Date('2030-06-16T01:30:00Z') });
    await fixture(async ({ api }) => {
      const item = await quote(api, { validUntil: '2030-06-15' });
      await api(`quotes/${item.id}/transition`, 'POST', { status: 'sent' });
      await api(`quotes/${item.id}`, 'PATCH', { nextContactOn: '2030-06-16' });
      assert.equal((await api(`quotes/${item.id}`)).effectiveStatus, 'sent');
      assert.deepEqual(await api('quotes?followUp=due'), []);
      t.mock.timers.setTime(new Date('2030-06-16T03:00:00Z').getTime());
      assert.equal((await api(`quotes/${item.id}`)).effectiveStatus, 'expired');
      assert.deepEqual((await api('quotes?followUp=due')).map(result => result.id), [item.id]);
    }, { useDefaultClock: true });
  });
  test('etapa 5: limites, prorrogação, estados finais e filtros concordam', async () => fixture(async ({ api, setToday, restart }) => {
    const sent = await quote(api);
    await api(`quotes/${sent.id}/transition`, 'POST', { status: 'sent' });
    await api(`quotes/${sent.id}`, 'PATCH', { nextContactOn: '2030-06-15' });
    assert.equal((await api(`quotes/${sent.id}`)).effectiveStatus, 'sent');
    const approved = await quote(api);
    const rejected = await quote(api);
    for (const [item, status] of [[approved, 'approved'], [rejected, 'rejected']]) {
      await api(`quotes/${item.id}/transition`, 'POST', { status: 'sent' });
      await api(`quotes/${item.id}/transition`, 'POST', { status });
    }
    const draft = await quote(api, { validUntil: null });
    await api(`quotes/${draft.id}/transition`, 'POST', { status: 'sent' }, 400);
    setToday('2030-06-16');
    const expired = await api(`quotes/${sent.id}`);
    assert.equal(expired.status, 'sent');
    assert.equal(expired.effectiveStatus, 'expired');
    assert.deepEqual((await api('quotes?status=expired')).map(item => item.id), [sent.id]);
    assert.equal((await api('quotes?followUp=due'))[0].effectiveStatus, 'expired');
    await api(`quotes/${sent.id}/transition`, 'POST', { status: 'approved' }, 409);
    await api(`quotes/${sent.id}/transition`, 'POST', { status: 'rejected' }, 409);
    await api(`quotes/${sent.id}`, 'PATCH', { validUntil: '2030-06-16', amountCents: 999 });
    assert.equal((await api(`quotes/${sent.id}`)).effectiveStatus, 'sent');
    assert.deepEqual(await api('quotes?status=expired'), []);
    for (const [item, status] of [[approved, 'approved'], [rejected, 'rejected']]) {
      const result = await api(`quotes/${item.id}`, 'PATCH', { validUntil: '2030-01-01', amountCents: 500 });
      assert.equal(result.status, status);
      assert.equal(result.effectiveStatus, status);
    }
    assert.equal((await api(`quotes/${draft.id}`)).effectiveStatus, 'draft');
    for (const invalidDate of ['2030-02-29', '2030-13-01', '16/06/2030', '']) {
      await api(`quotes/${sent.id}`, 'PATCH', { validUntil: invalidDate }, 400);
    }
    await api(`quotes/${sent.id}`, 'PATCH', { validUntil: null }, 400);
    await api('quotes?status=bogus', 'GET', undefined, 400);
    await restart();
    assert.equal((await api(`quotes/${sent.id}`)).effectiveStatus, 'sent');
    setToday('2030-06-17');
    await restart();
    assert.equal((await api(`quotes/${sent.id}`)).effectiveStatus, 'expired');
  }));
}
