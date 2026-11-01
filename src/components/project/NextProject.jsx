import { Link } from 'react-router-dom';
import { MoveUpRight } from 'lucide-react';
import { useLayoutEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';
import { projectThumbnails } from '../../data/project-thumbnails';
import './next-project.css';

export default function NextProject({ to, children, ...props }) {
  const preview = useRef(null);
  const motion = useRef(null);
  const banner = projectThumbnails[to];

  useLayoutEffect(() => {
    const image = preview.current;
    if (!image) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    gsap.set(image, { xPercent: -50, yPercent: -50, autoAlpha: 0, scale: 0.85 });
    const xTo = gsap.quickTo(image, 'x', { duration: 0.45, ease: 'power3.out' });
    const yTo = gsap.quickTo(image, 'y', { duration: 0.45, ease: 'power3.out' });
    let active = false;
    let previousX = 0;
    const position = event => {
      const halfWidth = image.offsetWidth / 2;
      const halfHeight = image.offsetHeight / 2;
      const x = gsap.utils.clamp(halfWidth + 16, window.innerWidth - halfWidth - 16, event.clientX + 30);
      const y = gsap.utils.clamp(halfHeight + 16, window.innerHeight - halfHeight - 16, event.clientY - 50);
      return { x, y };
    };
    const hide = () => {
      active = false;
      gsap.to(image, { autoAlpha: 0, scale: 0.85, rotation: 0, duration: reduced.matches ? 0 : 0.25, overwrite: 'auto' });
    };
    motion.current = {
      enter(event) {
        if (active) return;
        if (event.pointerType !== 'mouse' || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
        const point = position(event);
        xTo.tween.pause();
        yTo.tween.pause();
        gsap.set(image, point);
        previousX = event.clientX;
        active = true;
        gsap.to(image, { autoAlpha: 1, scale: 1, duration: reduced.matches ? 0 : 0.4, ease: 'power3.out', overwrite: 'auto' });
      },
      move(event) {
        if (!active) return;
        const point = position(event);
        if (reduced.matches) {
          gsap.set(image, { ...point, rotation: 0 });
        } else {
          xTo(point.x);
          yTo(point.y);
          gsap.to(image, { rotation: gsap.utils.clamp(-5, 5, (event.clientX - previousX) * 0.2), duration: 0.4, overwrite: 'auto' });
        }
        previousX = event.clientX;
      },
      hide,
    };
    window.addEventListener('scroll', hide, { capture: true, passive: true });
    window.addEventListener('resize', hide);
    window.addEventListener('blur', hide);
    return () => {
      motion.current = null;
      window.removeEventListener('scroll', hide, true);
      window.removeEventListener('resize', hide);
      window.removeEventListener('blur', hide);
      xTo.tween.kill();
      yTo.tween.kill();
      gsap.killTweensOf(image);
    };
  }, [banner]);

  return <Link {...props} className="next-project-section" to={to}
    onPointerOver={event => {
      if (event.target.closest('.next-project-title')) motion.current?.enter(event);
    }}
    onPointerMove={event => {
      if (event.target.closest('.next-project-title')) motion.current?.move(event);
    }}
    onPointerOut={event => {
      const title = event.target.closest('.next-project-title');
      if (title && !title.contains(event.relatedTarget)) motion.current?.hide();
    }}
    onPointerLeave={() => motion.current?.hide()}
    onPointerCancel={() => motion.current?.hide()}>
    {children}
    <span className="next-project-arrow" aria-hidden="true">
      <MoveUpRight size={24} strokeWidth={1.5} />
    </span>
    {banner && createPortal(<div ref={preview} className="next-project-cursor-preview" aria-hidden="true">
      <img src={banner} alt="" decoding="async" draggable="false" />
    </div>, document.body)}
  </Link>;
}
