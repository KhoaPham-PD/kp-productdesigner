/** Fade in dark sections once on downward entry. */
export function initializeProjectUsers(scope, root) {
  const { gsap, ScrollTrigger } = window
  gsap.registerPlugin(ScrollTrigger)
  const sections = root.querySelectorAll('#cms-users, #cms-business, #doctor-consultation-steps, #doctor-section-3, #tipping-key-objectives, #tipping-section-3, #otp-section-2, #otp-section-4, #nobiware-section-2, #nobiware-section-4')
  if (!sections.length) return
  const media = scope.matchMedia()
  media.add('(prefers-reduced-motion: no-preference)', () => {
    for (const section of sections) {
      const isBusiness = section.id === 'cms-business'
      const trigger = isBusiness ? section.querySelector('.section-title-wrapper') : section
      gsap.timeline({
        scrollTrigger: {
          trigger,
          start: isBusiness ? 'top 90%' : 'top 85%',
          end: isBusiness ? 'top 20%' : 'bottom 15%',
          invalidateOnRefresh: true,
          toggleActions: 'play none none none',
          once: true,
        },
      })
        .fromTo(section, { '--section-background-opacity': 0, color: '#060510' }, {
          '--section-background-opacity': 1,
          color: '#f1ebdd',
          duration: 0.5,
          ease: 'power1.inOut',
        }, 0)
    }
  })
}
