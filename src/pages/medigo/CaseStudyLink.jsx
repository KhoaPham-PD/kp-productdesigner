import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import "./case-study-link.css";

gsap.registerPlugin(ScrambleTextPlugin);

// Tune the hover animation here for every Medigo case study.
const SCRAMBLE = {
  duration: 0.85,
  chars: "upperAndLowerCase",
  speed: 0.6,
  revealDelay: 0.1,
};

export default function CaseStudyLink({ to, title, minutes }) {
  const linkRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const link = linkRef.current;
    const text = textRef.current;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let tween;

    const reset = () => {
      tween?.kill();
      tween = null;
      text.classList.remove("is-scrambling");
      text.textContent = title;
    };
    const scramble = (event) => {
      if (event.pointerType === "touch" || reducedMotion.matches) return;
      reset();
      text.classList.add("is-scrambling");
      tween = gsap.to(text, {
        duration: SCRAMBLE.duration,
        ease: "none",
        scrambleText: {
          text: title,
          chars: SCRAMBLE.chars,
          speed: SCRAMBLE.speed,
          revealDelay: SCRAMBLE.revealDelay,
          tweenLength: false,
        },
        onComplete: () => {
          text.classList.remove("is-scrambling");
          text.textContent = title;
        },
      });
    };

    link.addEventListener("pointerenter", scramble);
    link.addEventListener("pointerleave", reset);
    link.addEventListener("focus", scramble);
    link.addEventListener("blur", reset);
    reducedMotion.addEventListener("change", reset);

    return () => {
      reset();
      link.removeEventListener("pointerenter", scramble);
      link.removeEventListener("pointerleave", reset);
      link.removeEventListener("focus", scramble);
      link.removeEventListener("blur", reset);
      reducedMotion.removeEventListener("change", reset);
    };
  }, [title]);

  return (
    <Link ref={linkRef} className="medigo-case-link" to={to} aria-label={`${title}, ${minutes} minute read`}>
      <h3 className="medigo-case-title" aria-label={title}>
        {/* The original text reserves space while only the visual copy changes. */}
        <span className="medigo-case-title-size" aria-hidden="true">{title}</span>
        <span ref={textRef} className="medigo-case-title-scramble" aria-hidden="true">{title}</span>
      </h3>
      <span className="medigo-case-duration">Just a {minutes} minutes read.</span>
    </Link>
  );
}
