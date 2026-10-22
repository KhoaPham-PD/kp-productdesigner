import { useLayoutEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { pageTransition as config } from './page-transition.config';
import './page-transition.css';

// Intercept only plain clicks on Timeline links. All other navigation stays native.
export default function PageTransition({ children }) {
  const surface = useRef(null);
  const animation = useRef(null);
  const destination = useRef(null);
  const busy = useRef(false);
  const location = useLocation();
  const navigate = useNavigate();

  useLayoutEffect(() => {
    const element = surface.current;
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const entering = destination.current === location.pathname;
    let focusedHeading = null;
    let previousTabIndex = null;
    const release = () => {
      busy.current = false;
      element.inert = false;
      element.removeAttribute('aria-busy');
      element.removeAttribute('data-transitioning');
    };
    const focusPage = () => {
      const heading = element.querySelector('h1');
      if (!heading) return;
      focusedHeading = heading;
      previousTabIndex = heading.getAttribute('tabindex');
      heading.setAttribute('tabindex', '-1');
      heading.focus({ preventScroll: true });
    };
    destination.current = null;
    if (entering && !media.matches) {
      busy.current = true;
      element.inert = true;
      element.setAttribute('aria-busy', 'true');
      element.setAttribute('data-transitioning', '');
      const tween = element.animate([
        { opacity: 0, transform: `translateY(${config.distance}px)` },
        { opacity: 1, transform: 'none' },
      ], { duration: config.enterDuration, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' });
      animation.current = tween;
      tween.finished.then(() => {
        if (animation.current !== tween) return;
        animation.current = null;
        release(); focusPage();
      }).catch(() => {});
    } else {
      release();
      if (entering) focusPage();
    }
    const preference = () => {
      if (!media.matches) return;
      const pending = destination.current;
      animation.current?.cancel(); animation.current = null;
      release();
      if (pending) navigate(pending);
      else if (entering) focusPage();
    };
    media.addEventListener('change', preference);
    return () => {
      animation.current?.cancel(); animation.current = null;
      release();
      media.removeEventListener('change', preference);
      if (focusedHeading) {
        if (previousTabIndex === null) focusedHeading.removeAttribute('tabindex');
        else focusedHeading.setAttribute('tabindex', previousTabIndex);
      }
    };
  }, [location.key, location.pathname, navigate]);

  function handleClick(event) {
    if (!config.enabled || event.defaultPrevented || event.button !== 0
      || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest?.('a.timeline-item');
    if (!link || !surface.current.contains(link) || link.hasAttribute('download')
      || (link.target && link.target !== '_self')) return;
    const url = new URL(link.href, window.location.href);
    if (url.origin !== window.location.origin || url.pathname === location.pathname) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !surface.current.animate) return;
    event.preventDefault();
    if (busy.current) return;
    busy.current = true;
    destination.current = url.pathname;
    const element = surface.current;
    element.inert = true;
    element.setAttribute('aria-busy', 'true');
    element.setAttribute('data-transitioning', '');
    const tween = element.animate([
      { opacity: 1, transform: 'none' },
      { opacity: 0, transform: `translateY(-${config.distance}px)` },
    ], { duration: config.exitDuration, easing: 'ease-in', fill: 'forwards' });
    animation.current = tween;
    tween.finished.then(() => {
      if (animation.current === tween) navigate(url.pathname + url.search + url.hash);
    }).catch(() => {});
  }

  return <div ref={surface} className="page-transition-surface" onClickCapture={handleClick}>{children}</div>;
}
