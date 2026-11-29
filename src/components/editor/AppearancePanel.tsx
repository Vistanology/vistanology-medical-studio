import { Check } from 'lucide-react';
import { socialProfessionPresets } from '../../data/socialProfessions';
import { specialtyPresets, templates, type SiteProject } from '../../data/studio';
import { contrastRatio, readableForeground } from '../../lib/color';
import { EditorGroup, TextField } from './EditorFields';

type AppearancePanelProps = {
  project: SiteProject;
  onChange: (project: SiteProject) => void;
};

export function AppearancePanel({ project, onChange }: AppearancePanelProps) {
  const social = project.contactMode === 'social';
  const palettes = social ? socialProfessionPresets : specialtyPresets;
  const deepContrast = contrastRatio(project.theme.deep, readableForeground(project.theme.deep));
  const accentContrast = contrastRatio(project.theme.accent, readableForeground(project.theme.accent));
  const lowContrast = deepContrast < 4.5 || accentContrast < 4.5;
  const updateProfile = (key: keyof SiteProject['profile'], value: string) => onChange({ ...project, profile: { ...project.profile, [key]: value } });

  return (
    <>
      <EditorGroup title="Modelo de landing" description="A estrutura muda sem perder o conteúdo já preenchido.">
        <div className="editor-template-options">
          {templates.map((template) => (
            <button key={template.id} type="button" className={project.templateId === template.id ? 'is-selected' : ''} aria-pressed={project.templateId === template.id} onClick={() => onChange({ ...project, templateId: template.id })}>
              <img src={template.photo} alt="" />
              <span><strong>{template.name}</strong><small>{template.bestFor}</small></span>
              {project.templateId === template.id && <Check size={16} aria-hidden="true" />}
            </button>
          ))}
        </div>
      </EditorGroup>

      <EditorGroup title="Cores da marca" description="Escolha manualmente ou aplique uma paleta de especialidade.">
        <div className="editor-color-grid">
          {([
            ['accent', 'Cor de destaque'],
            ['deep', 'Cor principal'],
            ['soft', 'Fundo suave'],
          ] as const).map(([key, label]) => (
            <label key={key}>
              <span>{label}</span>
              <div><input type="color" value={project.theme[key]} onChange={(event) => onChange({ ...project, theme: { ...project.theme, [key]: event.target.value } })} /><code>{project.theme[key]}</code></div>
            </label>
          ))}
        </div>
        <div className="editor-palettes">
          {palettes.map((item) => <button key={item.id} type="button" onClick={() => onChange({ ...project, theme: { ...item.theme } })} aria-label={`Aplicar paleta de ${item.name}`}><span style={{ background: item.theme.accent }} /><span style={{ background: item.theme.deep }} /><span style={{ background: item.theme.soft }} /></button>)}
        </div>
        <p className="form-note">O texto dos botões ajusta automaticamente entre claro e escuro para manter a leitura.</p>
        {lowContrast && <p className="form-note form-note--error" role="alert">Esta combinação tem contraste abaixo de 4,5:1. Escolha uma cor mais clara ou mais escura antes de publicar.</p>}
      </EditorGroup>

      <EditorGroup title="Identidade rápida">
        <TextField label="Nome da clínica ou marca" value={project.profile.clinicName} onChange={(value) => updateProfile('clinicName', value)} help={social ? 'Opcional. O nome do profissional será usado se estiver vazio.' : undefined} />
        <TextField label="Nome do profissional" value={project.profile.doctorName} onChange={(value) => updateProfile('doctorName', value)} />
        <TextField label={social ? 'Profissão ou especialidade' : 'Especialidade'} value={project.profile.specialty} onChange={(value) => updateProfile('specialty', value)} />
      </EditorGroup>
    </>
  );
}
