# Image organization

All runtime image URLs are rooted at `/images/` (files under `public/images/`).

- `projects/<slug>/cover.webp`: project cover, reused on the home page, detail page and social metadata.
- `projects/<slug>/screens/`: interface screens.
- `projects/<slug>/flows/`: user flows and information architecture.
- `projects/<slug>/research/`: research figures and supporting visuals.
- `projects/<slug>/wireframes/`: wireframe images.
- `projects/<slug>/mascot/`: campaign characters.
- `shared/`: shared textures and images used by multiple projects.
- `logos/`: company logos.
- `about/`: profile images.

Use lowercase filenames with hyphens. Retain the original format and image dimensions when moving assets; changing image compression is a separate task. Create subdirectories only when needed. Project folder names match the route slugs (`nobiware` is eChart).

Project image URLs live in `src/data/projectDetails.json`. Courses Management uses paths relative to `/images/projects/cms/` in `src/data/coursesProject.json`; its `assets` keys use the same paths to retain intrinsic image dimensions. Home page covers live in `src/data/careerJourney.js`. Update the CMS cover in both its page component and `scripts/finalize-build.mjs` when replacing it.

The 2026-11-29 migration preserves 208 original image files. The old/new paths and SHA-256 checksums are recorded in `image-path-migration.json`. Unreferenced historical images are preserved under `archives/project-images/unreferenced/`, outside the shipped site. They are not deleted or assigned to a project without evidence.

After changing image paths, run `npm run build` and `node scripts/image-assets-qa.mjs`. The asset check verifies migration checksums and local image references in generated HTML, metadata, CSS, and JavaScript.
