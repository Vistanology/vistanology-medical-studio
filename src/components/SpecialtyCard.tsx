import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Specialty } from '../data/specialties';

export function SpecialtyCard({ specialty, index }: { specialty: Specialty; index: number }) {
  return (
    <Link
      to={`/demos/${specialty.slug}`}
      className="specialty-card"
      style={{ '--card-accent': specialty.accent } as React.CSSProperties}
    >
      <div className="specialty-card__visual">
        <img src={specialty.photo} alt="" width={800} height={600} loading="lazy" style={{ objectPosition: specialty.photoPosition }} />
        <span className="specialty-card__number">0{index + 1}</span>
        <span className="specialty-card__open"><ArrowUpRight size={20} aria-hidden="true" /></span>
      </div>
      <div className="specialty-card__body">
        <p className="eyebrow">{specialty.brand}</p>
        <h3>{specialty.name}</h3>
        <p>{specialty.tagline}</p>
      </div>
    </Link>
  );
}
