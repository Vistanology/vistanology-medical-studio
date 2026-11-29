import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Check, ChevronDown, Copy, Download, Eye, FileJson, Globe2, LayoutTemplate, LoaderCircle, Monitor, Palette, Save, Smartphone, Tablet, X } from 'lucide-react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { Logo } from '../components/Logo';
import { Seo } from '../components/Seo';
import { AppearancePanel } from '../components/editor/AppearancePanel';
import { ContentPanel } from '../components/editor/ContentPanel';
import { SectionsPanel } from '../components/editor/SectionsPanel';
import { SeoPanel } from '../components/editor/SeoPanel';
import { applySpecialtyPreset, createProject, getSpecialtyPreset, templates, type SiteProject, type TemplateId } from '../data/studio';
import { downloadBlob, downloadFile, generateSiteDocument, generateStandaloneHtml, slugify } from '../lib/exportSite';
import { optimizeImage } from '../lib/image';
import { getProject, saveProject } from '../lib/projects';
import { generateShareCard, shareCardFilename } from '../lib/shareCard';

type EditorTab = 'content' | 'appearance' | 'sections' | 'seo';
type Device = 'desktop' | 'tablet' | 'mobile';

const tabs = [
  ['content', 'Conteúdo', Copy],
  ['appearance', 'Aparência', Palette],
  ['sections', 'Seções', LayoutTemplate],
  ['seo', 'SEO', Globe2],
] as const;

export function EditorPage() {
  const { projectId = 'novo' } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const photoInput = useRef<HTMLInputElement>(null);
  const [project, setProject] = useState<SiteProject | undefined>(() => {
    if (projectId !== 'novo') return getProject(projectId);
    const requestedTemplate = templates.some((template) => template.id === searchParams.get('template')) ? searchParams.get('template') as TemplateId : 'editorial';
    const requestedProfession = searchParams.get('profissao') ?? searchParams.get('especialidade') ?? (searchParams.get('modo') === 'social' ? 'personal-trainer' : 'cardiologia');
    return createProject(requestedTemplate, requestedProfession);
  });
  const [tab, setTab] = useState<EditorTab>('content');
  const [device, setDevice] = useState<Device>('desktop');
  const [saveState, setSaveState] = useState<'saved' | 'saving' | 'error'>('saved');
  const [exporting, setExporting] = useState(false);
  const [exportError, setExportError] = useState('');
  const [imageError, setImageError] = useState('');
  const [processingImage, setProcessingImage] = useState(false);
  const [exportingShareCard, setExportingShareCard] = useState(false);
  const [shareCardError, setShareCardError] = useState('');
  const projectRef = useRef(project);
  projectRef.current = project;

  useEffect(() => {
    if (projectId !== 'novo' || !project) return;
    if (!saveProject(project)) {
      setSaveState('error');
      return;
    }
    navigate(`/editor/${project.id}`, { replace: true });
  }, [projectId, navigate]);

  useEffect(() => {
    if (!project || projectId === 'novo') return;
    setSaveState('saving');
    const timeout = window.setTimeout(() => {
      setSaveState(saveProject(project) ? 'saved' : 'error');
    }, 450);
    return () => window.clearTimeout(timeout);
  }, [project, projectId]);

  useEffect(() => {
    const saveLatest = () => {
      if (projectRef.current) saveProject(projectRef.current);
    };
    window.addEventListener('pagehide', saveLatest);
    window.addEventListener('beforeunload', saveLatest);
    return () => {
      saveLatest();
      window.removeEventListener('pagehide', saveLatest);
      window.removeEventListener('beforeunload', saveLatest);
    };
  }, []);

  const previewDocument = useMemo(() => project ? generateSiteDocument(project) : '', [project]);

  if (!project) {
    return (
      <div className="editor-not-found">
        <Logo />
        <h1>Projeto não encontrado.</h1>
        <p>Ele pode ter sido excluído ou pertence a outro navegador.</p>
        <Link className="button button--primary" to="/">Voltar ao Studio</Link>
      </div>
    );
  }

  const update = (patch: Partial<SiteProject>) => setProject((current) => current ? { ...current, ...patch } : current);

  const handlePhoto = async (file?: File) => {
    if (!file) return;
    setImageError('');
    setProcessingImage(true);
    try {
      const photo = await optimizeImage(file);
      setProject((current) => current ? {
        ...current,
        profile: { ...current.profile, photo, photoAlt: current.profile.photoAlt || `Retrato de ${current.profile.doctorName}` },
      } : current);
    } catch (error) {
      setImageError(error instanceof Error ? error.message : 'Não foi possível processar a imagem.');
    } finally {
      setProcessingImage(false);
      if (photoInput.current) photoInput.current.value = '';
    }
  };

  const exportHtml = async () => {
    setExporting(true);
    setExportError('');
    try {
      const html = await generateStandaloneHtml(project);
      downloadFile(html, `${slugify(project.profile.clinicName || project.profile.doctorName)}.html`, 'text/html;charset=utf-8');
    } catch (error) {
      setExportError(error instanceof Error ? error.message : 'Não foi possível exportar o site.');
    } finally {
      setExporting(false);
    }
  };

  const exportJson = () => {
    downloadFile(JSON.stringify(project, null, 2), `${slugify(project.name)}.json`, 'application/json');
  };

  const exportShareCard = async () => {
    setExportingShareCard(true);
    setShareCardError('');
    try {
      const blob = await generateShareCard(project);
      downloadBlob(blob, shareCardFilename(project));
    } catch (error) {
      setShareCardError(error instanceof Error ? error.message : 'Não foi possível gerar o cartão social.');
    } finally {
      setExportingShareCard(false);
    }
  };

  const applyPreset = () => {
    const preset = getSpecialtyPreset(project.profile.specialty, project.contactMode);
    if (preset) setProject((current) => current ? applySpecialtyPreset(current, preset.id) : current);
  };

  return (
    <>
      <Seo title="Editor de site médico" description="Edite conteúdo, identidade, SEO e contatos do seu site médico." path={`/editor/${project.id}`} noIndex />
      <div className="medical-editor">
        <header className="editor-topbar">
          <div className="editor-topbar__brand"><Logo compact /><span className="editor-topbar__divider" /><input aria-label="Nome do projeto" value={project.name} onChange={(event) => update({ name: event.target.value })} /></div>
          <div className="editor-topbar__status" aria-live="polite">
            {saveState === 'saving' ? <><LoaderCircle className="spin" size={15} aria-hidden="true" /> Salvando…</> : saveState === 'error' ? <><X size={15} aria-hidden="true" /> Falha ao salvar</> : <><Check size={15} aria-hidden="true" /> Salvo no navegador</>}
          </div>
          <div className="editor-topbar__actions">
            <Link className="button button--secondary button--small" to={`/preview/${project.id}`} target="_blank"><Eye size={16} aria-hidden="true" /> Ver site</Link>
            <details className="export-menu">
              <summary className="button button--primary button--small"><Download size={16} aria-hidden="true" /> Exportar <ChevronDown size={14} aria-hidden="true" /></summary>
              <div className="export-menu__panel">
                <button type="button" onClick={exportHtml} disabled={exporting}>{exporting ? <LoaderCircle className="spin" size={18} aria-hidden="true" /> : <Download size={18} aria-hidden="true" />}<span><strong>Site em HTML</strong><small>Arquivo autônomo para publicar</small></span></button>
                <button type="button" onClick={exportJson}><FileJson size={18} aria-hidden="true" /><span><strong>Projeto editável</strong><small>JSON para importar depois</small></span></button>
              </div>
            </details>
          </div>
        </header>

        <div className="editor-workspace">
          <aside className="editor-sidebar" aria-label="Ferramentas de edição">
            <div className="editor-tabs" role="tablist" aria-label="Categorias do editor">
              {tabs.map(([id, label, Icon]) => <button key={id} type="button" role="tab" aria-selected={tab === id} onClick={() => setTab(id)}><Icon size={16} aria-hidden="true" /> {label}</button>)}
            </div>
            <div className="editor-sidebar__scroll">
              {tab === 'content' && <ContentPanel project={project} onChange={setProject} onApplyPreset={applyPreset} onChoosePhoto={() => photoInput.current?.click()} processingImage={processingImage} imageError={imageError} />}
              {tab === 'appearance' && <AppearancePanel project={project} onChange={setProject} />}
              {tab === 'sections' && <SectionsPanel project={project} onChange={setProject} />}
              {tab === 'seo' && <SeoPanel project={project} onChange={setProject} onExportShareCard={exportShareCard} exportingShareCard={exportingShareCard} shareCardError={shareCardError} />}
            </div>
            <div className="editor-sidebar__footer"><Save size={15} aria-hidden="true" /><span>Salvamento automático local</span></div>
          </aside>

          <section className="editor-preview" aria-label="Prévia do site">
            <div className="editor-preview__toolbar">
              <div className="editor-devices" role="group" aria-label="Tamanho da prévia">
                <button type="button" aria-label="Prévia desktop" aria-pressed={device === 'desktop'} onClick={() => setDevice('desktop')}><Monitor size={17} aria-hidden="true" /></button>
                <button type="button" aria-label="Prévia tablet" aria-pressed={device === 'tablet'} onClick={() => setDevice('tablet')}><Tablet size={17} aria-hidden="true" /></button>
                <button type="button" aria-label="Prévia mobile" aria-pressed={device === 'mobile'} onClick={() => setDevice('mobile')}><Smartphone size={17} aria-hidden="true" /></button>
              </div>
              <span>{device === 'desktop' ? 'Desktop · 100%' : device === 'tablet' ? 'Tablet · 768 px' : 'Mobile · 390 px'}</span>
              <Link to={`/preview/${project.id}`} target="_blank">Abrir em nova aba <ArrowUpRight size={14} aria-hidden="true" /></Link>
            </div>
            <div className="editor-preview__stage">
              <div className={`editor-preview__frame editor-preview__frame--${device}`}>
                <iframe title="Prévia ao vivo do site médico" srcDoc={previewDocument} />
              </div>
            </div>
          </section>
        </div>
        <input ref={photoInput} className="sr-only" type="file" accept="image/*" aria-label="Selecionar foto do profissional" onChange={(event) => handlePhoto(event.target.files?.[0])} />
        {(exportError || shareCardError) && <p className="editor-toast editor-toast--error" role="alert">{exportError || shareCardError}</p>}
      </div>
    </>
  );
}
