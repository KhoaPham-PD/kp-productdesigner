(() => {
  const section = document.querySelector('.career-journey');
  if (!section) return;
  const images = [...section.querySelectorAll('.career-image-wrap')];
  const pointer = matchMedia('(hover: hover) and (pointer: fine)');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const supportsMask = CSS.supports('mask-image', 'radial-gradient(black, transparent)') || CSS.supports('-webkit-mask-image', 'radial-gradient(black, transparent)');
  let frame = 0, previous = 0, x = 0, y = 0, targetX = 0, targetY = 0;
  let power = 0, targetPower = 0, started = false;
  let boxes = [];
  const enabled = () => supportsMask && pointer.matches && !reducedMotion.matches;
  const measure = () => { boxes = images.map(image => ({ image, rect: image.getBoundingClientRect() })); };
  const reset = () => {
    cancelAnimationFrame(frame); frame = 0; previous = 0;
    power = targetPower = 0; started = false;
    images.forEach(image => {
      image.style.removeProperty('--chroma-power');
      image.style.removeProperty('--chroma-x');
      image.style.removeProperty('--chroma-y');
    });
  };
  const tick = time => {
    frame = 0;
    const dt = previous ? Math.min((time - previous) / 1000, .05) : 1 / 60;
    previous = time;
    const follow = 1 - Math.exp(-dt / .09);
    x += (targetX - x) * follow; y += (targetY - y) * follow;
    power += (targetPower - power) * (1 - Math.exp(-dt / (targetPower ? .08 : .18)));
    const settled = Math.abs(targetX - x) < .1 && Math.abs(targetY - y) < .1 && Math.abs(targetPower - power) < .002;
    if (settled) { x = targetX; y = targetY; power = targetPower; previous = 0; }
    boxes.forEach(({ image, rect }) => {
      if (!power || x < rect.left - 220 || x > rect.right + 220 || y < rect.top - 220 || y > rect.bottom + 220) {
        image.style.removeProperty('--chroma-power'); return;
      }
      image.style.setProperty('--chroma-x', `${x - rect.left}px`);
      image.style.setProperty('--chroma-y', `${y - rect.top}px`);
      image.style.setProperty('--chroma-power', power.toFixed(4));
    });
    if (!settled) frame = requestAnimationFrame(tick);
  };
  const schedule = () => { if (!frame) frame = requestAnimationFrame(tick); };
  section.addEventListener('pointermove', event => {
    if (!enabled() || event.pointerType === 'touch') return;
    targetX = event.clientX; targetY = event.clientY;
    if (!started) { x = targetX; y = targetY; started = true; measure(); }
    targetPower = 1; schedule();
  }, { passive: true });
  const leave = () => { targetPower = 0; schedule(); };
  section.addEventListener('pointerleave', leave, { passive: true });
  section.addEventListener('pointercancel', leave, { passive: true });
  window.addEventListener('scroll', reset, { passive: true });
  window.addEventListener('resize', reset, { passive: true });
  window.addEventListener('blur', reset);
  const configure = () => { reset(); section.classList.toggle('career-chroma-enabled', enabled()); };
  pointer.addEventListener('change', configure);
  reducedMotion.addEventListener('change', configure);
  const observer = new ResizeObserver(reset);
  observer.observe(section);
  configure();
})();
