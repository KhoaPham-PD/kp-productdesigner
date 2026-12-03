import { useRef, useState } from 'react'

export default function CareerProjectCard({ project }) {
  const press = useRef(null)
  const [pressed, setPressed] = useState(false)
  const release = () => {
    press.current = null
    setPressed(false)
  }

  return (
    <li>
      <a className="portfolio-job-project-link" href={project.href}
        data-pressed={pressed ? 'true' : undefined}
        onPointerDown={event => {
          if (event.button !== 0 || !window.matchMedia('(max-width: 768px)').matches) return
          press.current = { x: event.clientX, y: event.clientY }
          setPressed(true)
        }}
        onPointerMove={event => {
          if (press.current && Math.hypot(event.clientX - press.current.x, event.clientY - press.current.y) > 8) release()
        }}
        onPointerUp={release}
        onPointerCancel={release}
        onPointerLeave={release}
        onBlur={release}
      >
        <span className="portfolio-project portfolio-job-project" aria-hidden="true" style={{ '--project-image': `url("${project.image}")` }} />
        <div className="portfolio-project-title"><h3>{project.title}</h3></div>
      </a>
    </li>
  )
}
