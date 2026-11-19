import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Match the reference cover shutter and 0–40% graphic parallax.
export default function useHeroMotion(root) {
  useLayoutEffect(() => {
    const host = root.current;
    const hero = host.querySelector('.portfolio-intro');
    const atmosphere = hero.querySelector('.portfolio-hero-atmosphere');
    const flow = hero.querySelector('.portfolio-hero-flow');
    const media = gsap.matchMedia();
    media.add({
      motion: '(prefers-reduced-motion: no-preference)',
      desktop: '(min-width: 768px)',
      wide: '(min-width: 992px)',
      pointer: '(hover: hover) and (pointer: fine)',
    }, context => {
      if (!context.conditions.motion) return;
      const { pointer } = context.conditions;
      const rows = [...hero.querySelectorAll('.portfolio-section-shutter > span')]
        .filter(row => getComputedStyle(row).display !== 'none');
      gsap.fromTo(rows, { scaleY: 0 }, {
        scaleY: 1, transformOrigin: 'bottom center', duration: 0.1, ease: 'none',
        stagger: { each: 0.01, from: 'end' },
        scrollTrigger: {
          trigger: hero, start: 'bottom 60%', end: 'bottom top',
          scrub: 2.3, invalidateOnRefresh: true,
        },
      });
      gsap.fromTo(atmosphere, { yPercent: 0 }, {
        yPercent: 40, ease: 'none',
        scrollTrigger: {
          trigger: hero, start: 'clamp(top top)', end: 'clamp(bottom top)',
          scrub: true, invalidateOnRefresh: true,
        },
      });

      // Stop the ambient loops while offscreen, covered by navigation or hidden.
      let visible = false;
      let menuCovered = host.classList.contains('portfolio-home--menu-open');
      let routeCovered = document.documentElement.hasAttribute('data-route-transition');
      const sync = () => hero.classList.toggle('is-hero-animating', visible && !menuCovered && !routeCovered && !document.hidden);
      const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
      observer.observe(hero);
      const menu = event => { menuCovered = event.detail.visible; sync(); };
      const route = event => { routeCovered = event.detail.visible; sync(); };
      host.addEventListener('portfolio:menu-visibility', menu);
      host.addEventListener('portfolio:route-visibility', route);
      document.addEventListener('visibilitychange', sync);
      const xTo = pointer ? gsap.quickTo(flow, 'x', { duration: 1.4, ease: 'power3.out' }) : null;
      const yTo = pointer ? gsap.quickTo(flow, 'y', { duration: 1.4, ease: 'power3.out' }) : null;
      const move = event => {
        if (!pointer || !visible || menuCovered || routeCovered) return;
        const bounds = hero.getBoundingClientRect();
        xTo((event.clientX / bounds.width - 0.5) * 38);
        yTo(((event.clientY - bounds.top) / bounds.height - 0.5) * 28);
      };
      const leave = () => { xTo?.(0); yTo?.(0); };
      hero.addEventListener('pointermove', move);
      hero.addEventListener('pointerleave', leave);
      return () => {
        observer.disconnect();
        host.removeEventListener('portfolio:menu-visibility', menu);
        host.removeEventListener('portfolio:route-visibility', route);
        document.removeEventListener('visibilitychange', sync);
        hero.removeEventListener('pointermove', move);
        hero.removeEventListener('pointerleave', leave);
        xTo?.tween.kill();
        yTo?.tween.kill();
        hero.classList.remove('is-hero-animating');
      };
    }, host);
    return () => media.revert();
  }, [root]);
}
