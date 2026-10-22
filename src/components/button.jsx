import { useNavigate } from 'react-router-dom';
import './button.css';

export default function Button({ to = '/', label = 'Back' }) {
  const navigate = useNavigate();

  return (
    <button className="project-back-button" type="button" aria-label={`Back${label !== 'Back' ? ` to ${label}` : ''}`} onClick={() => navigate(to)}>
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M19 12H5m7 7-7-7 7-7" />
      </svg>
      <span className="floating-nav-label">Back</span>
    </button>
  );
}
