import { useLayoutEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { animateSlices } from './slice-animation';
import { TransitionContext } from './transition-context';
import { createSliceTransition, slicePresets } from './slice-transition';
import './page-transition.css';

export default function PageTransition({ children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const overlay = useRef(null);
  const content = useRef(null);
  const controller = useRef(null);
  const navigateRef = useRef(navigate);
  const activeSlices = useRef([]);
  const activePreset = useRef(null);
  useLayoutEffect(() => { navigateRef.current = navigate; }, [navigate]);

  useLayoutEffect(() => {
    const layer = overlay.current;
    const page = content.current;
    const stopScroll = event => {
      if (document.documentElement.hasAttribute('data-route-transition')) event.preventDefault();
    };
    window.addEventListener('wheel', stopScroll, { passive: false });
    window.addEventListener('touchmove', stopScroll, { passive: false });
    const publish = visible => {
      document.documentElement.toggleAttribute('data-route-transition', visible);
      page.querySelector('.portfolio-home')?.dispatchEvent(new CustomEvent('portfolio:route-visibility', { detail: { visible } }));
    };
    const finish = focus => {
      document.documentElement.removeAttribute('data-route-revealing');
      layer.style.visibility = 'hidden';
      layer.removeAttribute('data-active');
      page.inert = false;
      publish(false);
      if (focus) {
        const heading = page.querySelector('#journey-title, h1, main h2');
        if (heading) {
          heading.setAttribute('tabindex', '-1');
          heading.focus({ preventScroll: true });
          heading.addEventListener('blur', () => heading.removeAttribute('tabindex'), { once: true });
        }
      }
    };
    controller.current = createSliceTransition({
      cover(presetName, done) {
        document.documentElement.removeAttribute('data-route-revealing');
        const preset = slicePresets[presetName];
        activePreset.current = preset;
        layer.dataset.orientation = preset.orientation;
        layer.setAttribute('data-active', '');
        const slices = [...layer.children];
        slices.forEach((slice, index) => { slice.hidden = index >= preset.count; });
        activeSlices.current = slices.slice(0, preset.count);
        layer.style.visibility = 'visible';
        page.inert = true;
        publish(true);
        return animateSlices(activeSlices.current, preset, true, done);
      },
      commit: to => navigateRef.current(to),
      // This runs in the destination commit's layout effect; do not add a timer,
      // image-decode barrier or extra animation frames between the two phases.
      uncover: done => {
        document.documentElement.setAttribute('data-route-revealing', '');
        return animateSlices(activeSlices.current, activePreset.current, false, done);
      },
      finish,
    });
    return () => {
      controller.current.cancel();
      controller.current = null;
      window.removeEventListener('wheel', stopScroll);
      window.removeEventListener('touchmove', stopScroll);
    };
  }, []);

  useLayoutEffect(() => {
    controller.current?.mounted(location.pathname + location.search + location.hash);
  }, [location]);

  function transitionTo(to, preset = 'project') {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      controller.current?.cancel();
      navigate(to);
      return;
    }
    controller.current?.start(to, preset);
  }

  return <TransitionContext.Provider value={transitionTo}>
    <div ref={content} className="page-transition-content">{children}</div>
    <div ref={overlay} className="page-transition-slices" aria-hidden="true">
      {Array.from({ length: 9 }, (_, index) => <div key={index} className="page-transition-slice" />)}
    </div>
  </TransitionContext.Provider>;
}
