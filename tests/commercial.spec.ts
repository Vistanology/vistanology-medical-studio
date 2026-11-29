import { expect, test } from '@playwright/test';

const commercialRoutes = [
  ['/sistemas/agenda-contratos', /Boa (manhã|tarde|noite), Vistanology/],
  ['/sistemas/agenda-contratos/agenda', /Agenda de reuniões/],
  ['/sistemas/agenda-contratos/clientes', /^Clientes$/],
  ['/sistemas/agenda-contratos/contratos', /^Contratos$/],
  ['/sistemas/agenda-contratos/modelos', /Modelos de contrato/],
  ['/agendar', /Um bom projeto começa/],
  ['/contrato/demo-contract-1', /Clareza antes/],
] as const;

for (const [route, heading] of commercialRoutes) {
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

test('creates a client and persists it after reload', async ({ page }) => {
  await page.goto('/sistemas/agenda-contratos/clientes');
  await page.getByRole('button', { name: 'Novo cliente' }).click();
  await page.getByLabel('Nome completo').fill('Ana Exemplo');
  await page.getByLabel('Empresa').fill('Estúdio Exemplo');
  await page.getByLabel('E-mail').fill('ana@exemplo.com');
  await page.getByLabel('Observações').fill('Contato fictício para validação.');
  await page.getByRole('button', { name: 'Salvar cliente' }).click();
  await expect(page.getByRole('heading', { name: 'Ana Exemplo' })).toBeVisible();

  await page.reload();
  await expect(page.getByRole('heading', { name: 'Ana Exemplo' })).toBeVisible();
  const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('vistanology-commercial-v1') ?? '{}'));
  expect(stored.clients.some((client: { email: string }) => client.email === 'ana@exemplo.com')).toBe(true);
});

test('schedules a meeting and keeps it in the selected day', async ({ page }) => {
  await page.goto('/sistemas/agenda-contratos/agenda');
  await page.getByRole('button', { name: 'Nova reunião' }).click();
  await page.getByLabel('Título da reunião').fill('Reunião de validação');
  await page.getByLabel('Nome do contato').fill('Ana Exemplo');
  await page.getByLabel('E-mail').fill('ana@exemplo.com');
  await page.getByRole('button', { name: 'Salvar reunião' }).click();
  await expect(page.getByRole('heading', { name: 'Reunião de validação' })).toBeVisible();

  await page.reload();
  await expect(page.getByRole('heading', { name: 'Reunião de validação' })).toBeVisible();
  const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('vistanology-commercial-v1') ?? '{}'));
  expect(stored.meetings.at(-1).title).toBe('Reunião de validação');
});

test('sends a draft contract and updates its status', async ({ page }) => {
  await page.goto('/sistemas/agenda-contratos/contratos');
  const card = page.locator('.commercial-contract-card').filter({ hasText: 'Criação de site institucional' });
  await card.getByRole('button', { name: 'Abrir documento' }).click();
  await page.getByRole('button', { name: 'Marcar como enviado' }).click();
  await expect(page.getByRole('link', { name: 'Abrir aceite' })).toBeVisible();
  const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('vistanology-commercial-v1') ?? '{}'));
  expect(stored.contracts.find((contract: { id: string }) => contract.id === 'demo-contract-3').status).toBe('sent');
});

test('completes a public booking and creates a pending lead locally', async ({ page }) => {
  await page.goto('/agendar');
  await page.getByRole('button', { name: /Diagnóstico inicial/ }).click();
  await page.getByRole('button', { name: 'Escolher horário' }).click();
  await page.locator('.booking-date').first().click();
  await page.locator('.booking-time:not([disabled])').first().click();
  await page.getByRole('button', { name: 'Continuar' }).click();
  await page.getByLabel('Nome completo').fill('Ana Exemplo');
  await page.getByLabel('E-mail').fill('ana.agendamento@exemplo.com');
  await page.getByLabel(/O que você gostaria/).fill('Quero entender o próximo passo.');
  await page.getByRole('button', { name: 'Solicitar horário' }).click();
  await expect(page.getByRole('heading', { name: 'Solicitação recebida.' })).toBeVisible();

  const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('vistanology-commercial-v1') ?? '{}'));
  expect(stored.clients.some((client: { email: string }) => client.email === 'ana.agendamento@exemplo.com')).toBe(true);
  expect(stored.meetings.some((meeting: { email: string; status: string }) => meeting.email === 'ana.agendamento@exemplo.com' && meeting.status === 'pending')).toBe(true);
});

test('accepts a sent contract and records the acceptance details', async ({ page }) => {
  await page.goto('/contrato/demo-contract-1');
  await page.getByLabel('Nome completo').fill('Marina Costa');
  await page.getByLabel('E-mail cadastrado').fill('marina@exemplo.com');
  await page.getByRole('checkbox', { name: /Li e concordo/ }).check();
  await page.getByRole('button', { name: 'Aceitar contrato' }).click();
  await expect(page.getByRole('heading', { name: 'Aceite concluído.' })).toBeVisible();

  const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('vistanology-commercial-v1') ?? '{}'));
  expect(stored.contracts.find((contract: { id: string }) => contract.id === 'demo-contract-1')).toMatchObject({
    status: 'accepted',
    acceptedBy: 'Marina Costa',
    acceptanceEmail: 'marina@exemplo.com',
  });
});

test('opens the matching contract filter from the overview pipeline', async ({ page }) => {
  await page.goto('/sistemas/agenda-contratos');
  await page.locator('.commercial-pipeline > button').filter({ hasText: 'Rascunho' }).click();
  await expect(page).toHaveURL(/\/contratos\?status=draft$/);
  await expect(page.locator('.commercial-contract-card')).toHaveCount(1);
  await expect(page.locator('.commercial-contract-card')).toContainText('Criação de site institucional');
});

test('uses compact contract cards instead of a horizontal table on mobile', async ({ page }, testInfo) => {
  test.skip(!testInfo.project.name.includes('mobile'), 'Mobile-specific presentation');
  await page.goto('/sistemas/agenda-contratos');
  await expect(page.locator('.commercial-recent-contracts .commercial-table-wrap')).toBeHidden();
  await expect(page.locator('.commercial-compact-contracts article')).toHaveCount(4);
  await expect(page.locator('.commercial-compact-contracts').getByRole('button', { name: 'Abrir documento' }).first()).toBeVisible();
});

test('opens and navigates the commercial menu on mobile', async ({ page }, testInfo) => {
  test.skip(!testInfo.project.name.includes('mobile'), 'Mobile-specific interaction');
  await page.goto('/sistemas/agenda-contratos');
  await page.getByRole('button', { name: 'Abrir menu' }).click();
  await expect(page.locator('.commercial-shell')).toHaveClass(/is-menu-open/);
  await page.locator('.commercial-sidebar').getByRole('link', { name: 'Clientes' }).click();
  await expect(page).toHaveURL(/\/clientes$/);
  await expect(page.locator('.commercial-shell')).not.toHaveClass(/is-menu-open/);
  await expect(page.getByRole('heading', { level: 1, name: 'Clientes' })).toBeVisible();
});
