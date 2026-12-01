import { useRef } from 'react'
import SiteHeader from '../components/SiteHeader.jsx'
import SiteFooter from '../components/SiteFooter.jsx'
import BackToTopButton from '../components/BackToTopButton.jsx'
import Section from '../components/ProjectSection.jsx'
import Timeline from '../components/ProjectTimeline.jsx'
import ProjectHoverLink from '../components/ProjectHoverLink.jsx'
import { useProjectEffects } from '../hooks/useProjectEffects.js'
import '../styles/courses-project.css'
import '../styles/project-details.css'

function Chart({ node }) {
  const max = Math.max(...node.data.flatMap(row => node.series.map(series => row[series.key] || 0)))
  return <figure className="project-data-chart" aria-label={node.title}>
    <figcaption>{node.title}</figcaption>
    <div className="project-chart-legend">{node.series.map((series, index) => <span key={series.key}><i className={`project-series-${index}`} />{series.label}</span>)}</div>
    {node.data.map(row => <div className="project-chart-row" key={row.month}>
      <strong>{row.month}</strong>
      <div>{node.series.map((series, index) => <div className="project-chart-value" key={series.key}>
        <div className="cms-bar-track"><span className={`project-chart-bar project-series-${index}`} style={{ width: `${row[series.key] / max * 100}%` }} /></div><span aria-label={`${series.label}: ${row[series.key]}`}>{row[series.key]}</span>
      </div>)}</div>
    </div>)}
  </figure>
}

function Palette({ colors }) {
  return <div className="project-palette">{colors.map((color, index) => <div key={`${color.name}-${index}`}>
    <div className="cms-style-color-field" style={{ background: color.background || color.value || color.hex, border: '1px solid #06051015' }} />
    <div className="cms-style-color-meta"><span>{color.name}</span><span>{color.value || color.hex}</span></div>
  </div>)}</div>
}

function StyleGuide({ node }) {
  const numericWeights = { Light: 300, Book: 300, Regular: 400, Medium: 500, Semibold: 600, Bold: 700, Black: 900 }
  const typeface = { Montserrat: "'CMS Montserrat', sans-serif", Nunito: "'Project Nunito', sans-serif", 'SVN-Gotham': "'SVN-Gotham', 'Gotham', sans-serif" }[node.font] || 'sans-serif'
  return <div className="cms-style-columns project-style-columns">
    <div className="cms-style-typography project-live-type" style={{ '--project-typeface': typeface }}>
      <span className="cms-style-eyebrow">Sans-serif</span>
      <h3 className="cms-type-name">{node.font}</h3>
      <div className="cms-type-weights">{node.weights.map(weight => <div key={weight}>
        <span>{weight}</span><span style={{ fontWeight: numericWeights[weight] }}>AaBbCc <small>{numericWeights[weight]}</small></span>
      </div>)}</div>
    </div>
    <div className="project-style-colors"><span className="cms-style-eyebrow">Color palette</span><Palette colors={node.colors} />
      {node.gradients?.length > 0 && <>{node.showGradientTitle !== false && <h3>Brand Gradients</h3>}<Palette colors={node.gradients} /></>}
    </div>
  </div>
}

function Blocks({ nodes }) {
  function render(node, index = 0) {
    if (node == null || typeof node === 'boolean') return null
    if (typeof node !== 'object') return node
    if (Array.isArray(node)) return node.map(render)
    const children = () => render(node.children)
    switch (node.type) {
      case 'imageCrop': return <figure key={index} className="cms-project-image project-detail-image">
        <svg viewBox={node.viewBox} role="img" aria-label={node.alt} overflow="hidden">
          <image href={node.src} width={node.width} height={node.height} />
        </svg>
      </figure>
      case 'image': return <figure key={index} className="cms-project-image project-detail-image">
        <img src={node.src} alt={node.alt} width={node.width} height={node.height} loading="lazy" decoding="async" />
      </figure>
      case 'paragraph': return <p key={index}>{children()}</p>
      case 'heading': return <h3 key={index}>{children()}</h3>
      case 'strong': return <strong key={index}>{children()}</strong>
      case 'em': return <em key={index}>{children()}</em>
      case 'span': return <span key={index}>{children()}</span>
      case 'br': return <br key={index} />
      case 'link': return <a key={index} href={node.href}>{children()}</a>
      case 'list': return <ul key={index}>{children()}</ul>
      case 'orderedList': return <ol key={index}>{children()}</ol>
      case 'listItem': return <li key={index}>{children()}</li>
      case 'columns': return <div key={index} className="project-content-columns">{children()}</div>
      case 'split': return <div key={index} className="project-content-split">{children()}</div>
      case 'cards': return <div key={index} className="cms-original-cards project-content-cards">{children()}</div>
      case 'card': return <article key={index} className="cms-original-card"><h3>{node.title}</h3>{node.paragraphs.map((paragraph, i) => <p key={i}>{paragraph}</p>)}{node.items.length > 0 && <ul>{node.items.map((item, i) => <li key={i}>{item}</li>)}</ul>}</article>
      case 'cardGroup': return <article key={index} className="cms-original-card">{children()}</article>
      case 'gallery': return <div key={index} className={`project-detail-gallery${node.screens ? ' project-detail-gallery--screens' : ''}`}>{children()}</div>
      case 'subsection': return <div key={index} className="project-detail-subsection">{children()}</div>
      case 'timeline': return <Timeline key={index} node={node} />
      case 'chart': return <Chart key={index} node={node} />
      case 'palette': return <Palette key={index} colors={node.colors} />
      case 'styleGuide': return <StyleGuide key={index} node={node} />
      case 'projectLink': return <ProjectHoverLink key={index} className="project-related-link" href={node.href} label={node.title} after={`${node.minutes} min read ↗`} />
      case 'fragment': return <span key={index}>{children()}</span>
      default: return <div key={index} className="project-content-group">{children()}</div>
    }
  }
  return render(nodes)
}

export default function ProjectDetailPage({ project }) {
  const root = useRef(null)
  useProjectEffects(root)
  function flattenGroups(nodes) {
    return nodes.flatMap(node => node?.type === 'group' ? flattenGroups([node.children].flat().filter(Boolean)) : [node])
  }
  function withoutImages(nodes) {
    return nodes.flatMap(node => {
      if (node?.type === 'image') return []
      if (node?.children) return [{ ...node, children: withoutImages([node.children].flat()) }]
      return [node]
    })
  }
  const overviewBlocks = flattenGroups(withoutImages(project.sections[0].blocks))
  const firstDetail = overviewBlocks.findIndex(node => !['paragraph', 'heading'].includes(node?.type))
  const introBlocks = firstDetail < 0 ? overviewBlocks : overviewBlocks.slice(0, firstDetail)
  const remainingBlocks = firstDetail < 0 ? [] : overviewBlocks.slice(firstDetail)

  return <div id="top" ref={root} className="page cms-detail project-detail" data-project={project.slug}>
    <SiteHeader homePath="/en" showLinks={false} />
    <div data-grain-animate="true" className="grain" aria-hidden="true" />
    <main id="cms-main" data-theme-section="light">
      <header className="cms-hero container">
        <ProjectHoverLink className="cms-back" href="/en#services" label="Career Journey" before="←" />
        <h1>{project.title}</h1>
        <div className="cms-hero-bottom"><dl>
          <div><dt>Role</dt><dd>{project.role}</dd></div>
          {project.year && <div><dt>Year</dt><dd>{project.year}</dd></div>}
        </dl></div>
      </header>
      {project.sections.map((section, index) => <Section key={section.id} {...section} description={index === 0 ? undefined : section.description}>
        {index === 0 ? <>
          <div className="cms-overview-grid"><div className="cms-overview-description project-content-group">{[section.description].flat().filter(Boolean).map((paragraph, i) => <p key={i}>{paragraph}</p>)}<Blocks nodes={introBlocks} /></div><img className="cms-overview-banner" src={project.banner} alt={`${project.title} project overview`} loading="eager" decoding="async" /></div>
          <Blocks nodes={remainingBlocks} />
        </> : <>
          {index === 0 && [section.description].flat().filter(Boolean).map((paragraph, i) => <p key={i}>{paragraph}</p>)}
          <Blocks nodes={section.blocks} />
          {index === 0 && <img className="cms-overview-banner" src={project.banner} alt={project.title} loading="eager" decoding="async" />}
        </>}
      </Section>)}
      <nav className="cms-project-end container" aria-label="More projects"><ProjectHoverLink href="/en#services" label="All projects" before="←" />{project.next && <ProjectHoverLink href={`/${project.next.slug}`} label={project.next.title} after="↗" />}</nav>
    </main>
    <SiteFooter homePath="/en" dark />
    <BackToTopButton />

  </div>
}
