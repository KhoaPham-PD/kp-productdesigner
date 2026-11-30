export function initializeSmoothScroll(scope) {
  const { gsap, ScrollTrigger, Lenis } = window
  const lenis = new Lenis({ anchors: true })
  window.lenis = lenis
  lenis.on('scroll', ScrollTrigger.update)
  const tick = time => lenis.raf(time * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)
  scope.add(() => {
    gsap.ticker.remove(tick)
    lenis.off('scroll', ScrollTrigger.update)
    lenis.destroy()
    if (window.lenis === lenis) delete window.lenis
  })
}
