import { useLayoutEffect } from 'react';
import gsap from 'gsap';

export default function useHomeNavigation({ root, track, goToRef, revealPanel, currentPanel, initialPanel, setActive }) {
  useLayoutEffect(() => {
    const viewport = track.current.parentElement;
    const panels = [...track.current.querySelectorAll('[data-panel]')];
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
    const visited = new Set([initialPanel.current]);
    let offsets = [];
    let frame = 0;
    let disposed = false;
    let tween;
    let destination = viewport.scrollTop;
    const clamp = value => Math.max(0, Math.min(viewport.scrollHeight - viewport.clientHeight, value));
    const measure = () => {
      const top = viewport.getBoundingClientRect().top;
      offsets = panels.map(panel => viewport.scrollTop + panel.getBoundingClientRect().top - top);
      destination = clamp(destination);
    };
    const update = () => {
      frame = 0;
      const marker = viewport.scrollTop + viewport.clientHeight * 0.35;
      let index = 0;
      offsets.forEach((top, panelIndex) => { if (top <= marker) index = panelIndex; });
      if (viewport.scrollTop + viewport.clientHeight >= viewport.scrollHeight - 2) index = panels.length - 1;
      if (currentPanel.current !== index) {
        currentPanel.current = index;
        setActive(index);
        if (!visited.has(index)) {
          visited.add(index);
          revealPanel.current(index, reduced.matches);
        }
      }
    };
    const stop = () => {
      tween?.kill();
      tween = null;
      destination = viewport.scrollTop;
    };
    const move = (top, smooth = true) => {
      tween?.kill();
      destination = clamp(top);
      if (!smooth || reduced.matches) {
        tween = null;
        viewport.scrollTo({ top: destination, behavior: 'instant' });
        update();
        return;
      }
      tween = gsap.to(viewport, {
        scrollTop: destination, duration: 0.65, ease: 'power3.out', overwrite: true,
        onComplete: () => { tween = null; destination = viewport.scrollTop; },
      });
    };
    const scroll = () => {
      if (!tween) destination = viewport.scrollTop;
      if (!frame) frame = requestAnimationFrame(update);
    };
    const wheel = event => {
      if (event.ctrlKey || reduced.matches || !finePointer.matches
        || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
      if (root.current.classList.contains('portfolio-home--menu-open')) return;
      // Preserve native scrolling for any nested scrolling controls.
      for (let element = event.target; element && element !== viewport; element = element.parentElement) {
        if (element.matches?.('input, textarea, select, [contenteditable="true"]')) return;
        if (element.scrollHeight > element.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(element).overflowY)) return;
      }
      event.preventDefault();
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? viewport.clientHeight : 1;
      const delta = event.deltaY * unit;
      // A reversal responds from the visible position instead of queued momentum.
      const base = tween && Math.sign(delta) !== Math.sign(destination - viewport.scrollTop)
        ? viewport.scrollTop : destination;
      move(base + delta);
    };
    const goTo = (index, smooth = true) => {
      if (!panels[index]) return;
      measure();
      move(offsets[index], smooth);
    };
    const resized = () => { stop(); measure(); update(); };
    const keydown = event => {
      if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '].includes(event.key)) stop();
    };
    goToRef.current = goTo;
    measure();
    goTo(initialPanel.current, false);
    document.fonts.ready.then(() => {
      if (disposed) return;
      measure();
      if (initialPanel.current > 0 && currentPanel.current === initialPanel.current) goTo(initialPanel.current, false);
    });
    const observer = new ResizeObserver(() => { measure(); update(); });
    observer.observe(viewport);
    panels.forEach(panel => observer.observe(panel));
    const host = root.current;
    const listeners = [
      [viewport, 'scroll', scroll, { passive: true }],
      [viewport, 'wheel', wheel, { passive: false }],
      [viewport, 'pointerdown', stop], [viewport, 'touchstart', stop, { passive: true }],
      [host, 'keydown', keydown], [host, 'load', measure, true],
      [window, 'resize', resized], [window, 'blur', stop],
      [reduced, 'change', resized], [finePointer, 'change', resized],
    ];
    // Stop pending momentum as soon as the menu makes the viewport inert.
    const menuObserver = new MutationObserver(() => { if (viewport.inert) stop(); });
    menuObserver.observe(viewport, { attributes: true, attributeFilter: ['inert'] });
    listeners.forEach(([element, name, handler, options]) => element.addEventListener(name, handler, options));
    return () => {
      disposed = true;
      stop();
      cancelAnimationFrame(frame);
      observer.disconnect();
      menuObserver.disconnect();
      listeners.forEach(([element, name, handler, options]) => element.removeEventListener(name, handler, options));
      goToRef.current = () => {};
    };
  }, [root, track, goToRef, revealPanel, currentPanel, initialPanel, setActive]);
}
