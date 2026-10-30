// Let the lightweight heading settle before rasterizing/translating project images.
export const careerHeadingDuration = 0.9;
export const careerRowDuration = 0.75;
export const careerHeadingLead = 0.65;
export function canRevealCareerRow({ visible, covered, headingProgress, headingPassed }) {
  return !covered && visible && (headingPassed || headingProgress >= careerHeadingLead);
}
