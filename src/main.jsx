import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App.jsx'
import { normalizeHomeUrl } from './animations/normalizeHomeUrl.js'
import './styles/browser-normalize.css'
import './styles/element-defaults.css'
import './styles/portfolio-layout.css'
import './styles/smooth-scroll.css'
import './styles/site-overrides.css'
import './styles/about-section.css'
import './styles/expertise-icons.css'
import './styles/contour-section.css'
import './styles/back-to-top-button.css'
import './styles/career-journey.css'
import './styles/responsive-scale.css'
import './styles/animation-states.css'
import './styles/project-typography.css'

normalizeHomeUrl()
window.addEventListener('hashchange', normalizeHomeUrl)

const container = document.getElementById('root')
const app = <StrictMode><App pathname={window.location.pathname} /></StrictMode>
if (container.querySelector('.page')) hydrateRoot(container, app)
else createRoot(container).render(app)
