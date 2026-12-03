import { canonicalProjectPath } from '../data/projectRoutes.js'

// Preserve shared legacy URLs, including their query parameters and anchors.
export function normalizeHomeUrl() {
  const url = new URL(window.location.href)
  const path = url.pathname.replace(/\/+$/, '') || '/'
  if (path !== '/' && path !== '/en') {
    const canonical = canonicalProjectPath(url.pathname)
    if (canonical !== url.pathname) {
      url.pathname = canonical
      window.history.replaceState(window.history.state, '', url.href)
    }
    return
  }

  const aliases = { '#projects': '#about', '#services': '#career-journey' }
  url.pathname = '/'
  url.hash = aliases[url.hash] || url.hash
  if (url.href !== window.location.href) {
    window.history.replaceState(window.history.state, '', url.href)
    // A legacy hash can also be opened while home is already mounted.
    const target = document.getElementById(url.hash.slice(1))
    if (target && window.lenis) {
      window.requestAnimationFrame(() => {
        window.lenis?.resize()
        window.lenis?.scrollTo(target, { immediate: true, force: true })
      })
    }
  }
}
