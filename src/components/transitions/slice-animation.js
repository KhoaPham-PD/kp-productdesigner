const position = (preset, outside) => preset.axis === 'xPercent'
  ? `translate3d(${outside}%, 0, 0)` : `translate3d(0, ${outside}%, 0)`;

// Native transform animations can keep running on the compositor while React
// mounts the destination. No per-frame JavaScript/style writes are needed.
export function animateSlices(slices, preset, covering, done) {
  let cancelled = false;
  const animations = slices.map((slice, index) => slice.animate([
    { transform: position(preset, covering ? preset.outside : 0) },
    { transform: position(preset, covering ? 0 : preset.outside) },
  ], {
    duration: 450, delay: index * 35,
    // Keep momentum through the cover/reveal handoff instead of easing to rest twice.
    easing: covering ? 'cubic-bezier(0.42, 0, 1, 1)' : 'cubic-bezier(0, 0, 0.58, 1)',
    fill: 'both',
  }));
  Promise.all(animations.map(animation => animation.finished)).then(() => {
    if (cancelled) return;
    // Keep the endpoint without retaining finished animation objects.
    slices.forEach(slice => { slice.style.transform = position(preset, covering ? 0 : preset.outside); });
    animations.forEach(animation => animation.cancel());
    done();
  }).catch(() => { /* Cancelling navigation also cancels the native animations. */ });
  return { kill() { cancelled = true; animations.forEach(animation => animation.cancel()); } };
}
