export function initializeNavigationHover(scope) {
  const { gsap } = window
  document.querySelectorAll('.nav_link, [data-nav-hover]').forEach(link => {
    const textOut = link.querySelector('[data-split-hover="out"]')
    const textIn = link.querySelector('[data-split-hover="in"]')
    if (!textOut || !textIn) return

    // Read characters directly: hover must work without an onSplit callback.
    const charsOut = scope.split(textOut, { type: 'chars', charsClass: 'letter' }).chars
    const charsIn = scope.split(textIn, { type: 'chars', charsClass: 'letter' }).chars
    gsap.set(charsIn, { yPercent: 100 })
    let active = false
    const update = () => {
      const nextActive = link.matches(':hover, :focus-visible')
      if (nextActive === active) return
      active = nextActive
      // Start a fresh ease-out in either direction. Reversing expo.out starts
      // on its nearly flat tail and makes mouseleave appear delayed.
      const motion = {
        duration: active ? 0.4 : 0.25,
        stagger: active ? 0.02 : { amount: 0.06 },
        ease: 'expo.out',
        overwrite: 'auto',
      }
      gsap.to(charsOut, { ...motion, yPercent: active ? -100 : 0 })
      gsap.to(charsIn, { ...motion, yPercent: active ? 0 : 100 })
    }
    for (const event of ['mouseenter', 'mouseleave', 'focus', 'blur']) {
      scope.on(link, event, update)
    }
  })
}
