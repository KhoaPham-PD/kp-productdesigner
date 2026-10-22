import { useLayoutEffect } from 'react';

export default function useWorkScroll(windowRef, progressRef) {
  useLayoutEffect(() => {
    const viewport = windowRef.current;
    const progress = progressRef.current;
    const update = () => {
      const maximum = viewport.scrollWidth - viewport.clientWidth;
      const ratio = maximum > 0 ? viewport.scrollLeft / maximum : 0;
      const size = Math.min(1, viewport.clientWidth / Math.max(1, viewport.scrollWidth));
      progress.style.setProperty('--work-progress-size', `${size * 100}%`);
      progress.style.setProperty('--work-progress-left', `${ratio * (1 - size) * 100}%`);
      progress.setAttribute('aria-valuenow', String(Math.round(ratio * 100)));
    };
    const wheel = (event) => {
      if (event.ctrlKey || Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;
      const maximum = viewport.scrollWidth - viewport.clientWidth;
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? viewport.clientWidth : 1;
      const delta = event.deltaY * unit;
      // At either end, allow the page to resume its normal vertical scroll.
      if (maximum <= 0 || (delta < 0 && viewport.scrollLeft <= 1)
        || (delta > 0 && viewport.scrollLeft >= maximum - 1)) return;
      event.preventDefault();
      viewport.scrollLeft = Math.max(0, Math.min(maximum, viewport.scrollLeft + delta));
    };
    const keydown = (event) => {
      if (event.target !== viewport || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const maximum = viewport.scrollWidth - viewport.clientWidth;
      viewport.scrollLeft = event.key === 'Home' ? 0 : event.key === 'End' ? maximum
        : viewport.scrollLeft + (event.key === 'ArrowRight' ? 1 : -1) * viewport.clientWidth * 0.8;
    };
    const observer = new ResizeObserver(update);
    observer.observe(viewport);
    observer.observe(viewport.firstElementChild);
    viewport.addEventListener('wheel', wheel, { passive: false });
    viewport.addEventListener('scroll', update, { passive: true });
    viewport.addEventListener('keydown', keydown);
    update();
    return () => {
      observer.disconnect();
      viewport.removeEventListener('wheel', wheel);
      viewport.removeEventListener('scroll', update);
      viewport.removeEventListener('keydown', keydown);
    };
  }, [windowRef, progressRef]);
}
