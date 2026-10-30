import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { driveMenuTimeline } from './menu-transition';

export default function useMenuTransition(root, menuOpen) {
  const controller = useRef(null);
  useLayoutEffect(() => {
    const nav = root.current.querySelector('.portfolio-navigation');
    const items = [...nav.querySelectorAll('.portfolio-menu-link')];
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
      onReverseComplete: () => { gsap.set(nav, { autoAlpha: 0 }); clearMoving(); publish(false); },
    });
    gsap.set(nav, { autoAlpha: 0 });
    timeline
      .set(nav, { visibility: 'visible' }, 0)
      .fromTo(nav, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: 'power2.out' }, 0)
      .fromTo(items,
        { xPercent: 110, y: 0, rotation: 0, opacity: 0 },
        { xPercent: 0, y: 0, rotation: 0, opacity: 1, duration: 0.65,
          stagger: 0.1, ease: 'back.out(1.2)', easeReverse: 'power3.in' }, 0)
      .fromTo(close, { opacity: 0 }, { opacity: 1, duration: 0.3 }, 0.15)
      .set(items, { clearProps: 'opacity' })
      .call(clearMoving)
      .addLabel('open')
      .addPause();
    const enterEnd = timeline.duration();
    timeline
      .to(items, {
        y: () => window.innerHeight * 1.1,
        rotation: index => [-8, 6, -5][index % 3],
        opacity: 0, duration: 0.65, stagger: { each: 0.04, from: 'end' },
        ease: 'power3.in',
      }, enterEnd)
      .to(close, { opacity: 0, duration: 0.2 }, enterEnd)
      .to(nav, { opacity: 0, duration: 0.25, ease: 'power2.in' }, enterEnd + 0.4)
      .set(nav, { visibility: 'hidden' });

    const setOpen = value => {
      open = value;
      seek?.kill();
      seek = null;
      if (reduced.matches) {
        timeline.pause();
        gsap.set(nav, { autoAlpha: open ? 1 : 0 });
        gsap.set([...items, close], { clearProps: 'transform,opacity' });
        clearMoving();
        publish(open);
        return;
      }
      if (!open && timeline.time() <= 0.001) {
        timeline.pause(0);
        gsap.set(nav, { autoAlpha: 0 });
        clearMoving();
        publish(false);
        return;
      }
      if (open) { gsap.set(nav, { visibility: 'visible' }); publish(true); }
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
      gsap.set([nav, ...items, close], { clearProps: 'transform,opacity,visibility' });
    };
  }, [root]);

  useLayoutEffect(() => {
    controller.current?.setOpen(menuOpen);
  }, [menuOpen]);
}
