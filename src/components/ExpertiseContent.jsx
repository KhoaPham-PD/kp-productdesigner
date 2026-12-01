import ExpertiseIcon from './ExpertiseIcon.jsx'
import DeliveryCubeIllustration from './DeliveryCubeIllustration.jsx'
import ScopeCubeIllustration from './ScopeCubeIllustration.jsx'
import DesignLayoutIllustration from './DesignLayoutIllustration.jsx'

const capabilities = [
  { title: 'Research & Problem Definition', subtitle: 'Understand needs before proposing solutions.', content: 'Explore user needs, real-world workflows, and business requirements to identify the problems worth solving and inform product decisions.', icon: 'rings' },
  { title: 'Scope & Prioritization', subtitle: 'Focus on what matters first.', content: 'Translate problems into clear requirements, define MVP scope, and prioritize based on value, available resources, and technical constraints.', icon: 'cube' },
  { title: 'UX & UI Design', subtitle: 'Turn requirements into intuitive experiences.', content: 'Create user flows, wireframes, prototypes, and interfaces for web and mobile. Build design systems that keep products consistent and easier to scale.', icon: 'grid' },
  { title: 'Product Delivery & Improvement', subtitle: 'Stay involved as products reach users.', content: 'Collaborate with developers to clarify requirements, review the user experience before release, and improve the product through user feedback and usage data.', icon: 'layers' },
]

export default function ExpertiseContent() {
  return (
    <div id="expertise" className="container capability-section" role="group" aria-labelledby="capability-heading">
        <h2 id="capability-heading">Expertise</h2>
        <div className="capability-grid">
          {capabilities.map(item => (
            <article className="capability-card" key={item.title}>
              <div className="capability-icon" aria-hidden="true">
                {item.icon === 'layers' ? <DeliveryCubeIllustration /> : item.icon === 'cube' ? <ScopeCubeIllustration /> : item.icon === 'grid' ? <DesignLayoutIllustration /> : <ExpertiseIcon variant={item.icon} />}
              </div>
              <h3>{item.title}</h3>
              <p className="capability-subtitle">{item.subtitle}</p>
              <p className="capability-content">{item.content}</p>
            </article>
          ))}
        </div>
    </div>
  )
}
