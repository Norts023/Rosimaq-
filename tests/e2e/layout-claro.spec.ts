import { expect, test } from '@playwright/test';

const stackFront = (page: import('@playwright/test').Page) =>
  page.evaluate(() =>
    document
      .querySelector('[data-stack-card][data-slot="front"] .product-stack__caption')
      ?.textContent?.trim()
      .replace(/\s+/g, ' '),
  );

test.describe('giro dos produtos', () => {
  test('avança sozinho e pausa pelo botão', async ({ page }) => {
    test.skip(test.info().project.name !== 'desktop', 'Um projeto basta para o giro.');
    await page.goto('/');
    await page.mouse.move(2, 780);
    const first = await stackFront(page);
    await page.waitForTimeout(3900);
    expect(await stackFront(page)).not.toBe(first);

    await page.locator('[data-stack-pause]').click();
    await expect(page.locator('[data-stack-pause]')).toHaveAttribute('aria-pressed', 'true');
    const paused = await stackFront(page);
    await page.waitForTimeout(4000);
    expect(await stackFront(page)).toBe(paused);
  });

  test('anterior e próximo mudam o item da frente', async ({ page }) => {
    await page.goto('/');
    const start = await stackFront(page);
    await page.locator('[data-stack-next]').click();
    const next = await stackFront(page);
    expect(next).not.toBe(start);
    await page.locator('[data-stack-prev]').click();
    expect(await stackFront(page)).toBe(start);
  });

  test('com movimento reduzido não gira sozinho', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    const first = await stackFront(page);
    await page.waitForTimeout(4000);
    expect(await stackFront(page)).toBe(first);
  });
});

test('categorias não mostram número de itens', async ({ page }) => {
  await page.goto('/');
  const section = page.locator('[aria-labelledby="categorias-title"]').locator('..');
  await expect(section).not.toContainText(/\d+\s+itens?/);
});

test('energia e elétrica mostra a extensão e o gerador', async ({ page }) => {
  await page.goto('/equipamentos?categoria=eletrica');
  await expect(page.locator('[data-equipment-card]:visible')).toHaveCount(2);
  await expect(page.getByText('Gerador a gasolina 9 kVA').first()).toBeVisible();
});

test('âncora antiga da escada abre o diálogo da escada de 6 metros', async ({ page }) => {
  await page.goto('/equipamentos#escada-degrau-d-vazada');
  await expect(page.locator('dialog#escada-extensivel-6m')).toBeVisible();
  await expect(page).toHaveURL(/#escada-extensivel-6m$/);
});
