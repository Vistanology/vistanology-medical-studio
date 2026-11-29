import { describe, expect, it } from 'vitest';
import { createProject } from '../data/studio';
import { shareCardFilename } from './shareCard';

describe('share card filename', () => {
  it('falls back to the professional name when no brand is provided', () => {
    const project = createProject('minimal', 'personal-trainer');
    project.profile.clinicName = '';
    expect(shareCardFilename(project)).toBe('rafa-moura-compartilhamento.png');
  });
});
