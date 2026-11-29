import { ArrowUpRight, Check, Info, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ButtonLink } from '../components/Button';
import { ClosingCta } from '../components/ClosingCta';
import { PageIntro } from '../components/PageIntro';
import { Reveal } from '../components/Reveal';
import { Seo } from '../components/Seo';

const formats = [
  {
    name: 'Presença profissional',
    eyebrow: 'Para começar com clareza',
    description: 'Uma base digital consistente para apresentar a prática, os serviços e o modo de trabalho.',
    features: ['Direção visual personalizada', 'Páginas essenciais e serviços', 'Conteúdo aplicado', 'Responsividade e acessibilidade', 'SEO técnico inicial', 'Briefing e orientação de lançamento'],
    highlighted: false,
  },
  {
    name: 'Experiência 3D',
    eyebrow: 'Para aprofundar a apresentação',
    description: 'Uma camada interativa para educação, anatomia, ambiente clínico ou diferenciação da marca.',
    features: ['Tudo do formato anterior', 'Curadoria de modelos open source', 'Pôsteres e carregamento sob demanda', 'Integração 3D e fallback', 'Créditos e licenças', 'Testes de performance e usabilidade'],
    highlighted: true,
  },
  {
    name: 'Clínica completa',
    eyebrow: 'Para uma operação integrada',
    description: 'Uma experiência ampla para clínicas com múltiplos profissionais, serviços e jornadas.',
    features: ['Arquitetura multi-especialidade', 'Perfis e equipe', 'Conteúdo em maior profundidade', 'Componentes e design system', 'Integrações avaliadas no escopo', 'Handoff e documentação'],
    highlighted: false,
  },
];

export function PricingPage() {
  return (
    <>
      <Seo title="Formatos de projeto" description="Conheça os formatos de projeto do Vistanology Medical Studio e entenda como o investimento é definido." path="/planos" />
      <PageIntro
        eyebrow="Formatos de projeto"
        title="O formato certo começa pelo objetivo, não pelo pacote."
        description="Três pontos de partida ajudam a dimensionar a conversa. O investimento e o cronograma são definidos após o diagnóstico, com escopo transparente."
        aside="Sem preços fictícios. Sem pacotes escondidos."
      />

      <section className="section pricing-section">
        <div className="container pricing-grid">
          {formats.map((format, index) => (
            <Reveal key={format.name} delay={index * 70}>
              <article className={`pricing-card${format.highlighted ? ' pricing-card--featured' : ''}`}>
                {format.highlighted && <span className="pricing-card__badge"><Sparkles size={14} aria-hidden="true" /> Destaque da V1</span>}
                <p className="eyebrow">{format.eyebrow}</p>
                <h2>{format.name}</h2>
                <p className="pricing-card__description">{format.description}</p>
                <div className="pricing-card__price"><strong>Sob medida</strong><span>Investimento definido após diagnóstico</span></div>
                <ul>{format.features.map((feature) => <li key={feature}><Check size={16} aria-hidden="true" />{feature}</li>)}</ul>
                <ButtonLink to={`/contato?formato=${encodeURIComponent(format.name)}`} variant={format.highlighted ? 'primary' : 'secondary'}>
                  Conversar sobre este formato
                </ButtonLink>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section section--soft">
        <div className="container pricing-note">
          <Info size={24} aria-hidden="true" />
          <div>
            <h2>Por que o investimento não aparece fixo aqui?</h2>
            <p>O mesmo formato pode variar conforme quantidade de conteúdo, necessidades de produção, integrações e complexidade técnica. Definir um valor antes desse diagnóstico criaria uma promessa imprecisa.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container pricing-compare">
          <div>
            <p className="eyebrow">Decisão orientada</p>
            <h2>Uma forma simples de escolher por onde começar.</h2>
          </div>
          <div className="pricing-compare__rows">
            <div><span>Preciso apresentar minha prática</span><strong>Presença profissional</strong></div>
            <div><span>Quero diferenciar com interação</span><strong>Experiência 3D</strong></div>
            <div><span>Tenho uma clínica com múltiplas frentes</span><strong>Clínica completa</strong></div>
            <div><span>Ainda não sei o escopo</span><strong>Diagnóstico inicial</strong></div>
          </div>
          <Link className="text-link" to="/contato">Levar minha dúvida ao briefing <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
