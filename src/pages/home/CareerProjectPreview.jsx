import { useLayoutEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';

// Floating image interaction inspired by Lightswind's Image Reveal.
// Uses the existing GSAP dependency; the portal avoids the list's overflow clipping.
export default function CareerProjectPreview({ jobsRef }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const jobs = jobsRef.current;
    const preview = ref.current;
    const frame = preview.firstElementChild;
    const image = preview.querySelector('img');
    const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let active = null;
    let token = 0;
    let animation;
    let disposed = false;
    const images = new Map();
    const prepareImage = (source) => {
      if (images.has(source)) return images.get(source);
      const loaded = new Image();
      const entry = { ready: false, promise: null };
      entry.promise = new Promise(resolve => {
        loaded.onload = async () => {
          try { await loaded.decode(); } catch { /* Loaded images can still be displayed. */ }
          entry.ready = true;
          resolve(true);
        };
        loaded.onerror = () => resolve(false);
      });
      images.set(source, entry);
      loaded.src = source;
      return entry;
    };
    const preload = () => {
      if (finePointer.matches) jobs.querySelectorAll('[data-preview-image]').forEach(link => prepareImage(link.dataset.previewImage));
    };
    preload();
    let width = preview.offsetWidth;
    let height = preview.offsetHeight;
    const resize = new ResizeObserver(() => {
      width = preview.offsetWidth;
      height = preview.offsetHeight;
    });
    resize.observe(preview);
    let positionFrame = 0;
    let pointerX = 0;
    let pointerY = 0;
    const xTo = gsap.quickTo(preview, 'x', { duration: 0.18, ease: 'power3.out' });
    const yTo = gsap.quickTo(preview, 'y', { duration: 0.18, ease: 'power3.out' });
    const position = (x, y, instant) => {
      const left = x + width + 28 < innerWidth - 16 ? x + 28 : x - width - 28;
      const top = Math.max(16, Math.min(innerHeight - height - 16, y - height / 2));
      const clampedLeft = Math.max(16, Math.min(innerWidth - width - 16, left));
      if (instant || reduced.matches) {
        xTo.tween.pause();
        yTo.tween.pause();
        gsap.set(preview, { x: clampedLeft, y: top });
      } else {
        xTo(clampedLeft);
        yTo(top);
      }
    };
    const hide = () => {
      active = null;
      token++;
      cancelAnimationFrame(positionFrame);
      positionFrame = 0;
      animation?.kill();
      animation = gsap.to(frame, {
        opacity: 0, scale: reduced.matches ? 1 : 0.9,
        duration: reduced.matches ? 0 : 0.2, ease: 'power2.out',
        onComplete: () => {
          preview.style.visibility = 'hidden';
        },
      });
    };
    const linkAt = (target) => {
      const link = target?.closest?.('.portfolio-job-project[data-preview-image]');
      return link && jobs.contains(link) ? link : null;
    };
    const show = (link, x, y) => {
      pointerX = x;
      pointerY = y;
      if (!active) position(x, y, true);
      else if (!positionFrame) positionFrame = requestAnimationFrame(() => {
        positionFrame = 0;
        position(pointerX, pointerY, false);
      });
      if (active === link) return;
      active = link;
      const request = ++token;
      animation?.kill();
      const source = link.dataset.previewImage;
      const display = (success) => {
        if (disposed || token !== request) return;
        if (!success) { hide(); return; }
        const visible = preview.style.visibility === 'visible';
        image.src = source;
        preview.style.visibility = 'visible';
        if (visible) {
          animation = gsap.to(frame, { opacity: 1, scale: 1, rotation: 0, duration: reduced.matches ? 0 : 0.15, ease: 'power2.out' });
        } else {
          animation = gsap.fromTo(frame,
            { opacity: 0, scale: reduced.matches ? 1 : 0.95, rotation: reduced.matches ? 0 : -3 },
            { opacity: 1, scale: 1, rotation: 0, duration: reduced.matches ? 0 : 0.25, ease: 'power3.out' });
        }
      };
      const prepared = prepareImage(source);
      if (prepared.ready) display(true);
      else prepared.promise.then(display);
    };
    const pointer = (event) => {
      if (!finePointer.matches || event.pointerType === 'touch') return;
      const link = linkAt(event.target);
      if (link) show(link, event.clientX, event.clientY);
      else if (active) hide();
    };
    const focus = (event) => {
      const link = linkAt(event.target);
      if (!link?.matches(':focus-visible') || !finePointer.matches) return;
      const bounds = link.getBoundingClientRect();
      show(link, bounds.right, bounds.top + bounds.height / 2);
    };
    const keydown = (event) => { if (event.key === 'Escape') hide(); };
    const listeners = [
      [jobs, 'pointerover', pointer], [jobs, 'pointermove', pointer],
      [jobs, 'pointerleave', hide], [jobs, 'click', hide],
      [jobs, 'focusin', focus], [jobs, 'focusout', hide],
      [window, 'scroll', hide, true], [window, 'resize', hide],
      [window, 'blur', hide], [window, 'keydown', keydown],
      [finePointer, 'change', hide], [reduced, 'change', hide],
      [finePointer, 'change', preload],
    ];
    listeners.forEach(([target, name, handler, capture]) => target.addEventListener(name, handler, capture));
    return () => {
      disposed = true;
      resize.disconnect();
      cancelAnimationFrame(positionFrame);
      token++;
      animation?.kill();
      xTo.tween.kill();
      yTo.tween.kill();
      images.clear();
      listeners.forEach(([target, name, handler, capture]) => target.removeEventListener(name, handler, capture));
    };
  }, [jobsRef]);

  return createPortal(<div ref={ref} className="portfolio-project-preview" aria-hidden="true"><div className="portfolio-project-preview-frame"><img alt="" /></div></div>, document.body);
}
