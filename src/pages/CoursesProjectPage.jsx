import { useRef } from 'react'
import SiteHeader from '../components/SiteHeader.jsx'
import InformationArchitecture from '../components/InformationArchitecture.jsx'
import SiteFooter from '../components/SiteFooter.jsx'
import BackToTopButton from '../components/BackToTopButton.jsx'
import { useProjectEffects } from '../hooks/useProjectEffects.js'
import Section from '../components/ProjectSection.jsx'
import Timeline from '../components/ProjectTimeline.jsx'
import ProjectHoverLink from '../components/ProjectHoverLink.jsx'
import content from '../data/coursesProject.json'
import '../styles/courses-project.css'

const imageRoot = '/images/projects/cms/'

function ContentList({ items }) {
  return items?.length ? <ul>{items.map((item, index) => <li key={index}>{item}</li>)}</ul> : null
}

function ContentCard({ title, paragraphs, items, children }) {
  return <article className="cms-original-card"><h3>{title}</h3>
    {paragraphs?.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
    <ContentList items={items} />{children}
  </article>
}

function Arrow({ back = false }) {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d={back ? 'M19 12H5m6-6-6 6 6 6' : 'M5 19 19 5M5 5h14v14'} /></svg>
}

function ProjectImage({ file, alt, board = false }) {
    const src = imageRoot + file.split('/').map(encodeURIComponent).join('/')
    const dimensions = content.assets[file] || {}
    return <figure className={`cms-project-image${board ? ' cms-image-board' : ''}`}>
      <img src={src} alt={alt} width={dimensions.width} height={dimensions.height} loading="lazy" decoding="async" />
    </figure>
  }


export default function CoursesProjectPage() {
  const root = useRef(null)

  useProjectEffects(root)

  return (
    <div id="top" ref={root} className="page cms-detail">
      <SiteHeader homePath="/en" showLinks={false} />
      <div data-grain-animate="true" className="grain" aria-hidden="true" />
      <main id="cms-main" data-theme-section="light">
        <header className="cms-hero container">
          <ProjectHoverLink className="cms-back" href="/en#services" label="Career Journey" before={<Arrow back />} />
          <h1>Courses Management App</h1>
          <div className="cms-hero-bottom">
            <dl>
              <div><dt>Role</dt><dd>{content.role}</dd></div>
              <div><dt>Year</dt><dd>{content.year}</dd></div>
            </dl>
          </div>
        </header>


        <Section id="cms-overview" title="About Project">
          <div className="cms-overview-grid">
            <div className="cms-overview-description">
              {(Array.isArray(content.overview) ? content.overview : [content.overview]).map((paragraph, index) => <p key={index}>{paragraph}</p>)}
            </div>
            <img className="cms-overview-banner" src="/images/projects/cms/cover.webp" alt="Courses Management App project overview" loading="lazy" decoding="async" />
          </div>
        </Section>
        <Section id="cms-goals" title="Project Goal">
          <div className="cms-original-cards">{content.goals.map(goal => <ContentCard key={goal.title} {...goal} />)}</div>
        </Section>
        <Section id="cms-timeline" title="Project Timeline" description={content.timeline.description}>
          <Timeline node={{
            periods: content.timeline.months,
            phases: content.timeline.phases.filter(phase => !phase.milestone).map((phase, index) => ({
              label: phase.label,
              durationLabel: phase.weekLabel,
              start: index === 0 ? 0 : 25,
              width: index === 0 ? 25 : 75,
            })),
            release: content.timeline.phases.some(phase => phase.milestone),
          }} />
        </Section>
        <Section id="cms-users" title="Target Users">
          <div className="cms-original-cards">{content.users.map(({ title, paragraphs = [], items = [] }) => <ContentCard key={title} title={title} items={[...paragraphs, ...items]} />)}</div>
        </Section>
        <Section id="cms-research" title="UX Research" description={content.research.description}>
          <div className="cms-original-cards">{content.research.cards.map(card => <ContentCard key={card.title} {...card} />)}</div>
        </Section>
        <Section id="cms-interviews" title="Interview Questions" description={content.interviews.description}>
          <div className="cms-original-cards">{content.interviews.groups.map(group => <ContentCard key={group.title} {...group} />)}</div>
        </Section>
        <Section id="cms-survey" title="Survey & Results" description={content.surveys.description}>
          <div className="cms-original-cards">{content.surveys.cards.map(card => <ContentCard key={card.title} title={card.title}>
            <div className="cms-original-survey">{card.answers.map(answer => <div key={answer.label}>
              <span>{answer.label}</span><div className="cms-bar-track"><span style={{ width: `${answer.value}%` }} /></div>
            </div>)}</div>
          </ContentCard>)}</div>
        </Section>
        <Section id="cms-persona" title="User Persona">
          <div className="cms-persona-grid">
            <div className="cms-persona-column">
              <div className="cms-original-persona">
                <ProjectImage file={content.persona.image} alt="Minh Tri, the student persona" />
                <div><h3>{content.persona.name}</h3><dl>{content.persona.details.map(([label, value]) => <div key={label}><dt>{label.replace(/:$/, '')}:</dt><dd>{value}</dd></div>)}</dl></div>
              </div>
              {content.persona.sections.filter(section => ['About him', 'Hobbies', 'Technology'].includes(section.title)).map(section => <ContentCard key={section.title} {...section} />)}
            </div>
            <div className="cms-persona-column">
              {content.persona.sections.filter(section => !['About him', 'Hobbies', 'Technology'].includes(section.title)).map(section => <ContentCard key={section.title} {...section} title={section.title === 'Good' ? 'Goals' : section.title} />)}
            </div>
          </div>
        </Section>
        <Section id="cms-business" title="Business Value" description={content.business.description}>
          <div className="cms-business-mobile">
            {content.business.cards.map(card => <article key={card.title}>
              <h3>{card.title}</h3>
              <dl>{card.rows.map((row, index) => <div key={index}>
                <dt>{row.label}</dt>
                <dd>{row.paragraphs.map((paragraph, i) => <p key={i}>{paragraph}</p>)}</dd>
              </div>)}</dl>
            </article>)}
          </div>
          <div className="cms-business-table-scroll" role="region" aria-labelledby="cms-business-title" tabIndex={0}>
            <table className="cms-business-table" aria-labelledby="cms-business-title">
              <thead><tr>
                <td />
                {content.business.cards.map(card => <th key={card.title} scope="col">{card.title}</th>)}
              </tr></thead>
              <tbody>{content.business.cards[0].rows.map((row, rowIndex) => <tr key={rowIndex}>
                <th scope="row">{row.label}</th>
                {content.business.cards.map(card => <td key={card.title}>
                  {card.rows[rowIndex].paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
                </td>)}
              </tr>)}</tbody>
            </table>
          </div>
        </Section>
        <Section id="cms-architecture" title="Information Architecture">
          <InformationArchitecture />
        </Section>
        <Section id="cms-flow" title="User Flow" description={content.flow.description}>
          <ProjectImage file={content.flow.image} alt="MAMA user flow through the application" board />
        </Section>
        <Section id="cms-style" title="Typography & Colors">
          <div className="cms-style-columns">
            <div className="cms-style-typography">
              <span className="cms-style-eyebrow">Sans-serif</span>
              <h3 className="cms-type-name">{content.typography.name}</h3>
              <div className="cms-type-weights">{content.typography.weights.map((weight, index) => <div key={weight}>
                <span>{weight}</span><span style={{ fontWeight: [400, 500, 600, 700][index] }}>AaBbCc <small>{[400, 500, 600, 700][index]}</small></span>
              </div>)}</div>
            </div>
            <div className="cms-style-colors">
              <span className="cms-style-eyebrow">Color palette</span>
              {content.colors.filter(group => ['Primary colors', 'Secondary colors', 'Tertiary color'].includes(group.title)).map(group => <div key={group.title} className={`cms-style-palette-group${group.title === 'Primary colors' ? ' is-primary' : ''}`}><h3>{group.title}</h3>
                <div className="cms-style-swatches">{group.colors.filter(color => color.hex === ({ 'Primary colors': '#0F8A3A', 'Secondary colors': '#345830', 'Tertiary color': '#1B4079' }[group.title])).map(color => <div key={color.hex} className="cms-style-swatch">
                  <div className="cms-style-color-field" style={{ background: color.hex }} />
                  <div className="cms-style-color-meta"><span>{color.name}</span><span>{color.hex}</span></div>
                </div>)}</div>
              </div>)}
            </div>
          </div>
        </Section>
        <Section id="cms-visual" title="Visual Design" description={content.visual.description}>
          <div className="cms-original-gallery">{content.visual.groups.filter(group => group.title !== 'Other Screens').map(group => <article key={group.title}>
            <div className="cms-gallery-description">
              <h3>{group.title}</h3>
              {group.paragraphs.filter(Boolean).map((paragraph, index) => <p key={index}>{paragraph}</p>)}
            </div>
            <div className="cms-phone-gallery">{group.images.map((file, index) => <ProjectImage key={file} file={file} alt={`${group.title}, screen ${index + 1}`} />)}</div>
          </article>)}</div>
        </Section>
      </main>
      <SiteFooter homePath="/en" dark />
      <BackToTopButton />

    </div>
  )
}
