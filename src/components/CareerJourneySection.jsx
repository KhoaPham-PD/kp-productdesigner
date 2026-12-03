import { careerJourney } from '../data/careerJourney.js'
import CareerJob from './career/CareerJob.jsx'

export default function CareerJourneySection() {
  return (
    <section id="career-journey" data-theme-section="dark" className="services_wrap section-dark">
      <div className="container">
        <div className="services_label-wrap">
          <div className="label light">Career Journey</div>
          <div className="divider_wrap">
            <div id="layout-career-divider" className="work_divider light" />
          </div>
        </div>
        <div className="portfolio-jobs">
          {careerJourney.map(job => <CareerJob key={job.company} job={job} />)}
        </div>
      </div>
    </section>
  )
}
