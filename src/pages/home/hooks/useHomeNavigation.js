import { useLayoutEffect } from 'react';

export default function useHomeNavigation({ root, track, goToRef, initialPanel, setActive }) {
  useLayoutEffect(() => {
    const panels = [...track.current.querySelectorAll('[data-panel]')];
    let activeIndex = initialPanel.current;
    let offsets = [];
    let frame = 0;
    let disposed = false;
    let userScrolled = false;
    const measure = () => {
      offsets = panels.map(panel => window.scrollY + panel.getBoundingClientRect().top);
    };
    const update = () => {
      frame = 0;
      const marker = window.scrollY + window.innerHeight * 0.35;
      let index = 0;
      offsets.forEach((top, panelIndex) => { if (top <= marker) index = panelIndex; });
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) index = panels.length - 1;
      if (activeIndex !== index) {
        activeIndex = index;
        setActive(index);
      }
    };
    const scroll = () => {
      userScrolled = true;
      if (!frame) frame = requestAnimationFrame(update);
    };
    const goTo = index => {
      if (!panels[index]) return;
      measure();
      window.scrollTo({ top: offsets[index], behavior: 'instant' });
      update();
    };
    const resized = () => { measure(); update(); };
    goToRef.current = goTo;
    measure();
    goTo(initialPanel.current);
    document.fonts.ready.then(() => {
      if (disposed) return;
      measure();
      if (!userScrolled && initialPanel.current > 0 && activeIndex === initialPanel.current) goTo(initialPanel.current);
    });
    const observer = new ResizeObserver(() => { measure(); update(); });
    panels.forEach(panel => observer.observe(panel));
    const host = root.current;
    const listeners = [
      [window, 'scroll', scroll, { passive: true }],
      [host, 'load', measure, true],
      [window, 'resize', resized],
    ];
    listeners.forEach(([element, name, handler, options]) => element.addEventListener(name, handler, options));
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      listeners.forEach(([element, name, handler, options]) => element.removeEventListener(name, handler, options));
      goToRef.current = () => {};
    };
  }, [root, track, goToRef, initialPanel, setActive]);
}
