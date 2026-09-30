import { randomUUID } from 'node:crypto';
import { expect, test, type APIRequestContext, type Locator, type Page } from '@playwright/test';

const step = Number(process.env.WORKSHOP_STEP ?? 0);

async function create(api: APIRequestContext, path: string, data: object): Promise<number> {
  const response = await api.post(`/api/${path}`, { data });
  expect(response.status()).toBe(201);
  const body: unknown = await response.json();
  if (typeof body !== 'object' || body === null || !('id' in body) ||
      typeof body.id !== 'number' || !Number.isSafeInteger(body.id) || body.id <= 0) {
    throw new Error(`POST /api/${path} não retornou um ID positivo.`);
  }
  return body.id;
}

async function service(api: APIRequestContext, description: string) {
  const customerId = await create(api, 'customers', {
    name: `Ana ${description}`, email: `ana-${randomUUID()}@example.test`
  });
  return create(api, 'requests', { customerId, description });
}

async function sentQuote(page: Page) {
  const requestId = await service(page.request, `Manutenção ${randomUUID()}`);
  const id = await create(page.request, 'quotes', {
    requestId, amountCents: 125050, ...(step >= 5 ? { validUntil: '2030-06-15' } : {})
  });
  const response = await page.request.post(`/api/quotes/${id}/transition`, { data: { status: 'sent' } });
  expect(response.status()).toBe(200);
  await page.goto('/');
  return page.getByRole('article', { name: `Orçamento ${id}`, exact: true });
}

async function saveQuote(page: Page, card: Locator) {
  const saved = page.waitForResponse(response =>
    /^\/api\/quotes\/[0-9]+$/.test(new URL(response.url()).pathname) &&
    response.request().method() === 'PATCH');
  await card.getByRole('button', { name: 'Salvar alterações', exact: true }).click();
  expect((await saved).status()).toBe(200);
}

if (step === 0) {
  test('starter: ambiente disponível', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle('Nexo CRM | Spec-Driven Development');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Nexo CRM');
    await expect(page.getByRole('status')).toContainText('Ambiente pronto');
  });
}

if (step >= 2) {
  test('etapa 2: cadastrar cliente e solicitação e recuperar após recarregar', async ({ page }) => {
    const name = `Ana ${randomUUID()}`;
    const email = `ana-${randomUUID()}@example.test`;
    const description = `Manutenção da sala ${randomUUID()}`;
    await page.goto('/');
    await page.getByLabel('Nome do cliente', { exact: true }).fill(name);
    await page.getByLabel('Email', { exact: true }).fill(email);
    const submit = page.getByRole('button', { name: 'Cadastrar cliente', exact: true });
    await submit.focus();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('listitem').filter({ hasText: email })).toBeVisible();
    await page.getByRole('combobox', { name: 'Cliente', exact: true }).selectOption({ label: name });
    await page.getByLabel('Descrição do serviço', { exact: true }).fill(description);
    await page.getByRole('button', { name: 'Registrar solicitação', exact: true }).click();
    await expect(page.getByRole('listitem').filter({ hasText: description })).toBeVisible();
    await page.reload();
    await expect(page.getByRole('listitem').filter({ hasText: email })).toBeVisible();
    await expect(page.getByRole('listitem').filter({ hasText: description })).toBeVisible();
  });

  test('etapa 2: erro da API permanece visível em tela estreita', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.route('**/api/customers', async route => {
      if (route.request().method() !== 'POST') return route.continue();
      await route.fulfill({
        status: 400, contentType: 'application/json',
        body: JSON.stringify({ error: { code: 'INVALID_INPUT', message: 'Confira os dados do cliente.' } })
      });
    });
    await page.goto('/');
    const email = `erro-${randomUUID()}@example.test`;
    await page.getByLabel('Nome do cliente', { exact: true }).fill('Ana');
    await page.getByLabel('Email', { exact: true }).fill(email);
    await page.getByRole('button', { name: 'Cadastrar cliente', exact: true }).click();
    await expect(page.getByText('Confira os dados do cliente.', { exact: true })).toBeVisible();
    await expect(page.getByRole('listitem').filter({ hasText: email })).toHaveCount(0);
  });
}

if (step >= 3) {
  test('etapa 3: criar orçamento, decidir e editar sem reabrir a decisão', async ({ page }) => {
    const description = `Proposta ${randomUUID()}`;
    await service(page.request, description);
    await page.goto('/');
    await page.getByRole('combobox', { name: 'Solicitação', exact: true }).selectOption({ label: description });
    // Campos fora dos articles pertencem à criação, não à edição dos orçamentos.
    await page.getByLabel('Valor em reais', { exact: true }).and(page.locator(':not(article *)')).fill('1250,50');
    if (step >= 5) {
      await page.getByLabel('Validade', { exact: true }).and(page.locator(':not(article *)')).fill('2030-06-15');
    }
    const created = page.waitForResponse(response =>
      new URL(response.url()).pathname === '/api/quotes' && response.request().method() === 'POST');
    await page.getByRole('button', { name: 'Criar orçamento', exact: true }).click();
    const response = await created;
    expect(response.status()).toBe(201);
    const item: { id: number } = await response.json();
    expect(Number.isSafeInteger(item.id) && item.id > 0).toBe(true);
    const card = page.getByRole('article', { name: `Orçamento ${item.id}`, exact: true });
    await expect(card).toContainText('Rascunho');
    await expect(card).toContainText(/1\.250,50/);
    await card.getByRole('button', { name: 'Enviar', exact: true }).click();
    await expect(card).toContainText('Enviado');
    await card.getByRole('button', { name: 'Aprovar', exact: true }).click();
    await expect(card).toContainText('Aprovado');
    await card.getByLabel('Valor em reais', { exact: true }).fill('999,99');
    await saveQuote(page, card);
    await expect(card).toContainText('999,99');
    await expect(card).toContainText('Aprovado');
    await page.reload();
    await expect(card).toContainText('Aprovado');
    await expect(card).toContainText('999,99');
  });
}

if (step >= 4) {
  test('etapa 4: registrar, alterar e limpar contato muda as pendências', async ({ page }) => {
    const card = await sentQuote(page);
    const contact = card.getByLabel('Próximo contato', { exact: true });
    const filter = page.getByRole('combobox', { name: 'Acompanhamento', exact: true });
    await contact.fill('2030-06-15');
    await saveQuote(page, card);
    await filter.selectOption('due');
    await expect(card).toBeVisible();
    await contact.fill('2030-06-16');
    await saveQuote(page, card);
    await expect(card).not.toBeVisible();
    await filter.selectOption('all');
    await expect(contact).toHaveValue('2030-06-16');
    await contact.fill('');
    await saveQuote(page, card);
    await page.reload();
    await expect(contact).toHaveValue('');
    await filter.selectOption('due');
    await expect(card).not.toBeVisible();
  });
}

if (step >= 5) {
  test('etapa 5: expirar e prorrogar atualiza situação e filtros', async ({ page }) => {
    const card = await sentQuote(page);
    await card.getByLabel('Próximo contato', { exact: true }).fill('2030-06-15');
    await card.getByLabel('Validade', { exact: true }).fill('2030-06-14');
    await saveQuote(page, card);
    await expect(card).toContainText('Expirado');
    await page.getByRole('combobox', { name: 'Acompanhamento', exact: true }).selectOption('due');
    await expect(card).toBeVisible();
    const filter = page.getByRole('combobox', { name: 'Situação', exact: true });
    await filter.selectOption('expired');
    await expect(card).toBeVisible();
    await filter.selectOption('all');
    await card.getByLabel('Validade', { exact: true }).fill('2030-06-15');
    await saveQuote(page, card);
    await expect(card).toContainText('Enviado');
    await filter.selectOption('expired');
    await expect(card).not.toBeVisible();
    await filter.selectOption('all');
    await page.reload();
    await expect(card).toContainText('Enviado');
  });
}
