export default function CareerProjectCard({ project }) {
  return (
    <li>
      <a className="portfolio-job-project-link" href={project.href}>
        <span className="portfolio-project portfolio-job-project" aria-hidden="true" style={{ '--project-image': `url("${project.image}")` }} />
        <div className="portfolio-project-title"><h3>{project.title}</h3></div>
      </a>
    </li>
  )
}
