// Keep the same SVG mounted so interrupted toggles continue from the current shape.
export default function MenuToggleIcon({ open }) {
  return <svg className="portfolio-icon portfolio-menu-morph" data-open={open}
    width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
    <path className="menu-morph-top" d="M4 6h16" />
    <path className="menu-morph-middle" d="M4 12h16" />
    <path className="menu-morph-bottom" d="M4 18h16" />
  </svg>;
}
