import { resolveImageUrl } from "../../utils/image-assets";
import ContentCard from "../../components/project/ContentCard";
import ContentList from "../../components/project/ContentList";
import { swatchTextColor } from "../../utils/color";
import Section from "../../components/project/ProjectSection";
import { projectThumbnails } from "../../data/project-thumbnails";
import "../project-columns.css";
import ProjectLayout from "../../components/project/ProjectLayout";
import { useRef } from "react";
import { Link } from "react-router-dom";
import useProjectReveal from "../../hooks/useProjectReveal";
import content from "./cms-content.json";
import SurveyChart from "./SurveyChart";
import VisualDesignGallery from "./VisualDesignGallery";
import "./cms.css";
import "../project-layout.css";

const images = import.meta.glob("../../assets/images/cms/mama/**/*.{png,webp}", {
  eager: true,
  query: "?url&no-inline",
  import: "default",
});
const imageUrl = (name) => resolveImageUrl(images, `../../assets/images/cms/mama/${name}`);

function ProjectImage({ name, alt, eager = false, className }) {
  // Image dimensions reserve space, but missing metadata must not crash the page.
  const { width, height } = content.assets?.[name] ?? {};
  return (
    <img
      className={className}
      src={imageUrl(name)}
      alt={alt}
      width={width}
      height={height}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
    />
  );
}

function ImageBoard({ name, alt, dark = false }) {
  return (
    <div className={`section-image${dark ? " image-board-dark" : ""}`} data-reveal="up">
      <ProjectImage name={name} alt={alt} />
    </div>
  );
}

export default function Cms() {
  const pageRef = useRef(null);
  useProjectReveal(pageRef, { scroller: "page", resetScroll: true });

  const summary = (
    <>
      <section className="project-hero" aria-labelledby="cms-title">
        <h1 id="cms-title" className="project-heading" data-reveal="intro">Courses Management App</h1>
        <div className="project-meta" data-reveal="intro">
          <span className="project-tag">Product Designer</span>
        </div>
      </section>
      <section className="hero-image-section" data-reveal="intro">
        <div className="section-image">
          <img src={projectThumbnails["/cms"]} alt="Project thumbnail" fetchPriority="high" />
        </div>
      </section>
    </>
  );

  return (
    <ProjectLayout pageRef={pageRef} project="cms" summary={summary}>
      <Section id="cms-overview" title="About Project" description={content.overview} />
      <Section id="cms-goals" title="Project Goal" description="Help students manage their learning journey, stay informed about their classes, and take control of their study time.">
        <div className="content-grid" data-reveal-group>
          {content.goals.map((goal) => <ContentCard key={goal.title} {...goal} />)}
        </div>
      </Section>
      <Section id="cms-timeline" title="Project Timeline" description={content.timeline.description}>
        <ImageBoard name={content.timeline.image} alt="MAMA timeline from research through UX, wireframing, UI, interaction design and testing" />
      </Section>
      <Section id="cms-users" title="Target Users">
        <div className="timeline-content-grid" data-reveal-group>
          {content.users.map(({ title, paragraphs = [], items = [] }) => <ContentCard key={title} title={title} items={[...paragraphs, ...items]} />)}
        </div>
      </Section>
      <Section id="cms-research" title="UX Research" description={content.research.description}>
        <h3 className="subsection-title" data-reveal="up">Problem Finding &amp; Solution</h3>
        <div className="content-grid" data-reveal-group>
          {content.research.cards.map((card) => <ContentCard key={card.title} {...card} />)}
        </div>
      </Section>
      <Section id="cms-interviews" title="Interview Questions" description={content.interviews.description}>
        <div className="content-grid interview-grid" data-reveal-group>
          {content.interviews.groups.map((group) => <ContentCard key={group.title} {...group} />)}
        </div>
      </Section>
      <Section id="cms-survey" title="Survey & Results" description={content.surveys.description}>
        <div className="content-grid" data-reveal-group>
          {content.surveys.cards.map((card) => (
            <ContentCard key={card.title} title={card.title}>
              <SurveyChart title={card.title} answers={card.answers} />
              <ul className="survey-legend">
                {card.answers.map((answer) => (
                  <li key={answer.label}>
                    <span className="legend-dot" style={{ backgroundColor: answer.color }} aria-hidden="true" />
                    {answer.label}
                  </li>
                ))}
              </ul>
            </ContentCard>
          ))}
        </div>
      </Section>
      <Section id="cms-persona" title="User Persona">
        <div className="content-card persona-layout" data-reveal-group>
          <div className="persona-summary" data-reveal="up">
            <ProjectImage name={content.persona.image} alt="Minh Tri, the student persona" className="persona-avatar" />
            <div className="persona-info">
              <h4>{content.persona.name}</h4>
              <dl className="persona-details">
                {content.persona.details.map(([label, value]) => (
                  <div key={label}><dt>{label.replace(/:$/, "")}:</dt><dd>{value}</dd></div>
                ))}
              </dl>
            </div>
          </div>
          <div className="persona-content" data-reveal-group>
            {content.persona.sections.map((section) => (
              <div
                className={`persona-block${["Good", "Goals", "Frustration"].includes(section.title) ? " persona-block-half" : ""}`}
                key={section.title}
                data-reveal="up"
              >
                <h4>{section.title === "Good" ? "Goals" : section.title}</h4>
                {section.paragraphs?.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
                <ContentList items={section.items} />
              </div>
            ))}
          </div>
        </div>
      </Section>
      <Section id="cms-business" title="Business Value" description={content.business.description}>
        <div className="content-grid" data-reveal-group>
          {content.business.cards.map((card) => (
            <ContentCard key={card.title} title={card.title}>
              <dl className="business-details">
                {card.rows.map((row, index) => (
                  <div key={index}>
                    <dt>{row.label.replace(/:$/, "")}</dt>
                    <dd>{row.paragraphs.map((paragraph, i) => <p key={i}>{paragraph}</p>)}</dd>
                  </div>
                ))}
              </dl>
            </ContentCard>
          ))}
        </div>
      </Section>
      <Section id="cms-architecture" title="Information Architecture">
        <ImageBoard name={content.architecture} alt="MAMA information architecture: courses, test results, notifications and profile" />
      </Section>
      <Section id="cms-flow" title="User Flow" description={content.flow.description}>
        <ImageBoard name={content.flow.image} alt="MAMA user flow through the application" />
      </Section>
      <Section id="cms-style" title="Typography & Colors">
        <div className="section-image-typo" data-reveal="up">
          <ProjectImage name={content.typography.image} alt="Montserrat typography specimen" />
        </div>
        <div className="typo-colors-container" data-reveal-group>
          <div className="font-info-block" data-reveal="up">
            <h4 className="font-name">{content.typography.name}</h4>
            <p className="font-weights">{content.typography.weights.join(", ")}</p>
          </div>
        {content.colors.filter((group) => !["Text color", "Custom color"].includes(group.title)).map((group) => (
          <div className="palette-section" key={group.title}>
            <h4 className="palette-title" data-reveal="up">{group.title}</h4>
            <div className="color-palette-grid" data-reveal-group>
              {group.colors.map((color) => (
                <article
                  className="color-card"
                  key={color.hex}
                  data-reveal="up"
                  style={{
                    backgroundColor: color.hex,
                    backgroundImage: color.gradient ? `linear-gradient(to bottom, ${color.hex}, ${color.gradient.end})` : undefined,
                    color: swatchTextColor(color.gradient?.end ?? color.hex),
                  }}
                >
                  <span className="color-name">{color.name}</span>
                  <span className="color-hex">{color.hex}</span>
                </article>
              ))}
            </div>
          </div>
        ))}
        </div>
      </Section>
      <Section id="cms-wireframes" title="Wireframe" description={content.wireframes.description}>
        <div className="wireframe-mockup" data-reveal="up">
          <ProjectImage name={content.wireframes.image} alt="MAMA wireframe mockup showing login, courses, lessons, scheduling and test results" />
        </div>
      </Section>
      <Section id="cms-visual" title="Visual Design" description={content.visual.description}>
        <div className="project-gallery" data-reveal="fade">
          <VisualDesignGallery groups={content.visual.groups} imageUrl={imageUrl} assets={content.assets} />
        </div>
      </Section>
      <Link className="next-project-section" to="/laclocvang" data-reveal="fade">
        <div className="next-project-info">
          <span className="next-project-label">Up next</span>
          <h2 className="next-project-title">Lac Loc Vang Campaign</h2>
          <p className="next-project-description">A festive digital campaign designed to increase participation and customer engagement.</p>
        </div>
        <span className="next-project-arrow" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
          </svg>
        </span>
      </Link>
    </ProjectLayout>
  );
}
