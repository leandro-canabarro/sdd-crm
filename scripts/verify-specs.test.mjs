import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { featureFolders, phases, sealAnalysis, verifyFeature, verifyStep } from './verify-specs.mjs';

const files = {
  'discovery.md': '## Contexto\nAna registra um pedido.\n## Perguntas de negócio\nEmail repetido?\n## Perguntas técnicas\nOnde validar?\n## Fora de escopo\nPDF.',
  'specification.md': `## Requisitos
- REQ-001 Quando Ana cadastra um cliente, o sistema deve persistir o cliente.
- REQ-002 Se o email é inválido, o sistema deve recusar o cadastro.
- REQ-003 O sistema deve listar clientes persistidos.
## Critérios de aceite
- AC-001 (REQ-001) Dado um cliente válido, Quando cadastrado, Então retorna um ID.
- AC-002 (REQ-002) Dado email inválido, Quando cadastrado, Então retorna erro 400.
- AC-003 (REQ-003) Dado um cliente salvo, Quando a API reinicia, Então o cliente permanece na lista.`,
  'clarifications.md': '## Decisões\nDEC-001 Email repetido é permitido.\n## Perguntas abertas\nNenhuma.\nRevisão humana: participante fictício, 2030-06-15',
  'design.md': '## Arquitetura\nroutes → service → repository.\n## Contratos\nPOST /api/customers.\n## Componentes de UI\nField, Panel.\n## Rastreabilidade\nREQ-001 → repository\nREQ-002 → service\nREQ-003 → route',
  'tasks.md': '## Tarefas\n- [ ] T-001 Persistir (REQ-001) — verificação: teste de API.\n- [ ] T-002 Validar (REQ-002) — verificação: erro 400.\n- [ ] T-003 Listar (REQ-003) — verificação: teste de reinício.',
  'analysis.md': '## Cobertura\n| REQ-001 | AC-001 | repository | T-001 | nenhuma |\n| REQ-002 | AC-002 | service | T-002 | nenhuma |\n| REQ-003 | AC-003 | route | T-003 | nenhuma |\n## Riscos e contradições\nNenhum conflito identificado.\nDecisão: APPROVE',
  'verification.md': '## Evidências\nAC-001 → api.test.ts → passou.\nAC-002 → api.test.ts → passou.\nAC-003 → persistence.test.ts → passou.\n## Comandos executados\nnpm run check: passou em 2030-06-15.\n## Revisão humana\nParticipante conferiu o diff.'
};

function fixture(t, overrides = {}, folder = '001-demo') {
  const root = mkdtempSync(join(tmpdir(), 'sdd-verify-'));
  t.after(() => rmSync(root, { recursive: true }));
  const dir = join(root, '.specs', folder);
  mkdirSync(dir, { recursive: true });
  mkdirSync(join(root, 'docs'));
  mkdirSync(join(root, 'frontend'));
  writeFileSync(join(root, '.specs/constitution.md'), '# Constituição\nRegras do teste.');
  writeFileSync(join(root, 'docs/contract.md'), '# Contrato\nRegras de negócio do teste.');
  writeFileSync(join(root, 'frontend/DESIGN.md'), '# Design\nComponentes do teste.');
  for (const [file, text] of Object.entries({ ...files, ...overrides })) {
    if (text !== null) writeFileSync(join(dir, file), text);
  }
  return { root, dir, write: (name, text) => writeFileSync(join(dir, name), text) };
}

test('each phase checks its own artifacts, not future artifacts', t => {
  for (const phase of phases.slice(0, 5)) {
    const until = phases.indexOf(phase);
    const overrides = Object.fromEntries(Object.keys(files).slice(until + 1).map(file => [file, null]));
    const f = fixture(t, overrides);
    assert.deepEqual(verifyFeature(f.dir, phase, f.root), [], phase);
  }
});

test('Analyze inputs do not depend on an analysis that has not been written yet', t => {
  const f = fixture(t, { 'analysis.md': null });
  assert.deepEqual(verifyFeature(f.dir, 'inputs', f.root), []);
  assert.match(verifyFeature(f.dir, 'spec', f.root).join('\n'), /analysis.md/);
});

test('approved analysis must be reviewed and sealed before implementation', t => {
  const f = fixture(t);
  assert.match(verifyFeature(f.dir, 'spec', f.root).join('\n'), /revisão ausente/);
  assert.deepEqual(sealAnalysis(f.dir, f.root), []);
  assert.deepEqual(verifyFeature(f.dir, 'increment', f.root), []);
});

test('every requirement needs a criterion; unknown references and duplicate IDs fail', t => {
  for (const [from, to, expected] of [
    ['(REQ-002)', '(REQ-001)', /não cobre REQ-002/],
    ['(REQ-002)', '(REQ-999)', /referência inexistente REQ-999/],
    ['AC-003 (REQ-003)', 'AC-001 (REQ-003)', /ID duplicado AC-001/],
    ['REQ-002 Se', 'REQ-001 Se', /ID duplicado REQ-001/]
  ]) {
    const f = fixture(t, { 'specification.md': files['specification.md'].replace(from, to) });
    assert.match(verifyFeature(f.dir, 'inputs', f.root).join('\n'), expected);
  }
});

test('rejects orphan tasks, missing task verification, and incoherent analysis rows', t => {
  for (const [file, value, expected] of [
    ['tasks.md', `${files['tasks.md']}\n- T-004 Inventar (REQ-999) — verificação: teste.`, /referência inexistente REQ-999/],
    ['tasks.md', files['tasks.md'].replace('verificação: erro 400.', ''), /T-002: falta verificação/],
    ['analysis.md', files['analysis.md'].replace('REQ-002 | AC-002', 'REQ-002 | AC-001'), /cobertura coerente.*REQ-002/]
  ]) {
    const f = fixture(t, { [file]: value });
    assert.match(sealAnalysis(f.dir, f.root).join('\n'), expected);
  }
});

test('rejects placeholders with instructions and open or absent human review', t => {
  for (const value of [
    '[PREENCHER quem revisou e quando]', '[TODO: confirmar]', '[TBD details]'
  ]) {
    const f = fixture(t, { 'clarifications.md': files['clarifications.md'].replace('participante fictício, 2030-06-15', value) });
    assert.match(verifyFeature(f.dir, 'inputs', f.root).join('\n'), /marcadores/);
  }
  const f = fixture(t, { 'clarifications.md': files['clarifications.md'].replace('Revisão humana:', '[ABERTA]') });
  assert.match(verifyFeature(f.dir, 'inputs', f.root).join('\n'), /há perguntas.*ABERTA/);
});

test('an old approval cannot authorize modified source artifacts', t => {
  for (const file of ['discovery.md', 'specification.md', 'clarifications.md', 'design.md', 'tasks.md']) {
    const f = fixture(t);
    assert.deepEqual(sealAnalysis(f.dir, f.root), []);
    f.write(file, `${files[file]}\nUma decisão nova.`);
    assert.match(verifyFeature(f.dir, 'spec', f.root).join('\n'), /revisão ausente ou desatualizada/);
  }
  for (const file of ['.specs/constitution.md', 'docs/contract.md', 'frontend/DESIGN.md']) {
    const f = fixture(t);
    assert.deepEqual(sealAnalysis(f.dir, f.root), []);
    writeFileSync(join(f.root, file), 'Regra alterada.');
    assert.match(verifyFeature(f.dir, 'spec', f.root).join('\n'), /desatualizada/, file);
    assert.deepEqual(sealAnalysis(f.dir, f.root), []);
    assert.deepEqual(verifyFeature(f.dir, 'spec', f.root), []);
  }
});

test('shared normative inputs are required, but unrelated documentation does not invalidate approvals', t => {
  for (const file of ['.specs/constitution.md', 'docs/contract.md', 'frontend/DESIGN.md']) {
    const f = fixture(t);
    rmSync(join(f.root, file));
    assert.ok(sealAnalysis(f.dir, f.root).includes(`Falta ${file}.`), file);
  }
  const f = fixture(t);
  assert.deepEqual(sealAnalysis(f.dir, f.root), []);
  writeFileSync(join(f.root, 'docs/unrelated.md'), 'Unrelated documentation.');
  assert.deepEqual(verifyFeature(f.dir, 'spec', f.root), []);
});

test('completion marks and line endings do not invalidate the approved task definitions', t => {
  const f = fixture(t);
  sealAnalysis(f.dir, f.root);
  f.write('tasks.md', files['tasks.md'].replaceAll('[ ]', '[x]').replaceAll('\n', '\r\n'));
  assert.deepEqual(verifyFeature(f.dir, 'spec', f.root), []);
});

test('only one exact APPROVE decision is allowed, and evidence must cover every criterion', t => {
  for (const decision of ['CHANGES_NEEDED', 'BLOCK', 'APPROVE pending', 'APPROVE\nDecisão: BLOCK']) {
    const f = fixture(t, { 'analysis.md': files['analysis.md'].replace('APPROVE', decision) });
    assert.match(sealAnalysis(f.dir, f.root).join('\n'), /apenas uma Decisão: APPROVE/);
  }
  const f = fixture(t);
  sealAnalysis(f.dir, f.root);
  f.write('verification.md', files['verification.md'].replace('AC-003 → persistence.test.ts → passou.', 'AC-003'));
  assert.match(verifyFeature(f.dir, 'increment', f.root).join('\n'), /falta evidência para AC-003/);
});

test('every stage validates its cumulative increment; only stage 6 requires final delivery', t => {
  const f = fixture(t, {}, featureFolders[0]);
  sealAnalysis(f.dir, f.root);
  assert.deepEqual(verifyStep(1, f.root), []);
  f.write('verification.md', '');
  assert.match(verifyStep(2, f.root).join('\n'), /verification.md/);
  f.write('verification.md', files['verification.md']);
  assert.deepEqual(verifyStep(2, f.root), []);
  for (const folder of featureFolders.slice(1)) {
    const dir = join(f.root, '.specs', folder);
    mkdirSync(dir);
    for (const [name, value] of Object.entries(files)) writeFileSync(join(dir, name), value);
    sealAnalysis(dir, f.root);
  }
  for (const step of [3, 4, 5]) assert.deepEqual(verifyStep(step, f.root), []);
  assert.match(verifyStep(6, f.root).join('\n'), /docs\/delivery.md/);
  writeFileSync(join(f.root, 'docs/delivery.md'), ['Cenário', 'Critérios', 'Resultado', 'Limitações', 'Revisões e integrações']
    .map(heading => `## ${heading}\nEvidência fictícia da fixture.`).join('\n'));
  assert.deepEqual(verifyStep(6, f.root), []);
  f.write('verification.md', '');
  assert.match(verifyStep(6, f.root).join('\n'), /verification.md/);
});

test('workshop templates are inputs, not approved artifacts', t => {
  const template = readFileSync(new URL('../.specs/_templates/clarifications.md', import.meta.url), 'utf8');
  const f = fixture(t, { 'clarifications.md': template });
  assert.notDeepEqual(verifyFeature(f.dir, 'clarify', f.root), []);
});

test('cross-artifact references must point to existing criteria and tasks', t => {
  for (const [file, suffix, expected] of [
    ['specification.md', '\nVeja AC-999, que não foi definido.', /referência inexistente AC-999/],
    ['design.md', '\nREQ-001 → AC-999', /referência inexistente AC-999/],
    ['design.md', '\nREQ-001 → T-999', /referência inexistente T-999/],
    ['tasks.md', '\nT-004 Validar (REQ-001, AC-999) — verificação: teste.', /referência inexistente AC-999/]
  ]) {
    const f = fixture(t, { [file]: files[file] + suffix });
    assert.match(sealAnalysis(f.dir, f.root).join('\n'), expected);
  }
});

test('sealing is repeatable and duplicate fingerprints cannot authorize implementation', t => {
  const f = fixture(t);
  assert.deepEqual(sealAnalysis(f.dir, f.root), []);
  const sealed = readFileSync(join(f.dir, 'analysis.md'), 'utf8');
  assert.deepEqual(sealAnalysis(f.dir, f.root), []);
  assert.equal(readFileSync(join(f.dir, 'analysis.md'), 'utf8'), sealed);
  const fingerprint = sealed.match(/^Artefatos revisados:.*$/m)[0];
  f.write('analysis.md', `${sealed}\n${fingerprint}\n`);
  assert.match(verifyFeature(f.dir, 'spec', f.root).join('\n'), /revisão ausente ou desatualizada/);
  assert.deepEqual(sealAnalysis(f.dir, f.root), []);
  assert.deepEqual(verifyFeature(f.dir, 'spec', f.root), []);
});

test('the CLI supports phase, seal, and step modes and rejects malformed arguments', t => {
  const f = fixture(t, {}, featureFolders[0]);
  const script = fileURLToPath(new URL('./verify-specs.mjs', import.meta.url));
  const folder = `.specs/${featureFolders[0]}`;
  for (const [args, status] of [
    [[folder, '--stage', 'inputs'], 0],
    [[folder, '--seal'], 0],
    [['--step', '1'], 0],
    [['--step', '2'], 0],
    [['--step', '0'], 2],
    [['--step', '3x'], 2],
    [[folder, '--stage', 'future'], 2],
    [[folder, '--seal', '--stage', 'spec'], 2],
    [['--seal'], 2],
    [[], 2],
    [['.specs/missing'], 1]
  ]) {
    const result = spawnSync(process.execPath, [script, ...args], { cwd: f.root, encoding: 'utf8' });
    assert.equal(result.status, status, `${args.join(' ')}\n${result.stderr}`);
    assert.ok((result.stdout + result.stderr).trim());
  }
});
