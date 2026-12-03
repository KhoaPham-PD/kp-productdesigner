export function initializeContourBackground(scope) {
  const section = document.querySelector('[data-contour-background]');
  if (!section) return;
  const layer = document.createElement('div');
  layer.className = 'contour-background';
  layer.setAttribute('aria-hidden', 'true');
  const canvas = document.createElement('canvas');
  layer.append(canvas);
  section.prepend(layer);
  scope.add(() => layer.remove());
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
  let width = 0, height = 0, visible = false, frame = 0;
  const pointer = { x: 0, y: 0, active: false };
  let lines = [], settling = false, lastTime = 0;

  function buildLines() {
    const scale = Math.max(width, height);
    lines = Array.from({ length: 30 }, (_, line) => {
      const radius = scale * (.055 + line * .026);
      const samples = Math.max(120, Math.ceil(2 * Math.PI * radius / 7));
      return Array.from({ length: samples }, (_, step) => {
        const angle = step / samples * Math.PI * 2;
        const ripple = 1 + .11 * Math.sin(angle * 3 + line * .055)
          + .055 * Math.cos(angle * 5 - line * .035);
        return {
          x: width * .76 + Math.cos(angle) * radius * ripple,
          y: height * .52 + Math.sin(angle) * radius * ripple * .76,
          dx: 0, dy: 0, vx: 0, vy: 0,
        };
      });
    });
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    ctx.lineWidth = .8;
    const scale = Math.max(width, height);
    const sectionRect = section.getBoundingClientRect();
    const canvasRect = canvas.getBoundingClientRect();
    const smoothstep = value => {
      const t = Math.max(0, Math.min(1, value));
      return t * t * (3 - 2 * t);
    };
    // Keep the field out of the wave transition at the section boundaries.
    const entry = smoothstep(-sectionRect.top / (height * .25));
    const exit = smoothstep((sectionRect.bottom - height) / (height * .25));
    ctx.globalAlpha = entry * exit;
    const makeStroke = major => {
      const gradient = ctx.createLinearGradient(0, 0, 0, height);
      for (let step = 0; step <= 16; step++) {
        const stop = step / 16;
        // Match each part of the canvas to the section's background gradient.
        const position = (canvasRect.top - sectionRect.top + stop * height) / Math.max(1, sectionRect.height);
        const lightness = Math.max(0, Math.min(1, (position - .18) / (.91 - .18)));
        const blend = Math.max(0, Math.min(1, (lightness - .32) / .26));
        const color = [229, 204, 178].map((value, i) => Math.round(value + ([91, 65, 44][i] - value) * blend));
        const alpha = major ? .224 + blend * .0448 : .1288 + blend * .0448;
        gradient.addColorStop(stop, `rgba(${color.join(',')}, ${alpha})`);
      }
      return gradient;
    };
    const strokes = [makeStroke(false), makeStroke(true)];
    // Each sampled point bends independently near the pointer.
    for (let line = 0; line < lines.length; line++) {
      ctx.beginPath();
      for (let step = 0; step < lines[line].length; step++) {
        const point = lines[line][step];
        const px = point.x + point.dx;
        const py = point.y + point.dy;
        if (!step) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.strokeStyle = strokes[Number(line % 5 === 0)];
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    // Fade the contour field gently toward its outer edges.
    const fade = ctx.createRadialGradient(width * .76, height * .52, scale * .08,
      width * .76, height * .52, scale * .85);
    fade.addColorStop(0, 'rgba(0, 0, 0, 1)');
    fade.addColorStop(.45, 'rgba(0, 0, 0, .8)');
    fade.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.globalCompositeOperation = 'destination-in';
    ctx.fillStyle = fade;
    ctx.fillRect(0, 0, width, height);
    const edgeFade = ctx.createLinearGradient(0, 0, 0, height);
    edgeFade.addColorStop(0, 'rgba(0, 0, 0, 0)');
    edgeFade.addColorStop(.18, 'rgba(0, 0, 0, 1)');
    edgeFade.addColorStop(.82, 'rgba(0, 0, 0, 1)');
    edgeFade.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = edgeFade;
    ctx.fillRect(0, 0, width, height);
    ctx.globalCompositeOperation = 'source-over';
  }
  function tick(time) {
    frame = 0;
    if (!visible || document.hidden) return;
    const dt = lastTime ? Math.min((time - lastTime) / 16.667, 2) : 1;
    lastTime = time;
    const rect = canvas.getBoundingClientRect();
    const mouseX = pointer.x - rect.left;
    const mouseY = pointer.y - rect.top;
    const active = pointer.active && finePointer.matches && !reduced.matches;
    const radius = 160;
    settling = false;
    for (const points of lines) {
      for (const point of points) {
        const dx = point.x - mouseX;
        const dy = point.y - mouseY;
        const distance = Math.hypot(dx, dy);
        const force = active ? Math.pow(Math.max(0, 1 - distance / radius), 2) * 220 / radius : 0;
        const targetX = dx * force;
        const targetY = dy * force;
        point.vx = (point.vx + (targetX - point.dx) * .12 * dt) * Math.pow(.78, dt);
        point.vy = (point.vy + (targetY - point.dy) * .12 * dt) * Math.pow(.78, dt);
        point.dx += point.vx * dt;
        point.dy += point.vy * dt;
        if (Math.abs(targetX - point.dx) + Math.abs(targetY - point.dy)
          + Math.abs(point.vx) + Math.abs(point.vy) > .03) settling = true;
        else { point.dx = targetX; point.dy = targetY; point.vx = point.vy = 0; }
      }
    }
    draw();
    if (settling) wake();
    else lastTime = 0;
  }
  function wake() {
    if (!frame && visible && !document.hidden) frame = scope.requestFrame(tick);
  }
  function resize() {
    width = section.clientWidth;
    height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    buildLines();
    draw();
  }
  scope.on(section, 'pointermove', event => {
    if (reduced.matches || !finePointer.matches) return;
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    pointer.active = true;
    wake();
  }, { passive: true });
  const release = () => { pointer.active = false; wake(); };
  scope.on(section, 'pointerleave', release);
  scope.on(section, 'pointercancel', release);
  scope.on(window, 'blur', release);
  scope.on(reduced, 'change', () => {
    pointer.active = false;
    buildLines();
    scope.cancelFrame(frame);
    frame = 0;
    draw();
  });
  scope.intersectionObserver(entries => {
    visible = entries[0].isIntersecting;
    if (visible) wake();
    else { scope.cancelFrame(frame); frame = 0; lastTime = 0; }
  }).observe(section);
  scope.resizeObserver(resize).observe(section);
  scope.on(window, 'resize', resize, { passive: true });
  scope.on(window, 'scroll', wake, { passive: true });
  scope.on(document, 'visibilitychange', () => {
    if (document.hidden) { scope.cancelFrame(frame); frame = 0; }
    else wake();
  });
  resize();
}
