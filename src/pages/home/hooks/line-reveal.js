// A tiny intersection is not enough: the line should be readable inside the viewport.
export const lineRevealThreshold = 0.35;
export function isLineReady(entry, menuCovered) {
  return !menuCovered && entry.isIntersecting && entry.intersectionRatio >= lineRevealThreshold;
}
