export default function ProjectSection({ id, title, description, children, dark = false, wipe }) {
  const paragraphs = Array.isArray(description) ? description : [description]
  return <section id={id} className={`section cms-original-section${dark ? ' cms-takeaways' : ''}${wipe ? ' project-wipe-section' : ''}`} data-project-wipe={wipe || undefined} aria-labelledby={`${id}-title`}>
    <div className="container cms-section">
      <div className="section-title-wrapper">
        <div className="divider-wrapper">
          <h2 id={`${id}-title`} className={dark ? 'label light' : 'label'}>{title}</h2>
          {description && <div className="cms-section-description">
            {paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          </div>}
        </div>
      </div>
      <div className="projects-wrapper cms-section-body cms-original-body">{children}</div>
    </div>
  </section>
}
