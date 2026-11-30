import { useEffect, useRef } from 'react'

// Assembly geometry adapted from the HTML illustration supplied by the user.
export default function ScopeCubeIllustration() {
  const ref = useRef(null)
  useEffect(() => {
    const cv = ref.current, ctx = cv.getContext('2d'), N = 10
    if (!ctx) return
  // Các hốc [i0,i1,j0,j1,k0,k1] theo ô lưới 1/10 cạnh khối lớn
  const NO = [[2,8,0,6,2,8], [0,4,6,10,6,10], [8,10,5,7,8,10], [0,2,4,6,0,2]];
  const inBox = (o, i, j, k) => i >= o[0] && i < o[1] && j >= o[2] && j < o[3] && k >= o[4] && k < o[5];
  const inG = (i, j, k) => i >= 0 && j >= 0 && k >= 0 && i < N && j < N && k < N;
  const notchOf = (i, j, k) => NO.findIndex(o => inBox(o, i, j, k));
  const solid = (i, j, k) => inG(i, j, k) && notchOf(i, j, k) < 0;
  const sc = (i, j, k) => [428 + 19.7 * (i - j), 655 - 9.7 * (i + j) - 25 * k];

  // Dựng các mặt nhìn thấy (trên, trái, phải) của một tập ô; blk = chỉ số hốc nếu là khối nhỏ
  function make(range, sol, blk) {
    const out = [];
    for (let i = range[0]; i < range[1]; i++) for (let j = range[2]; j < range[3]; j++) for (let k = range[4]; k < range[5]; k++) {
      if (!sol(i, j, k)) continue;
      const v = [i, j, k];
      for (let ax = 0; ax < 3; ax++) {
        const nv = ax === 2 ? 1 : -1, nvec = [0, 0, 0]; nvec[ax] = nv;
        const q = [i + nvec[0], j + nvec[1], k + nvec[2]];
        if (sol(q[0], q[1], q[2])) continue;
        const t1 = (ax + 1) % 3, t2 = (ax + 2) % 3, p = v[ax] + (nv > 0 ? 1 : 0);
        const C = (s, t) => { const a = [0, 0, 0]; a[ax] = p; a[t1] = v[t1] + s; a[t2] = v[t2] + t; return a; };
        const shade = blk < 0 && (nv > 0 ? p < N : p > 0);
        const faceInU = !inG(q[0], q[1], q[2]);
        const edges = [];
        [[t1, -1, C(0,0), C(0,1)], [t1, 1, C(1,0), C(1,1)], [t2, -1, C(0,0), C(1,0)], [t2, 1, C(0,1), C(1,1)]].forEach(s => {
          const w = v.slice(); w[s[0]] += s[1];
          const wn = [w[0] + nvec[0], w[1] + nvec[1], w[2] + nvec[2]];
          if (!(!sol(w[0], w[1], w[2]) || sol(wn[0], wn[1], wn[2]))) return;      // không phải cạnh thật
          const realU = !inG(w[0], w[1], w[2]) || inG(wn[0], wn[1], wn[2]);        // cạnh thật của khối thống nhất?
          const perm = faceInU && realU;
          const id = perm ? -1 : (blk >= 0 ? blk : (shade ? notchOf(q[0], q[1], q[2]) : notchOf(w[0], w[1], w[2])));
          edges.push({ a: s[2], b: s[3], id: id });                                // id >= 0: đường ghép, mờ dần khi khớp
        });
        out.push({ key: i + j - k, c: [C(0,0), C(1,0), C(1,1), C(0,1)], edges: edges, shade: shade, blk: blk });
      }
    }
    return out;
  }
  const body = make([0, N, 0, N, 0, N], solid, -1);
  const BL = [
    { dir: [0,-1,0], D: 8 }, { dir: [0,1,0], D: 6.5 }, { dir: [0,0,1], D: 4 }, { dir: [-1,0,0], D: 4 }
  ].map((b, n) => { b.faces = make(NO[n], (i, j, k) => inBox(NO[n], i, j, k), n); return b; });

  const ss = x => x * x * (3 - 2 * x);
  // Chu kỳ 13s: từng khối trượt vào → ghép thành khối thống nhất → nảy lên xoay 1 vòng → từng khối tự trượt ra
  const SP0 = .30, SP1 = .52;
  function dist(t, n, D) {
    const o = n * 0.02;
    let e;
    if (t < .05 + o) e = 0;
    else if (t < .20 + o) e = ss((t - .05 - o) / .15);
    else if (t < .55 + o) e = 1;
    else if (t < .70 + o) e = 1 - ss((t - .55 - o) / .15);
    else e = 0;
    return D * (1 - e);
  }

  // Khối thống nhất xoay quanh trục đứng (6 mặt, chỉ vẽ mặt hướng về người xem)
  const FACES = [
    [[0,0,1],[1,0,1],[1,1,1],[0,1,1]], [[0,0,0],[0,1,0],[1,1,0],[1,0,0]],
    [[1,0,0],[1,1,0],[1,1,1],[1,0,1]], [[0,0,0],[0,0,1],[0,1,1],[0,1,0]],
    [[0,1,0],[0,1,1],[1,1,1],[1,1,0]], [[0,0,0],[1,0,0],[1,0,1],[0,0,1]]
  ];
  const spinPts = (f, th, lift) => {   // lật vòng về phía trước: quay quanh trục ngang, mặt trên lật xuống phía người xem
    const c = Math.cos(th), s = Math.sin(th), r = Math.SQRT1_2;
    return f.map(p => {
      const x = p[0] * 10 - 5, y = p[1] * 10 - 5, z = p[2] * 10 - 5, d = r * (x - y) * (1 - c);
      return sc(5 + x * c - r * z * s + r * d, 5 + y * c - r * z * s - r * d, 5 + z * c + r * (x + y) * s + lift);
    });
  };
  const area = pts => pts.reduce((a, p, n) => { const q = pts[(n + 1) % pts.length]; return a + p[0] * q[1] - q[0] * p[1]; }, 0);
  const REF = Math.sign(area(spinPts(FACES[0], 0, 0)));
  let strokeWidth = 1;
  function drawSpin(th, lift, col) {
    ctx.strokeStyle = col.line; ctx.lineWidth = strokeWidth;
    FACES.forEach(f => {
      const pts = spinPts(f, th, lift);
      if (Math.sign(area(pts)) !== REF) return;
      ctx.beginPath(); pts.forEach((p, n) => n ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath();
      ctx.fillStyle = col.bg; ctx.fill(); ctx.stroke();
    });
  }


    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const t0 = performance.now()
    let visible = false, frameId = 0
    function draw(now) {

    const cs = getComputedStyle(cv);
    const rm = motion.matches;
    const col = { bg: cs.getPropertyValue('--light-bg').trim(), line: cs.color, shade: cs.getPropertyValue('--light-bg').trim() };
    const t = ((now - t0) / 9000) % 1;
    const d = BL.map((b, n) => rm ? b.D : dist(t, n, b.D));
    // Extra canvas space preserves detached pieces without resizing the geometry.
    const cubeScale = parseFloat(cs.getPropertyValue('--scope-cube-scale')) || 1.16;
    const canvasScale = parseFloat(cs.getPropertyValue('--scope-canvas-scale')) || 1.6;
    const scale = cv.width * cubeScale / canvasScale / 620;
    const outlineWidth = parseFloat(cs.getPropertyValue('--illustration-stroke')) || 1;
    strokeWidth = outlineWidth * cv.width / cv.clientWidth / scale;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.setTransform(scale, 0, 0, scale,
      cv.width / 2 - 490 * scale,
      cv.height / 2 - 390 * scale);
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    if (!rm && t >= SP0 && t < SP1) {            // nảy lên + xoay 1 vòng, rồi hiệu ứng tách ra tự kích hoạt
      const u = (t - SP0) / (SP1 - SP0);
      drawSpin(Math.PI * ss(u), 4 * 4 * u * (1 - u), col);
      
      return;
    }
    const list = body.map(f => [f.key, f, 0, 0, 0]);
    BL.forEach((b, n) => {
      const o = [b.dir[0] * d[n], b.dir[1] * d[n], b.dir[2] * d[n]];
      b.faces.forEach(f => list.push([f.key + o[0] + o[1] - o[2], f, o[0], o[1], o[2]]));
    });
    list.sort((a, b) => b[0] - a[0]);
    list.forEach(it => {
      const f = it[1], P = (p) => sc(p[0] + it[2], p[1] + it[3], p[2] + it[4]);
      const pts = f.c.map(P), fill = f.shade ? col.shade : col.bg;
      ctx.beginPath(); pts.forEach((p, n) => n ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath();
      ctx.fillStyle = fill; ctx.fill();
      if (f.blk >= 0) { ctx.strokeStyle = fill; ctx.lineWidth = .8; ctx.stroke(); }
      ctx.strokeStyle = col.line; ctx.lineWidth = strokeWidth;
      ctx.globalAlpha = 1; ctx.beginPath();
      f.edges.forEach(e => { if (e.id < 0) { const a = P(e.a), b = P(e.b); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); } });
      ctx.stroke();
      f.edges.forEach(e => {
        if (e.id < 0) return;
        const al = Math.min(1, d[e.id] / 1.0); if (al < .02) return;
        const a = P(e.a), b = P(e.b);
        ctx.globalAlpha = al; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
      });
      ctx.globalAlpha = 1;
    });
    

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
      const bounds = cv.getBoundingClientRect()
      const width = Math.max(1, Math.round(bounds.width * dpr))
      const height = Math.max(1, Math.round(bounds.height * dpr))
      if (cv.width === width && cv.height === height) return
      cv.width = width
      cv.height = height
      update()
    }
    const sizes = new ResizeObserver(resize)
    sizes.observe(cv)
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      update()
    })
    visibility.observe(cv)
    motion.addEventListener('change', update)
    resize()
    return () => {
      cancelAnimationFrame(frameId)
      sizes.disconnect()
      visibility.disconnect()
      motion.removeEventListener('change', update)
    }
  }, [])
  return <canvas ref={ref} className="scope-cube-illustration" aria-hidden="true" />
}
