import '../styles/project-details.css'

export default function ProjectTimeline({ node }) {
  return <div className="cms-timeline project-timeline-list" role="region" aria-label="Project timeline">
    <ol>
      {node.phases.map((phase, index) => <li key={phase.label}>
        <span className="project-timeline-step" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
        <div className="project-timeline-step-content">
          <strong>{phase.label}</strong>
          {phase.durationLabel && <p>{phase.durationLabel}</p>}
        </div>
      </li>)}
      {node.release && <li>
        <span className="project-timeline-step" aria-hidden="true">{String(node.phases.length + 1).padStart(2, '0')}</span>
        <div className="project-timeline-step-content"><strong>Release</strong><p>End of {node.periods.at(-1)}</p></div>
      </li>}
    </ol>
  </div>
}
