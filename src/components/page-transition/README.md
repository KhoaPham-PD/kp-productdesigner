# Timeline page transition

`PageTransition` wraps the existing routes and intercepts unmodified clicks on
`a.timeline-item` only. The old page fades out / moves up 20px in 180ms; after
navigation the project fades in / moves up from 20px in 320ms. Web Animations
runs on the wrapper without changing project components or their scroll logic.

Edit `page-transition.config.js` for timing/distance. Set `enabled: false` to
restore immediate navigation. Other links, modified clicks and reduced-motion
navigation retain the normal React Router behavior. In-flight transitions block
duplicate activation; a different navigation cancels the animation. Temporary
styles are removed and the destination heading receives focus after completion.
