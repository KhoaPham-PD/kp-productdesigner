import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { driveMenuTimeline } from './menu-transition';

export default function useMenuTransition(root, menuOpen) {
  const controller = useRef(null);
  useLayoutEffect(() => {
    const nav = root.current.querySelector('.portfolio-navigation');
    const items = [...nav.querySelectorAll('.portfolio-menu-reveal')];
    const close = nav.querySelector('.portfolio-menu-close');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const host = root.current;
    const publish = visible => host.dispatchEvent(new CustomEvent('portfolio:menu-visibility', { detail: { visible } }));
    let open = false;
    let seek = null;
    const clearMoving = () => nav.removeAttribute('data-menu-animating');
    const timeline = gsap.timeline({
      paused: true,
      onComplete: () => { clearMoving(); publish(false); },
      onReverseComplete: () => { gsap.set(nav, { visibility: 'hidden', opacity: 1 }); clearMoving(); publish(false); },
    });
    gsap.set(nav, { visibility: 'hidden', opacity: 1 });
    timeline
      .set(nav, { visibility: 'visible' }, 0)
      // Reveal the curtain downward while each masked row rises into place.
      .fromTo(nav, { clipPath: 'inset(0 0 100% 0)' },
        { clipPath: 'inset(0 0 0% 0)', duration: 1.25, ease: 'expo.inOut' }, 0)
      .fromTo(items, { yPercent: 100 },
        { yPercent: 0, duration: 1.5, ease: 'power3.inOut' }, 0)
      .fromTo(close, { opacity: 0 }, { opacity: 1, duration: 0.3 }, 0.5)
      .call(clearMoving)
      .addLabel('open')
      .addPause();
    const enterEnd = timeline.duration();
    // Retract the curtain upward while the rows slide down into their masks.
    timeline
      .to(nav, { clipPath: 'inset(0 0 100% 0)', duration: 1.5, ease: 'expo.inOut' }, enterEnd)
      .to(items, { yPercent: 100, duration: 1, ease: 'power3.inOut' }, enterEnd)
      .to(close, { opacity: 0, duration: 0.3 }, enterEnd + 0.5)
      .set(nav, { visibility: 'hidden' });

    const setOpen = value => {
      open = value;
      seek?.kill();
      seek = null;
      if (reduced.matches) {
        timeline.pause();
        gsap.set(nav, { visibility: open ? 'visible' : 'hidden', opacity: 1, clipPath: open ? 'inset(0 0 0% 0)' : 'inset(0 0 100% 0)' });
        gsap.set([...items, close], { clearProps: 'transform,opacity' });
        clearMoving();
        publish(open);
        return;
      }
      if (!open && timeline.time() <= 0.001) {
        timeline.pause(0);
        gsap.set(nav, { visibility: 'hidden', opacity: 1 });
        clearMoving();
        publish(false);
        return;
      }
      if (open) { gsap.set(nav, { visibility: 'visible', opacity: 1 }); publish(true); }
      if (open && Math.abs(timeline.time() - enterEnd) <= 0.001) {
        timeline.pause(enterEnd);
        clearMoving();
        return;
      }
      nav.setAttribute('data-menu-animating', '');
      seek = driveMenuTimeline(timeline, open, enterEnd);
      if (seek) seek.eventCallback('onComplete', clearMoving);
    };
    const preference = () => {
      // Synchronize the timeline as well as its DOM when changing motion settings.
      seek?.kill();
      timeline.pause(open ? enterEnd : 0, true);
      setOpen(open);
    };
    controller.current = { setOpen };
    reduced.addEventListener('change', preference);
    return () => {
      controller.current = null;
      reduced.removeEventListener('change', preference);
      seek?.kill();
      timeline.kill();
      clearMoving();
      gsap.set([nav, ...items, close], { clearProps: 'transform,opacity,visibility,clipPath' });
    };
  }, [root]);

  useLayoutEffect(() => {
    controller.current?.setOpen(menuOpen);
  }, [menuOpen]);
}
