import HomePage from './pages/HomePage.jsx'
import CoursesProjectPage from './pages/CoursesProjectPage.jsx'
import ProjectDetailPage from './pages/ProjectDetailPage.jsx'
import projects from './data/projectDetails.json'

export default function App({ pathname = '/' }) {
  const path = pathname.replace(/\/+$/, '')
  if (path === '/cms') return <CoursesProjectPage />
  const project = projects[path.slice(1)]
  if (project) return <ProjectDetailPage key={project.slug} project={project} />
  return <HomePage />
}
