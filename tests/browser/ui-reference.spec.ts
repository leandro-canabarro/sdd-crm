import { expect, test } from '@playwright/test';

for (const width of [320, 390, 768, 1280]) {
  test(`shared UI reference at ${width}px`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height: 900 });
    const apiRequests: string[] = [];
    page.on('request', request => {
      if (new URL(request.url()).pathname.startsWith('/api/')) apiRequests.push(request.url());
    });
    await page.goto('/?preview=ui');
    await expect(page.getByRole('heading', { name: 'Referência de componentes' })).toBeVisible();
    await expect(page.getByRole('list', { name: 'Clientes fictícios' })).toContainText(
      'equipe.atendimento.comercial.oficina.horizonte@example.test'
    );
    await expect(page.getByText('R$ 90.071.992.547.409,91', { exact: false })).toBeVisible();
    const email = page.getByLabel('Email', { exact: true });
    await expect(email).toHaveAttribute('aria-invalid', 'true');
    await expect(email).toHaveAccessibleDescription(/Inclua o domínio/);
    await expect(email).toHaveJSProperty('readOnly', true);
    await expect(page.getByRole('alert')).toContainText('Exemplo de falha');
    for (const status of ['Rascunho', 'Enviado', 'Aprovado', 'Recusado', 'Expirado']) {
      await expect(page.getByText(status, { exact: true })).toBeVisible();
    }
    const buttons = page.getByRole('button');
    await expect(buttons).toHaveCount(4);
    for (const button of await buttons.all()) await expect(button).toBeDisabled();
    await expect(page.getByRole('button', { name: 'Salvando (exemplo)' })).toHaveAttribute('aria-busy', 'true');

    const layout = await page.evaluate(() => {
      const grid = document.querySelector('.ui-grid--split');
      if (!grid || grid.children.length !== 2) throw new Error('Reference grid is missing.');
      const first = grid.children[0].getBoundingClientRect();
      const second = grid.children[1].getBoundingClientRect();
      return {
        scrollWidth: document.documentElement.scrollWidth,
        viewport: window.innerWidth,
        sameRow: Math.abs(first.top - second.top) < 1
      };
    });
    expect(layout.scrollWidth).toBeLessThanOrEqual(layout.viewport);
    expect(layout.sameRow).toBe(width >= 960);
    expect(apiRequests).toEqual([]);

    await page.keyboard.press('Tab');
    const back = page.getByRole('link', { name: 'Voltar à aplicação inicial' });
    await expect(back).toBeFocused();
    await expect(back).toHaveCSS('outline-style', 'solid');
    await page.screenshot({ path: testInfo.outputPath(`reference-${width}.png`), fullPage: true });
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/\/$/);
    await expect(page.getByText('Esta é a aplicação inicial do Nexo CRM.', { exact: false })).toBeVisible();
    await expect(page.getByRole('main')).not.toContainText(/\bstarter\b/i);
    await expect(page.getByRole('status')).toContainText('Ambiente pronto');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    await page.screenshot({ path: testInfo.outputPath(`initial-${width}.png`), fullPage: true });
  });
}
