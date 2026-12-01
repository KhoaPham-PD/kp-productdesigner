export function initStickyTitleScroll(scope) {
  const { gsap } = window
    const wraps = document.querySelectorAll('[data-sticky-title="wrap"]');
    wraps.forEach((wrap) => {
      const headings = Array.from(wrap.querySelectorAll('[data-sticky-title="heading"]'));
      const masterTl = gsap.timeline({
        scrollTrigger: {
          trigger: wrap,
          start: 'top 40%',
          end: 'bottom bottom',
          scrub: true,
        },
      });
      const revealDuration = 0.7,
        fadeOutDuration = 0.7,
        overlapOffset = 0.15;
      headings.forEach((heading, index) => {
        // Save original heading content for screen readers
        heading.setAttribute('aria-label', heading.textContent);
        const split = scope.split(heading, { type: 'words,chars' });
        // Hide all the separate words from screenreader
        split.words.forEach((word) => word.setAttribute('aria-hidden', 'true'));
        // Reset visibility on the 'stacked' headings
        gsap.set(heading, { visibility: 'visible' });
        const headingTl = gsap.timeline();
        headingTl.from(split.chars, {
          autoAlpha: 0,
          stagger: { amount: revealDuration, from: 'start' },
          duration: revealDuration,
        });
        // Animate fade-out for every heading except the last one.
        if (index < headings.length - 1) {
          headingTl.to(split.chars, {
            autoAlpha: 0,
            stagger: { amount: fadeOutDuration, from: 'end' },
            duration: fadeOutDuration,
          });
        }
        // Overlap the start of fade-in of the new heading a little bit
        if (index === 0) {
          masterTl.add(headingTl);
        } else {
          masterTl.add(headingTl, `-=${overlapOffset}`);
        }
      });
    });
  }
