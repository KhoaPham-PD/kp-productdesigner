import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import projects from '../data/projectDetails.json'
import { canonicalProjectPath } from '../data/projectRoutes.js'

const normalize = canonicalProjectPath
const isProject = path => path === '/course-management' || Object.hasOwn(projects, path.slice(1))

function updateMetadata(path) {
  const project = projects[normalize(path).slice(1)]
  const title = project?.title || (normalize(path) === '/course-management' ? 'Courses Management App' : null)
  document.title = title ? `${title} — Khoa Pham` : 'Khoa Pham - Product Designer'
  for (const selector of ['meta[property="og:title"]', 'meta[name="twitter:title"]']) {
    document.querySelector(selector)?.setAttribute('content', document.title)
  }
}

export function usePageTransition(initialPath = '/') {
  const [pathname, setPathname] = useState(initialPath)
  useEffect(() => {
    const html = document.documentElement
    const overlay = document.createElement('div')
    overlay.className = 'page-transition-wave'
    overlay.setAttribute('aria-hidden', 'true')
    // Rasterize a fixed wave edge once; move the layer with a compositor transform.
    // The extra 24vh keeps the entire edge above the viewport when fully covered.
    const points = Array.from({ length: 61 }, (_, i) => {
      const x = i / 60
      return `${x * 100}% ${(1 + Math.cos(x * Math.PI * 2)) * 12 / 124 * 100}%`
    })
    overlay.style.clipPath = `polygon(${points.join(',')}, 100% 100%, 0% 100%)`
    document.body.appendChild(overlay)
    let busy = false
    let pendingUrl
    let revealFrame
    let frame
    let sourceScroll = 0
    let renderedPath = normalize(location.pathname)
    const warmImages = new Map()
    const previousRestoration = history.scrollRestoration
    history.scrollRestoration = 'manual'
    const reset = () => {
      pendingUrl = null
      cancelAnimationFrame(revealFrame)
      cancelAnimationFrame(frame)
      busy = false
      html.classList.remove('page-transition-cover', 'page-transition-arrival', 'page-transition-reveal')
    }
    const destination = event => {
      const link = event.target.closest?.('a[href]')
      if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self')) return null
      const url = new URL(link.href, location.href)
      url.pathname = normalize(url.pathname)
      return url.origin === location.origin && isProject(normalize(url.pathname)) && normalize(url.pathname) !== normalize(location.pathname) ? url : null
    }
    const warm = url => {
      const path = normalize(url.pathname)
      if (warmImages.has(path)) return
      const image = new Image()
      image.src = path === '/course-management' ? '/images/projects/cms/cover.webp' : projects[path.slice(1)].banner
      warmImages.set(path, image)
      image.decode().catch(() => {})
    }
    const onIntent = event => {
      const url = destination(event)
      if (url) warm(url)
    }
    const commit = url => {
      pendingUrl = null
      // Route components and styles are already loaded. Swap under the opaque
      // curtain without another document request or JavaScript startup.
      // Only mount the destination once the wave has completely covered it.
      html.classList.add('page-transition-arrival')
      history.replaceState({ ...history.state, portfolioScroll: sourceScroll }, '', location.href)
      history.pushState({ portfolioScroll: 0 }, '', url.href)
      renderedPath = normalize(url.pathname)
      // Reset before mounting so offscreen case-study sections do not all
      // trigger at the previous page's deep scroll position.
      window.lenis?.scrollTo(0, { immediate: true, force: true })
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
      flushSync(() => setPathname(url.pathname))
      window.lenis?.scrollTo(0, { immediate: true, force: true })
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
      updateMetadata(url.pathname)
      const reveal = () => {
        html.classList.remove('page-transition-cover', 'page-transition-arrival')
        html.classList.add('page-transition-reveal')
        window.dispatchEvent(new Event('project-page-reveal'))
        const main = document.querySelector('main')
        main?.setAttribute('tabindex', '-1')
        main?.focus({ preventScroll: true })
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) reset()
      }
      // Let mount/layout work finish and paint the cover before starting its exit.
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) reveal()
      else revealFrame = requestAnimationFrame(() => {
        revealFrame = requestAnimationFrame(reveal)
      })
    }
    const onClick = event => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const url = destination(event)
      if (!url) return
      event.preventDefault()
      if (busy) return
      reset()
      busy = true
      sourceScroll = scrollY
      warm(url)
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
        commit(url)
        return
      }
      window.lenis?.stop()
      // Flush the hidden starting position before enabling the next transition.
      overlay.getBoundingClientRect()
      html.classList.add('page-transition-cover')
      pendingUrl = url
    }
    const onWaveEnd = event => {
      if (event.target !== overlay || event.pseudoElement || event.propertyName !== 'transform' || !busy) return
      if (html.classList.contains('page-transition-cover') && pendingUrl) {
        // Ignore an exit event queued before a newer navigation began.
        const transform = new DOMMatrixReadOnly(getComputedStyle(overlay).transform)
        if (Math.abs(transform.m42) < .5) commit(pendingUrl)
      }
      else if (html.classList.contains('page-transition-reveal')) reset()
    }
    const onPopState = event => {
      // Hash links also emit popstate. Leave same-page anchors to Lenis and
      // the browser instead of restoring a route's saved scroll over them.
      const nextPath = normalize(location.pathname)
      if (nextPath === renderedPath) return
      renderedPath = nextPath
      reset()
      flushSync(() => setPathname(location.pathname))
      updateMetadata(location.pathname)
      const y = event.state?.portfolioScroll || 0
      window.lenis?.scrollTo(y, { immediate: true, force: true })
      window.scrollTo({ top: y, left: 0, behavior: 'instant' })
      window.ScrollTrigger?.refresh()
      // Home's font/layout refresh runs on the next frame after remount.
      // Reapply the saved position after those measurements settle.
      frame = requestAnimationFrame(() => {
        window.lenis?.resize()
        window.lenis?.scrollTo(y, { immediate: true, force: true })
        window.scrollTo({ top: y, left: 0, behavior: 'instant' })
      })
    }
    const onPageShow = event => { if (event.persisted) reset() }
    document.addEventListener('click', onClick)
    overlay.addEventListener('transitionend', onWaveEnd)
    document.addEventListener('pointerover', onIntent)
    document.addEventListener('focusin', onIntent)
    window.addEventListener('popstate', onPopState)
    window.addEventListener('pageshow', onPageShow)
    return () => {
      document.removeEventListener('click', onClick)
      overlay.removeEventListener('transitionend', onWaveEnd)
      document.removeEventListener('pointerover', onIntent)
      document.removeEventListener('focusin', onIntent)
      window.removeEventListener('popstate', onPopState)
      window.removeEventListener('pageshow', onPageShow)
      history.scrollRestoration = previousRestoration
      reset()
      overlay.remove()
    }
  }, [])
  return pathname
}
