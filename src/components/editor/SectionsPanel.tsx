import type { SiteProject } from '../../data/studio';
import { EditorGroup } from './EditorFields';

type SectionsPanelProps = {
  project: SiteProject;
  onChange: (project: SiteProject) => void;
};

const sectionOptions = [
  ['services', 'Serviços', 'Apresenta as áreas de atendimento em cards.'],
  ['highlights', 'Diferenciais', 'Destaca características reais do atendimento após o hero.'],
  ['about', 'Sobre o profissional', 'Apresenta a foto, a abordagem e a assinatura.'],
  ['faq', 'Perguntas frequentes', 'Responde dúvidas comuns antes do contato.'],
  ['contact', 'Contato', 'Reúne telefone, WhatsApp, e-mail e localização.'],
  ['floatingContact', 'Contato flutuante', 'Mantém WhatsApp ou telefone acessível durante a leitura.'],
] as const;

export function SectionsPanel({ project, onChange }: SectionsPanelProps) {
  const social = project.contactMode === 'social';
  return (
    <EditorGroup title="Seções do site" description="Ative apenas o que o cliente precisa. A prévia é atualizada na hora.">
      {sectionOptions.map(([key, title, description]) => {
        const resolvedDescription = social && key === 'contact'
          ? 'Reúne WhatsApp, Instagram e a região de atendimento, se informada.'
          : social && key === 'floatingContact'
            ? 'Mantém WhatsApp ou Instagram acessível durante a leitura.'
            : description;
        return (
          <label className="editor-toggle" key={key}>
            <span><strong>{title}</strong><small>{resolvedDescription}</small></span>
            <input type="checkbox" checked={project.sections[key]} onChange={(event) => onChange({ ...project, sections: { ...project.sections, [key]: event.target.checked } })} />
            <span className="editor-toggle__track" aria-hidden="true" />
          </label>
        );
      })}
    </EditorGroup>
  );
}
