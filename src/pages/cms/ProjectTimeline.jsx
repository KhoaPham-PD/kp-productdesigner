import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import "./project-timeline.css";

export default function ProjectTimeline({ weeks, phases, unit = 'weeks', showBeginning = true, showLaunch = true }) {
  const timelineRef = useRef(null);

  useLayoutEffect(() => {
    const element = timelineRef.current;
    if (!('IntersectionObserver' in window)) return;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const animations = new Map();
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          animations.get(entry.target)?.play();
          observer.unobserve(entry.target);
        });
      }, { root: element.closest(".project-page-wrapper"), threshold: 0.25 });

      element.querySelectorAll(".cms-timeline-phase").forEach((row) => {
        const animation = gsap.timeline({ paused: true })
          .from(row.querySelector(".cms-timeline-bar"), {
            scaleX: 0, transformOrigin: "left center", duration: 1,
            ease: "power3.out",
          })
          .from(row.querySelector(".cms-timeline-label"), {
            opacity: 0, x: -8, duration: 0.45, ease: "power2.out",
          }, 0.3);
        animations.set(row, animation);
        observer.observe(row);
      });
      return () => observer.disconnect();
    }, element);
    return () => media.revert();
  }, [phases]);

  return (
    <div className="cms-timeline" ref={timelineRef}>
      <div className="cms-timeline-scroll" role="region" aria-label={`Project timeline across ${weeks.length} ${unit}`}>
        <div className="cms-timeline-canvas" style={{ "--timeline-weeks": weeks.length }}>
          <div className="cms-timeline-weeks" aria-hidden="true">
            {weeks.map((week) => <span key={week}>{week}</span>)}
          </div>
          {showBeginning && <div className="cms-timeline-milestone cms-timeline-begin">Beginning</div>}
          <div className="cms-timeline-track">
            <div className="cms-timeline-guides" aria-hidden="true">
              {weeks.map((week) => <span key={week} />)}
            </div>
            <ol className="cms-timeline-phases" aria-label={`Phase sequence across ${weeks.join(", ")}`}>
              {phases.map((phase) => (
                <li className="cms-timeline-row" key={phase.label} style={{ "--phase-start": `${phase.start}%`, "--phase-width": `${phase.width}%` }}>
                  <div className="cms-timeline-phase">
                    <span className="cms-timeline-bar" aria-hidden="true" />
                    <span className="cms-timeline-label">{phase.label}</span>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          {showLaunch && <div className="cms-timeline-milestone cms-timeline-end">Launch</div>}
        </div>
      </div>
    </div>
  );
}
