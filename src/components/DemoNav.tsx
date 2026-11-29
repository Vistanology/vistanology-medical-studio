import { ArrowUpRight } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { specialties } from '../data/specialties';

export function DemoNav() {
  return (
    <nav className="demo-nav" aria-label="Navegar entre demonstrações">
      <div className="container demo-nav__inner">
        <span className="demo-nav__label">Explorar especialidade</span>
        <div className="demo-nav__links">
          {specialties.map((specialty) => (
            <NavLink key={specialty.slug} to={`/demos/${specialty.slug}`}>
              {specialty.navLabel} <ArrowUpRight size={14} aria-hidden="true" />
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
}
