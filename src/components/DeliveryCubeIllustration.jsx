import { useEffect, useRef } from 'react'

// Cube geometry and counter-rotation adapted from the supplied HTML illustration.
export default function DeliveryCubeIllustration() {
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    var TILT = Math.atan(1 / Math.SQRT2);

  function rot(v, ax, ay, az) {
    var x = v[0], y = v[1], z = v[2], c, s, t;
    c = Math.cos(az); s = Math.sin(az); t = x * c - y * s; y = x * s + y * c; x = t;
    c = Math.cos(ay); s = Math.sin(ay); t = x * c + z * s; z = -x * s + z * c; x = t;
    c = Math.cos(ax); s = Math.sin(ax); t = y * c - z * s; z = y * s + z * c; y = t;
    return [x, y, z];
  }
  // Hướng ban đầu: isometric, sau đó cộng thêm góc xoay theo thời gian
  function orient(v, theta, t) {
    var b = rot(v, 0, Math.PI / 4, 0);
    b = rot(b, TILT, 0, 0);
    // Trục xoay tự do, đổi hướng dần theo thời gian; hai cube dùng chung trục nhưng góc ngược dấu
    var k = [Math.sin(t * 0.31) + 0.35, Math.cos(t * 0.23) + 0.2, Math.sin(t * 0.17 + 1)];
    var m = Math.sqrt(k[0] * k[0] + k[1] * k[1] + k[2] * k[2]) || 1;
    k = [k[0] / m, k[1] / m, k[2] / m];
    var c = Math.cos(theta), s = Math.sin(theta);
    var dot = k[0] * b[0] + k[1] * b[1] + k[2] * b[2];
    var cr = [k[1] * b[2] - k[2] * b[1], k[2] * b[0] - k[0] * b[2], k[0] * b[1] - k[1] * b[0]];
    return [
      b[0] * c + cr[0] * s + k[0] * dot * (1 - c),
      b[1] * c + cr[1] * s + k[1] * dot * (1 - c),
      b[2] * c + cr[2] * s + k[2] * dot * (1 - c)
    ];
  }

  var verts = [];
  for (var i = 0; i < 8; i++) verts.push([(i & 1) ? 1 : -1, (i & 2) ? 1 : -1, (i & 4) ? 1 : -1]);

  var edges = [];
  for (var a = 0; a < 8; a++) for (var b = a + 1; b < 8; b++) {
    var d = a ^ b;
    if (d === 1 || d === 2 || d === 4) edges.push([a, b]);
  }

  // 6 mặt: mỗi mặt gồm pháp tuyến và 4 đỉnh theo thứ tự vòng quanh
  var faces = [];
  [0, 1, 2].forEach(function (k) {
    [0, 1].forEach(function (sgn) {
      var u = (k + 1) % 3, v = (k + 2) % 3;
      var base = sgn ? (1 << k) : 0;
      var n = [0, 0, 0]; n[k] = sgn ? 1 : -1;
      faces.push({
        n: n,
        idx: [base, base | (1 << u), base | (1 << u) | (1 << v), base | (1 << v)]
      });
    });
  });

  function pts(angles, size, cx, cy) {
    return verts.map(function (p) {
      var r = orient(p, angles[0], angles[1]);
      return [cx + r[0] * size, cy - r[1] * size];
    });
  }

  let strokeWidth = 1;
  function stroke(color) {
    ctx.strokeStyle = color; ctx.lineWidth = strokeWidth;
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  }

  // Cube nhỏ: đủ 12 cạnh
  function drawFull(angles, size, cx, cy, color) {
    var p = pts(angles, size, cx, cy);
    stroke(color);
    ctx.beginPath();
    edges.forEach(function (e) { ctx.moveTo(p[e[0]][0], p[e[0]][1]); ctx.lineTo(p[e[1]][0], p[e[1]][1]); });
    ctx.stroke();
  }

  // Cube lớn: chỉ vẽ các mặt hướng về người xem (tối đa 3 mặt)
  function drawFront(angles, size, cx, cy, color) {
    var p = pts(angles, size, cx, cy);
    stroke(color);
    const visibleEdges = new Map();
    faces.forEach(function (f) {
      var n = orient(f.n, angles[0], angles[1]);
      if (n[2] <= 0) return;
      f.idx.forEach(function (a, index) {
        const b = f.idx[(index + 1) % f.idx.length];
        const key = a < b ? `${a}-${b}` : `${b}-${a}`;
        visibleEdges.set(key, [a, b]);
      });
    });
    // Stroke the unique edges together so shared face boundaries stay thin.
    ctx.beginPath();
    visibleEdges.forEach(([a, b]) => {
      ctx.moveTo(p[a][0], p[a][1]);
      ctx.lineTo(p[b][0], p[b][1]);
    });
    ctx.stroke();
  }


    let frameId = 0
    let visible = false
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const start = performance.now()
    function draw(now) {
      const t = motion.matches ? 0 : (now - start) / 1000
      const { width: w, height: h } = canvas.getBoundingClientRect()
      const style = getComputedStyle(canvas)
      const color = style.color
      strokeWidth = parseFloat(style.getPropertyValue('--illustration-stroke')) || 1
      ctx.clearRect(0, 0, w, h)
      drawFront([t * 0.9, t], w * 0.26, w / 2, h / 2, color)
      drawFull([-t * 1.3, t], w * 0.13, w / 2, h / 2, color)
    }
    function frame(now) {
      draw(now)
      frameId = visible && !motion.matches ? requestAnimationFrame(frame) : 0
    }
    function update() {
      cancelAnimationFrame(frameId)
      frame(performance.now())
    }
    function resize() {
      const dpr = window.devicePixelRatio || 1
      const rect = canvas.getBoundingClientRect()
      canvas.width = Math.round(rect.width * dpr)
      canvas.height = Math.round(rect.height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      update()
    }
    const sizeObserver = new ResizeObserver(resize)
    sizeObserver.observe(canvas)
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      update()
    })
    visibilityObserver.observe(canvas)
    motion.addEventListener('change', update)
    resize()
    return () => {
      cancelAnimationFrame(frameId)
      sizeObserver.disconnect()
      visibilityObserver.disconnect()
      motion.removeEventListener('change', update)
    }
  }, [])
  return <canvas ref={ref} className="delivery-cube-illustration" aria-hidden="true" />
}
