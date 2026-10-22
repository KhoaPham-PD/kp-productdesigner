// Apply hover intent synchronously; GSAP owns interruption and interpolation.
export function createCareerHover(onChange) {
  let target = null;
  let disposed = false;
  return {
    select(company) {
      if (disposed || target === company) return;
      target = company;
      onChange(company);
    },
    dispose() { disposed = true; },
  };
}
