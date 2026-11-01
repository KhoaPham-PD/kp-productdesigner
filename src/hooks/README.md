# Project scroll reset

`useProjectScrollReset(pageRef, { scroller: "page" })` resets the project scroll
container to the top on mount.

`ProjectLayout` applies `useProjectReveal` to every project. Text reveals through
line masks with a 0.9s rise/fade and up to 0.3s of line stagger. Initially visible
images fade in over 0.9s; later images fade in fully over 0.9s as soon as their
top enters the project's scroll viewport, without clipping or scroll scrubbing.
Reveals start as the route
curtain opens, without waiting for font loading or the end of the transition.
SplitText updates line wrapping when fonts load. Charts retain their own animations.
Reduced motion exposes content directly, and unmount restores split markup and
kills the page's scroll triggers. Legacy `data-reveal` attributes are not used
to animate entire sections, avoiding nested animations of text and images.
