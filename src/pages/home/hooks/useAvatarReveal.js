import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function useAvatarReveal(root) {
  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      root.current.querySelectorAll('.portfolio-placeholder').forEach(portrait => {
        const rect = portrait.getBoundingClientRect();
        const initiallyVisible = rect.top < window.innerHeight && rect.bottom > 0;
        if (initiallyVisible) {
          // Match the text entrance for the portrait already visible on arrival.
          gsap.fromTo(portrait, { opacity: 0 }, {
            opacity: 1, duration: 0.9, ease: 'power3.out', clearProps: 'opacity',
          });
          return;
        }
        gsap.fromTo(portrait, {
          opacity: 0,
          clipPath: 'inset(100% 0% 0% 0%)',
        }, {
          opacity: 1,
          clipPath: 'inset(0% 0% 0% 0%)',
          ease: 'none',
          scrollTrigger: {
            trigger: portrait,
            start: 'top 95%',
            end: 'top 55%',
            scrub: 0.4,
            once: true,
            invalidateOnRefresh: true,
          },
        });
      });
    }, root);
    return () => media.revert();
  }, [root]);
}
