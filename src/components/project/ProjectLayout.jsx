import BackButton from '../button';
import Footer from '../footer';

// Slots preserve each project's summary and content markup, including reveal targets.
export default function ProjectLayout({
  pageRef,
  project,
  className = '',
  layout = 'cms',
  summary,
  children,
}) {
  return (
    <div
      className={`project-page-wrapper${className ? ` ${className}` : ''}`}
      data-project-layout={layout}
      data-project={project}
      ref={pageRef}
    >
      <header className="project-header">
        <BackButton to="/#career-journey" label="Back" />
      </header>
      <main className="project-container project-two-column">
        <div className="project-summary">{summary}</div>
        <div className="project-details">
          {children}
          <Footer />
        </div>
      </main>
    </div>
  );
}
