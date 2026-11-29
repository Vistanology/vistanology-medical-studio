import { createDefaultHighlights, templates, type Faq, type Highlight, type Service, type SiteProject } from '../data/studio';

const STORAGE_KEY = 'vistanology-medical-projects-v1';
const defaultWhatsappMessage = 'Olá! Gostaria de saber mais sobre os atendimentos e agendar uma conversa.';

function makeId() {
  return globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function readStrings(value: unknown, keys: string[]) {
  if (!isRecord(value)) return undefined;
  const result: Record<string, string> = {};
  for (const key of keys) {
    if (typeof value[key] !== 'string') return undefined;
    result[key] = value[key];
  }
  return result;
}

function readBooleans(value: unknown, keys: string[]) {
  if (!isRecord(value)) return undefined;
  const result: Record<string, boolean> = {};
  for (const key of keys) {
    if (typeof value[key] !== 'boolean') return undefined;
    result[key] = value[key];
  }
  return result;
}

function isService(value: unknown): value is Service {
  return Boolean(readStrings(value, ['id', 'title', 'description']));
}

function isFaq(value: unknown): value is Faq {
  return Boolean(readStrings(value, ['id', 'question', 'answer']));
}

function isHighlight(value: unknown): value is Highlight {
  return Boolean(readStrings(value, ['id', 'title', 'description']));
}

function parseProject(value: unknown): SiteProject | undefined {
  if (!isRecord(value) || ![1, 2, 3].includes(value.version as number)) return undefined;
  if (typeof value.id !== 'string' || typeof value.name !== 'string') return undefined;
  if (typeof value.createdAt !== 'string' || typeof value.updatedAt !== 'string') return undefined;
  if (!templates.some((template) => template.id === value.templateId)) return undefined;
  if (value.version === 3 && value.contactMode !== 'complete' && value.contactMode !== 'social') return undefined;

  const profile = readStrings(value.profile, ['doctorName', 'role', 'clinicName', 'specialty', 'photo', 'photoAlt']);
  const content = readStrings(value.content, ['tagline', 'heroTitle', 'heroDescription', 'primaryCta', 'aboutTitle', 'aboutText']);
  const contact = readStrings(value.contact, ['phone', 'whatsapp', 'email', 'city', 'address', 'instagram']);
  const theme = readStrings(value.theme, ['accent', 'deep', 'soft']);
  const seo = value.seo === undefined ? undefined : readStrings(value.seo, ['title', 'description', 'siteUrl']);
  const sections = readBooleans(value.sections, ['services', 'about', 'faq', 'contact']);
  if (!profile || !content || !contact || !theme || !sections) return undefined;
  if (value.seo !== undefined && !seo) return undefined;
  if (![theme.accent, theme.deep, theme.soft].every((color) => /^#[0-9a-f]{6}$/i.test(color))) return undefined;

  const rawContent = value.content as Record<string, unknown>;
  const rawContact = value.contact as Record<string, unknown>;
  const rawSections = value.sections as Record<string, unknown>;
  if (!Array.isArray(rawContent.services) || !rawContent.services.every(isService)) return undefined;
  if (!Array.isArray(rawContent.faqs) || !rawContent.faqs.every(isFaq)) return undefined;
  if (rawContent.highlights !== undefined && (!Array.isArray(rawContent.highlights) || !rawContent.highlights.every(isHighlight))) return undefined;
  if (rawContact.whatsappMessage !== undefined && typeof rawContact.whatsappMessage !== 'string') return undefined;
  for (const key of ['highlights', 'floatingContact']) {
    if (rawSections[key] !== undefined && typeof rawSections[key] !== 'boolean') return undefined;
  }

  return {
    version: 3,
    id: value.id,
    name: value.name,
    templateId: value.templateId as SiteProject['templateId'],
    createdAt: value.createdAt,
    updatedAt: value.updatedAt,
    contactMode: value.version === 3 && value.contactMode === 'social' ? 'social' : 'complete',
    profile: {
      doctorName: profile.doctorName,
      role: profile.role,
      clinicName: profile.clinicName,
      specialty: profile.specialty,
      photo: profile.photo,
      photoAlt: profile.photoAlt,
    },
    content: {
      tagline: content.tagline,
      heroTitle: content.heroTitle,
      heroDescription: content.heroDescription,
      primaryCta: content.primaryCta,
      aboutTitle: content.aboutTitle,
      aboutText: content.aboutText,
      services: rawContent.services,
      faqs: rawContent.faqs,
      highlights: rawContent.highlights as Highlight[] ?? createDefaultHighlights(),
    },
    contact: {
      phone: contact.phone,
      whatsapp: contact.whatsapp,
      whatsappMessage: rawContact.whatsappMessage as string ?? defaultWhatsappMessage,
      email: contact.email,
      city: contact.city,
      address: contact.address,
      instagram: contact.instagram,
    },
    theme: { accent: theme.accent, deep: theme.deep, soft: theme.soft },
    seo: seo
      ? { title: seo.title, description: seo.description, siteUrl: seo.siteUrl }
      : { title: '', description: content.heroDescription, siteUrl: '' },
    sections: {
      services: sections.services,
      about: sections.about,
      faq: sections.faq,
      contact: sections.contact,
      highlights: rawSections.highlights as boolean ?? true,
      floatingContact: rawSections.floatingContact as boolean ?? true,
    },
  };
}

export function listProjects(): SiteProject[] {
  if (typeof window === 'undefined') return [];
  try {
    const stored = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? '[]') as unknown;
    if (!Array.isArray(stored)) return [];
    return stored
      .map(parseProject)
      .filter((project): project is SiteProject => Boolean(project))
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  } catch {
    return [];
  }
}

export function getProject(id: string): SiteProject | undefined {
  return listProjects().find((project) => project.id === id);
}

export function saveProject(project: SiteProject): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const projects = listProjects();
    const nextProject = { ...project, updatedAt: new Date().toISOString() };
    const index = projects.findIndex((item) => item.id === project.id);
    if (index >= 0) projects[index] = nextProject;
    else projects.unshift(nextProject);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
    return true;
  } catch {
    return false;
  }
}

export function deleteProject(id: string): boolean {
  if (typeof window === 'undefined') return false;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(listProjects().filter((project) => project.id !== id)));
    return true;
  } catch {
    return false;
  }
}

export function duplicateProject(project: SiteProject): SiteProject {
  const now = new Date().toISOString();
  return {
    ...structuredClone(project),
    id: makeId(),
    name: `${project.name} — cópia`,
    createdAt: now,
    updatedAt: now,
  };
}

export function importProject(text: string): SiteProject {
  const parsed = parseProject(JSON.parse(text) as unknown);
  if (!parsed) throw new Error('Este arquivo não é um projeto válido do Medical Studio.');
  const now = new Date().toISOString();
  return {
    ...parsed,
    id: makeId(),
    name: `${parsed.name} (importado)`,
    createdAt: now,
    updatedAt: now,
  };
}
