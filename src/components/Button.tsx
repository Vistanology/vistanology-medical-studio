import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

type ButtonLinkProps = {
  to: string;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'light';
  className?: string;
  arrow?: boolean;
};

export function ButtonLink({ to, children, variant = 'primary', className = '', arrow = true }: ButtonLinkProps) {
  return (
    <Link className={`button button--${variant} ${className}`} to={to}>
      <span>{children}</span>
      {arrow && <ArrowUpRight size={17} aria-hidden="true" />}
    </Link>
  );
}
