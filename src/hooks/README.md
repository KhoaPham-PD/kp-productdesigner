# Project reveals

`useProjectReveal` adds opt-in entrance and scroll animations. It is currently
enabled in CMS, Nutifood, Medigo, Pepsi, Lac Loc Vang, and the Medigo case studies.
Nobiware retains its existing page behavior. The hook does not modify shared CSS or routing.

```jsx
import { useRef } from "react";
import useProjectReveal from "./useProjectReveal";

function ProjectPage() {
  const pageRef = useRef(null);
  useProjectReveal(pageRef, { scroller: "page", resetScroll: true });

  return (
    <div ref={pageRef} className="project-page-wrapper">
      <h1 data-reveal="intro">Project title</h1>
      <section data-reveal-group>
        <h2 data-reveal="up">About the project</h2>
        <div data-reveal="up">Description</div>
      </section>
      <div data-reveal="fade">Gallery with its own animations</div>
    </div>
  );
}
```

- `intro`: plays on mount, in DOM order.
- `up`: fades in and moves upward when entering the scroll viewport.
- `fade`: opacity only, suitable for wrapping existing animated components.
- `data-reveal-group`: adds stagger to marked descendants, capped at three steps.
  Each target has its own trigger so stacked mobile cards wait until visible.
- Avoid marking both an ancestor and its children for reveal; use an unmarked
  group container. Wrap elements that already have their own animation.

Options use seconds unless stated otherwise:

| Option | Default | Purpose |
| --- | --- | --- |
| `scroller` | `"window"` | Use `"page"` when the ref is an overflow scroll container. |
| `resetScroll` | `false` | Reset only the selected scroller on mount. |
| `duration` | `0.8` | Reveal duration. |
| `distance` | `"1.5rem"` | Vertical entrance offset. |
| `stagger` | `0.12` | Delay between grouped elements. |
| `start` | `"top 85%"` | ScrollTrigger start position. |

Reveals run once per mount. Reduced-motion preferences skip animations, including
when the preference changes while the page is open. Keyboard focus finishes the
relevant reveal immediately. Images, fonts, and container size changes refresh
only this hook's triggers. Completed animations restore the original inline
opacity/transform values so CSS retains control.

Cleanup is scoped using [GSAP matchMedia](https://gsap.com/docs/v3/GSAP/gsap.matchMedia%28%29/).
Unmounting reverts this instance's animations and triggers and removes its
observers/listeners; it does not kill other GSAP animations or change global
ScrollTrigger defaults.
