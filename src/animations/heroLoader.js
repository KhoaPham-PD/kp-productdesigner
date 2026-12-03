// Evaluate once per document so React StrictMode keeps the same first-visit decision.
// This module is also loaded on project pages, which count as entering the website.
const showWelcome = (() => {
  if (typeof window === 'undefined') return false
  try {
    const key = 'portfolio:visited'
    const visited = window.sessionStorage.getItem(key) === '1'
    window.sessionStorage.setItem(key, '1')
    return !visited
  } catch {
    // Continue navigation normally when browser storage is unavailable.
    const navigation = window.performance.getEntriesByType('navigation')[0]
    return navigation?.type !== 'back_forward' && !document.referrer.startsWith(window.location.origin + '/')
  }
})()
let welcomeCompleted = false

export function initializeHeroLoader(scope) {
  const { gsap, CustomEase, SplitText } = window
  function revealWordmark(options) {
    // A fixed end position prevents a second tween or resize from retaining
    // the entrance offset and pushing the wordmark below the clipped Hero.
    return gsap.fromTo('.logo_hero-wrapper', { opacity: 0, y: '4em' }, {
      ...options, opacity: 1, y: 0, overwrite: 'auto',
    })
  }
  gsap.registerPlugin(CustomEase, SplitText);
  CustomEase.create('loader', '0.85, 0, 0.15, 1');
  // Prepare layout and SplitText while the overlay covers Home. The handoff
  // only plays existing tweens, so no line measurement blocks its first frame.
  let homeRevealed = false;
  const homeAnimations = new Set();
  function prepareSplit(target, options, animation) {
    scope.split(target, {
      ...options,
      onSplit(instance) {
        const tween = gsap.from(instance.lines, { ...animation, paused: !homeRevealed });
        homeAnimations.add(tween);
        return tween;
      },
    });
  }
  document.querySelectorAll('[data-split="hero"]').forEach(heading => {
    gsap.set(heading, { autoAlpha: 1 });
    prepareSplit(heading, { type: 'lines', mask: 'lines', autoSplit: true }, {
      yPercent: 110, duration: 0.8, stagger: 0.08, ease: 'expo.out',
    });
  });
  const bottomFooterA = document.querySelector('.bottom_footer-a');
  if (bottomFooterA) {
    gsap.set(bottomFooterA, { autoAlpha: 1 });
    prepareSplit(bottomFooterA, { type: 'lines', mask: 'lines', autoSplit: true, aria: 'none' }, {
      opacity: 0, y: '1em', duration: 0.5, stagger: 0.1, ease: 'power2.out',
    });
  }
  gsap.set('.footer_divider', { autoAlpha: 1, transformOrigin: 'left center' });
  homeAnimations.add(gsap.from('.footer_divider', {
    scaleX: 0, duration: 0.8, ease: 'power2.out', paused: true,
  }));
  gsap.set('.logo_hero-wrapper', { autoAlpha: 1 });
  homeAnimations.add(revealWordmark({ duration: 0.5, ease: 'power2.out', paused: true }));
  scope.on(document, 'loaderComplete', () => {
    homeRevealed = true;
    homeAnimations.forEach(animation => animation.play());
  });
  function initLogoRevealLoader() {
    const wrap = document.querySelector('[data-load-wrap]');
    if (!wrap) return;
    if (!showWelcome || welcomeCompleted) {
      gsap.set(wrap, { display: 'none' });
      document.dispatchEvent(new CustomEvent('loaderComplete'));
      document.dispatchEvent(new CustomEvent('loaderExited'));
      return;
    }
    // The root's stable gutter clips fixed overlays even at viewport width.
    // Release it only while Welcome owns the screen, then restore normal layout.
    const html = document.documentElement;
    html.classList.add('welcome-active');
    scope.add(() => html.classList.remove('welcome-active'));
    const container = wrap.querySelector('[data-load-container]');
    const progressBar = wrap.querySelector('[data-load-progress]');
    const water = wrap.querySelector('[data-load-water]');
    const waterState = { progress: 0 };
    function updateWater() {
      const progress = waterState.progress;
      // Finish at the outline's top edge so a full word immediately exits.
      const level = 530 - 385 * progress;
      const amplitude = 14 * Math.sin(Math.PI * progress);
      const points = [];
      for (let x = 0; x <= 2400; x += 20) {
        const y = level + amplitude * Math.sin(x / 110 - progress * Math.PI * 8)
          + amplitude * 0.3 * Math.sin(x / 65 + progress * Math.PI * 6);
        points.push(`${x === 0 ? 'M' : 'L'}${x} ${y}`);
      }
      water?.setAttribute('d', `${points.join(' ')} L2400 650 L0 650 Z`);
    }
  // Blocca lo scroll
  if (window.lenis) window.lenis.stop();
// Main loader timeline
  const loadTimeline = gsap
    .timeline({
      paused: true,
      defaults: {
        ease: 'loader',
        duration: 3,
      },
      onComplete: () => {
        welcomeCompleted = true;
        html.classList.remove('welcome-active');
        // Sblocca lo scroll
        if (window.lenis) window.lenis.start();
        document.dispatchEvent(new CustomEvent('loaderExited'));
      },
    })
      .set(wrap, { display: 'block', yPercent: 0, force3D: true, willChange: 'transform' })
      .to(progressBar, { scaleX: 1 })
      .to(waterState, { progress: 1, ease: 'none', onUpdate: updateWater }, '<')
      .addLabel('hideContent')
      // Move one pre-composited overlay instead of repainting/fading the SVG
      // and translating two separate full-screen layers during the handoff.
      .to(wrap, { yPercent: -101, force3D: true, duration: 0.65, ease: 'power2.out' }, 'hideContent')
      .call(() => document.dispatchEvent(new CustomEvent('loaderComplete')), [], 'hideContent')
      .set(wrap, { display: 'none', willChange: 'auto' });
    // The united vector outline is independent of font loading.
    gsap.set(container, { autoAlpha: 1 });
    loadTimeline.play(0);
  }
  initLogoRevealLoader();
}
