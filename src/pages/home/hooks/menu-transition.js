// One timeline has separate enter and exit segments with an open-state pause.
export function driveMenuTimeline(timeline, open, enterEnd) {
  if (open) {
    if (timeline.time() >= timeline.duration() - 0.001) {
      timeline.timeScale(1).restart();
    } else if (timeline.time() > enterEnd + 0.001) {
      return timeline.tweenTo(enterEnd, { duration: 0.35, ease: 'power2.out' });
    } else if (timeline.time() < enterEnd - 0.001 || timeline.reversed()) {
      timeline.timeScale(1).play();
    }
  } else if (timeline.time() < enterEnd - 0.001) {
    timeline.timeScale(1.5).reverse();
  } else {
    timeline.timeScale(1).play();
  }
  return null;
}
