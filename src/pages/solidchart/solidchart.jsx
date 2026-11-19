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
        <h1 className="project-heading" id="solidchart-title" data-reveal="intro">SolidChart - Connecting Patients with Clinics Before and After Every Visit</h1>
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
      <ProjectSection id="solidchart-overview" title="Project overview">
        <div className="content-wrapper">
          <p className="section-content">SolidChart is a patient app in the United States that connects with the EMR system to bring appointment and health information from clinics directly to patients. The product was developed for a clinic network in New York City with more than <strong>20 locations</strong>, serving over <strong>50,000 patient visits each year</strong>.</p>
          <p className="section-content">The app allows patients to book and track appointments and receive health records, visit summaries, and prescriptions on their phones. Information is saved so patients can review it across visits. The product continues to expand with <strong>telemedicine and RPM device integration</strong>, supporting remote consultations and health monitoring.</p>
        </div>
      </ProjectSection>

      <ProjectSection id="solidchart-challenge" title="Nearly half of all appointments did not take place">
        <div className="content-wrapper">
          <p className="section-content">Before SolidChart, nearly <strong>50% of appointments were canceled or resulted in no-shows</strong>. Some patients provided a reason, while others forgot their appointments or did not attend without notifying the clinic.</p>
          <p className="section-content">Patients also faced difficulties after their visits:</p>
          <ul className="content-list">
            <li>Paper prescriptions and visit summaries were easy to lose.</li>
            <li>Information from previous visits was difficult to keep and review.</li>
            <li>Health measurements were not tracked consistently over time to identify changes.</li>
          </ul>
          <p className="section-content">Needs were gathered directly from providers at the clinics and through requirements from the CEO, defining the challenge: <strong>help patients take a more active role in managing their appointments and health information.</strong></p>
        </div>
      </ProjectSection>

      <ProjectSection id="solidchart-priorities" title="Starting with the most immediate needs">
        <div className="content-wrapper">
          <p className="section-content">The first version focused on three parts of the patient journey:</p>
          <ul className="content-list">
            <li><strong>Before the visit:</strong> book and track appointments.</li>
            <li><strong>After the visit:</strong> receive health records, visit summaries, and prescriptions.</li>
            <li><strong>Between visits:</strong> review information saved in the app.</li>
          </ul>
          <p className="section-content">This laid the foundation for connecting patients with clinics before expanding into remote care.</p>
        </div>
      </ProjectSection>

      <ProjectSection id="solidchart-design" title="From needs to interface design">
        <div className="content-wrapper">
          <h3>Booking and tracking appointments</h3>
          <p className="section-content">The booking flow connects appointment scheduling with status tracking, helping patients review their appointment details before arriving at the clinic.</p>
          <h3>Post-visit information, all in one place</h3>
          <p className="section-content">Health records, visit summaries, and prescriptions are organized in the app so patients can access them when needed and review information across visits.</p>
          <h3>Extending care beyond the clinic</h3>
          <p className="section-content">After the initial release, SolidChart added two feature groups:</p>
          <ul className="content-list">
            <li><strong>Telemedicine:</strong> connects providers using the EMR system with patients using the app. The feature has been deployed and is being monitored to further improve the experience for both providers and patients.</li>
            <li><strong>RPM:</strong> connects blood glucose monitors, scales, blood pressure monitors, and devices that measure heart rate and SpO₂, supporting health monitoring at home.</li>
          </ul>
        </div>
      </ProjectSection>

      <ProjectSection id="solidchart-results" title="Early results after launch">
        <ul className="content-list">
          <li><strong>More than 5,000 patients used the app</strong> after 4 months of operation.</li>
          <li><strong>12% of appointments</strong> were booked directly through the app.</li>
          <li><strong>The no-show rate decreased by 20%</strong>, recorded in the second month after launch.</li>
        </ul>
      </ProjectSection>
    </ProjectLayout>
  );
}
