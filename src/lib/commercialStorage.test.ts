import { beforeEach, describe, expect, it } from 'vitest';
import { addDays, contractTemplates, createCommercialContract, createDemoCommercialData, formatCommercialDate, fromDateKey, renderContractTemplate, toDateKey } from '../data/commercial';
import { loadCommercialData, resetCommercialData, saveCommercialData } from './commercialStorage';

describe('commercial data', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('creates a complete fictional demonstration workspace', () => {
    const data = createDemoCommercialData(new Date(2026, 10, 29, 12));
    expect(data.clients).toHaveLength(4);
    expect(data.meetings).toHaveLength(4);
    expect(data.contracts).toHaveLength(4);
    expect(data.clients.every((client) => client.email.endsWith('@exemplo.com'))).toBe(true);
    expect(data.meetings.map((meeting) => meeting.modality)).toEqual(['online', 'online', 'presential', 'online']);
    expect(data.contracts.map((contract) => contract.status)).toEqual(['sent', 'accepted', 'draft', 'accepted']);
  });

  it('renders template variables and a visible fallback', () => {
    expect(renderContractTemplate('Olá {{cliente}}, serviço {{servico}}.', { cliente: 'Marina' })).toBe('Olá Marina, serviço —.');
  });

  it('creates a numbered contract from a legal template', () => {
    const contract = createCommercialContract(contractTemplates[0], {
      clientName: 'Marina Costa',
      company: 'Ateliê Essenza',
      title: 'Desenvolvimento de site',
      value: 4800,
      validUntil: '2026-12-10',
    }, 0, new Date(2026, 10, 29, 12));
    expect(contract.number).toBe('VST-2026-001');
    expect(contract.status).toBe('draft');
    expect(contract.content).toContain('Marina Costa');
    expect(contract.content).toContain('Ateliê Essenza');
    expect(contract.content).toContain('Desenvolvimento de site');
    expect(contract.content).toContain('4.800,00');
    expect(contract.content).not.toContain('{{');
  });

  it('uses local calendar keys without UTC day shifts', () => {
    const date = new Date(2026, 0, 5, 23, 30);
    expect(toDateKey(date)).toBe('2026-01-05');
    expect(toDateKey(fromDateKey('2026-01-05'))).toBe('2026-01-05');
    expect(toDateKey(addDays(date, 1))).toBe('2026-01-06');
    expect(formatCommercialDate('2026-01-05', { day: '2-digit', month: '2-digit', year: 'numeric' })).toBe('05/01/2026');
  });
});

describe('commercial local storage', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('persists and reloads clients, meetings and contracts', () => {
    const data = createDemoCommercialData(new Date(2026, 10, 29, 12));
    expect(saveCommercialData(data)).toBe(true);
    expect(loadCommercialData()).toEqual(data);
  });

  it('accepts sent contracts with only one optional field', () => {
    const data = createDemoCommercialData(new Date(2026, 10, 29, 12));
    data.contracts[2].status = 'sent';
    data.contracts[2].sentAt = '2026-11-29T12:00:00.000Z';
    saveCommercialData(data);
    expect(loadCommercialData().contracts[2].sentAt).toBe('2026-11-29T12:00:00.000Z');
  });

  it('rejects an invalid meeting modality instead of loading partial data', () => {
    const data = createDemoCommercialData(new Date(2026, 10, 29, 12));
    const invalid = { ...data, meetings: [{ ...data.meetings[0], modality: 'presencial' }] };
    window.localStorage.setItem('vistanology-commercial-v1', JSON.stringify(invalid));
    expect(loadCommercialData().clients.map((client) => client.id)).toEqual(createDemoCommercialData().clients.map((client) => client.id));
  });

  it('falls back to the demonstration when storage is malformed', () => {
    window.localStorage.setItem('vistanology-commercial-v1', '{');
    expect(loadCommercialData().clients.map((client) => client.id)).toEqual(createDemoCommercialData().clients.map((client) => client.id));
  });

  it('restores the demonstration and overwrites prior local changes', () => {
    const data = createDemoCommercialData();
    data.clients[0].name = 'Nome alterado';
    saveCommercialData(data);
    const restored = resetCommercialData();
    expect(restored.clients[0].name).toBe('Marina Costa');
    expect(loadCommercialData()).toEqual(restored);
  });
});
