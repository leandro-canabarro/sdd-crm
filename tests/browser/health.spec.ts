import { expect, test } from '@playwright/test';

const step = Number(process.env.WORKSHOP_STEP ?? 0);

if (step === 0) {
  for (const width of [390, 1280]) {
    test(`health failure can be retried by keyboard at ${width}px`, async ({ page }, testInfo) => {
      await page.setViewportSize({ width, height: 900 });
      let available = false;
      await page.route('**/api/health', route => route.fulfill({
        status: available ? 200 : 503,
        json: available ? { status: 'ok' } : { error: 'unavailable' }
      }));
      await page.goto('/');
      await expect(page.getByRole('alert')).toContainText('HTTP 503');
      const retry = page.getByRole('button', { name: 'Tentar novamente', exact: true });
      await expect(retry).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
      await retry.focus();
      await expect(retry).toBeFocused();
      await page.screenshot({ path: testInfo.outputPath(`health-error-${width}.png`), fullPage: true });
      available = true;
      await page.keyboard.press('Enter');
      await expect(page.getByRole('status')).toContainText('Ambiente pronto: API e SQLite disponíveis.');
      await expect(page.getByRole('alert')).toHaveCount(0);
      await expect(retry).toHaveCount(0);
      await page.screenshot({ path: testInfo.outputPath(`health-recovered-${width}.png`), fullPage: true });
    });
  }

  test('network and malformed JSON failures remain recoverable without reloading', async ({ page }) => {
    let response: 'network' | 'malformed' | 'ready' = 'network';
    await page.route('**/api/health', route => {
      if (response === 'network') return route.abort('failed');
      return route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: response === 'malformed' ? '{invalid' : JSON.stringify({ status: 'ok' })
      });
    });
    await page.goto('/');
    await expect(page.getByRole('alert')).toContainText('Falha ao acessar API');
    const retry = page.getByRole('button', { name: 'Tentar novamente', exact: true });
    response = 'malformed';
    await retry.click();
    await expect(page.getByRole('alert')).toContainText('Resposta JSON inválida');
    await expect(page.getByRole('status')).toHaveCount(0);
    response = 'ready';
    await retry.click();
    await expect(page.getByRole('status')).toContainText('Ambiente pronto');
  });

  test('a successful HTTP response with an invalid body is not a healthy environment', async ({ page }) => {
    const invalidBodies = [null, [], { status: 'down' }];
    let body: unknown = invalidBodies[0];
    await page.route('**/api/health', route => route.fulfill({
      status: 200, contentType: 'application/json', body: JSON.stringify(body)
    }));
    await page.goto('/');
    for (const [index, invalid] of invalidBodies.entries()) {
      if (index > 0) {
        body = invalid;
        await page.getByRole('button', { name: 'Tentar novamente', exact: true }).click();
      }
      await expect(page.getByRole('alert')).toContainText('Resposta de saúde inválida');
      await expect(page.getByRole('status')).toHaveCount(0);
    }
  });

  test('health timeout covers the response body and ignores late success before retrying', async ({ page }) => {
    const now = new Date('2030-06-15T12:00:00Z');
    await page.clock.install({ time: now });
    await page.clock.pauseAt(new Date(now.getTime() + 1000));
    await page.addInitScript(() => {
      const originalFetch = window.fetch.bind(window);
      let restored = false;
      window.addEventListener('restore-health', () => { restored = true; });
      window.fetch = (input, init) => {
        if (input !== '/api/health') return originalFetch(input, init);
        const response = new Response(JSON.stringify({ status: 'ok' }), {
          headers: { 'Content-Type': 'application/json' }
        });
        if (!restored) {
          response.json = () => new Promise(resolve => {
            window.addEventListener('release-health-body', () => resolve({ status: 'ok' }), { once: true });
          });
        }
        return Promise.resolve(response);
      };
    });
    await page.goto('/');
    await expect(page.getByRole('status')).toContainText('Verificando API e banco de dados');
    await page.clock.runFor(9999);
    await expect(page.getByRole('status')).toContainText('Verificando API e banco de dados');
    await expect(page.getByRole('alert')).toHaveCount(0);
    await page.clock.runFor(1);
    await expect(page.getByRole('alert')).toContainText('A API não respondeu');
    await page.evaluate(() => window.dispatchEvent(new Event('release-health-body')));
    await page.clock.runFor(1);
    await expect(page.getByRole('alert')).toContainText('A API não respondeu');
    await page.evaluate(() => window.dispatchEvent(new Event('restore-health')));
    await page.getByRole('button', { name: 'Tentar novamente', exact: true }).click();
    await expect(page.getByRole('status')).toContainText('Ambiente pronto');
    await page.clock.runFor(10000);
    await expect(page.getByRole('status')).toContainText('Ambiente pronto');
    await expect(page.getByRole('alert')).toHaveCount(0);
  });
}
