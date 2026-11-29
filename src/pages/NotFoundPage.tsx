import { ArrowLeft, Compass } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Seo } from '../components/Seo';

export function NotFoundPage() {
  return (
    <>
      <Seo title="Página não encontrada" description="Esta página não existe ou foi movida." path="/404" noIndex />
      <section className="not-found">
        <div className="container not-found__inner">
          <span className="not-found__icon"><Compass size={34} aria-hidden="true" /></span>
          <p className="eyebrow">Erro 404</p>
          <h1>Este caminho não faz parte do mapa.</h1>
          <p>A página pode ter sido movida ou o endereço está incorreto. Volte ao início para continuar explorando o Medical Studio.</p>
          <Link className="button button--primary" to="/"><ArrowLeft size={17} aria-hidden="true" /> Voltar ao início</Link>
        </div>
      </section>
    </>
  );
}
