// React Bits Blur Text's word reveal, using the site's existing GSAP runtime.
// https://reactbits.dev/text-animations/blur-text
export function initializeProjectHero(scope, root) {
  const hero = root.querySelector('.cms-hero')
  if (!hero || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  const { gsap } = window
  const groups = []
  const back = hero.querySelector('.cms-back')
  if (back) groups.push([back])
  for (const text of hero.querySelectorAll('h1, dt, dd')) {
    groups.push(scope.split(text, { type: 'words', wordsClass: 'hero-blur-word' }).words)
  }
  const pieces = groups.flat()
  gsap.set(pieces, { opacity: 0, filter: 'blur(8px)', y: -24 })
  let started = false
  const play = (delay = 0, duration = 0.2) => {
    if (started) return
    started = true
    const timeline = gsap.timeline({
      delay,
      onComplete: () => root.dispatchEvent(new Event('project-hero-complete')),
    })
    groups.forEach((words, index) => {
      const start = index < 2 ? 0 : 0.04
      timeline.to(words, {
        opacity: 0.7, filter: 'blur(3px)', y: 3,
        duration, stagger: 0.04, ease: 'power2.out',
      }, start)
      timeline.to(words, {
        opacity: 1, filter: 'blur(0px)', y: 0,
        duration, stagger: 0.04, ease: 'power2.out',
        clearProps: 'filter,transform,opacity',
      }, start + duration)
    })
  }

  // Let the wave uncover the hero before the slower text reveal begins.
  scope.on(window, 'project-page-reveal', () => play(0.18, 0.3))
  scope.on(window, 'pageshow', event => {
    if (event.persisted) gsap.set(pieces, { clearProps: 'filter,transform,opacity' })
  })
  if (!document.documentElement.classList.contains('page-transition-arrival')) play()
}
