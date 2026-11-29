import { describe, expect, it } from 'vitest';
import { getSpecialty, specialties } from './specialties';

describe('specialty content', () => {
  it('contains four distinct specialties with complete content', () => {
    expect(specialties).toHaveLength(4);
    expect(new Set(specialties.map((item) => item.slug)).size).toBe(4);
    specialties.forEach((specialty) => {
      expect(specialty.services).toHaveLength(4);
      expect(specialty.steps).toHaveLength(3);
      expect(specialty.faqs).toHaveLength(3);
      expect(specialty.model.id).toMatch(/^[a-f0-9]{32}$/);
      expect(specialty.photo).toMatch(/^\/images\//);
      expect(specialty.model.poster).toMatch(/^\/images\//);
    });
  });

  it('finds a specialty by route slug', () => {
    expect(getSpecialty('cardiologia')?.brand).toBe('Navarro Cardio');
    expect(getSpecialty('inexistente')).toBeUndefined();
  });
});
