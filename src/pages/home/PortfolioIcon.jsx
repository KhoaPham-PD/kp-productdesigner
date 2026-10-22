import { ArrowRight, ArrowUpRight, Menu, Minus, X } from 'lucide-react';

const icons = { 'arrow-right': ArrowRight, 'arrow-up-right': ArrowUpRight, menu: Menu, divider: Minus, 'menu-close': X };

export default function PortfolioIcon({ name, className = '' }) {
  const Component = icons[name];
  return Component ? <Component className={`portfolio-icon portfolio-icon--${name} ${className}`} size={24} strokeWidth={1.5} aria-hidden="true" /> : null;
}

