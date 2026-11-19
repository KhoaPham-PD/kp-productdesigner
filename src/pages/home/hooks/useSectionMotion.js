import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

export default function useSectionMotion(root) {
  useLayoutEffect(() => {
    const host = root.current;
    const about = host.querySelector('.portfolio-about');
    const media = gsap.matchMedia();
    media.add({
      motion: '(prefers-reduced-motion: no-preference)',
      desktop: '(min-width: 768px)',
      wide: '(min-width: 992px)',
    }, context => {
      if (!context.conditions.motion) return;
      const rows = [...about.querySelectorAll('.portfolio-section-shutter > span')]
        .filter(row => getComputedStyle(row).display !== 'none');
      gsap.fromTo(rows, { scaleY: 0 }, {
        scaleY: 1, transformOrigin: 'bottom center', duration: 0.1,
        stagger: { each: 0.01, from: 'end' }, ease: 'none',
        scrollTrigger: { trigger: about, start: 'bottom 60%', end: 'bottom top', scrub: 2.3, invalidateOnRefresh: true },
      });

      // Only this hook splits the bio; other headings retain their entrance masks.
      const split = SplitText.create(about.querySelector('.portfolio-bio'), {
        type: 'words,chars', aria: 'auto', autoSplit: true,
        onSplit(instance) {
          return gsap.fromTo(instance.chars, { opacity: 0.2 }, {
            opacity: 1, stagger: 0.1, ease: 'none',
            scrollTrigger: { trigger: about.querySelector('.portfolio-bio'), start: 'top 90%', end: 'center 40%', scrub: true },
          });
        },
      });

      if (context.conditions.desktop) {
        gsap.fromTo(about.querySelectorAll('.portfolio-placeholder > img'), { yPercent: 10, scale: 1.22 }, {
          yPercent: -10, scale: 1.22, ease: 'none',
          scrollTrigger: { trigger: about.querySelector('.portfolio-about-image'), start: 'clamp(top bottom)', end: 'clamp(bottom top)', scrub: true },
        });
        host.querySelectorAll('.portfolio-job-project').forEach(image => {
          gsap.fromTo(image, { '--project-parallax': '8%' }, {
            '--project-parallax': '-8%', ease: 'none',
            scrollTrigger: { trigger: image.closest('.portfolio-job'), start: 'clamp(top bottom)', end: 'clamp(bottom top)', scrub: true },
          });
        });
      }
      return () => split.revert();
    }, host);
    return () => media.revert();
  }, [root]);
}
