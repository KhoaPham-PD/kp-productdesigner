export default function ProjectHoverLink({ href, label, className = '', before, after }) {
  return <a href={href} className={className} data-nav-hover="">
    {before && <span aria-hidden="true">{before}</span>}
    <span className="project-hover-text">
      <span data-split-hover="out">{label}</span>
      <span data-split-hover="in" aria-hidden="true">{label}</span>
    </span>
    {after && <span className="project-hover-suffix">{after}</span>}
  </a>
}
