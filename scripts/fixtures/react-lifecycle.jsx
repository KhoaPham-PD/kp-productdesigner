import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { flushSync } from 'react-dom'
import HomePage from '../../src/pages/HomePage.jsx'
import '../../src/styles/browser-normalize.css'
import '../../src/styles/element-defaults.css'
import '../../src/styles/portfolio-layout.css'
import '../../src/styles/smooth-scroll.css'
import '../../src/styles/site-overrides.css'
import '../../src/styles/about-section.css'
import '../../src/styles/contour-section.css'
import '../../src/styles/back-to-top-button.css'
import '../../src/styles/career-journey.css'
import '../../src/styles/responsive-scale.css'
import '../../src/styles/animation-states.css'

let root
window.lifecycleTest = {
  mount() {
    root = createRoot(document.getElementById('root'))
    flushSync(() => root.render(<StrictMode><HomePage /></StrictMode>))
  },
  unmount() { root.unmount(); root = null },
  snapshot() {
    return { scenes: window.UnicornStudio.scenes.length,
      contour: document.querySelectorAll('.contour-background canvas').length,
      wave: document.querySelectorAll('[data-shutter-scroll-panel]').length,
      scrollTriggers: window.ScrollTrigger.getAll().length,
      lenis: !!window.lenis,
      loaded: !!document.querySelector('.loader') && getComputedStyle(document.querySelector('.loader')).display === 'none' }
  },
}
