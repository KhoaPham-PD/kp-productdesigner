import { useRef } from 'react';
import ProjectLayout from '../../components/project/ProjectLayout';
import ProjectSection from '../../components/project/ProjectSection';
import ContentCard from '../../components/project/ContentCard';
import ContentList from '../../components/project/ContentList';
import ProjectTimeline from '../cms/ProjectTimeline';
import { projectThumbnails } from '../../data/project-thumbnails';
import overviewEchart from '../../assets/images/echart/overview-echart.webp';
import emrImage from '../../assets/images/echart/image-emr.png';
import patientManagementImage from '../../assets/images/echart/image-qlbn.webp';
import appointmentImage from '../../assets/images/echart/image-qllh.webp';
import clinicalResultsImage from '../../assets/images/echart/image-kqxn.webp';
import billingImage from '../../assets/images/echart/image-qltc.webp';
import medicationInventoryImage from '../../assets/images/echart/image-qlkt.webp';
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

const workflowGroups = [
  {
    id: 'clinic-operations', title: 'Clinic operations',
    description: 'Help reception staff prepare for each visit with patient information and appointments in one place.',
    features: [
      {
        title: 'Patient information management', image: patientManagementImage,
        imageAlt: 'eChart patient directory, new patient form, and patient summary',
        description: 'Keep personal details and visit history together so staff can register patients and doctors can quickly access their records.',
        capabilities: [
          ['Create patient records', 'Capture personal information at the first visit.'],
          ['Search patient records', 'Find the right record during registration and consultation.'],
          ['Update patient details', 'Keep information accurate as patient details change.'],
          ['Access visit history', 'Open previous visits from the patient record.'],
        ],
      },
      {
        title: 'Appointment management', image: appointmentImage,
        imageAlt: 'eChart appointment calendar, booking form, and daily appointment list',
        description: 'Organize the clinic’s schedule in a calendar, from booking an appointment to checking in and completing a visit.',
        capabilities: [
          ['Day, week, and month views', 'Switch views to plan the clinic’s schedule.'],
          ['Track appointment status', 'Follow confirmation, check-in, and completion.'],
          ['Filter the schedule', 'Find appointments by doctor, service, or status.'],
          ['Create and manage bookings', 'Record patient details, appointment times, and visit reasons.'],
        ],
      },
    ],
  },
  {
    id: 'clinical-care', title: 'Clinical care',
    description: 'Give doctors a connected view of consultations, treatment plans, and clinical results across visits.',
    features: [
      {
        title: 'Electronic medical records (EMR)', image: emrImage,
        imageAlt: 'eChart electronic medical record with consultation notes, vital signs, diagnoses, prescriptions, and clinical orders',
        description: 'Document each consultation in the EMR, from symptoms, medical history, and vital signs to diagnosis and treatment planning. Save each visit to build a continuous medical history.',
        capabilities: [
          ['Structured clinical notes', 'Organize findings into Subjective, Objective, Assessment, and Plan.'],
          ['Diagnosis and prescribing', 'Record ICD-10 diagnoses, plan treatment, and prescribe medication.'],
          ['Review previous visits', 'Look up past diagnoses, prescriptions, and treatment details.'],
          ['Build a longitudinal record', 'Accumulate clinical information and medical history over time.'],
        ],
      },
      {
        title: 'Clinical results tracking', image: clinicalResultsImage,
        imageAlt: 'eChart laboratory results, clinical indicators, and trends over time',
        description: 'Store laboratory, imaging, and procedure results in the patient record so doctors can compare findings and follow treatment progress across visits.',
        capabilities: [
          ['Laboratory results', 'Save test results within the patient record.'],
          ['Medical imaging results', 'Keep imaging information and findings together.'],
          ['Procedure results', 'Record the outcomes of completed procedures.'],
          ['Results across visits', 'Review findings from earlier consultations.'],
        ],
      },
    ],
  },
  {
    id: 'daily-operations', title: 'Supporting daily operations',
    description: 'Support payment handling and medication inventory with centrally managed operational information.',
    features: [
      {
        title: 'Billing and finance', image: billingImage,
        imageAlt: 'eChart invoice list, invoice details, and payment information',
        description: 'Record charges, payments, and invoices in one place to support daily financial management.',
        capabilities: [
          ['Record charges', 'Manage charges associated with patient care.'],
          ['Manage invoices', 'Store and retrieve invoice information.'],
          ['Track payments', 'Review payment details and payment status.'],
          ['Support reconciliation', 'Check previously recorded transactions.'],
        ],
      },
      {
        title: 'Medication inventory', image: medicationInventoryImage,
        imageAlt: 'eChart medication inventory, new medication form, and medication details',
        description: 'Manage the medication catalog and monitor available stock to support the clinic’s medication supply.',
        capabilities: [
          ['Medication catalog', 'Maintain information about medications managed by the clinic.'],
          ['Medication lookup', 'Find medication details for stock management and dispensing.'],
          ['Stock quantities', 'Check the amount of medication currently available.'],
          ['Supply monitoring', 'Use stock information to keep track of medication availability.'],
        ],
      },
    ],
  },
];

function WorkflowFeature({ feature }) {
  return <article className="echart-workflow-feature">
    <header className="echart-feature-intro">
      <h4>{feature.title}</h4>
      <p>{feature.description}</p>
    </header>
    <figure className="echart-workflow-image">
      <img src={feature.image} alt={feature.imageAlt} loading="lazy" decoding="async" />
    </figure>
    <div className="echart-capabilities">
      <h5>Key capabilities</h5>
      <ul>{feature.capabilities.map(([title, description]) => <li key={title}>
        <div><h6>{title}</h6><p>{description}</p></div>
      </li>)}</ul>
    </div>
  </article>;
}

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
    ]}>
      <div className="section-image">
        <img src={overviewEchart} alt="Overview of the eChart electronic medical records system" loading="lazy" decoding="async" />
      </div>
    </ProjectSection>

    <ProjectSection id="echart-research" title="Research: understanding how a clinic operates"
      description="The research began with discussions with clinic doctors and owners to understand their workflows and the challenges they face during patient visits.">
      <div className="content-grid echart-research-grid">{research.map(group => <ContentCard key={group.title} {...group} />)}</div>
      <p className="section-content">These issues led to a key question: <strong>How can we bring all clinic operations together in one place?</strong></p>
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
      <p className="section-content">The workflow of <strong>patient check-in → consultation → diagnosis and treatment → payment and follow-up scheduling</strong> guided the user flows, wireframes, and UI. Six connected features support reception staff, doctors, and clinic operations, with the patient record linking information across visits.</p>
      <div className="echart-workflow-groups">{workflowGroups.map(group => <section
        key={group.id} className={`echart-workflow-group echart-workflow-group--${group.id}`} aria-labelledby={`echart-${group.id}`}>
        <div className="echart-workflow-group-heading">
          <div><h3 id={`echart-${group.id}`}>{group.title}</h3><p>{group.description}</p></div>
        </div>
        <div className="echart-workflow-grid">{group.features.map(feature => <WorkflowFeature key={feature.title} feature={feature} />)}</div>
      </section>)}</div>
      <p className="section-content">The designs were discussed with the development team, tested in the staging environment, and refined before release.</p>
    </ProjectSection>

    <ProjectSection id="echart-deployment" title="Deploying eChart at clinics">
      <p className="section-content">After <strong>4 months of development</strong>, eChart was deployed at <strong>2 small to medium-sized specialty clinics</strong>: a pediatric clinic and a cardiology and hypertension clinic.</p>
      <h3>Data from the first 3 Months of use</h3>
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
