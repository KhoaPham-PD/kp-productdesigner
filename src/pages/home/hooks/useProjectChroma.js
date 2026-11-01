import { useEffect } from 'react';

// One shared spotlight crosses project images without changing page scrolling.
export default function useProjectChroma(root, areaSelector = '.portfolio-journey', imageSelector = '.portfolio-job-project', activeClass = 'has-project-chroma', radius = 320) {
  useEffect(() => {
    const area = areaSelector ? root.current.querySelector(areaSelector) : root.current;
    const images = [...area.querySelectorAll(imageSelector)];
    const pointer = matchMedia('(hover: hover) and (pointer: fine)');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const supported = CSS.supports('mask-image', 'radial-gradient(black, transparent)')
      || CSS.supports('-webkit-mask-image', 'radial-gradient(black, transparent)');
    let frame = 0;
    let last = 0;
    let x = 0;
    let y = 0;
    let targetX = 0;
    let targetY = 0;
    let power = 0;
    let targetPower = 0;
    let primed = false;
    let boundsDirty = true;
    let bounds = [];
    const visible = new Set();
    const lit = new Set();
    const visibility = new IntersectionObserver(entries => {
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) visible.add(target);
        else {
          visible.delete(target);
          if (lit.delete(target)) target.style.removeProperty('--chroma-power');
        }
      });
      boundsDirty = true;
    }, { rootMargin: `${radius}px` });
    images.forEach(image => visibility.observe(image));
    const enabled = () => supported && pointer.matches && !reduced.matches;
    const paint = () => {
      // Read geometry together only after layout/scroll changes, never interleaved
      // with per-image style writes on every animation frame.
      if (boundsDirty) {
        bounds = [...visible].map(image => ({ image, box: image.getBoundingClientRect() }));
        boundsDirty = false;
      }
      bounds.forEach(({ image, box }) => {
        if (!power || x < box.left - radius || x > box.right + radius
          || y < box.top - radius || y > box.bottom + radius) {
          if (lit.delete(image)) image.style.removeProperty('--chroma-power');
          return;
        }
        lit.add(image);
        image.style.setProperty('--chroma-x', `${x - box.left}px`);
        image.style.setProperty('--chroma-y', `${y - box.top}px`);
        image.style.setProperty('--chroma-power', power);
      });
    };
    const tick = now => {
      frame = 0;
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 1 / 60;
      last = now;
      const follow = 1 - Math.exp(-dt / 0.09);
      x += (targetX - x) * follow;
      y += (targetY - y) * follow;
      power += (targetPower - power) * (1 - Math.exp(-dt / (targetPower ? 0.08 : 0.18)));
      const settled = Math.abs(targetX - x) < 0.1 && Math.abs(targetY - y) < 0.1
        && Math.abs(targetPower - power) < 0.002;
      if (settled) { x = targetX; y = targetY; power = targetPower; last = 0; }
      paint();
      if (!settled) frame = requestAnimationFrame(tick);
    };
    const wake = () => { if (!frame) frame = requestAnimationFrame(tick); };
    const move = event => {
      if (!enabled() || document.documentElement.hasAttribute('data-route-transition')
        || event.target.closest('[data-job-revealing]') || event.pointerType === 'touch') return;
      targetX = event.clientX;
      targetY = event.clientY;
      if (!primed || power < 0.02) { x = targetX; y = targetY; primed = true; }
      targetPower = 1;
      wake();
    };
    const leave = () => { targetPower = 0; wake(); };
    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      last = 0;
      power = targetPower = 0;
      primed = false;
      boundsDirty = true;
      lit.forEach(image => image.style.removeProperty('--chroma-power'));
      lit.clear();
    };
    const preference = () => {
      reset();
      area.classList.toggle(activeClass, enabled());
    };
    preference();
    const host = root.current;
    host.addEventListener('portfolio:project-layout', reset);
    host.addEventListener('portfolio:route-visibility', reset);
    const layout = new ResizeObserver(() => { boundsDirty = true; });
    layout.observe(area);
    images.forEach(image => layout.observe(image));
    const listeners = [
      [area, 'pointermove', move], [area, 'pointerleave', leave],
      [area, 'pointercancel', leave], [window, 'scroll', reset],
      [area, 'scroll', reset],
      [window, 'resize', reset], [window, 'blur', reset],
      [pointer, 'change', preference], [reduced, 'change', preference],
    ];
    listeners.forEach(([target, event, handler]) => target.addEventListener(event, handler, { passive: true }));
    return () => {
      reset();
      host.removeEventListener('portfolio:project-layout', reset);
      host.removeEventListener('portfolio:route-visibility', reset);
      visibility.disconnect();
      layout.disconnect();
      area.classList.remove(activeClass);
      images.forEach(image => {
        image.style.removeProperty('--chroma-x');
        image.style.removeProperty('--chroma-y');
      });
      listeners.forEach(([target, event, handler]) => target.removeEventListener(event, handler));
    };
  }, [root, areaSelector, imageSelector, activeClass, radius]);
}
