# Home

Home uses native document scrolling. `useHomeNavigation` updates the active menu
section, jumps to menu destinations, and restores the Career Journey deep link.
There are no page transitions, scroll snapping, or sticky content headings.

## Motion ownership and timing

| Content | Owner | Trigger | Motion |
| --- | --- | --- | --- |
| Hero / About text | `useHomeLineReveal` | Each line, 35% visible above the bottom 10% inset | Line mask + fade, 0.9s, 0.1s line stagger |
| Career Journey heading | `useCareerRowReveal` | The actual heading enters the viewport | Fixed line mask + fade, 0.9s |
| Date / divider / company / project cards | `useCareerRowReveal` | Each company row enters the viewport, after 65% of the heading animation | One shared 24px rise/fade, 0.75s, no stagger |
| Contact / scroll to explore | `useFooterReveal` | Controls enter the full viewport | Fixed mask + fade, 0.85s |
| Menu overlay | `useMenuTransition` | Menu state | Interruptible enter/open-pause/exit timeline |
| Contact / menu labels | `ContactFlipLink` | Hover or focus | 3D glyph flip, 0.3s with 15ms stagger |
| Menu icon | `MenuToggleIcon` | Menu state | Three SVG strokes morph to X, 0.35s |
| Project image color | `useProjectChroma` | Pointer | 320px soft color spotlight |

The Career heading is not triggered by the section's blank top padding. It uses
React-owned markup rather than SplitText, so fonts and wrapping cannot be changed
by splitting/reverting the title. The company rows wait for the title's first
585ms before starting; their date, company, images, and captions start together.
Later rows still wait for their own viewport entry. Jumping below the heading
releases visible rows immediately rather than imposing an artificial delay.

Every reveal runs once per mount. A menu visibility event pauses covered content
until the full exit finishes. Focus completes a project-row/footer reveal.
Reduced motion shows content directly and disables decorative movement.

Intro/About line measurements wait for fonts. If font loading is slow, currently
visible text is exposed after 1.5s while offscreen text keeps its pending reveal.
Font readiness then rebuilds pending lines. Only width changes rebuild wrapping;
mobile browser chrome height changes do not reset animations.

`useCareerRowReveal` owns only transform/opacity on row metadata and links; it
never changes dimensions, splits metadata text, or animates image clip-path.
`useHomeLineReveal` selects only Intro/About, and the footer owns a separate hook.
Project captions are excluded from line masking. Cleanup is scoped per hook.

## Image performance

`home-thumbnails.js` supplies Home-only WebP derivatives with a 960px width.
The avatar derivative is 1600px wide. Originals and project-detail image imports
are preserved. Nine banners total 342,438 bytes, down from 18,362,186 bytes; the
avatar is 225,842 bytes, down from 4,044,122 bytes. All derivatives preserve the
original aspect ratio and are encoded at WebP quality 0.84.

Chroma caches card geometry between layout changes and touches only nearby,
visible images. It pauses on rows during entrance, and invalidates geometry when
a row finishes. Touch and reduced motion show ordinary color images.

## Validation

The browser audit covers 1440×900, 1024×768, and 390×844 layouts, each company row,
contact/footer visibility, menu navigation and focus, plus reduced motion.
Headless scroll sampling uses the same viewport and 120 requestAnimationFrame
steps before/after: the longest observed frame changed from about 800ms to 17ms,
with no frames above 32ms in the optimized sample. This is a local headless
comparison, not a device-wide performance guarantee.

Portfolio data lives in `src/data/portfolio.js`. `PortfolioIcon.jsx` maps decorative
icons from lucide-react. Hover image preview files are retained independently.
