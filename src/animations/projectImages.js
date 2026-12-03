/** Reveal case-study media with the same two-step blur as the article text. */
export function initializeProjectImages(scope, root) {
  const { gsap, ScrollTrigger } = window
  const media = scope.matchMedia()
  media.add('(prefers-reduced-motion: no-preference)', () => {
    let active = true
    const reveals = [], listeners = []
    for (const image of root.querySelectorAll('.cms-original-section img, .cms-original-section svg[role="img"]')) {
      let entered = false
      let started = false
      const reveal = () => {
        if (!active || scope.disposed || !entered || started) return
        // Lazy images should reveal when their pixels are ready, rather than
        // finishing the animation while the image is still downloading.
        if (image instanceof HTMLImageElement && !image.complete) return
        started = true
        const timeline = gsap.timeline()
          .set(image, { willChange: 'transform, opacity, filter' })
          .fromTo(image, { opacity: 0, filter: 'blur(3px)', y: -48 }, {
            opacity: 0.85, filter: 'blur(1px)', y: 8,
            duration: 0.25, ease: 'power2.out',
          })
          .to(image, {
            opacity: 1, filter: 'blur(0px)', y: 0,
            duration: 0.2, ease: 'sine.inOut',
            clearProps: 'opacity,filter,transform,willChange',
          })
        reveals.push(timeline)
      }
      gsap.set(image, { opacity: 0 })
      image.addEventListener('load', reveal)
      image.addEventListener('error', reveal)
      listeners.push(() => {
        image.removeEventListener('load', reveal)
        image.removeEventListener('error', reveal)
      })
      ScrollTrigger.create({
        trigger: image,
        start: 'top 90%',
        once: true,
        onEnter: () => { entered = true; reveal() },
      })
    }
    return () => {
      active = false
      listeners.forEach(remove => remove())
      // Timelines can start from a native image load event outside GSAP's
      // context, so explicitly restore their inline styles on cleanup.
      reveals.forEach(reveal => reveal.revert())
    }
  })
}
