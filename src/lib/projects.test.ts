import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createProject } from '../data/studio';
import { deleteProject, duplicateProject, getProject, importProject, listProjects, saveProject } from './projects';

const storageKey = 'vistanology-medical-projects-v1';

describe('local projects', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('saves, retrieves and updates a project locally', () => {
    const project = createProject();
    expect(saveProject(project)).toBe(true);
    expect(getProject(project.id)?.name).toBe(project.name);
    expect(saveProject({ ...project, name: 'Site da Dra. Ana' })).toBe(true);
    expect(listProjects()).toHaveLength(1);
    expect(getProject(project.id)?.name).toBe('Site da Dra. Ana');
  });

  it('lists the most recently updated projects first', () => {
    const first = createProject('editorial', 'cardiologia');
    const second = createProject('clinical', 'dermatologia');
    saveProject(first);
    saveProject(second);
    window.localStorage.setItem(storageKey, JSON.stringify([
      { ...first, updatedAt: '2026-01-01T00:00:00.000Z' },
      { ...second, updatedAt: '2026-02-01T00:00:00.000Z' },
    ]));
    expect(listProjects().map((project) => project.id)).toEqual([second.id, first.id]);
  });

  it('duplicates a project without sharing nested references', () => {
    const original = createProject();
    const copy = duplicateProject(original);
    copy.content.services[0].title = 'Serviço alterado';
    expect(copy.id).not.toBe(original.id);
    expect(copy.name).toBe(`${original.name} — cópia`);
    expect(original.content.services[0].title).not.toBe('Serviço alterado');
  });

  it('imports a valid project under a fresh identity', () => {
    const original = createProject('impact', 'psiquiatria');
    const imported = importProject(JSON.stringify(original));
    expect(imported.id).not.toBe(original.id);
    expect(imported.name).toBe(`${original.name} (importado)`);
    expect(imported.templateId).toBe('impact');
    expect(imported.profile.specialty).toBe('Psiquiatria');
  });

  it('migrates version 1 projects without losing existing content', () => {
    const current = createProject();
    const legacy = {
      version: 1,
      id: current.id,
      name: current.name,
      templateId: current.templateId,
      createdAt: current.createdAt,
      updatedAt: current.updatedAt,
      profile: current.profile,
      theme: current.theme,
      content: { tagline: current.content.tagline, heroTitle: current.content.heroTitle, heroDescription: current.content.heroDescription, primaryCta: current.content.primaryCta, aboutTitle: current.content.aboutTitle, aboutText: current.content.aboutText, services: current.content.services, faqs: current.content.faqs },
      contact: { phone: current.contact.phone, whatsapp: current.contact.whatsapp, email: current.contact.email, city: current.contact.city, address: current.contact.address, instagram: current.contact.instagram },
      sections: { services: true, about: true, faq: true, contact: true },
    };
    const migrated = importProject(JSON.stringify(legacy));
    expect(migrated.version).toBe(3);
    expect(migrated.contactMode).toBe('complete');
    expect(migrated.content.highlights).toHaveLength(4);
    expect(migrated.contact.whatsappMessage).toContain('agendar uma conversa');
    expect(migrated.sections.floatingContact).toBe(true);
    expect(migrated.profile.doctorName).toBe(current.profile.doctorName);
  });

  it('migrates version 2 projects to the current contact schema', () => {
    const current = createProject('minimal', 'personal-trainer');
    const legacy = { ...current, version: 2, contactMode: 'social' };
    const migrated = importProject(JSON.stringify(legacy));
    expect(migrated.version).toBe(3);
    expect(migrated.contactMode).toBe('complete');
    expect(migrated.profile.doctorName).toBe(current.profile.doctorName);
  });

  it('imports and reloads social projects without exposing legacy contacts', () => {
    const original = createProject('minimal', 'psicologia');
    original.contact = { ...original.contact, phone: '+55 (11) 99999-1234', email: 'contato@exemplo.com', address: 'Rua Exemplo, 10', whatsapp: '(11) 99999-1234', instagram: '@caio.exemplo' };
    const imported = importProject(JSON.stringify(original));
    expect(imported.contactMode).toBe('social');
    expect(saveProject(imported)).toBe(true);
    expect(getProject(imported.id)?.contactMode).toBe('social');
    expect(getProject(imported.id)?.contact.instagram).toBe('@caio.exemplo');
  });

  it('rejects an invalid contact mode in version 3 projects', () => {
    expect(() => importProject(JSON.stringify({ ...createProject(), contactMode: 'unknown' }))).toThrow(/projeto válido/);
  });

  it('rejects malformed or incomplete project files', () => {
    expect(() => importProject('{')).toThrow();
    expect(() => importProject(JSON.stringify({ version: 1 }))).toThrow(/projeto válido/);
    expect(() => importProject(JSON.stringify({ ...createProject(), profile: { doctorName: 'Dra. Ana' } }))).toThrow(/projeto válido/);
    expect(() => importProject(JSON.stringify({ ...createProject(), theme: { accent: 'red', deep: '#000000', soft: '#ffffff' } }))).toThrow(/projeto válido/);
  });

  it('deletes only the selected project', () => {
    const first = createProject();
    const second = createProject();
    saveProject(first);
    saveProject(second);
    expect(deleteProject(first.id)).toBe(true);
    expect(listProjects().map((project) => project.id)).toEqual([second.id]);
  });

  it('handles invalid storage and localStorage failures safely', () => {
    window.localStorage.setItem(storageKey, 'invalid-json');
    expect(listProjects()).toEqual([]);
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('quota'); });
    expect(saveProject(createProject())).toBe(false);
  });
});
