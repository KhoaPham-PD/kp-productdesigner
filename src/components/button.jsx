import { ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './button.css';
import { usePageTransition } from './transitions/transition-context';

export default function Button({ to = '/', label = 'Back' }) {
  const navigate = useNavigate();
  const transitionTo = usePageTransition();

  return (
    <button className="project-back-button" type="button" aria-label={`Back${label !== 'Back' ? ` to ${label}` : ''}`} onClick={() => transitionTo ? transitionTo(to, 'back') : navigate(to)}>
      <ChevronLeft size={40} strokeWidth={1.5} aria-hidden="true" />
      <span className="floating-nav-label">Back</span>
    </button>
  );
}
