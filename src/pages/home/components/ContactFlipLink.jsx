import { useEffect, useImperativeHandle, useRef } from 'react';
import gsap from 'gsap';

// Two faces per glyph, inspired by Magic UI Text 3D Flip's top rotation.
export default function ContactFlipLink({
  as: Tag = 'a', href, children, className = 'contact-flip-link',
  textClassName = '', prefix, reveal = false, ref: forwardedRef, 'aria-label': ariaLabel, ...props
}) {
  const link = useRef(null);
  const animation = useRef(null);
  useImperativeHandle(forwardedRef, () => link.current, []);
  const text = String(children);
  const letters = typeof Intl.Segmenter === 'function'
    ? [...new Intl.Segmenter('en', { granularity: 'grapheme' }).segment(text)].map(item => item.segment)
    : Array.from(text);

  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const reset = () => {
      animation.current?.kill();
      animation.current = null;
      const rotors = link.current?.querySelectorAll('.contact-flip-rotor');
      if (rotors?.length) gsap.set(rotors, { clearProps: 'transform' });
    };
    const preference = () => { if (reduced.matches) reset(); };
    reduced.addEventListener('change', preference);
    return () => {
      reduced.removeEventListener('change', preference);
      reset();
    };
  }, []);

  const flip = () => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || animation.current?.isActive()) return;
    const rotors = link.current.querySelectorAll('.contact-flip-rotor');
    animation.current = gsap.timeline({ onComplete: () => { animation.current = null; } })
      .to(rotors, { rotationX: 90, duration: 0.3, stagger: 0.015, ease: 'power3.out' })
      .set(rotors, { clearProps: 'transform' });
  };

  const content = <>
    {prefix}
    <span className={`portfolio-contact-mask ${textClassName}`} aria-hidden="true">
      <span className="portfolio-contact-line">
        {letters.map((letter, index) => <span className="contact-flip-char" key={index}>
          <span className="contact-flip-depth">
            <span className="contact-flip-rotor">
              <span className="contact-flip-front">{letter === ' ' ? '\u00a0' : letter}</span>
              <span className="contact-flip-top">{letter === ' ' ? '\u00a0' : letter}</span>
            </span>
          </span>
        </span>)}
      </span>
    </span>
  </>;

  return <Tag {...props} ref={link} className={className} href={href} aria-label={ariaLabel ?? text}
    onMouseEnter={() => {
      if (matchMedia('(hover: hover) and (pointer: fine)').matches) flip();
    }} onFocus={flip}>
    {reveal ? <span className="portfolio-menu-reveal">{content}</span> : content}
  </Tag>;
}
