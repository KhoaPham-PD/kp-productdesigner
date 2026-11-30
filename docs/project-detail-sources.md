# Project detail content sources

Imported on 2026-11-15 from https://kp-porfolio-two.vercel.app/, at the user's request.
The public React bundle `assets/index-F9fKbwxz.js` contained the page content,
chart data, asset references and component structures. Content was extracted
without running the site's application or route animations, then converted to
the local content schema in `src/data/projectDetails.json`.

| Local route | Source route |
|---|---|
| `/nobiware` | https://kp-porfolio-two.vercel.app/nobiware |
| `/solidchart` | https://kp-porfolio-two.vercel.app/solidchart |
| `/otp` | https://kp-porfolio-two.vercel.app/otp |
| `/doctor` | https://kp-porfolio-two.vercel.app/doctor |
| `/tipping` | https://kp-porfolio-two.vercel.app/tipping |
| `/nuti` | https://kp-porfolio-two.vercel.app/nuti |
| `/pepsi` | https://kp-porfolio-two.vercel.app/pepsi |
| `/laclocvang` | https://kp-porfolio-two.vercel.app/laclocvang |

119 referenced source assets were downloaded into
the former `public/images/projects/imported/` folder. These files were reorganized
by project on 2026-11-29; see `image-organization.md` and `image-path-migration.json`.
Native image dimensions are recorded in
content data to avoid shifts while lazy images load. Existing local career
banners are reused in the overview sections. Pages do not depend on the source
site at runtime.

The existing `/cms` page remains the approved design baseline and keeps its
current content. New pages use the shared sections, layout and animation hooks.
Source prose, numbers and feature names are retained, including inconsistencies
between chart values and narrative text. No additional research results or
outcome claims were invented. Years use source project metadata or explicit dates in case study text.
Where a project has no specific dates, its company employment range from
Career Journey is used: Nobiware 2025–Present, Medigo 2023–2025 and Alta Media
2020–2022. Platform is omitted from the project hero.

SolidChart content was refreshed on 2026-11-20 from the public React bundle
`assets/index-Dp81Zzqx.js`, loaded by the source homepage. Its five case study
sections replace the former coming-soon message. Source prose, emphasis and
metrics are preserved; the local project title and existing overview banner remain.
The direct source `/solidchart` URL returned NOT_FOUND during this refresh.

Typography is rendered as live text with the Courses layout. Montserrat and
Nunito are local font files. Lac Loc Vang uses the bundled SVN-Gotham Light
(300), Bold (700), and Black (900) files through @font-face. Its live specimens
show these available upright weights; Book and Regular upright files are absent.
Typography specimen images are not displayed.
Overview sections display one banner at the Courses 3:2 aspect ratio.
Pepsi timeline durations (1, 1, 2 weeks) and Lac Loc Vang weekly phases were
transcribed from their source timeline images. Nutrition House uses its existing
1, 1, 2 week durations. eChart keeps its existing four-month schedule. No new
phase durations are inferred for case studies that do not supply them.
