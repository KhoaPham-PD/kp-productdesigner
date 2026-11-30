import { useEffect, useRef } from 'react'

// Layouts and edge timing adapted from the supplied outline illustration.
export default function DesignLayoutIllustration() {
  const ref = useRef(null)
  useEffect(() => {
    const svg = ref.current
    const els = [...svg.querySelectorAll('rect')]
  // Lưới 3 cột × 3 hàng: cột rộng 95, hàng cao 70 / 95 / 95, khoảng cách 15
  var CX = [0, 110, 220], RY = [0, 85, 195], RH = [70, 95, 95];
  function rect(a) {   // a = [cột, hàng, số cột, số hàng] → 4 cạnh
    var c = a[0], r = a[1], nc = a[2], nr = a[3];
    return {
      x0: CX[c], x1: CX[c + nc - 1] + 95,
      y0: RY[r], y1: RY[r + nr - 1] + RH[r + nr - 1]
    };
  }
  // Mỗi bố cục có 6 khối; thứ tự được sắp để khối i đi sang khối i của bố cục kế tiếp (quãng đường ngắn nhất)
  var L = [
    [[0,0,1,1],[1,0,2,1],[0,1,1,2],[1,1,1,1],[1,2,1,1],[2,1,1,2]],   // hình 1
    [[0,0,2,1],[2,0,1,1],[0,1,1,2],[1,1,2,1],[1,2,1,1],[2,2,1,1]],   // hình 2
    [[1,0,1,1],[2,0,1,1],[0,0,1,2],[1,1,2,1],[0,2,2,1],[2,2,1,1]],   // hình 3
    [[1,0,1,1],[2,0,1,2],[0,0,1,2],[1,1,1,1],[0,2,1,1],[1,2,2,1]],   // hình 4
    [[1,0,2,1],[2,1,1,2],[0,0,1,1],[1,1,1,1],[0,1,1,2],[1,2,1,1]]    // quay lại hình 1 (cùng tập khối)
  ].map(function (lay) { return lay.map(rect); });

  function ease(x) { return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
  function lerp(a, b, t) { return a + (b - a) * t; }
  // Tất cả cạnh cùng chuyển động đồng bộ. Riêng vài cạnh được cho chạy sớm (E) hoặc muộn (La) một chút
  // để khối này kịp co lại trước khi khối kia mở rộng vào chỗ đó, nhờ vậy không bao giờ chồng lên nhau.
  var E = 1, La = 2;
  var W = [
    { '5.y0': E, '3.x1': La },
    { '0.x0': E, '2.y0': La, '2.y1': E, '4.x0': La },
    { '3.x1': E, '1.y1': La },
    { '1.y0': E, '0.x1': La, '5.x1': E, '1.y1': La }
  ];
  function draw(s, tIn) {
    var HOLD = 0.9, MOVE = 1.2, g = (tIn - HOLD) / MOVE;
    for (var k = 0; k < 6; k++) {
      var a = L[s][k], b = L[s + 1][k], o = {};
      ['x0', 'x1', 'y0', 'y1'].forEach(function (n) {
        var m = W[s][k + '.' + n] || 0, u = Math.min(1, Math.max(0, g));
        // Mọi cạnh cùng bắt đầu và cùng kết thúc; cạnh E tăng tốc trước, cạnh La tăng tốc sau
        var wu = m === 1 ? 1 - Math.pow(1 - u, 2.5) : m === 2 ? Math.pow(u, 2.5) : u;
        o[n] = lerp(a[n], b[n], ease(wu));
      });
      var el = els[k];
      el.setAttribute('x', o.x0);
      el.setAttribute('y', o.y0);
      el.setAttribute('width', o.x1 - o.x0);
      el.setAttribute('height', o.y1 - o.y0);
    }
  }


    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const start = performance.now(), duration = 2.3
    let visible = false, frameId = 0
    function frame(now) {
      if (motion.matches) draw(0, 0)
      else {
        const t = ((now - start) / 1000) % (4 * duration)
        const step = Math.floor(t / duration)
        draw(step, t - step * duration)
      }
      frameId = visible && !motion.matches ? requestAnimationFrame(frame) : 0
    }
    function update() {
      cancelAnimationFrame(frameId)
      frame(performance.now())
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      update()
    })
    observer.observe(svg)
    motion.addEventListener('change', update)
    update()
    return () => {
      cancelAnimationFrame(frameId)
      observer.disconnect()
      motion.removeEventListener('change', update)
    }
  }, [])
  return <svg ref={ref} className="design-layout-illustration" viewBox="-17.5 -30 350 350" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true" focusable="false">
    {Array.from({ length: 6 }, (_, index) => <rect key={index} vectorEffect="non-scaling-stroke" />)}
  </svg>
}
