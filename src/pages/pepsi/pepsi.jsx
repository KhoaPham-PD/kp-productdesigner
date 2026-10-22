import { resolveImageUrl } from "../../utils/image-assets";
import { swatchTextColor } from "../../utils/color";
import Section from "../../components/project/ProjectSection";
import { projectThumbnails } from "../../data/project-thumbnails";
import "../project-columns.css";
import ProjectLayout from "../../components/project/ProjectLayout";
import { useRef } from "react";
import { Link } from "react-router-dom";
import useProjectReveal from "../../hooks/useProjectReveal";
import "../project-layout.css";
import "./pepsi.css";
import project from "./pepsi-content.json";

const artwork = import.meta.glob("../../assets/images/pepsi/**/*.{png,webp}", {
  eager: true,
  query: "?url",
  import: "default",
});

function ProjectImage({ asset, alt, eager = false }) {
  return <img src={resolveImageUrl(artwork, `../../assets/images/${asset.path}`)} alt={alt}
    width={asset.width} height={asset.height} loading={eager ? "eager" : "lazy"}
    decoding="async" />;
}

function ImageGrid({ images, title, screens = false }) {
  return <div className={`pepsi-image-grid${screens ? " pepsi-screens" : ""}`} data-reveal-group>
    {images.map((asset, index) => <figure key={asset.path} data-reveal="up">
      <ProjectImage asset={asset} alt={`${title} — ${index + 1}`} />
    </figure>)}
  </div>;
}

function Palette({ colors }) {
  return <div className="color-palette-grid" data-reveal-group>
    {colors.map((color) => <article className="color-card" key={color.value} data-reveal="up"
      style={{
        backgroundColor: color.value,
        backgroundImage: color.gradient ? `linear-gradient(to bottom, ${color.value}, ${color.gradient.end})` : undefined,
        color: swatchTextColor(color.gradient?.end ?? color.value),
      }}>
      <span className="color-name">{color.name}</span>
      <span className="color-hex">{color.value.toUpperCase()}</span>
    </article>)}
  </div>;
}

export default function Pepsi() {
  const pageRef = useRef(null);
  useProjectReveal(pageRef, { scroller: "page", resetScroll: true });

  const summary = (
    <>
      <section className="project-hero">
        <h1 className="project-heading" data-reveal="intro">{project.title}</h1>
        <div className="project-meta" data-reveal="intro">
          <span className="project-tag">UX/UI Designer</span>
        </div>
      </section>
      <section className="hero-image-section" data-reveal="intro">
        <div className="section-image"><img src={projectThumbnails["/pepsi"]} alt="Project thumbnail" fetchPriority="high" /></div>
      </section>
    </>
  );

  return (
    <ProjectLayout pageRef={pageRef} project={project.slug} className="pepsi-project" summary={summary}>
      <Section title="About Project" description={project.overview} />
      <Section title="Project Goal">
        <ul className="pepsi-goals" data-reveal-group>
          {project.goals.map((goal) => <li key={goal.title} data-reveal="up">
            <h4>{goal.title}</h4>
            <p className="section-content">{goal.text}</p>
          </li>)}
        </ul>
      </Section>
      <Section title="Timeline" description="The estimated project timeline was one month, covering the steps from initial design through deployment to users.">
        <div className="section-image" data-reveal="up"><ProjectImage asset={project.timeline} alt={`${project.title} project timeline`} /></div>
      </Section>
      <Section title="User Flow" description={project.flowText}>
        <div className="section-image" data-reveal="up"><ProjectImage asset={project.flow} alt={`${project.title} user flow`} /></div>
      </Section>
      <Section title="Typography & Colors" description={project.fontDescription}>
        <div className="pepsi-style-guide">
          <div className="pepsi-typography-image" data-reveal="up">
            <ProjectImage asset={{ path: "pepsi/typo.png", width: 2560, height: 476 }}
              alt="Pepsi Montserrat typography specimen" />
          </div>
          <div className="typo-colors-container" data-reveal-group>
            <div className="font-info-block" data-reveal="up">
              <h4 className="font-name">{project.font}</h4>
              <p className="font-weights">Regular, Medium, Semibold, Bold</p>
            </div>
            <Palette colors={project.colors} />
          </div>
        </div>
      </Section>
      <Section title="Components">
        <div className="pepsi-groups">
          {project.components.map((group) => <div className="pepsi-subsection" key={group.title}>
            <h3 data-reveal="up">{group.title}</h3>
            {group.description && <p className="section-content" data-reveal="up">{group.description}</p>}
            <ImageGrid images={group.images} title={group.title} />
          </div>)}
        </div>
      </Section>
      {project.wireframes && <Section title="Wireframe" description={project.wireframeText}>
        <div className="pepsi-groups pepsi-wireframes">
          {project.wireframes.map((group) => <div className="pepsi-subsection" key={group.title}>
            <h3 data-reveal="up">{group.title}</h3>
            <ImageGrid images={group.images} title={`${group.title} wireframe`} screens />
          </div>)}
        </div>
      </Section>}
      <Section title="Visual Design" description="A selection of the final interface screens designed for the campaign.">
        <ImageGrid images={project.visuals} title={`${project.title} final screen`} screens />
      </Section>
      <Link className="next-project-section" to={project.next.path} data-reveal="fade">
        <div className="next-project-info">
          <h3 className="next-project-label">Up next</h3>
          <h2 className="next-project-title">{project.next.title}</h2>
          <span className="next-project-description">{project.next.description}</span>
        </div>
        <div className="next-project-arrow" aria-hidden="true">
          <svg fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
          </svg>
        </div>
      </Link>
    </ProjectLayout>
  );
}
