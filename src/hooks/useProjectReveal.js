import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(SplitText, ScrollTrigger);

const textSelector = 'h1, h2, h3, h4, h5, h6, p, blockquote, li, .project-tag, .next-project-description';
const independent = '.consultation-chart, .cms-timeline, .survey-doughnut, .case-study-legend, .project-footer, .next-project-arrow, [aria-hidden="true"]';

export default function useProjectReveal(root, project) {
  useLayoutEffect(() => {
    const page = root.current;
    if (!page || !('IntersectionObserver' in window)) return;
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      let disposed = false;
      let ready = false;
      let imagesStarted = false;
      let refreshFrame = 0;
      const animations = new Set();
      const splits = [];
      const pending = new Set();
      const text = [...page.querySelectorAll(textSelector)].filter(owner =>
        !owner.closest(`${independent}, [data-reveal="none"]`) && !owner.querySelector(`${textSelector}, svg, img, button, a`)
        && owner.textContent.trim());
      const images = [...page.querySelectorAll('.hero-image-section img, .project-details img')]
        .filter(image => !image.closest(independent));
      const covered = () => document.documentElement.hasAttribute('data-route-transition')
        && !document.documentElement.hasAttribute('data-route-revealing');
      const register = animation => { animations.add(animation); return animation; };
      gsap.set(text, { opacity: 0 });
      gsap.set(images, { opacity: 0 });

      const revealText = owner => {
        let complete = false;
        const split = SplitText.create(owner, {
          type: 'lines', mask: 'lines', autoSplit: true, aria: 'auto',
          onSplit(self) {
            if (complete || disposed) return;
            return register(gsap.fromTo(self.lines, { yPercent: 115, opacity: 0 }, {
              yPercent: 0, opacity: 1, duration: 0.9,
              stagger: { each: 0.1, amount: Math.min((self.lines.length - 1) * 0.1, 0.3) },
              ease: 'power3.out', clearProps: 'transform,opacity',
              paused: covered(), onComplete: () => { complete = true; },
            }));
          },
        });
        splits.push(split);
        gsap.set(owner, { clearProps: 'opacity' });
      };
      const startImages = () => {
        if (imagesStarted) return;
        imagesStarted = true;
        const bounds = page.getBoundingClientRect();
        images.forEach(image => {
          const rect = image.getBoundingClientRect();
          const visible = rect.top < bounds.bottom && rect.bottom > bounds.top;
          if (visible) {
            register(gsap.fromTo(image, { opacity: 0 }, {
              opacity: 1, duration: 0.9, ease: 'power3.out', clearProps: 'opacity',
            }));
          } else {
            register(gsap.fromTo(image, { opacity: 0 }, {
              opacity: 1, duration: 0.9, ease: 'power3.out', clearProps: 'opacity',
              scrollTrigger: {
                trigger: image, scroller: page, start: 'top bottom',
                once: true, invalidateOnRefresh: true,
              },
            }));
          }
        });
      };
      const playReady = () => {
        if (disposed || !ready || covered()) return;
        pending.forEach(owner => { revealText(owner); pending.delete(owner); });
        animations.forEach(animation => {
          if (!animation.scrollTrigger && animation.paused() && animation.progress() < 1) animation.play();
        });
        startImages();
      };
      const observer = new IntersectionObserver(records => {
        records.forEach(entry => {
          if (!entry.isIntersecting) { pending.delete(entry.target); return; }
          pending.add(entry.target);
        });
        if (ready && !covered()) {
          pending.forEach(owner => observer.unobserve(owner));
          playReady();
        }
      }, { root: page, threshold: 0, rootMargin: '0px 0px -10% 0px' });
      text.forEach(owner => observer.observe(owner));
      const routeObserver = new MutationObserver(() => {
        if (covered()) {
          animations.forEach(animation => {
            if (!animation.scrollTrigger && animation.progress() < 1) animation.pause();
          });
        } else {
          pending.forEach(owner => observer.unobserve(owner));
          playReady();
        }
      });
      routeObserver.observe(document.documentElement, {
        attributes: true, attributeFilter: ['data-route-transition', 'data-route-revealing'],
      });
      const refresh = () => {
        cancelAnimationFrame(refreshFrame);
        refreshFrame = requestAnimationFrame(() => { if (!disposed) ScrollTrigger.refresh(); });
      };
      const begin = () => {
        if (disposed || ready) return;
        ready = true;
        // Prepare visible text before the first observer delivery; font changes
        // are handled by SplitText autoSplit without delaying the entrance.
        const bounds = page.getBoundingClientRect();
        text.forEach(owner => {
          const rect = owner.getBoundingClientRect();
          if (rect.top < bounds.bottom && rect.bottom > bounds.top) pending.add(owner);
        });
        if (!covered()) pending.forEach(owner => observer.unobserve(owner));
        playReady();
        refresh();
      };
      begin();
      document.fonts.ready.then(() => { if (!disposed) refresh(); });
      page.addEventListener('load', refresh, true);
      const focus = event => {
        text.forEach(owner => {
          if (owner === event.target || owner.contains(event.target)) {
            observer.unobserve(owner);
            pending.delete(owner);
            gsap.set(owner, { clearProps: 'opacity' });
          }
        });
      };
      page.addEventListener('focusin', focus);
      return () => {
        disposed = true;
        cancelAnimationFrame(refreshFrame);
        observer.disconnect();
        routeObserver.disconnect();
        page.removeEventListener('load', refresh, true);
        page.removeEventListener('focusin', focus);
        animations.forEach(animation => { animation.scrollTrigger?.kill(); animation.kill(); });
        splits.forEach(split => split.revert());
        gsap.set([...text, ...images], { clearProps: 'opacity,clipPath' });
      };
    }, page);
    return () => media.revert();
  }, [root, project]);
}
