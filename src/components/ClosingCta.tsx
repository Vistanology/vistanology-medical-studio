import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function ClosingCta() {
  return (
    <section className="closing-cta">
      <div className="container closing-cta__inner">
        <div>
          <p className="eyebrow">Próximo capítulo</p>
          <h2>Sua prática merece uma presença à sua altura.</h2>
        </div>
        <div className="closing-cta__action">
          <p>Comece com uma conversa sobre o que você já tem, o que precisa e onde quer chegar.</p>
          <Link className="button button--light" to="/contato">
            Iniciar um projeto <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
