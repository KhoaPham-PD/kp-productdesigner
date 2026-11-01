import { useRef } from 'react';
import ProjectLayout from '../../components/project/ProjectLayout';
import ProjectSection from '../../components/project/ProjectSection';
import ContentCard from '../../components/project/ContentCard';
import ContentList from '../../components/project/ContentList';
import ProjectTimeline from '../cms/ProjectTimeline';
import { projectThumbnails } from '../../data/project-thumbnails';
import useProjectScrollReset from '../../hooks/useProjectScrollReset';
import '../project-layout.css';
import '../project-columns.css';
import './nobiware.css';

const research = [
  {
    title: 'For clinics',
    items: [
      'Patient information, appointments, and payments are managed separately using paper records and Excel.',
      'Staff have to re-enter and cross-check information across multiple sources.',
      'Paper records are difficult to store, search, and track over time.',
    ],
  },
  {
    title: 'For doctors',
    items: [
      'Finding medical histories, prescriptions, and previous examination results takes time.',
      'Tracking treatment progress is difficult when information is spread across separate visits.',
      'Taking notes and completing paperwork take up time during consultations.',
    ],
  },
];

const functions = [
  { title: 'Patient management', paragraphs: ['Centralize patient information and make it easy to look up.'] },
  { title: 'Appointments', paragraphs: ['Manage advance bookings and follow-up appointments.'] },
  { title: 'Medical records', paragraphs: ['Record examination and treatment details and build up patient data across visits.'] },
  { title: 'Finance and invoicing', paragraphs: ['Manage fee collection and invoices.'] },
];

const timeline = [
  { label: 'Research & design', start: 0, width: 25 },
  { label: 'Development', start: 25, width: 50 },
  { label: 'Testing & launch', start: 75, width: 25 },
];
const months = ['Month 1', 'Month 2', 'Month 3', 'Month 4'];

function ClinicFigures({ title, appointments, records, visits, prescriptions }) {
  return <article className="content-card echart-clinic-figures">
    <div className="card-heading">
      <h4>{title}</h4>
    </div>
    <ContentList items={[
      <><strong>{appointments.total} appointments:</strong> {appointments.detail}</>,
      <><strong>{records} electronic medical records</strong> created and managed.</>,
      <><strong>{visits.total} visits:</strong> {visits.detail}</>,
      <><strong>Prescriptions were saved successfully in {prescriptions.rate} of visit records where prescribing was performed</strong>, equivalent to {prescriptions.records} records.</>,
    ]} />
  </article>;
}

export default function Nobiware() {
  const pageRef = useRef(null);
  useProjectScrollReset(pageRef, { scroller: 'page' });

  const summary = <>
    <section className="project-hero" aria-labelledby="echart-title">
      <h1 className="project-heading" id="echart-title">eChart - Electronic Medical Records (EMR) Management System</h1>
      <div className="project-meta"><span className="project-tag">Product Designer</span></div>
    </section>
    <section className="hero-image-section">
      <div className="section-image">
        <img src={projectThumbnails['/nobiware']} alt="eChart electronic medical records management system" fetchPriority="high" decoding="async" />
      </div>
    </section>
  </>;

  return <ProjectLayout pageRef={pageRef} project="nobiware" summary={summary}>
    <ProjectSection id="echart-overview" title="Overview" description={[
      'eChart is an electronic medical record system that connects patient information, appointments, medical care, and invoices on one platform.',
      'The product serves small to medium-sized specialty and general clinics.',
    ]} />

    <ProjectSection id="echart-research" title="Research: understanding how a clinic operates"
      description="The research began with discussions with clinic doctors and owners to understand their workflows and the challenges they face during patient visits.">
      <div className="content-grid echart-research-grid">{research.map(group => <ContentCard key={group.title} {...group} />)}</div>
      <p className="section-content">These issues led to the question: <strong>How can we connect clinic operations around a unified patient record?</strong></p>
    </ProjectSection>

    <ProjectSection id="echart-mvp" title="Defining the core functional areas for the MVP">
      <p className="section-content">The MVP prioritized <strong>4 core functional areas</strong> to support the clinic’s main operational workflow:</p>
      <div className="content-grid echart-mvp-grid">{functions.map(area => <ContentCard key={area.title} {...area} />)}</div>
    </ProjectSection>

    <ProjectSection id="echart-timeline" title="Timeline">
      <p className="section-content">The project was planned to reach its first deployment in <strong>4 months</strong>:</p>
      <ProjectTimeline weeks={months} phases={timeline} unit="months" showBeginning={false} showLaunch={false} />
    </ProjectSection>

    <ProjectSection id="echart-workflows" title="Designing around real workflows">
      <p className="section-content">The workflow of <strong>patient check-in → consultation → diagnosis and treatment → payment and follow-up scheduling</strong> guided the development of user flows, wireframes, and UI.</p>
      <p className="section-content">The patient record connects these steps: information from each visit is stored together so doctors can review it when continuing treatment.</p>
      <p className="section-content">The designs were discussed with the development team, tested in the staging environment, and refined before release.</p>
    </ProjectSection>

    <ProjectSection id="echart-deployment" title="Deploying eChart at clinics">
      <p className="section-content">After <strong>4 months of development</strong>, eChart was deployed at <strong>2 small to medium-sized specialty clinics</strong>: a pediatric clinic and a cardiology and hypertension clinic.</p>
      <h3>Figures after 3 months of operation</h3>
      <div className="content-grid">
        <ClinicFigures title="Pediatric clinic"
          appointments={{ total: 260, detail: '180 advance bookings and 80 follow-up appointments.' }}
          records={370} visits={{ total: 490, detail: '465 completed and 25 canceled.' }}
          prescriptions={{ rate: '98%', records: '441/450' }} />
        <ClinicFigures title="Cardiology and hypertension clinic"
          appointments={{ total: 650, detail: '350 advance bookings and 300 follow-up appointments.' }}
          records={500} visits={{ total: 860, detail: '825 completed and 35 canceled.' }}
          prescriptions={{ rate: '99%', records: '792/800' }} />
      </div>
    </ProjectSection>
  </ProjectLayout>;
}
