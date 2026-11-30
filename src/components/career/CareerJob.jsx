import CareerProjectCard from './CareerProjectCard.jsx'

export default function CareerJob({ job }) {
  return (
    <div className="portfolio-job" aria-label={job.company}>
      <div className="portfolio-job-meta">
        <p className="portfolio-dates">
          <span>{job.from}</span>
          <span className="portfolio-date-divider" aria-hidden="true">
            <span className="portfolio-inline-mask">
              <span className="portfolio-inline-line">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-minus portfolio-icon portfolio-icon--divider" aria-hidden="true">
                  <path d="M5 12h14" />
                </svg>
              </span>
            </span>
          </span>
          <span>{job.to}</span>
        </p>
        <p className="portfolio-job-company">{job.company}</p>
      </div>
      <div className="portfolio-job-projects">
        <div className="portfolio-job-projects-inner">
          <ul aria-label={`Projects at ${job.company}`}>
            {job.projects.map(project => <CareerProjectCard key={project.href} project={project} />)}
          </ul>
        </div>
      </div>
    </div>
  )
}
