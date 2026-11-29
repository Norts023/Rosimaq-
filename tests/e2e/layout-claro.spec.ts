import { expect, test } from '@playwright/test';

// Item da frente: o <article> com data-slot="front" tem aria-label "{n} de {total}: {nome}".
const stackFront = (page: import('@playwright/test').Page) =>
  page.evaluate(
    () =>
      document
        .querySelector('[data-stack-card][data-slot="front"] a')
        ?.getAttribute('aria-label') ?? '',
  );

test.describe('pilha de produtos', () => {
  test('troca a imagem da frente a cada 2 segundos, sem botões', async ({ page }) => {
    test.skip(test.info().project.name !== 'desktop', 'Um projeto basta para o giro.');
    await page.goto('/');
    await page.mouse.move(2, 780);
    const first = await stackFront(page);
    await page.waitForTimeout(2300);
    expect(await stackFront(page)).not.toBe(first);
    await expect(
      page.locator('[data-stack-pause], [data-stack-next], [data-stack-prev]'),
    ).toHaveCount(0);
  });

  test('com movimento reduzido não gira sozinha', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    const first = await stackFront(page);
    await page.waitForTimeout(2600);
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
