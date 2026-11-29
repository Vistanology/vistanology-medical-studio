import { describe, expect, it } from 'vitest';
import { briefingMailto, emptyBriefing, formatBriefing, validateBriefing } from './briefing';

const validBriefing = {
  name: 'Ana Ribeiro',
  email: 'ana@exemplo.com',
  phone: '(11) 99999-9999',
  specialty: 'Cardiologia',
  format: 'Experiência 3D',
  message: 'Quero apresentar minha clínica com uma experiência digital completa.',
  consent: true,
};

describe('validateBriefing', () => {
  it('rejects an empty briefing with field-level errors', () => {
    const errors = validateBriefing(emptyBriefing);
    expect(Object.keys(errors)).toEqual(expect.arrayContaining(['name', 'email', 'specialty', 'message', 'consent']));
  });

  it('accepts a complete commercial briefing', () => {
    expect(validateBriefing(validBriefing)).toEqual({});
  });

  it('rejects invalid email and short phone', () => {
    const errors = validateBriefing({ ...validBriefing, email: 'invalido', phone: '123' });
    expect(errors.email).toBeDefined();
    expect(errors.phone).toBeDefined();
  });
});

describe('formatBriefing', () => {
  it('formats a readable message without a recipient', () => {
    const text = formatBriefing(validBriefing);
    expect(text).toContain('Nome: Ana Ribeiro');
    expect(text).toContain('Especialidade: Cardiologia');
    expect(text).toContain('briefing comercial sem dados de pacientes');
  });

  it('creates a mailto URL without inventing a destination', () => {
    expect(briefingMailto(validBriefing)).toMatch(/^mailto:\?subject=/);
    expect(briefingMailto(validBriefing)).not.toContain('@exemplo.com');
  });
});
