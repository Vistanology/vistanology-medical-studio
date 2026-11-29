import { expect, test } from '@playwright/test';

const routes = [
  ['/', /Seu próximo site de saúde/],
  ['/creditos', /Créditos, fontes/],
  ['/privacidade', /Seus projetos ficam no seu navegador/],
  ['/rota-inexistente', /Este caminho/],
] as const;

for (const [route, heading] of routes) {
  test(`renders ${route} without runtime errors or horizontal overflow`, async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text());
    });
    page.on('pageerror', (error) => errors.push(error.message));

    await page.goto(route);
    await expect(page.getByRole('heading', { level: 1 }).first()).toContainText(heading);
    await expect(page.locator('main')).toHaveCount(1);
    const dimensions = await page.evaluate(() => ({ width: window.innerWidth, scrollWidth: document.documentElement.scrollWidth }));
    expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.width + 1);
    expect(errors).toEqual([]);
  });
}

for (const route of ['/demos', '/demos/cardiologia', '/sobre', '/metodologia', '/recursos', '/planos', '/contato']) {
  test(`redirects legacy route ${route} to the studio library`, async ({ page }) => {
    await page.goto(route);
    await expect(page).toHaveURL(/\/$/);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Seu próximo site de saúde');
  });
}

test('creates, edits and previews a project without runtime errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('pageerror', (error) => errors.push(error.message));

  await page.goto('/editor/novo?template=editorial&especialidade=cardiologia');
  await expect(page).toHaveURL(/\/editor\/[^/]+$/);
  await expect(page.getByLabel('Nome do profissional')).toHaveValue('Dr. André Navarro');
  const projectId = new URL(page.url()).pathname.split('/').at(-1)!;
  const editorDimensions = await page.evaluate(() => ({ width: window.innerWidth, scrollWidth: document.documentElement.scrollWidth }));
  expect(editorDimensions.scrollWidth).toBeLessThanOrEqual(editorDimensions.width + 1);

  await page.goto(`/preview/${projectId}`);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Seu coração, entendido com clareza.');
  const previewDimensions = await page.evaluate(() => ({ width: window.innerWidth, scrollWidth: document.documentElement.scrollWidth }));
  expect(previewDimensions.scrollWidth).toBeLessThanOrEqual(previewDimensions.width + 1);
  expect(errors).toEqual([]);
});
