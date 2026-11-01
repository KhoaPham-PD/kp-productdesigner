import '../project-columns.css';
import { useRef } from 'react';
import ProjectLayout from '../../components/project/ProjectLayout';
import ProjectSection from '../../components/project/ProjectSection';
import { projectThumbnails } from '../../data/project-thumbnails';
import useProjectScrollReset from '../../hooks/useProjectScrollReset';
import '../project-layout.css';

export default function SolidChart() {
  const pageRef = useRef(null);
  useProjectScrollReset(pageRef, { scroller: 'page' });

  const summary = (
    <>
      <section className="project-hero" aria-labelledby="solidchart-title">
        <h1 className="project-heading" id="solidchart-title" data-reveal="intro">SolidChart - Patient Medical Records Management App</h1>
        <div className="project-meta" data-reveal="intro">
          <span className="project-tag">Product Designer</span>
        </div>
      </section>
      <section className="hero-image-section" data-reveal="intro">
        <div className="section-image">
          <img src={projectThumbnails['/solidchart']} alt="SolidChart project thumbnail" fetchPriority="high" decoding="async" />
        </div>
      </section>
    </>
  );

  return (
    <ProjectLayout pageRef={pageRef} project="solidchart" summary={summary}>
      <ProjectSection id="solidchart-overview" title="Case Study" description="Case study content is coming soon." />
    </ProjectLayout>
  );
}
