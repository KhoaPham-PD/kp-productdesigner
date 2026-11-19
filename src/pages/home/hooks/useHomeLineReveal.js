import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { isLineReady, lineRevealThreshold } from './line-reveal';

gsap.registerPlugin(SplitText);

// Intro/About only. Career and footer each own their separate reveal lifecycle.
export default function useHomeLineReveal(root) {
  useLayoutEffect(() => {
    const host = root.current;
    if (!('IntersectionObserver' in window)) return;
    const targets = [...host.querySelectorAll(
      '.portfolio-intro h1, .portfolio-heading > p, .portfolio-intro-copy > p, '
      + '.portfolio-about h2, .portfolio-about blockquote',
    )];
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      let disposed = false;
      let ready = false;
      let resizeFrame = 0;
      let splits = [];
      let menuCovered = host.classList.contains('portfolio-home--menu-open');
      let routeCovered = document.documentElement.hasAttribute('data-route-transition');
      let measuredWidth = host.clientWidth;
      const started = new Set();
      const entries = new Map();
      const playReady = () => entries.forEach(entry => {
        if (!entry.intersection || !isLineReady(entry.intersection, menuCovered || routeCovered)
          || entry.animation.progress() >= 1 || entry.animation.isActive()) return;
        started.add(entry.owner);
        entry.animation.play();
      });
      const observer = new IntersectionObserver(records => {
        records.forEach(record => {
          const entry = entries.get(record.target);
          if (entry) entry.intersection = record;
        });
        playReady();
      }, { threshold: lineRevealThreshold, rootMargin: '0px 0px -10% 0px' });
      const clear = () => {
        observer.disconnect();
        entries.forEach(({ animation, line }) => {
          animation.kill();
          gsap.set(line, { clearProps: 'transform,opacity' });
        });
        entries.clear();
        splits.forEach(split => split.revert());
        splits = [];
      };
      const build = () => {
        if (disposed) return;
        clear();
        targets.forEach(owner => {
          gsap.set(owner, { clearProps: 'opacity' });
          if (!owner.getClientRects().length || started.has(owner)) return;
          const fixedMasks = [...owner.querySelectorAll('.portfolio-name-mask')];
          const split = fixedMasks.length ? null : SplitText.create(owner, {
            type: 'lines', mask: 'lines', linesClass: 'portfolio-masked-line', aria: 'auto',
          });
          if (split) splits.push(split);
          const masks = split ? split.masks : fixedMasks;
          const lines = split ? split.lines : fixedMasks.map(mask => mask.firstElementChild);
          const isHero = !!owner.closest('.portfolio-intro');
          lines.forEach((line, index) => {
            const animation = gsap.fromTo(line, { yPercent: isHero ? 110 : 115, opacity: isHero ? 1 : 0 }, {
              yPercent: 0, opacity: 1, duration: isHero ? 0.8 : 0.9,
              delay: Math.min(index * (isHero ? 0.08 : 0.1), 0.3), ease: isHero ? 'expo.out' : 'power3.out', paused: true,
              clearProps: 'transform,opacity', onComplete: () => observer.unobserve(masks[index]),
            });
            entries.set(masks[index], { owner, line, animation });
            observer.observe(masks[index]);
          });
        });
        ready = true;
      };
      gsap.set(targets, { opacity: 0 });
      const fallback = setTimeout(() => {
        if (disposed || ready) return;
        // Expose visible text if fonts are slow, keeping offscreen reveals pending.
        targets.forEach(target => {
          const rect = target.getBoundingClientRect();
          if (rect.top < innerHeight && rect.bottom > 0) started.add(target);
        });
        build();
      }, 1500);
      document.fonts.ready.then(() => { clearTimeout(fallback); build(); });
      const resize = () => {
        if (!ready || host.clientWidth === measuredWidth) return;
        measuredWidth = host.clientWidth;
        cancelAnimationFrame(resizeFrame);
        resizeFrame = requestAnimationFrame(build);
      };
      const menu = event => {
        menuCovered = event.detail.visible;
        if (menuCovered) entries.forEach(({ animation }) => animation.pause());
        else playReady();
      };
      const route = event => {
        routeCovered = event.detail.visible;
        if (routeCovered) entries.forEach(({ animation }) => animation.pause());
        else playReady();
      };
      host.addEventListener('portfolio:route-visibility', route);
      host.addEventListener('portfolio:menu-visibility', menu);
      window.addEventListener('resize', resize);
      return () => {
        disposed = true;
        clearTimeout(fallback);
        cancelAnimationFrame(resizeFrame);
        host.removeEventListener('portfolio:route-visibility', route);
        host.removeEventListener('portfolio:menu-visibility', menu);
        window.removeEventListener('resize', resize);
        clear();
        gsap.set(targets, { clearProps: 'opacity' });
      };
    });
    return () => media.revert();
  }, [root]);
}
