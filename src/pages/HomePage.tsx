import { useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, Copy, FileUp, Globe2, LayoutTemplate, MessageCircle, Monitor, MousePointer2, Plus, Search, Share2, Smartphone, Trash2, type LucideIcon } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { ButtonLink } from '../components/Button';
import { InstagramIcon } from '../components/InstagramIcon';
import { Seo } from '../components/Seo';
import { socialProfessionPresets } from '../data/socialProfessions';
import { specialtyPresets, templates, type SiteProject, type SiteTemplate } from '../data/studio';
import { publicAsset } from '../lib/assets';
import { deleteProject, duplicateProject, importProject, listProjects, saveProject } from '../lib/projects';

const studioExtras: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Search, title: 'SEO pronto para busca', text: 'Título, descrição, dados estruturados e endereço canônico no HTML exportado.' },
  { icon: Share2, title: 'Cartão social profissional', text: 'Imagem 1200 × 630 com a identidade do projeto para divulgar no Instagram e WhatsApp.' },
  { icon: MessageCircle, title: 'Contato sem complicação', text: 'WhatsApp com mensagem inicial ou Instagram como alternativa para profissionais autônomos.' },
  { icon: Globe2, title: 'GitHub Pages + domínio', text: 'Publique o Studio gratuitamente e conecte um domínio próprio quando quiser.' },
];

function TemplateThumbnail({ template, index }: { template: SiteTemplate; index: number }) {
  const preset = specialtyPresets[index % specialtyPresets.length];
  return (
    <div className={`template-thumbnail template-thumbnail--${template.id}`} aria-hidden="true">
      <div className="template-thumbnail__nav">
        <span className="template-thumbnail__mark">{preset.doctorName.split(' ').at(-1)?.[0]}</span>
        <strong>{preset.clinicName}</strong>
        <span>Contato</span>
      </div>
      <div className="template-thumbnail__hero">
        <div>
          <small>{preset.name} · atendimento especializado</small>
          <h3>{preset.heroTitle}</h3>
          <p>{preset.tagline}</p>
          <span className="template-thumbnail__button">Agendar conversa ↗</span>
        </div>
        <img src={template.photo} alt="" />
      </div>
      <div className="template-thumbnail__strip"><span>Escuta</span><span>Clareza</span><span>Cuidado</span></div>
    </div>
  );
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(value));
}

export function HomePage() {
  const navigate = useNavigate();
  const fileInput = useRef<HTMLInputElement>(null);
  const [projects, setProjects] = useState<SiteProject[]>(listProjects);
  const [search, setSearch] = useState('');
  const [importError, setImportError] = useState('');
  const normalizedSearch = search.trim().toLocaleLowerCase('pt-BR');
  const filteredPresets = specialtyPresets.filter((preset) => `${preset.name} ${preset.role}`.toLocaleLowerCase('pt-BR').includes(normalizedSearch));

  const refreshProjects = () => setProjects(listProjects());

  const remove = (project: SiteProject) => {
    if (!window.confirm(`Excluir "${project.name}"? Esta ação não pode ser desfeita.`)) return;
    deleteProject(project.id);
    refreshProjects();
  };

  const duplicate = (project: SiteProject) => {
    const copy = duplicateProject(project);
    if (saveProject(copy)) refreshProjects();
  };

  const handleImport = async (file?: File) => {
    if (!file) return;
    setImportError('');
    try {
      const project = importProject(await file.text());
      if (!saveProject(project)) throw new Error('Não foi possível salvar o projeto importado.');
      refreshProjects();
      navigate(`/editor/${project.id}`);
    } catch (error) {
      setImportError(error instanceof Error ? error.message : 'Não foi possível importar este arquivo.');
    } finally {
      if (fileInput.current) fileInput.current.value = '';
    }
  };

  return (
    <>
      <Seo
        title="Studio de sites para saúde e bem-estar"
        description="Crie sites para médicos e profissionais autônomos com modelos editáveis, WhatsApp, Instagram, SEO e exportação em HTML. Sem programação."
        path="/"
        schema={{ '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Vistanology Medical Studio', applicationCategory: 'DesignApplication', inLanguage: 'pt-BR' }}
      />

      <section className="studio-home-hero">
        <div className="container studio-home-hero__grid">
          <div className="studio-home-hero__copy">
            <p className="eyebrow"><span className="status-dot" /> VISTANOLOGY MEDICAL STUDIO</p>
            <h1>Seu próximo site de saúde começa <em>aqui.</em></h1>
            <p>Para médicos, clínicas e profissionais que atendem só por WhatsApp e Instagram. Escolha uma base, coloque seus dados e deixe o site com a sua cara.</p>
            <div className="hero-actions">
              <ButtonLink to="/editor/novo?template=editorial&especialidade=cardiologia">Criar meu primeiro site</ButtonLink>
              <ButtonLink to="#modelos" variant="secondary">Explorar modelos</ButtonLink>
            </div>
            <div className="studio-home-hero__benefits">
              <span><Check size={15} aria-hidden="true" /> Sem programação</span>
              <span><Check size={15} aria-hidden="true" /> Salvo no navegador</span>
              <span><Check size={15} aria-hidden="true" /> Exportação completa</span>
            </div>
          </div>

          <div className="studio-home-hero__visual">
            <div className="home-browser-preview">
              <div className="home-browser-preview__bar"><span /><span /><span /><small>seu-site-medico.com.br</small></div>
              <div className="home-browser-preview__page">
                <div className="home-browser-preview__nav"><strong>NAVARRO CARDIO</strong><span>Serviços&nbsp;&nbsp; Sobre&nbsp;&nbsp; Contato</span></div>
                <div className="home-browser-preview__hero">
                  <div><small>CARDIOLOGIA · CUIDADO E CLAREZA</small><h2>Seu coração, entendido com clareza.</h2><p>Ciência, escuta e uma presença digital que conecta.</p><span>Agendar uma conversa ↗</span></div>
                  <img src={publicAsset('/images/photos/cardiologist.jpg')} alt="Médico em retrato profissional" />
                </div>
                <div className="home-browser-preview__cards"><span>Consulta cardiológica</span><span>Prevenção cardiovascular</span><span>Check-up preventivo</span></div>
              </div>
            </div>
            <div className="studio-home-hero__float"><MousePointer2 size={18} aria-hidden="true" /><span><strong>Edite e veja na hora</strong><small>Conteúdo, cores e layout</small></span></div>
          </div>
        </div>
        <div className="container studio-home-stats">
          <div><strong>04</strong><span>modelos de landing</span></div>
          <div><strong>20</strong><span>profissões e especialidades</span></div>
          <div><strong>100%</strong><span>personalizável</span></div>
          <div><strong>HTML</strong><span>pronto para publicar</span></div>
        </div>
      </section>

      <section className="section studio-library" id="modelos">
        <div className="container">
          <div className="section-topline">
            <div><p className="eyebrow">Escolha sua estrutura</p><h2>Quatro bases. Infinitas possibilidades.</h2><p>Cada modelo já vem com seções, hierarquia e comportamento responsivo. Depois é só deixar com a sua cara.</p></div>
            <span className="studio-library__hint"><LayoutTemplate size={17} aria-hidden="true" /> Todos os modelos são editáveis</span>
          </div>
          <div className="template-grid">
            {templates.map((template, index) => (
              <article className="template-card" key={template.id}>
                <div className="template-card__preview">
                  <TemplateThumbnail template={template} index={index} />
                </div>
                <div className="template-card__body">
                  <div><span className="template-card__number">0{index + 1}</span><h3>{template.name}</h3></div>
                  <p>{template.description}</p>
                  <small>{template.bestFor}</small>
                  <Link className="button button--secondary button--full" to={`/editor/novo?template=${template.id}&especialidade=cardiologia`}>Usar este modelo <ArrowUpRight size={16} aria-hidden="true" /></Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--soft studio-specialties" id="especialidades">
        <div className="container">
          <div className="studio-specialties__top">
            <div><p className="eyebrow">Adaptação por área</p><h2>Comece com a especialidade certa.</h2><p>O Studio sugere textos, serviços e cores. Você pode mudar tudo depois — inclusive criar uma área nova.</p></div>
            <label className="studio-search"><Search size={17} aria-hidden="true" /><span className="sr-only">Buscar especialidade</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Buscar especialidade" /></label>
          </div>
          <div className="specialty-preset-grid">
            {filteredPresets.map((preset) => (
              <Link className="specialty-preset" key={preset.id} to={`/editor/novo?template=editorial&especialidade=${preset.id}`}>
                <span className="specialty-preset__dot" style={{ background: preset.theme.accent }} />
                <span><strong>{preset.name}</strong><small>{preset.role}</small></span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            ))}
          </div>
          {filteredPresets.length === 0 && <p className="studio-empty">Nenhuma especialidade encontrada. Você também pode criar o projeto e digitar uma área personalizada no editor.</p>}
        </div>
      </section>

      <section className="section section--dark studio-social" id="contato-social">
        <div className="container">
          <div className="studio-social__intro">
            <div>
              <p className="eyebrow">Só WhatsApp e Instagram</p>
              <h2>Seu trabalho merece um site. Sem complicação.</h2>
              <p>Oito profissões prontas para quem atende de forma independente. O modo rápido deixa telefone fixo, e-mail e endereço fora do site.</p>
            </div>
            <div className="studio-social__summary">
              <span><MessageCircle size={17} aria-hidden="true" /> WhatsApp</span>
              <span><InstagramIcon width={17} height={17} /> Instagram</span>
              <small>Nome, profissão, foto e contato. O resto já vem pronto.</small>
            </div>
          </div>
          <div className="studio-social__grid">
            {socialProfessionPresets.map((preset, index) => (
              <Link className="social-profession-card" key={preset.id} to={`/editor/novo?template=minimal&profissao=${preset.id}&modo=social`}>
                <div className="social-profession-card__image">
                  <img src={preset.photo} alt="" loading="lazy" />
                  <span>0{index + 1}</span>
                  <ArrowUpRight size={20} aria-hidden="true" />
                </div>
                <div className="social-profession-card__body">
                  <small>{preset.role}</small>
                  <h3>{preset.name}</h3>
                  <p>{preset.tagline}</p>
                  <span>Exemplo fictício: {preset.doctorName}</span>
                </div>
              </Link>
            ))}
          </div>
          <p className="studio-social__note">Os nomes, textos e identidades acima são exemplos fictícios. Nenhum perfil ou contato real está vinculado.</p>
        </div>
      </section>

      <section className="section studio-extras" id="extras">
        <div className="container">
          <div className="section-topline">
            <div><p className="eyebrow">Valor incluído</p><h2>Extras que fazem o site trabalhar mais.</h2><p>Recursos de apresentação, conversão e publicação que já vêm prontos — sem plugins pagos e sem mensalidade.</p></div>
            <span className="studio-library__hint"><Check size={17} aria-hidden="true" /> Inclusos em todos os modelos</span>
          </div>
          <div className="studio-extras__grid">
            {studioExtras.map(({ icon: Icon, title, text }, index) => (
              <article className={index === 3 ? 'studio-extras__feature studio-extras__feature--dark' : 'studio-extras__feature'} key={title}>
                <span><Icon size={22} aria-hidden="true" /></span>
                <small>0{index + 1}</small>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section studio-projects" id="projetos">
        <div className="container">
          <div className="section-topline">
            <div><p className="eyebrow">Seu espaço</p><h2>Projetos salvos.</h2><p>Seus sites ficam salvos neste navegador. Volte quando quiser, duplique uma base ou exporte o projeto editável.</p></div>
            <div className="studio-projects__actions">
              <input ref={fileInput} className="sr-only" type="file" accept="application/json,.json" aria-label="Selecionar projeto JSON" onChange={(event) => handleImport(event.target.files?.[0])} />
              <button className="button button--secondary" type="button" onClick={() => fileInput.current?.click()}><FileUp size={16} aria-hidden="true" /> Importar projeto</button>
              <ButtonLink to="/editor/novo">Novo projeto</ButtonLink>
            </div>
          </div>
          {importError && <p className="form-note form-note--error" role="alert">{importError}</p>}
          {projects.length > 0 ? (
            <div className="project-grid">
              {projects.map((project) => {
                const template = templates.find((item) => item.id === project.templateId) ?? templates[0];
                return (
                  <article className="project-card" key={project.id}>
                    <Link className="project-card__image" to={`/editor/${project.id}`}><img src={project.profile.photo} alt="" /><span>{template.name}</span></Link>
                    <div className="project-card__body">
                      <small>Atualizado em {formatDate(project.updatedAt)}</small>
                      <h3>{project.name}</h3>
                      <p>{[project.profile.clinicName || project.profile.doctorName, project.profile.specialty].filter(Boolean).join(' · ')}</p>
                      <div className="project-card__actions">
                        <Link className="button button--primary button--small" to={`/editor/${project.id}`}>Editar <ArrowRight size={15} aria-hidden="true" /></Link>
                        <Link className="icon-button" to={`/preview/${project.id}`} target="_blank" aria-label={`Visualizar ${project.name}`}><Monitor size={17} aria-hidden="true" /></Link>
                        <button className="icon-button" type="button" onClick={() => duplicate(project)} aria-label={`Duplicar ${project.name}`}><Copy size={17} aria-hidden="true" /></button>
                        <button className="icon-button icon-button--danger" type="button" onClick={() => remove(project)} aria-label={`Excluir ${project.name}`}><Trash2 size={17} aria-hidden="true" /></button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="studio-empty-projects">
              <span><Plus size={28} aria-hidden="true" /></span>
              <h3>Seu primeiro site está a alguns cliques.</h3>
              <p>Escolha um modelo, uma especialidade ou uma profissão de contato rápido. Nada é perdido: o projeto fica salvo automaticamente.</p>
              <ButtonLink to="/editor/novo?template=editorial&especialidade=cardiologia">Começar agora</ButtonLink>
            </div>
          )}
        </div>
      </section>

      <section className="section section--dark studio-how" id="como-funciona">
        <div className="container">
          <div className="studio-how__intro"><p className="eyebrow">Simples de verdade</p><h2>Do modelo ao site em três passos.</h2></div>
          <div className="studio-how__grid">
            {[
              ['01', 'Escolha a base', 'Comece por um modelo e pela área de atendimento. O conteúdo sugerido já está pronto.'],
              ['02', 'Coloque os dados', 'Troque nome, foto, textos, serviços, cores e contatos. A prévia muda enquanto você edita.'],
              ['03', 'Exporte e publique', 'Baixe um HTML autônomo ou o projeto editável para continuar depois.'],
            ].map(([number, title, text]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>)}
          </div>
          <div className="studio-how__devices"><span><Monitor size={17} aria-hidden="true" /> Desktop</span><span><Smartphone size={17} aria-hidden="true" /> Mobile</span><span><Check size={17} aria-hidden="true" /> Sem código</span></div>
        </div>
      </section>
    </>
  );
}
