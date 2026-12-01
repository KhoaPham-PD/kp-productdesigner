/** Word reveals for case-study prose; tables and interface specimens stay readable. */
export function initializeProjectText(scope, root) {
  const { gsap, ScrollTrigger, SplitText } = window
  gsap.registerPlugin(ScrollTrigger, SplitText)
  const media = scope.matchMedia()
  media.add('(prefers-reduced-motion: no-preference)', () => {
    const splits = []
    const candidates = root.querySelectorAll('.cms-original-section h2, .cms-original-section h3, .cms-original-section p, .cms-original-card li')
    for (const element of candidates) {
      if (element.closest('table, .cms-timeline, .cms-style-columns, .project-data-chart, .cms-original-persona dl') || !element.textContent.trim()) continue
      if (element.tagName === 'LI' && element.querySelector('p, ul, ol')) continue
      const split = new SplitText(element, { type: 'words', wordsClass: 'cms-reveal-word', aria: 'auto' })
      splits.push(split)
      gsap.from(split.words, {
        opacity: 0,
        yPercent: 85,
        duration: 0.5,
        ease: 'power2.out',
        stagger: 0,
        scrollTrigger: {
          trigger: element,
          start: 'top 90%',
          end: 'bottom 10%',
          // Replay only when entering while scrolling down; keep text visible on return.
          toggleActions: 'restart none none none',
          invalidateOnRefresh: true,
        },
      })
    }
    // Animate each survey chart independently as it enters the viewport.
    for (const chart of root.querySelectorAll('#cms-survey .cms-original-survey, .project-data-chart')) {
      gsap.from(chart.querySelectorAll('.cms-bar-track > span'), {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 0.85,
        ease: 'power2.out',
        stagger: 0.1,
        scrollTrigger: {
          trigger: chart,
          start: 'top 90%',
          end: 'bottom 10%',
          toggleActions: 'restart none restart none',
        },
      })
    }
    // Font swaps and lazy images can move text after initial measurements.
    let refreshFrame = 0
    const refresh = () => {
      if (refreshFrame || scope.disposed) return
      refreshFrame = scope.requestFrame(() => {
        refreshFrame = 0
        ScrollTrigger.refresh()
      })
    }
    const resizeObserver = new ResizeObserver(refresh)
    resizeObserver.observe(root.querySelector('main'))
    const images = [...root.querySelectorAll('main img')]
    images.forEach(image => image.addEventListener('load', refresh))
    let active = true
    document.fonts?.ready.then(() => { if (active) refresh() })
    refresh()
    // Revert split markup on media changes and StrictMode cleanup.
    return () => {
      active = false
      resizeObserver.disconnect()
      images.forEach(image => image.removeEventListener('load', refresh))
      if (refreshFrame) scope.cancelFrame(refreshFrame)
      splits.reverse().forEach(split => split.revert())
    }
  })
}
