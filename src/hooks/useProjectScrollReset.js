import { useLayoutEffect } from 'react';

// Open project pages at the top without hiding or animating their content.
export default function useProjectScrollReset(pageRef, { scroller = 'window' } = {}) {
  useLayoutEffect(() => {
    const page = pageRef.current;
    if (!page) return;
    const scrollElement = scroller === 'page' ? page : window;
    scrollElement.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pageRef, scroller]);
}
