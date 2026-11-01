import { useLayoutEffect } from 'react';
import gsap from 'gsap';

// Footer controls use their own geometry and lifecycle, independent of text splitting.
export default function useFooterReveal(root) {
  useLayoutEffect(() => {
    const host = root.current;
    if (!('IntersectionObserver' in window)) return;
    const targets = [...host.querySelectorAll('.portfolio-contact a, .portfolio-next-label')];
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      let covered = host.classList.contains('portfolio-home--menu-open');
      let routeCovered = document.documentElement.hasAttribute('data-route-transition');
      const entries = new Map();
      const play = () => {
        if (covered || routeCovered) return;
        entries.forEach(({ animation, visible }) => {
          if (visible && animation.progress() < 1) animation.play();
        });
      };
      const observer = new IntersectionObserver(records => {
        records.forEach(({ target, isIntersecting }) => {
          const entry = entries.get(target);
          if (entry) entry.visible = isIntersecting;
        });
        play();
      }, { threshold: 0, rootMargin: '0px' });
      targets.forEach(target => {
        const line = target.querySelector('.portfolio-contact-line, .portfolio-inline-line');
        if (!line) return;
        const animation = gsap.fromTo(line, { yPercent: 115, opacity: 0 }, {
          yPercent: 0, opacity: 1, duration: 0.85, ease: 'power3.out', paused: true,
          clearProps: 'transform,opacity', onComplete: () => observer.unobserve(target),
        });
        entries.set(target, { animation, line, visible: false });
        observer.observe(target);
      });
      const menu = event => {
        covered = event.detail.visible;
        if (covered) entries.forEach(({ animation }) => animation.pause());
        else play();
      };
      const focus = event => {
        entries.forEach(({ animation }, target) => {
          if (target.contains(event.target)) animation.progress(1);
        });
      };
      const route = event => {
        routeCovered = event.detail.visible;
        if (routeCovered) {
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
        entries.forEach(({ animation, line }) => {
          animation.kill();
          gsap.set(line, { clearProps: 'transform,opacity' });
        });
      };
    });
    return () => media.revert();
  }, [root]);
}
