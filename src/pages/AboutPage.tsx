import { ArrowUpRight, Box, Check, Layers3, Sparkles, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ClosingCta } from '../components/ClosingCta';
import { PageIntro } from '../components/PageIntro';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { Seo } from '../components/Seo';

export function AboutPage() {
  return (
    <>
      <Seo title="Sobre o Medical Studio" description="Conheça a proposta, o escopo e os limites transparentes da primeira versão do Vistanology Medical Studio." path="/sobre" />
      <PageIntro
        eyebrow="Sobre a V1"
        title="Um produto digital para uma prática que não é genérica."
        description="O Vistanology Medical Studio nasce para transformar conhecimento, credibilidade e cuidado em experiências digitais com identidade própria."
        aside="Versão 1 · Portfólio e produto demonstrativo"
      />

      <section className="section">
        <div className="container about-manifesto">
          <Reveal>
            <p className="eyebrow">Nossa convicção</p>
            <h2>Uma clínica não deveria precisar escolher entre rigor e personalidade.</h2>
          </Reveal>
          <Reveal delay={100}>
            <div>
              <p>A Medicina tem uma linguagem própria. O desafio é apresentá-la sem afastar quem precisa compreendê-la.</p>
              <p>Por isso, o studio combina estratégia, design, conteúdo e tecnologia para construir presenças digitais que respeitam o profissional e acolhem o paciente.</p>
              <p>Não vendemos uma coleção de templates. Criamos sistemas que podem ganhar uma voz específica para cada prática.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <SectionHeading
            eyebrow="O que a V1 demonstra"
            title="Uma linha de produto começa com um produto coerente."
            description="Esta versão já reúne os fundamentos que serão aplicados e refinados nos próximos projetos."
            light
          />
          <div className="about-proof-grid">
            {[
              { icon: Layers3, title: 'Sistema de design', text: 'Tokens, componentes, tipografia, grids e padrões de interação consistentes.' },
              { icon: Box, title: 'Experiência 3D', text: 'Modelos open source apresentados sob demanda, com licenças e pôsteres locais.' },
              { icon: Sparkles, title: 'Identidades aplicadas', text: 'Quatro especialidades com narrativa, paleta, fotografia e conteúdo próprios.' },
              { icon: Check, title: 'Engenharia verificável', text: 'TypeScript, testes, build, auditoria de acessibilidade e validação em navegador.' },
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={index * 60}>
                  <article><Icon size={26} aria-hidden="true" /><h3>{item.title}</h3><p>{item.text}</p></article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container scope-grid">
          <div>
            <p className="eyebrow">Escopo transparente</p>
            <h2>O que esta versão é — e o que ela não é.</h2>
          </div>
          <div className="scope-columns">
            <div className="scope-box scope-box--yes">
              <h3>Já faz parte</h3>
              <ul>
                <li><Check size={17} aria-hidden="true" /> Portfólio navegável por especialidade</li>
                <li><Check size={17} aria-hidden="true" /> Páginas institucionais e comerciais</li>
                <li><Check size={17} aria-hidden="true" /> Configurador visual de projeto</li>
                <li><Check size={17} aria-hidden="true" /> Briefing local sem coleta de dados</li>
                <li><Check size={17} aria-hidden="true" /> Créditos e avisos de privacidade</li>
              </ul>
            </div>
            <div className="scope-box scope-box--no">
              <h3>Não está incluído</h3>
              <ul>
                <li><X size={17} aria-hidden="true" /> Agendamento médico real</li>
                <li><X size={17} aria-hidden="true" /> Portal do paciente ou prontuário</li>
                <li><X size={17} aria-hidden="true" /> Telemedicina ou diagnóstico</li>
                <li><X size={17} aria-hidden="true" /> Pagamentos ou e-commerce</li>
                <li><X size={17} aria-hidden="true" /> Integrações ainda não contratadas</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container about-next">
          <SectionHeading
            eyebrow="Próxima etapa"
            title="Do produto demonstrativo ao projeto real."
            description="A próxima versão deve incorporar materiais de referência, validação clínica, canal comercial definido e necessidades específicas de cada cliente."
          />
          <Link className="text-link" to="/metodologia">Ver como conduzimos um projeto <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
