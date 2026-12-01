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

export function initializeHeroLoader(scope) {
  const { gsap, CustomEase, SplitText } = window
  function revealWordmark(options) {
    // A fixed end position prevents a second tween or resize from retaining
    // the entrance offset and pushing the wordmark below the clipped Hero.
    return gsap.fromTo('.logo_hero-wrapper', { opacity: 0, y: '4em' }, {
      ...options, opacity: 1, y: 0, overwrite: 'auto',
    })
  }
  scope.on(document, 'loaderComplete', () => {
    document.querySelectorAll('[data-split="hero"]').forEach((heading) => {
      gsap.set(heading, { autoAlpha: 1 });
      scope.split(heading, {
        type: 'lines',
        mask: 'lines',
        autoSplit: true,
        onSplit: function (instance) {
          return gsap.from(instance.lines, {
            yPercent: 110,
            duration: 0.8,
            stagger: 0.08,
            ease: 'expo.out',
          });
        },
      });
    });
  });
  //loader
  gsap.registerPlugin(CustomEase, SplitText);
  CustomEase.create('loader', '0.85, 0, 0.15, 1');
  function initLogoRevealLoader() {
    const wrap = document.querySelector('[data-load-wrap]');
    if (!wrap) return;
    if (!showWelcome) {
      gsap.set(wrap, { display: 'none' });
      document.dispatchEvent(new CustomEvent('loaderComplete'));
      return;
    }
    const container = wrap.querySelector('[data-load-container]');
    const bg = wrap.querySelector('[data-load-bg]');
    const progressBar = wrap.querySelector('[data-load-progress]');
    const logo = wrap.querySelector('[data-load-logo]');
    const textElements = Array.from(wrap.querySelectorAll('[data-load-text]'));
    // Reset targets that are * not * split text targets
    const resetTargets = Array.from(wrap.querySelectorAll('[data-load-reset]:not([data-load-text])'));
  // Blocca lo scroll
  if (window.lenis) window.lenis.stop();
// Main loader timeline
  const loadTimeline = gsap
    .timeline({
      defaults: {
        ease: 'loader',
        duration: 3,
      },
      onComplete: () => {
        // Sblocca lo scroll
        if (window.lenis) window.lenis.start();
      },
    })
      .set(wrap, { display: 'block' })
      .to(progressBar, { scaleX: 1 })
      .to(logo, { clipPath: 'inset(0% 0% 0% 0%)' }, '<')
      .to(container, { autoAlpha: 0, duration: 0.5 })
      .to(progressBar, { scaleX: 0, transformOrigin: 'right center', duration: 0.5 }, '<')
      .add('hideContent', '<')
      .to(bg, { yPercent: -101, duration: 1 }, 'hideContent')
      .call(() => document.dispatchEvent(new CustomEvent('loaderComplete')), [], 'hideContent+=0.5')
      .set(wrap, { display: 'none' });
    // If there are items to hide FOUC for, reset them at the start
    if (resetTargets.length) {
      loadTimeline.set(resetTargets, { autoAlpha: 1 }, 0);
    }
    // If there's text items, split them, and add to load timeline
    if (textElements.length >= 2) {
      const firstWord = scope.split(textElements[0], { type: 'lines,chars', mask: 'lines' });
      const secondWord = scope.split(textElements[1], { type: 'lines,chars', mask: 'lines' });
      // Set initial states of the text elements and letters
      gsap.set([firstWord.chars, secondWord.chars], { autoAlpha: 0, yPercent: 125 });
      gsap.set(textElements, { autoAlpha: 1 });
      // first text in
      loadTimeline.to(
        firstWord.chars,
        {
          autoAlpha: 1,
          yPercent: 0,
          duration: 0.6,
          stagger: { each: 0.02 },
        },
        0,
      );
      // first text out while second text in
      loadTimeline.to(
        firstWord.chars,
        {
          autoAlpha: 0,
          yPercent: -125,
          duration: 0.4,
          stagger: { each: 0.02 },
        },
        '>+=0.4',
      );
      loadTimeline.to(
        secondWord.chars,
        {
          autoAlpha: 1,
          yPercent: 0,
          duration: 0.6,
          stagger: { each: 0.02 },
        },
        '<',
      );
      // second text out
      loadTimeline.to(
        secondWord.chars,
        {
          autoAlpha: 0,
          yPercent: -125,
          duration: 0.4,
          stagger: { each: 0.02 },
        },
        'hideContent-=0.5',
      );
    }
  }
  // Initialize Logo Reveal Loader
  scope.on(document, 'loaderComplete', () => {
  const bottomFooterA = document.querySelector('.bottom_footer-a');
  if (bottomFooterA) {
    gsap.set(bottomFooterA, { autoAlpha: 1 });
    scope.split(bottomFooterA, {
      type: 'lines',
      mask: 'lines',
      autoSplit: true,
      aria: 'none',
      onSplit(instance) {
        return gsap.from(instance.lines, {
          opacity: 0,
          y: '1em',
          duration: 0.5,
          ease: 'power2.inOut',
          stagger: 0.1
        });
      }
    });
  }
  gsap.set('.footer_divider', { autoAlpha: 1 });
  gsap.from('.footer_divider', {
    width: '0%',
    duration: 1,
    ease: 'power2.inOut'
  });
  gsap.set('.logo_hero-wrapper', { autoAlpha: 1 });
  revealWordmark({
    opacity: 0,
    y: '4em',
    duration: 0.5,
    ease: 'power2.inOut'
  });
});
  initLogoRevealLoader();
}
