import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const routes = ['/', '/creditos', '/privacidade', '/sistemas/agenda-contratos', '/agendar', '/contrato/demo-contract-1'];

for (const route of routes) {
  test(`WCAG 2.2 AA audit for ${route}`, async ({ page }) => {
    await page.goto(route);
    await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible();
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(results.violations).toEqual([]);
  });
}

test('WCAG 2.2 AA audit for the social editor and its live preview', async ({ page }) => {
  await page.goto('/editor/novo?template=minimal&profissao=personal-trainer&modo=social');
  await expect(page.getByLabel('Modo de contato')).toBeVisible();
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();
  expect(results.violations).toEqual([]);
});

test('WCAG 2.2 AA audit for the editor and its live preview', async ({ page }) => {
  await page.goto('/editor/novo?template=editorial&especialidade=cardiologia');
  await expect(page.getByLabel('Nome do profissional')).toBeVisible();
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();
  expect(results.violations).toEqual([]);
});
