# Home

`home.jsx` owns section/menu state and stable refs. Home uses continuous vertical
scrolling with GSAP easing for desktop wheel input. Wheel targets accumulate while
moving forward; a reversal responds from the current visible position. Touch,
keyboard, scrollbar dragging, and reduced motion retain native scrolling.

On wide screens, headings and job metadata use CSS sticky positioning while their
companion content scrolls. The final Career Journey section grows to fit all jobs.
`useHomeNavigation` owns wheel cleanup, resize measurements, menu state updates,
and the Career Journey deep link. Menu opening interrupts pending momentum.

`useHomePanelReveals` uses a viewport-rooted IntersectionObserver: headings reveal
word by word, project links rise 14px and fade in, and job metadata fades in. Each
element runs once on entering the visible area; reduced motion shows everything
immediately. SplitText masks are reverted after animation and keyboard focus
reveals pending content.
Home opens directly without a splash screen or session-based loader.

`CareerProjectPreview.jsx` provides the floating image hover interaction inspired by
[Lightswind Image Reveal](https://lightswind.com/components/image-reveal). It uses
GSAP, a shared image frame, and a body portal to avoid clipping by the list. Every
preview uses the same responsive 4:3 frame (up to 350 × 262.5px), follows the pointer,
and hides on leave, scroll, Escape, or blur. Images come from `careerProjects`.
Keyboard focus can reveal the preview; touch devices retain ordinary project links.
Reduced motion disables the animated entrance and pointer easing.

`PortfolioIcon.jsx` maps Home icons to named imports from `lucide-react`: Menu, X,
Minus, ArrowRight, and ArrowUpRight. Icon SVGs are decorative and inherit text color.

Data lives in `src/data/portfolio.js`.
