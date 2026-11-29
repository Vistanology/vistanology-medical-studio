import { ArrowUpRight, Check, Layers3, ScanLine, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ClosingCta } from '../components/ClosingCta';
import { PageIntro } from '../components/PageIntro';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { Seo } from '../components/Seo';
import { SpecialtyCard } from '../components/SpecialtyCard';
import { specialties } from '../data/specialties';

const complete = [
  { icon: Sparkles, title: 'Identidade própria', text: 'Nome, paleta, tipografia, tom de voz e composição construídos para cada especialidade.' },
  { icon: Layers3, title: 'Conteúdo aplicado', text: 'Serviços, jornada, perguntas frequentes e orientações já estruturados — sem placeholders vazios.' },
  { icon: ScanLine, title: 'Mídia integrada', text: 'Fotografia profissional e visualização 3D sob demanda, com pôster local e créditos.' },
  { icon: Check, title: 'Fluxo comercial', text: 'Chamadas para ação, navegação e briefing conectados em uma experiência coerente.' },
];

export function DemosPage() {
  return (
    <>
      <Seo
        title="Demonstrações por especialidade"
        description="Explore quatro projetos demonstrativos completos: cardiologia, neurologia, diagnóstico por imagem e ortopedia."
        path="/demos"
      />
      <PageIntro
        eyebrow="Portfólio Medical Studio"
        title="Quatro especialidades. Quatro maneiras de cuidar."
        description="Uma coleção de experiências digitais completas para mostrar como estratégia, identidade e conteúdo se encontram em projetos reais."
        aside="Todas as marcas e profissionais desta vitrine são fictícios."
      />

      <section className="section section--demos-index">
        <div className="container">
          <div className="specialty-grid specialty-grid--large">
            {specialties.map((specialty, index) => (
              <Reveal key={specialty.slug} delay={index * 70}>
                <SpecialtyCard specialty={specialty} index={index} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <SectionHeading
            eyebrow="O que está incluído em cada demonstração"
            title="Projetos para apreciar. Não templates para preencher."
            description="Cada página mostra uma direção criativa aplicada, com decisões reais de conteúdo e apresentação."
          />
          <div className="feature-card-grid">
            {complete.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={index * 60}>
                  <article className="feature-card">
                    <span><Icon size={23} aria-hidden="true" /></span>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container demo-note">
          <div>
            <p className="eyebrow">Transparência</p>
            <h2>Uma vitrine de possibilidades, não um consultório online.</h2>
          </div>
          <div>
            <p>
              Os projetos não oferecem agendamento real, resultados de exames, telemedicina ou orientação clínica. As fotografias são ilustrativas e os modelos 3D têm finalidade educativa e demonstrativa.
            </p>
            <Link className="text-link" to="/privacidade">Entenda a privacidade <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
