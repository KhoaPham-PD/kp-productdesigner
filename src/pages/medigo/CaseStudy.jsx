import "../project-columns.css";
import { projectThumbnails } from "../../data/project-thumbnails";
import { useRef } from "react";
import ProjectLayout from "../../components/project/ProjectLayout";
import useProjectReveal from "../../hooks/useProjectReveal";
import "../project-layout.css";
import "./case-study.css";

export default function CaseStudy({ slug, title, thumbnail = projectThumbnails[`/${slug}`] ?? projectThumbnails['/medigo'], children }) {
  const pageRef = useRef(null);
  useProjectReveal(pageRef, { scroller: "page", resetScroll: true });

  const summary = (
    <>
      <section className="project-hero" aria-labelledby={`${slug}-title`}>
        <h1 className="project-heading" id={`${slug}-title`} data-reveal="intro">{title}</h1>
        <div className="project-meta" data-reveal="intro">
          <span className="project-tag">UX/UI Designer</span>
        </div>
      </section>
      <section className="hero-image-section" data-reveal="intro">
        <div className="section-image"><img src={thumbnail} alt={title} fetchPriority="high" /></div>
      </section>
    </>
  );

  return (
    <ProjectLayout pageRef={pageRef} project={slug} className="medigo-case-study" summary={summary}>
      {children}
    </ProjectLayout>
  );
}
