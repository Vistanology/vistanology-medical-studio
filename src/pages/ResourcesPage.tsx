import { Accessibility, Box, Code2, Gauge, Layers3, Search, Sparkles, X } from 'lucide-react';
import { ClosingCta } from '../components/ClosingCta';
import { PageIntro } from '../components/PageIntro';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { Seo } from '../components/Seo';

const resources = [
  { icon: Sparkles, title: 'Identidade visual', text: 'Logotipo, paleta, tipografia, grid, linguagem fotográfica e padrões de composição aplicados ao contexto médico.' },
  { icon: Layers3, title: 'Design system', text: 'Componentes reutilizáveis, estados, tokens e documentação para manter consistência durante toda a evolução.' },
  { icon: Code2, title: 'Desenvolvimento', text: 'Interface responsiva em React e TypeScript, com rotas organizadas, componentes reutilizáveis e build otimizado.' },
  { icon: Box, title: 'Visualização 3D', text: 'Modelos open source com pôsteres locais, carregamento sob demanda, atribuição e alternativa acessível.' },
  { icon: Search, title: 'SEO e descoberta', text: 'Arquitetura de conteúdo, metadados, headings, links internos, dados estruturados e preparação para indexação.' },
  { icon: Accessibility, title: 'Acessibilidade', text: 'Estrutura semântica, navegação por teclado, foco visível, contraste, formulários e suporte a movimento reduzido.' },
  { icon: Gauge, title: 'Performance', text: 'Imagens dimensionadas, lazy loading, code splitting e avaliação do peso real de cada recurso.' },
  { icon: Layers3, title: 'Conteúdo aplicado', text: 'Páginas, serviços, jornada, perguntas frequentes e chamadas para ação escritos para o contexto de cada projeto.' },
];

export function ResourcesPage() {
  return (
    <>
      <Seo title="Recursos e capacidades" description="Design system, desenvolvimento, acessibilidade, SEO, performance e experiências 3D para projetos médicos." path="/recursos" />
      <PageIntro
        eyebrow="Recursos"
        title="Tudo o que uma presença digital precisa para funcionar como um sistema."
        description="Os recursos são combinados conforme o objetivo do projeto. A V1 já demonstra a integração entre estratégia, design, conteúdo e engenharia."
        aside="Escopo definido por formato, não por quantidade de páginas isoladas."
      />

      <section className="section">
        <div className="container resource-grid">
          {resources.map((resource, index) => {
            const Icon = resource.icon;
            return (
              <Reveal key={resource.title} delay={index * 45}>
                <article className="resource-card">
                  <span><Icon size={24} aria-hidden="true" /></span>
                  <h2>{resource.title}</h2>
                  <p>{resource.text}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="section section--dark">
        <div className="container tech-story">
          <div>
            <p className="eyebrow">Base técnica</p>
            <h2>Uma arquitetura simples de entender. Preparada para evoluir.</h2>
          </div>
          <div>
            <p>Rotas, componentes e conteúdo permanecem separados para que novas especialidades possam nascer sem duplicar a base do produto.</p>
            <div className="tech-chips">
              {['React', 'TypeScript', 'Vite', 'React Router', 'CSS Design System', 'Vitest', 'Playwright', 'WCAG 2.2 AA'].map((tech) => <span key={tech}>{tech}</span>)}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container resource-scope">
          <SectionHeading
            eyebrow="Escopo responsável"
            title="O que não entra por padrão."
            description="Algumas capacidades exigem infraestrutura, contratos e validação específica. Elas não são simuladas como se já estivessem prontas."
          />
          <div className="scope-tags">
            {['Portal do paciente', 'Prontuário eletrônico', 'Telemedicina', 'Agendamento real', 'Upload de exames', 'Pagamento online', 'Integração com convênios', 'Área administrativa'].map((item) => (
              <span key={item}><X size={15} aria-hidden="true" />{item}</span>
            ))}
          </div>
          <p className="section-disclaimer">Esses recursos podem ser avaliados em um escopo separado, com fornecedores e requisitos compatíveis com a operação.</p>
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
