import { medigoCaseStudies as caseStudies } from "../../data/medigo-case-studies";
import { projectThumbnails } from "../../data/project-thumbnails";
import "../project-columns.css";
import ProjectLayout from "../../components/project/ProjectLayout";
import { useRef } from "react";
import CaseStudyLink from "./CaseStudyLink";
import useProjectReveal from "../../hooks/useProjectReveal";
import "./medigo.css";
import "../project-layout.css";

export default function Medigo() {
  const pageRef = useRef(null);
  useProjectReveal(pageRef, { scroller: "page", resetScroll: true });

  const summary = (
    <>
      <section className="project-hero" aria-labelledby="medigo-title">
        <h1 className="project-heading" id="medigo-title" data-reveal="intro">
          Medigo Software
        </h1>
        <div className="project-meta" data-reveal="intro">
          <span className="project-tag" aria-label="Role: UX/UI Designer">Product Designer</span>
        </div>
      </section>

      <section className="hero-image-section" aria-label="Medigo project visual" data-reveal="intro">
        <div className="section-image">
          <img src={projectThumbnails["/medigo"]} alt="Medigo healthcare platform" fetchPriority="high" />
        </div>
      </section>
    </>
  );

  return (
    <ProjectLayout pageRef={pageRef} project="medigo" summary={summary}>
      <section className="project-section" aria-labelledby="medigo-overview">
        <div className="content-section" data-reveal-group>
          <h2 className="section-title" id="medigo-overview" data-reveal="up">Overview</h2>
          <div className="content-wrapper" data-reveal="up">
            <p className="section-content">
              Medigo Software is a healthcare technology company that provides online pharmacy services. The app connects patients with nearby pharmacies, allowing them to order medications and receive home delivery.
            </p>
            <p className="section-content">
              Medigo offers features such as pharmacist consultation, prescription management, and a wide range of medications. The app aims to improve access to healthcare, especially for those who need fast and reliable medication delivery services.
            </p>
          </div>
        </div>
      </section>

      <section className="project-section" aria-labelledby="medigo-case-studies">
        <div className="content-section">
          <h2 className="section-title" id="medigo-case-studies" data-reveal="up">Case Studies</h2>
        </div>
        <ul className="medigo-case-list" data-reveal-group>
          {caseStudies.map(({ id, title, minutes, href }) => (
            <li key={id} data-reveal="up">
              <CaseStudyLink to={href} title={title} minutes={minutes} />
            </li>
          ))}
        </ul>
      </section>
    </ProjectLayout>
  );
}
