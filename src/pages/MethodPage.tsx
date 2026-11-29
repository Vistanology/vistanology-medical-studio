import { ArrowUpRight, Check, Compass, DraftingCompass, Hammer, Rocket } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ButtonLink } from '../components/Button';
import { ClosingCta } from '../components/ClosingCta';
import { PageIntro } from '../components/PageIntro';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { Seo } from '../components/Seo';

const phases = [
  {
    number: '01',
    icon: Compass,
    title: 'Diagnóstico',
    text: 'Antes de desenhar qualquer tela, entendemos o objetivo, o público, a oferta e os materiais disponíveis.',
    deliverables: ['Conversa de descoberta', 'Inventário de conteúdo', 'Objetivos e prioridades', 'Mapa de oportunidades'],
  },
  {
    number: '02',
    icon: DraftingCompass,
    title: 'Direção',
    text: 'Transformamos o diagnóstico em uma narrativa e uma linguagem visual coerente com a prática.',
    deliverables: ['Arquitetura da informação', 'Direção criativa', 'Sistema visual inicial', 'Protótipo navegável'],
  },
  {
    number: '03',
    icon: Hammer,
    title: 'Construção',
    text: 'Design, conteúdo e desenvolvimento avançam juntos, com revisões objetivas e decisões documentadas.',
    deliverables: ['Interface final', 'Conteúdo aplicado', 'Desenvolvimento responsivo', 'Integrações contratadas'],
  },
  {
    number: '04',
    icon: Rocket,
    title: 'Lançamento',
    text: 'Testamos a experiência, corrigimos problemas e entregamos uma base pronta para publicar e evoluir.',
    deliverables: ['Build de produção', 'Testes de usabilidade', 'Auditoria de acessibilidade', 'Guia de handoff'],
  },
];

export function MethodPage() {
  return (
    <>
      <Seo title="Metodologia" description="Um processo claro para transformar objetivos clínicos e profissionais em experiências digitais coerentes." path="/metodologia" />
      <PageIntro
        eyebrow="Metodologia"
        title="Clareza também no processo de criação."
        description="Um método em quatro etapas para reduzir improviso, tornar decisões visíveis e construir um resultado que faça sentido para o negócio."
        aside="O ritmo e o cronograma são definidos no escopo de cada projeto."
      />

      <section className="section">
        <div className="container method-timeline">
          {phases.map((phase, index) => {
            const Icon = phase.icon;
            return (
              <Reveal key={phase.number} delay={index * 60}>
                <article className="method-phase">
                  <div className="method-phase__number">{phase.number}</div>
                  <div className="method-phase__content">
                    <span className="method-phase__icon"><Icon size={24} aria-hidden="true" /></span>
                    <h2>{phase.title}</h2>
                    <p>{phase.text}</p>
                    <ul>{phase.deliverables.map((item) => <li key={item}><Check size={15} aria-hidden="true" />{item}</li>)}</ul>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <SectionHeading
            eyebrow="Critérios de qualidade"
            title="O que verificamos antes de considerar pronto."
            description="A conclusão de uma etapa não depende apenas de aparência. O produto precisa funcionar, comunicar e ser utilizado."
          />
          <div className="quality-grid">
            {[
              ['Conteúdo', 'Hierarquia, clareza, consistência e ausência de placeholders que deixem o cliente imaginar o resultado.'],
              ['Design', 'Consistência visual, identidade aplicada, estados de interação e comportamento em diferentes telas.'],
              ['Acessibilidade', 'Teclado, foco, contraste, nomes acessíveis, estrutura semântica e preferências de movimento.'],
              ['Performance', 'Peso de imagens, divisão de código, carregamento sob demanda e ausência de recursos desnecessários.'],
              ['SEO', 'Títulos, descrições, metadados, estrutura de headings, links internos e dados estruturados.'],
              ['Runtime', 'Navegação, formulários, console, links, estados vazios e fallbacks em navegadores atuais.'],
            ].map(([title, text], index) => (
              <Reveal key={title} delay={index * 45}>
                <article><span>0{index + 1}</span><h3>{title}</h3><p>{text}</p></article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container method-collaboration">
          <div>
            <p className="eyebrow">Colaboração</p>
            <h2>Você participa das decisões que mudam o resultado.</h2>
          </div>
          <div>
            <p>As revisões acontecem em marcos concretos: direção, protótipo, interface e build. Cada ciclo tem um objetivo claro, evitando feedback fragmentado e retrabalho desnecessário.</p>
            <ButtonLink to="/contato" variant="secondary">Conversar sobre meu projeto</ButtonLink>
          </div>
        </div>
      </section>

      <section className="method-link-strip">
        <div className="container">
          <span>Quer entender o resultado antes de começar?</span>
          <Link className="text-link text-link--light" to="/demos">Explorar as demonstrações <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
