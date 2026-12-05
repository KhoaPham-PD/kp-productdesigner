/** Reveal case-study text on entry and animate charts independently. */
export function initializeProjectText(scope, root) {
  const { gsap, ScrollTrigger } = window
  gsap.registerPlugin(ScrollTrigger)
  const media = scope.matchMedia()
  media.add('(prefers-reduced-motion: no-preference)', () => {
    const reveals = [], splits = []
    let active = true
    const prepared = new WeakMap(), idleJobs = new Set()
    const prepare = element => {
      if (!active || scope.disposed) return null
      if (prepared.has(element)) return prepared.get(element)
      const split = new window.SplitText(element, { type: 'words', wordsClass: 'project-blur-word' })
      splits.push(split)
      prepared.set(element, split)
      ahead.unobserve(element)
      return split
    }
    // Prepare nearby paragraphs before they enter, using idle time instead
    // of inserting word spans in the middle of an active scroll frame.
    const ahead = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        ahead.unobserve(entry.target)
        if (window.requestIdleCallback) {
          const id = window.requestIdleCallback(() => {
            idleJobs.delete(id)
            prepare(entry.target)
          }, { timeout: 300 })
          idleJobs.add(id)
        } else scope.delay(() => prepare(entry.target), 0)
      }
    }, { rootMargin: '500px 0px' })
    const textSelector = 'h2, h3, h4, p, li, dt, dd, figcaption'
    for (const element of root.querySelectorAll('.cms-original-section :is(h2, h3, h4, p, li, dt, dd, figcaption)')) {
      // Nested paragraphs/list items own their reveal; never split them twice.
      if (!element.textContent.trim() || element.querySelector(textSelector) || element.closest('[data-nav-hover], .cms-architecture-node')) continue
      // Do not split an entire long case study while the hero is mounting.
      gsap.set(element, { opacity: 0 })
      ahead.observe(element)
      ScrollTrigger.create({
        trigger: element,
        start: 'top 90%',
        once: true,
        onEnter: () => {
          const split = prepare(element)
          if (!split) return
          const words = split.words
          const stagger = Math.min(0.04, 0.3 / Math.max(1, words.length - 1))
          gsap.set(element, { clearProps: 'opacity' })
          const reveal = gsap.timeline()
            // One blur surface per paragraph, rather than one per word.
            .fromTo(element, { filter: 'blur(6px)' }, { filter: 'blur(0px)', duration: 0.4, clearProps: 'filter' }, 0)
            .fromTo(words, { opacity: 0, y: -30 }, {
              opacity: 0.5, y: 3,
              duration: 0.2, stagger, ease: 'power2.out',
            }, 0)
            .to(words, {
              opacity: 1, y: 0,
              duration: 0.2, stagger, ease: 'power2.out',
              clearProps: 'filter,transform,opacity',
            }, 0.2)
          reveals.push(reveal)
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
    let refreshFrame = 0, refreshTimer = 0
    const refresh = () => {
      if (scope.disposed) return
      if (refreshTimer) scope.clearDelay(refreshTimer)
      refreshTimer = scope.delay(() => {
        refreshTimer = 0
        // A full refresh measures every trigger and can reset scroll state.
        // Wait for scrolling to settle instead of doing it on each image load.
        if (window.lenis?.isScrolling) { refresh(); return }
        if (refreshFrame) return
        refreshFrame = scope.requestFrame(() => {
          refreshFrame = 0
          ScrollTrigger.refresh()
        })
      }, 150)
    }
    const resizeObserver = new ResizeObserver(refresh)
    resizeObserver.observe(root.querySelector('main'))
    document.fonts?.ready.then(() => { if (active) refresh() })
    refresh()
    // Release observers on media changes and StrictMode cleanup.
    return () => {
      active = false
      ahead.disconnect()
      idleJobs.forEach(id => window.cancelIdleCallback(id))
      reveals.forEach(reveal => reveal.revert())
      splits.reverse().forEach(split => split.revert())
      resizeObserver.disconnect()
      if (refreshTimer) scope.clearDelay(refreshTimer)
      if (refreshFrame) scope.cancelFrame(refreshFrame)
    }
  })
}
