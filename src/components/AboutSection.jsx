import ExpertiseContent from './ExpertiseContent.jsx'
import { careerJourney } from '../data/careerJourney.js'
import { showCareerJourney } from '../data/siteFeatures.js'

const careerDetails = [
  {
    company: 'Nobiware',
    role: 'Product Designer',
    logo: 'nobiware.png',
    paragraphs: [
      'Nobiware develops healthcare software that helps clinics manage daily operations, supports doctors in clinical decision-making, and enables patients to access their medical records through an app.',
      'I work directly with doctors and clinic staff to understand their workflows, define product features, and design user experiences. I also manage project timelines and collaborate with developers to deliver and refine the products based on feedback.',
    ],
  },
  {
    company: 'Medigo',
    workCompany: 'Medigo Software',
    role: 'Product Designer',
    logo: 'medigo.png',
    paragraphs: [
      'Medigo is an online pharmacy platform that helps users order medication from nearby pharmacies 24/7. The app also offers remote health consultations with doctors.',
      'I analyze usage data to understand user behavior, identify opportunities for improvement, and propose solutions that support business goals. My responsibilities include designing interfaces, collaborating with developers, reviewing completed features, and monitoring their performance after launch.',
    ],
  },
  {
    company: 'Antoree',
    role: 'Product Designer',
    logo: 'antoree.png',
    paragraphs: [
      'Antoree is an online English learning platform available on web and mobile, connecting students with teachers from countries including the US, the UK, the Philippines, Iran, and Malaysia.',
      'I gather requirements from the business team and interview students to understand their learning needs and challenges. I then consolidate stakeholder requests, manage the product backlog, prioritize features, design interfaces, and track results after launch.',
    ],
  },
  {
    company: 'Alta Media',
    role: 'UI/UX Designer',
    logo: 'alta.png',
    paragraphs: [
      'Alta Media is an outsourcing company providing technology and communications solutions for businesses. During my time there, I worked on projects for brands including Pepsi, Nutifood, MobiFone, and Vĩnh Tường.',
      'I translated requirements from Product Managers into content structures and user flows, then created interactive prototypes and detailed interface designs for development handoff.',
    ],
  },
]

export default function AboutSection() {
  return (
    <section id="projects" data-theme-section="light" className="work_wrap">
      <div className="container">
        <div className="label">About Me</div>
        <div className="divider_wrap">
          <div className="work_divider"></div>
        </div>
      </div>
      <div className="container about-grid">
        <div className="about-image">
          <img src="/images/about/avatar.webp" alt="Khoa Pham" loading="lazy" />
        </div>
        <div className="about-info">
          <h2>Info</h2>
          <p>I’m Khoa Pham, a Product Designer based in Ho Chi Minh City, with nearly six years of experience building digital products at startups and agencies.</p>
          <p>My work spans user research, requirements clarification, and product scoping through to UX/UI design and design systems. I connect user needs with business goals, set priorities, and collaborate with development teams to bring solutions to life.</p>
          <p>Currently, I focus on healthcare software, turning complex workflows into clear, easy-to-use experiences. After launch, I continue to gather feedback and review usage data to evaluate outcomes and guide product improvements.</p>
          <p>Curiosity drives me to understand why problems happen and what can be improved. I bring that mindset to my work by listening, asking questions, and making decisions informed by what I learn in practice.</p>
        </div>
      </div>

      <ExpertiseContent />

          {showCareerJourney && <section className="container career-journey" aria-labelledby="career-journey-heading">
            <h2 id="career-journey-heading">Career Journey</h2>
            <div className="career-journey-grid">
            {careerDetails.map(item => {
              const job = careerJourney.find(job => job.company === (item.workCompany || item.company))
              return (
                <article className="career-item" key={item.company}>
                  <header className="career-item-header">
                    <img className="career-logo" src={`/images/logos/${item.logo}`} alt={`${item.company} logo`} loading="lazy" />
                    <div className="career-company">
                      <h3>{item.company}</h3>
                      <span>{item.role}</span>
                    </div>
                    <span className="career-period">{job.from} – {job.to}</span>
                  </header>
                  {item.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
                </article>
              )
            })}
            </div>
          </section>}

      <div aria-hidden="true" data-shutter-direction="wave" data-rows-mobile="6" data-shutter-scroll-transition="" data-rows="16" data-rows-tablet="10" className="shutter-scroll-transition"></div>
    </section>
  )
}
