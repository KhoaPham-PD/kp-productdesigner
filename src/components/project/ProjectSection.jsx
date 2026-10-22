export default function ProjectSection({ id, title, description, children }) {
  const paragraphs = Array.isArray(description) ? description : [description];

  return (
    <section className="project-section" aria-labelledby={id} aria-label={id ? undefined : title}>
      <div className="content-section" data-reveal-group>
        <h2 id={id} className="section-title" data-reveal="up">{title}</h2>
        {description && (
          <div className="content-wrapper" data-reveal="up">
            {paragraphs.map((paragraph) => (
              <p className="section-content" key={paragraph}>{paragraph}</p>
            ))}
          </div>
        )}
      </div>
      {children}
    </section>
  );
}
