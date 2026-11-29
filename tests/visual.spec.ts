import { expect, test } from '@playwright/test';
import { resolve } from 'node:path';

const previews = [
  ['/', 'home'],
  ['/editor/novo?template=editorial&especialidade=dermatologia', 'editor'],
  ['/sistemas/agenda-contratos', 'commercial-overview'],
  ['/sistemas/agenda-contratos/agenda', 'commercial-agenda'],
  ['/sistemas/agenda-contratos/clientes', 'commercial-clients'],
  ['/sistemas/agenda-contratos/contratos', 'commercial-contracts'],
  ['/agendar', 'booking'],
  ['/contrato/demo-contract-1', 'contract-acceptance'],
] as const;

for (const [route, name] of previews) {
  test(`captures ${name} for visual review`, async ({ page }, testInfo) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(route);
    if (name === 'editor') await expect(page.getByLabel('Nome do profissional')).toBeVisible();
    else await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({
      path: resolve('.research/visual', `${testInfo.project.name}-${name}.png`),
      fullPage: true,
      animations: 'disabled',
    });
  });
}

test('captures a generated client website for visual review', async ({ page }, testInfo) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/editor/novo?template=editorial&especialidade=cardiologia');
  await expect(page.getByLabel('Nome do profissional')).toBeVisible();
  const projectId = new URL(page.url()).pathname.split('/').at(-1)!;
  await page.goto(`/preview/${projectId}`);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({
    path: resolve('.research/visual', `${testInfo.project.name}-preview.png`),
    fullPage: true,
    animations: 'disabled',
  });
});
