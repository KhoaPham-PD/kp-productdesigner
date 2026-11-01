# Slice transition performance — 2026-10-31

Measured against the production build in isolated headless Chrome at 1440×900,
with native CPU speed and CDP 4× CPU throttling. CMS and Nobiware were opened via
Career Journey cards and returned through the project Back button.

## Changes

- Native Web Animations API animates only translate3d transforms, replacing
  per-frame GSAP writes for the screen slices. Preserves #4 horizontal/left
  and #3 vertical/bottom geometry, 450 ms duration and 35 ms stagger (shortened after the measurements below).
- Compositor hints exist only while transitioning, then are released.
- Finished native animations are cancelled after persisting their endpoints.
- Uncovering starts directly in the destination commit layout effect. The former
  image-decode wait and two animation-frame waits were removed after measurement.
  Cover uses ease-in and reveal uses ease-out to keep momentum at the handoff.
- Chroma resets and ignores pointer movement during route transitions.
- Existing navigation guards, reduced motion, focus management, and Career
  Journey scroll restoration remain in place.

## Current timing

Opening: 590 ms cover + 590 ms reveal = 1,180 ms of animation.
Back: 730 ms cover + 730 ms reveal = 1,460 ms of animation.
Destination mounting is additional. There is no explicit image wait or animation-frame barrier between cover and reveal.

## Measured results (before the timing reduction)

These are main-thread requestAnimationFrame gaps during the entire transition,
including the fully covered destination mount. They are NOT compositor FPS or
proof of zero visual dropped frames. Native transforms may continue independently
while JavaScript is busy. Runs are sequential, not a controlled cold-cache study;
cache state and host load affect the results.

| CPU | Action | p95 before (ms) | p95 after (ms) | Max before (ms) | Max after (ms) |
| --- | --- | ---: | ---: | ---: | ---: |
| 1× | open-cms | 83.3 | 50.0 | 433.3 | 283.3 |
| 1× | back-career | 16.7 | 16.7 | 16.8 | 16.8 |
| 1× | open-nobiware | 33.3 | 16.8 | 250.0 | 300.0 |
| 1× | back-career | 16.8 | 16.8 | 16.8 | 116.7 |
| 4× | open-cms | 33.3 | 50.0 | 349.9 | 366.7 |
| 4× | back-career | 16.8 | 16.8 | 66.6 | 133.3 |
| 4× | open-nobiware | 133.3 | 16.8 | 349.9 | 166.6 |
| 4× | back-career | 83.3 | 50.0 | 299.9 | 350.0 |

All eight post-change transitions reached the expected URL, released the overlay
and inert state, and both CPU rates returned the Career Journey heading to 80 px
from the viewport top. Chrome LayerTree reported separate layers with transform
compositing hints. A captured covered-state screenshot showed an opaque mask.

Remaining limitation: some destination mounts still produce >50 ms main-thread
long tasks, including on the optimized build. Moving slices to native animations
reduces their dependence on these tasks; it does not remove destination rendering
cost. Physical-device visual testing is still needed before claiming consistently
smooth frame delivery on low-powered devices.

## Reproduce

Build and serve using `npm run build` and `npm run preview -- --host 127.0.0.1 --port 4173`.
Launch an isolated Chrome with `--headless=new --remote-debugging-port=9223`
and a temporary `--user-data-dir`, then run:

```sh
node scripts/performance/transitions.mjs /tmp/portfolio-perf.json
```

The script uses Node's built-in WebSocket and CDP; it adds no dependencies.
