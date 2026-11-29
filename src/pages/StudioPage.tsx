import { useState } from 'react';
import { ArrowUpRight, Check, RotateCcw, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ClosingCta } from '../components/ClosingCta';
import { PageIntro } from '../components/PageIntro';
import { Seo } from '../components/Seo';
import { specialties } from '../data/specialties';

const formats = ['Presença profissional', 'Experiência 3D', 'Clínica completa'];

export function StudioPage() {
  const [specialtySlug, setSpecialtySlug] = useState(specialties[0].slug);
  const [format, setFormat] = useState(formats[0]);
  const specialty = specialties.find((item) => item.slug === specialtySlug) ?? specialties[0];

  const reset = () => {
    setSpecialtySlug(specialties[0].slug);
    setFormat(formats[0]);
  };

  return (
    <>
      <Seo title="Studio configurador" description="Explore combinações de especialidade e formato para visualizar possibilidades para seu projeto médico." path="/studio" />
      <PageIntro
        eyebrow="Medical Studio"
        title="Uma primeira direção, bem diante dos seus olhos."
        description="Escolha uma especialidade e um formato para visualizar uma combinação de identidade. A simulação ajuda a começar a conversa, mas não substitui o diagnóstico."
        aside="Simulação visual · nenhum dado é salvo"
      />

      <section className="section studio-section">
        <div className="container studio-layout">
          <div className="studio-controls">
            <div className="studio-step">
              <div className="studio-step__heading"><span>01</span><div><h2>Escolha o contexto</h2><p>Qual especialidade representa o projeto?</p></div></div>
              <div className="studio-options" role="group" aria-label="Especialidade">
                {specialties.map((item) => (
                  <button key={item.slug} type="button" className={specialtySlug === item.slug ? 'is-selected' : ''} aria-pressed={specialtySlug === item.slug} onClick={() => setSpecialtySlug(item.slug)}>
                    <span style={{ backgroundColor: item.accent }} />{item.name}{specialtySlug === item.slug && <Check size={15} aria-hidden="true" />}
                  </button>
                ))}
              </div>
            </div>

            <div className="studio-step">
              <div className="studio-step__heading"><span>02</span><div><h2>Escolha a ambição</h2><p>Qual profundidade faz sentido agora?</p></div></div>
              <div className="studio-formats" role="group" aria-label="Formato do projeto">
                {formats.map((item) => (
                  <button key={item} type="button" className={format === item ? 'is-selected' : ''} aria-pressed={format === item} onClick={() => setFormat(item)}>
                    <span className="studio-formats__radio" />{item}
                  </button>
                ))}
              </div>
            </div>

            <div className="studio-summary">
              <Sparkles size={20} aria-hidden="true" />
              <div><strong>Sua direção inicial</strong><p>{specialty.name} + {format}</p></div>
              <button className="icon-button" type="button" onClick={reset} aria-label="Restaurar seleção inicial"><RotateCcw size={17} aria-hidden="true" /></button>
            </div>
            <Link className="button button--primary" to={`/contato?especialidade=${encodeURIComponent(specialty.name)}&formato=${encodeURIComponent(format)}`}>
              Levar esta direção ao briefing <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>

          <div className="studio-preview" style={{ '--preview-accent': specialty.accent, '--preview-deep': specialty.accentDeep } as React.CSSProperties}>
            <div className="studio-preview__browser">
              <div className="studio-preview__bar"><span /><span /><span /><small>medical.studio / prévia</small></div>
              <div className="studio-preview__page">
                <div className="studio-preview__nav"><span className="studio-preview__mark">{specialty.initials}</span><strong>{specialty.brand}</strong><span>Menu</span></div>
                <div className="studio-preview__hero">
                  <div>
                    <small>{specialty.name.toUpperCase()} · DIREÇÃO VISUAL</small>
                    <h2>{specialty.heroTitle}</h2>
                    <p>{specialty.tagline}</p>
                    <span className="studio-preview__button">Conhecer a experiência <ArrowUpRight size={12} aria-hidden="true" /></span>
                  </div>
                  <img src={specialty.photo} alt="" width={600} height={700} style={{ objectPosition: specialty.photoPosition }} />
                </div>
                <div className="studio-preview__services">
                  {specialty.services.slice(0, 3).map((service) => <div key={service.title}><span /><strong>{service.title}</strong></div>)}
                </div>
              </div>
            </div>
            <p><span>SIMULAÇÃO</span> A combinação ilustra uma direção possível. O projeto real inclui diagnóstico, conteúdo e sistema sob medida.</p>
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container studio-explainer">
          <div><p className="eyebrow">Além da prévia</p><h2>O configurador escolhe uma direção. A metodologia constrói o projeto.</h2></div>
          <ul>
            <li><Check size={17} aria-hidden="true" /> Validação de objetivos e público</li>
            <li><Check size={17} aria-hidden="true" /> Conteúdo escrito para a especialidade</li>
            <li><Check size={17} aria-hidden="true" /> Fotografia e recursos 3D avaliados</li>
            <li><Check size={17} aria-hidden="true" /> Testes de acessibilidade e performance</li>
          </ul>
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
