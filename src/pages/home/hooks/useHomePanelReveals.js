import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(SplitText);

export default function useHomePanelReveals({ root, revealPanel, currentPanel }) {
  useLayoutEffect(() => {
    const host = root.current;
    const viewport = host.querySelector('.portfolio-viewport');
    const panels = [...host.querySelectorAll('[data-panel]')];
    const elements = [...host.querySelectorAll('h1, h2, .portfolio-heading > p, .portfolio-intro-copy > p, .portfolio-bio, blockquote, .portfolio-job-meta, .portfolio-job-project')];
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const seen = new Set();
    const running = new Map();
    let observer;
    let disposed = false;
    let ready = false;
    const finishElement = element => {
      const entry = running.get(element);
      if (entry) {
        entry.tween.kill();
        entry.split?.revert();
        running.delete(element);
      }
      gsap.set(element, { clearProps: 'transform,opacity' });
    };
    const finishRunning = () => [...running.keys()].forEach(finishElement);
    const reveal = (element, instant = false, delay = 0) => {
      if (seen.has(element)) return;
      seen.add(element);
      observer?.unobserve(element);
      if (instant || reduced.matches) { finishElement(element); return; }
      const complete = () => {
        const entry = running.get(element);
        entry?.split?.revert();
        gsap.set(element, { clearProps: 'transform,opacity' });
        running.delete(element);
      };
      if (element.matches('.portfolio-job-project, .portfolio-job-meta')) {
        const project = element.matches('.portfolio-job-project');
        const tween = gsap.fromTo(element,
          { opacity: 0, ...(project ? { y: 14 } : {}) },
          { opacity: 1, ...(project ? { y: 0 } : {}), duration: project ? 0.65 : 0.5,
            delay, ease: 'power3.out', onComplete: complete });
        running.set(element, { tween });
        return;
      }
      gsap.set(element, { clearProps: 'opacity' });
      const heading = element.matches('h1, h2');
      const split = SplitText.create(element, {
        type: heading ? 'lines,words' : 'lines', mask: 'lines',
        linesClass: 'portfolio-reveal-line',
      });
      const tween = gsap.fromTo(heading ? split.words : split.lines,
        { yPercent: 105 },
        { yPercent: 0, duration: heading ? 0.95 : 0.7,
          stagger: heading ? 0.09 : 0.05, delay, ease: 'power3.out', onComplete: complete });
      running.set(element, { tween, split });
    };
    const revealVisible = (panel, instant = false) => {
      const bounds = viewport.getBoundingClientRect();
      elements.filter(element => panel.contains(element)).forEach(element => {
        const rect = element.getBoundingClientRect();
        if (rect.top < bounds.top + viewport.clientHeight * 0.9 && rect.bottom > bounds.top) reveal(element, instant);
      });
    };
    const observe = () => {
      observer?.disconnect();
      if (reduced.matches) {
        finishRunning();
        elements.forEach(element => { seen.add(element); finishElement(element); });
        return;
      }
      observer = new IntersectionObserver(entries => {
        let projectOrder = 0;
        entries.filter(entry => entry.isIntersecting).forEach(({ target }) => {
          reveal(target, false, target.matches('.portfolio-job-project') ? Math.min(projectOrder++, 3) * 0.06 : 0);
        });
      }, { root: viewport, rootMargin: '0px 0px -10% 0px', threshold: 0 });
      elements.forEach(element => {
        if (!seen.has(element)) {
          gsap.set(element, { opacity: 0 });
          observer.observe(element);
        }
      });
    };
    const preferenceChange = () => { if (ready) observe(); };
    const focus = event => {
      elements.filter(element => element.contains(event.target)).forEach(element => {
        reveal(element, true);
        finishElement(element);
      });
    };
    document.fonts.ready.then(() => {
      if (disposed) return;
      ready = true;
      revealPanel.current = (index, instant = false) => {
        if (panels[index]) revealVisible(panels[index], instant);
      };
      observe();
      revealPanel.current(currentPanel.current);
    });
    host.addEventListener('focusin', focus);
    window.addEventListener('resize', finishRunning);
    reduced.addEventListener('change', preferenceChange);
    return () => {
      disposed = true;
      observer?.disconnect();
      finishRunning();
      elements.forEach(finishElement);
      host.removeEventListener('focusin', focus);
      window.removeEventListener('resize', finishRunning);
      reduced.removeEventListener('change', preferenceChange);
      revealPanel.current = () => {};
    };
  }, [root, revealPanel, currentPanel]);
}
