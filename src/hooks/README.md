# Project scroll reset

`useProjectScrollReset(pageRef, { scroller: "page" })` resets the project scroll
container to the top on mount. Content appears immediately without entrance or
scroll reveal animations. Existing `data-reveal` attributes are inert.
