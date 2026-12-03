// Spotlight behavior adapted for this static page from React Bits Chroma Grid.
// Reference: https://reactbits.dev/components/chroma-grid
export function initializeChromaGrid(scope) {
  const root = document.querySelector('#career-journey .portfolio-jobs');
  if (!root) return;
  const cards = [...root.querySelectorAll('.portfolio-job-project-link')];
  const media = cards.map(card => card.querySelector('.portfolio-job-project'));
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const maskSupported = CSS.supports('mask-image', 'radial-gradient(black, transparent)') || CSS.supports('-webkit-mask-image', 'radial-gradient(black, transparent)');
  let raf = 0, last = 0, primed = false;
  let x = 0, y = 0, tx = 0, ty = 0, power = 0, target = 0;
  const enabled = () => maskSupported && finePointer.matches && !reduceMotion.matches;
  // Smooth falloff: full color inside the core, then a soft edge.
  const stops = Array.from({ length: 13 }, (_, i) => {
    const t = i / 12;
    const u = Math.min(1, Math.max(0, (t - .4) / .6));
    const alpha = 1 - u * u * u * (u * (u * 6 - 15) + 10);
    return `rgba(0,0,0,${alpha.toFixed(3)}) ${(t * 100).toFixed(1)}%`;
  }).join(', ');
  root.style.setProperty('--chroma-stops', stops);
  const paint = () => {
    // Read all geometry before writing styles; coordinates remain correct after scrolling.
    const nodes = [...cards, ...media.filter(Boolean)];
    const boxes = nodes.map(node => node.getBoundingClientRect());
    nodes.forEach((node, i) => {
      node.style.setProperty('--chroma-x', `${(x - boxes[i].left).toFixed(2)}px`);
      node.style.setProperty('--chroma-y', `${(y - boxes[i].top).toFixed(2)}px`);
    });
    root.style.setProperty('--chroma-power', power.toFixed(4));
  };
  const tick = now => {
    raf = 0;
    const dt = last ? Math.min(.05, (now - last) / 1000) : 1 / 60;
    last = now;
    const follow = 1 - Math.exp(-dt / (.45 * .32));
    x += (tx - x) * follow;
    y += (ty - y) * follow;
    power += (target - power) * (1 - Math.exp(-dt / (target > power ? .1 : .6 * .35)));
    const settled = Math.abs(tx - x) < .1 && Math.abs(ty - y) < .1 && Math.abs(target - power) < .002;
    if (settled) { x = tx; y = ty; power = target; last = 0; }
    paint();
    if (!settled) raf = scope.requestFrame(tick);
  };
  const wake = () => { if (!raf) raf = scope.requestFrame(tick); };
  const leave = () => { if (!enabled()) return; target = 0; wake(); };
  const reset = () => {
    scope.cancelFrame(raf); raf = 0; last = 0; primed = false;
    power = target = 0; root.style.setProperty('--chroma-power', '0');
  };
  const configure = () => { reset(); root.classList.toggle('project-chroma-enabled', enabled()); };
  scope.on(root, 'pointermove', event => {
    if (!enabled() || event.pointerType === 'touch') return;
    tx = event.clientX; ty = event.clientY;
    if (!primed || power < .02) { x = tx; y = ty; primed = true; }
    target = 1; wake();
  }, { passive: true });
  scope.on(root, 'pointerleave', leave, { passive: true });
  scope.on(root, 'pointercancel', leave, { passive: true });
  scope.on(window, 'scroll', () => { if (enabled() && power > 0) paint(); }, { passive: true });
  scope.on(window, 'resize', reset, { passive: true });
  scope.on(window, 'blur', reset);
  scope.on(document, 'visibilitychange', () => { if (document.hidden) reset(); });
  scope.on(finePointer, 'change', configure);
  scope.on(reduceMotion, 'change', configure);
  configure();
}
