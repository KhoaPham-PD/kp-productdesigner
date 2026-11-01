import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { canRevealCareerRow, careerHeadingDuration, careerRowDuration, careerHeadingLead } from './career-reveal';

// One coordinator prioritizes the heading, then starts each company's elements together.
export default function useCareerRowReveal(root) {
  useLayoutEffect(() => {
    const host = root.current;
    const heading = host.querySelector('#journey-title');
    const headingLine = heading.querySelector('.portfolio-career-heading-line');
    const rows = [...host.querySelectorAll('.portfolio-journey .portfolio-job')];
    if (!('IntersectionObserver' in window)) return;
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      let covered = host.classList.contains('portfolio-home--menu-open');
      let routeCovered = document.documentElement.hasAttribute('data-route-transition');
      let headingVisible = false;
      let headingReleased = false;
      let syncing = false;
      const entries = new Map();
      const invalidateImages = () => host.dispatchEvent(new Event('portfolio:project-layout'));
      const play = () => {
        if (covered || routeCovered || syncing) return;
        syncing = true;
        const headingPassed = heading.getBoundingClientRect().bottom <= 0;
        if (headingPassed && headingAnimation.progress() < 1) headingAnimation.progress(1);
        else if (headingVisible && headingAnimation.progress() < 1) headingAnimation.play();
        entries.forEach(({ row, animation, visible }) => {
          if (animation.progress() >= 1 || !canRevealCareerRow({
            visible, covered, headingPassed, headingProgress: headingAnimation.progress(),
          })) return;
          row.setAttribute('data-job-revealing', '');
          animation.play();
        });
        syncing = false;
      };
      const observer = new IntersectionObserver(records => {
        records.forEach(({ target, isIntersecting }) => {
          if (target === heading) headingVisible = isIntersecting;
          else {
            const entry = entries.get(target);
            if (entry) entry.visible = isIntersecting;
          }
        });
        play();
      }, { threshold: 0, rootMargin: '0px' });
      let headingAnimation;
      headingAnimation = gsap.fromTo(headingLine, { yPercent: 115, opacity: 0 }, {
        yPercent: 0, opacity: 1, duration: careerHeadingDuration, ease: 'power3.out', paused: true,
        clearProps: 'transform,opacity',
        onUpdate: () => {
          if (headingAnimation && !headingReleased && headingAnimation.progress() >= careerHeadingLead) {
            headingReleased = true;
            play();
          }
        },
        onComplete: () => { observer.unobserve(heading); play(); },
      });
      rows.forEach(row => {
        const elements = [...row.querySelectorAll('.portfolio-job-meta, .portfolio-job-project-link')];
        const animation = gsap.fromTo(elements, { y: 24, opacity: 0 }, {
          y: 0, opacity: 1, duration: careerRowDuration, ease: 'power2.out', paused: true,
          clearProps: 'transform,opacity',
          onComplete: () => {
            observer.unobserve(row);
            row.removeAttribute('data-job-revealing');
            invalidateImages();
          },
        });
        entries.set(row, { row, elements, animation, visible: false });
        observer.observe(row);
      });
      observer.observe(heading);
      const menu = event => {
        covered = event.detail.visible;
        if (covered) {
          headingAnimation.pause();
          entries.forEach(({ animation }) => animation.pause());
        } else play();
      };
      const focus = event => {
        const entry = entries.get(event.target.closest('.portfolio-job'));
        if (entry) entry.animation.progress(1);
      };
      const route = event => {
        routeCovered = event.detail.visible;
        if (routeCovered) {
          headingAnimation.pause();
          entries.forEach(({ animation }) => animation.pause());
        } else play();
      };
      host.addEventListener('portfolio:route-visibility', route);
      host.addEventListener('portfolio:menu-visibility', menu);
      host.addEventListener('focusin', focus);
      return () => {
        observer.disconnect();
        host.removeEventListener('portfolio:route-visibility', route);
        host.removeEventListener('portfolio:menu-visibility', menu);
        host.removeEventListener('focusin', focus);
        headingAnimation.kill();
        gsap.set(headingLine, { clearProps: 'transform,opacity' });
        entries.forEach(({ row, elements, animation }) => {
          animation.kill();
          row.removeAttribute('data-job-revealing');
          gsap.set(elements, { clearProps: 'transform,opacity' });
        });
        invalidateImages();
      };
    });
    return () => media.revert();
  }, [root]);
}
