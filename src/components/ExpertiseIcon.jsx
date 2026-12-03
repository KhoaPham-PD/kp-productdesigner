export default function ExpertiseIcon({ variant }) {
  return (
    <svg className={`expertise-svg expertise-svg--${variant}`} viewBox="0 0 160 160" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true" focusable="false">
      {variant === 'rings' && (
        <g className="expertise-rings">
          <circle className="expertise-ring expertise-ring--outer" cx="80" cy="80" r="72" />
          <circle className="expertise-ring expertise-ring--middle" cx="80" cy="80" r="53" />
          <circle className="expertise-ring expertise-ring--inner" cx="80" cy="80" r="30" />
        </g>
      )}
      {variant === 'cube' && (
        <>
          <ellipse className="expertise-cube-shadow" cx="80" cy="134" rx="30" ry="5" stroke="none" fill="currentColor" />
          <g className="expertise-cube">
            <path d="M80 35 119 57.5V102.5L80 125 41 102.5V57.5Z" />
            <path d="m41 57.5 39 22.5 39-22.5M80 80v45" />
          </g>
        </>
      )}
      {variant === 'grid' && (
        <g className="expertise-blocks">
          <rect className="expertise-block expertise-block--one" x="7" y="8" width="94" height="43" />
          <rect className="expertise-block expertise-block--two" x="108" y="8" width="45" height="43" />
          <rect className="expertise-block expertise-block--three" x="7" y="58" width="45" height="94" />
          <rect className="expertise-block expertise-block--four" x="59" y="58" width="42" height="43" />
          <rect className="expertise-block expertise-block--five" x="59" y="108" width="42" height="44" />
          <rect className="expertise-block expertise-block--six" x="108" y="58" width="45" height="94" />
        </g>
      )}
      {variant === 'layers' && (
        <g transform="translate(7 59) rotate(-30)">
          <g className="expertise-layer expertise-layer--back">
            <path d="M0 0h47v40h83v40H0Z" />
          </g>
          <g className="expertise-layer expertise-layer--front">
            <path d="M0 0h47v40h83v40H0Z" />
          </g>
        </g>
      )}
    </svg>
  )
}
