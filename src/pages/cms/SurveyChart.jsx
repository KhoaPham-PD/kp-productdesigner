import { useId, useLayoutEffect, useRef } from "react";
import gsap from "gsap";

const point = (radius, angle) => [
  180 + radius * Math.cos(angle),
  180 + radius * Math.sin(angle),
];

function sector(start, end, radius) {
  const largeArc = end - start > Math.PI ? 1 : 0;
  return `M ${point(radius, start)} A ${radius} ${radius} 0 ${largeArc} 1 ${point(radius, end)}
    L ${point(86, end)} A 86 86 0 ${largeArc} 0 ${point(86, start)} Z`;
}

export default function SurveyChart({ title, answers }) {
  const chartRef = useRef(null);
  const id = useId().replaceAll(":", "");
  const total = answers.reduce((sum, answer) => sum + answer.value, 0);
  // Largest slices extend further out, matching the original survey artwork.
  const rankedValues = [...new Set(answers.map((answer) => answer.value))].sort((a, b) => b - a);
  const segments = answers.map((answer, index) => {
    const previous = answers.slice(0, index).reduce((sum, item) => sum + item.value, 0);
    const start = -Math.PI / 2 + (previous / total) * Math.PI * 2;
    const end = start + (answer.value / total) * Math.PI * 2;
    const radius = 150 - rankedValues.indexOf(answer.value) * 12;
    return { ...answer, path: sector(start, end, radius) };
  });

  useLayoutEffect(() => {
    const chart = chartRef.current;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const sweep = chart.querySelector(".survey-chart-sweep");
      const slices = chart.querySelectorAll(".survey-chart-slice");
      const timeline = gsap.timeline({ paused: true });
      timeline.fromTo(sweep, { strokeDashoffset: 100 }, {
        strokeDashoffset: 0, duration: 1.5, ease: "power2.inOut",
      }).from(slices, {
        scale: 0.92, svgOrigin: "180 180", duration: 1.2, ease: "power2.out",
      }, 0);
      const observer = new IntersectionObserver((entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          timeline.play();
          observer.disconnect();
        }
      }, { root: chart.closest(".project-page-wrapper"), threshold: 0.25 });
      observer.observe(chart);
      return () => observer.disconnect();
    }, chart);
    return () => media.revert();
  }, []);

  return (
    <div className="survey-chart-wrapper">
      <svg ref={chartRef} className="survey-chart" viewBox="0 0 360 360" role="img" aria-labelledby={`${id}-title ${id}-desc`}>
        <title id={`${id}-title`}>{title}</title>
        <desc id={`${id}-desc`}>
          {answers.map((answer) => answer.label).join("; ")}
          {total !== 100 ? ` Original values total ${total}%; arc sizes are proportional to that total.` : ""}
        </desc>
        <defs>
          <mask id={`${id}-reveal`} maskUnits="userSpaceOnUse" x="0" y="0" width="360" height="360">
            <circle className="survey-chart-sweep" cx="180" cy="180" r="90" fill="none" stroke="white" strokeWidth="180" pathLength="100" strokeDasharray="100 100" strokeDashoffset="0" transform="rotate(-90 180 180)" />
          </mask>
        </defs>
        <g mask={`url(#${id}-reveal)`}>
          {segments.map((segment) => (
            <path className="survey-chart-slice" key={segment.label} d={segment.path} fill={segment.color}>
              <title>{segment.label}</title>
            </path>
          ))}
        </g>
      </svg>
      {total !== 100 && <p className="survey-note">Original survey values total {total}%. Arc sizes are proportional to this total; labels retain the reported percentages.</p>}
    </div>
  );
}
