import { useEffect, useId, useRef, useState } from "react";
import "./doughnut-chart.css";

/** Values determine arc proportions; labels retain the original survey wording. */
export default function DoughnutChart({ title, answers, scrollerRef }) {
  const chartRef = useRef(null);
  const [revealed, setRevealed] = useState(false);
  const id = useId();
  const maskId = `${id}-mask`;
  const titleId = `${id}-title`;
  const descriptionId = `${id}-description`;
  const total = answers.reduce((sum, answer) => sum + answer.value, 0);
  const segments = answers.map((answer, index) => {
    const length = total > 0 ? (answer.value / total) * 100 : 0;
    const precedingTotal = answers.slice(0, index).reduce((sum, item) => sum + item.value, 0);
    return { ...answer, length, offset: total > 0 ? (precedingTotal / total) * 100 : 0 };
  });

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setRevealed(true);
        observer.disconnect();
      }
    }, {
      root: scrollerRef?.current ?? null,
      threshold: 0.3,
      rootMargin: "0px 0px -10% 0px",
    });
    observer.observe(chartRef.current);
    return () => observer.disconnect();
  }, [scrollerRef]);

  return (
    <div ref={chartRef} className={`survey-doughnut${revealed ? " is-revealed" : ""}`}>
      <svg viewBox="0 0 200 200" role="img" aria-labelledby={`${titleId} ${descriptionId}`}>
        <title id={titleId}>{title}</title>
        <desc id={descriptionId}>
          {answers.map((answer) => answer.label).join("; ")}
          {total !== 100 ? `. Original percentages total ${total}%; arcs show each value as a share of that total.` : ""}
        </desc>
        <defs>
          <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="200" height="200">
            <circle
              className="survey-doughnut-reveal"
              cx="100" cy="100" r="72"
              fill="none" stroke="white" strokeWidth="38"
              pathLength="100" strokeDasharray="100 100"
              strokeDashoffset="100" transform="rotate(-90 100 100)"
            />
          </mask>
        </defs>
        <circle className="survey-doughnut-track" cx="100" cy="100" r="72" fill="none" strokeWidth="32" />
        <g mask={`url(#${maskId})`}>
          {segments.map((segment) => (
            <circle
              key={segment.label}
              cx="100" cy="100" r="72"
              fill="none" stroke={segment.color} strokeWidth="32"
              pathLength="100"
              strokeDasharray={`${segment.length} ${100 - segment.length}`}
              strokeDashoffset={-segment.offset}
              transform="rotate(-90 100 100)"
            />
          ))}
        </g>
      </svg>
    </div>
  );
}
