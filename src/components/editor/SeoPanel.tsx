import { Check, ImageDown, LoaderCircle } from 'lucide-react';
import type { CSSProperties } from 'react';
import type { SiteProject } from '../../data/studio';
import { normalizeWhatsapp } from '../../lib/contact';
import { EditorGroup, TextField } from './EditorFields';

type SeoPanelProps = {
  project: SiteProject;
  onChange: (project: SiteProject) => void;
  onExportShareCard: () => void;
  exportingShareCard: boolean;
  shareCardError: string;
};

function validSiteUrl(value: string) {
  if (!value.trim()) return true;
  try {
    const url = new URL(value.trim());
    return ['http:', 'https:'].includes(url.protocol);
  } catch {
    return false;
  }
}

export function SeoPanel({ project, onChange, onExportShareCard, exportingShareCard, shareCardError }: SeoPanelProps) {
  const social = project.contactMode === 'social';
  const title = project.seo.title.trim() || `${project.profile.doctorName} — ${project.profile.specialty}`;
  const description = project.seo.description.trim() || project.content.heroDescription;
  const checks = [
    { label: 'Título com 30 a 60 caracteres', ready: title.length >= 30 && title.length <= 60, detail: `${title.length} caracteres` },
    { label: 'Descrição com 70 a 160 caracteres', ready: description.length >= 70 && description.length <= 160, detail: `${description.length} caracteres` },
    { label: 'Foto com descrição acessível', ready: Boolean(project.profile.photoAlt.trim()) },
    { label: social ? 'WhatsApp ou Instagram válido' : 'WhatsApp ou telefone preenchido', ready: social ? Boolean(normalizeWhatsapp(project.contact.whatsapp) || project.contact.instagram.trim()) : Boolean(normalizeWhatsapp(project.contact.whatsapp) || project.contact.phone.trim()) },
    { label: 'URL pública válida', ready: validSiteUrl(project.seo.siteUrl), detail: project.seo.siteUrl.trim() ? undefined : 'Opcional até a publicação' },
  ];
  const previewStyle = {
    '--share-deep': project.theme.deep,
    '--share-accent': project.theme.accent,
    '--share-soft': project.theme.soft,
  } as CSSProperties;

  return (
    <>
      <EditorGroup title="SEO e compartilhamento" description="Controle como o site aparece no Google, WhatsApp e redes sociais.">
        <TextField label="Título para busca" value={project.seo.title} onChange={(value) => onChange({ ...project, seo: { ...project.seo, title: value } })} maxLength={60} help="Recomendado: 30 a 60 caracteres." />
        <TextField label="Descrição para busca" value={project.seo.description} onChange={(value) => onChange({ ...project, seo: { ...project.seo, description: value } })} multiline maxLength={160} help="Recomendado: 70 a 160 caracteres." />
        <TextField label="URL pública do site" value={project.seo.siteUrl} onChange={(value) => onChange({ ...project, seo: { ...project.seo, siteUrl: value } })} type="url" placeholder="https://www.clinica.com.br" help="Usada no endereço canônico, Open Graph e dados estruturados." />
        {!validSiteUrl(project.seo.siteUrl) && <p className="form-note form-note--error" role="alert">Informe uma URL completa com HTTP ou HTTPS.</p>}
        <div className="editor-share-preview" style={previewStyle} aria-label="Prévia do cartão social">
          <span>{project.profile.specialty}</span>
          <strong>{title}</strong>
          <small>{[project.profile.doctorName, project.profile.clinicName].filter(Boolean).join(' · ')}</small>
        </div>
      </EditorGroup>

      <EditorGroup title="Checklist de publicação">
        <ul className="editor-checklist">
          {checks.map((check) => (
            <li key={check.label} className={check.ready ? 'is-ready' : ''}>
              <span>{check.ready && <Check size={13} aria-hidden="true" />}</span>
              <div><strong>{check.label}</strong>{check.detail && <small>{check.detail}</small>}</div>
            </li>
          ))}
        </ul>
      </EditorGroup>

      <EditorGroup title="Cartão social" description="Baixe uma imagem 1200 × 630 para divulgar o site no Instagram, WhatsApp e na hospedagem.">
        <button className="button button--primary button--full" type="button" onClick={onExportShareCard} disabled={exportingShareCard}>
          {exportingShareCard ? <LoaderCircle className="spin" size={16} aria-hidden="true" /> : <ImageDown size={16} aria-hidden="true" />}
          {exportingShareCard ? 'Gerando cartão…' : 'Baixar cartão social'}
        </button>
        {shareCardError && <p className="form-note form-note--error" role="alert">{shareCardError}</p>}
      </EditorGroup>
    </>
  );
}
