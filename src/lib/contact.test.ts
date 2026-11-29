import { describe, expect, it } from 'vitest';
import { normalizeWhatsapp } from './contact';

describe('WhatsApp normalization', () => {
  it('adds the Brazilian country code to local mobile and landline numbers', () => {
    expect(normalizeWhatsapp('(11) 99999-1234')).toBe('5511999991234');
    expect(normalizeWhatsapp('11 3333-1234')).toBe('551133331234');
  });

  it('preserves valid international numbers and rejects incomplete values', () => {
    expect(normalizeWhatsapp('+55 (11) 99999-1234')).toBe('5511999991234');
    expect(normalizeWhatsapp('+1 202 555 0147')).toBe('12025550147');
    expect(normalizeWhatsapp('9999')).toBe('');
    expect(normalizeWhatsapp('')).toBe('');
  });
});
