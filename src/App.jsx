import HomePage from './pages/HomePage.jsx'
import CoursesProjectPage from './pages/CoursesProjectPage.jsx'
import ProjectDetailPage from './pages/ProjectDetailPage.jsx'
import projects from './data/projectDetails.json'
import { usePageTransition } from './hooks/usePageTransition.js'
import { canonicalProjectPath } from './data/projectRoutes.js'

export default function App({ pathname = '/' }) {
  const currentPath = usePageTransition(pathname)
  const path = canonicalProjectPath(currentPath)
  if (path === '/course-management') return <CoursesProjectPage />
  const project = projects[path.slice(1)]
  if (project) return <ProjectDetailPage key={project.slug} project={project} />
  return <HomePage />
}
