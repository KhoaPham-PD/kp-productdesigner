import { mkdir, readFile, writeFile, rm } from 'node:fs/promises'
import { renderPortfolio } from '../.prerender/entry-server.js'

// Ship actual React-rendered HTML, then hydrate it on the client.
const template = await readFile('dist/index.html', 'utf8')
const markup = renderPortfolio()
const html = template.replace('<!--app-html-->', markup)
if (html === template) throw new Error('Missing React prerender placeholder')
await writeFile('dist/index.html', html)

// Keep legacy /en links working on static hosts. The client normalizes the URL
// before hydration, preserving query parameters and mapping old anchors.
await mkdir('dist/en', { recursive: true })
await writeFile('dist/en/index.html', html)

// Each detail page gets real HTML for direct URLs and static hosting.
const projectDetails = JSON.parse(await readFile('src/data/projectDetails.json', 'utf8'))
const slugAliases = JSON.parse(await readFile('src/data/projectSlugAliases.json', 'utf8'))
const pages = {
  'course-management': { title: 'Courses Management App', banner: '/images/projects/cms/cover.webp', description: 'An Antoree case study: helping students manage courses, class schedules, and their learning journey.' },
  ...projectDetails,
}
const escapeAttribute = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
for (const [slug, page] of Object.entries(pages)) {
  const title = escapeAttribute(`${page.title} — Khoa Pham`)
  const firstDescription = page.sections?.[0]?.description
  const description = escapeAttribute(page.description || (Array.isArray(firstDescription) ? firstDescription[0] : firstDescription) || `${page.title} — a design case study by Khoa Pham.`)
  const projectHtml = template.replace('<!--app-html-->', renderPortfolio(`/${slug}`))
    .replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
    .replace(/<meta content="[^"]*" (name="description"|property="og:description"|name="twitter:description")>/g, `<meta content="${description}" $1>`)
    .replace(/<meta content="[^"]*" (property="og:title"|name="twitter:title")>/g, `<meta content="${title}" $1>`)
    .replace(/<meta content="[^"]*" (property="og:image"|name="twitter:image")>/g, `<meta content="${page.banner}" $1>`)
    .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, '')
  await mkdir(`dist/${slug}`, { recursive: true })
  await writeFile(`dist/${slug}/index.html`, projectHtml)
  await writeFile(`dist/${slug}.html`, projectHtml)
  // Serve the matching page at legacy URLs on static hosts as well.
  // The client replaces the address with the canonical slug before hydration.
  for (const [legacy, canonical] of Object.entries(slugAliases)) {
    if (canonical !== slug) continue
    await mkdir(`dist/${legacy}`, { recursive: true })
    await writeFile(`dist/${legacy}/index.html`, projectHtml)
    await writeFile(`dist/${legacy}.html`, projectHtml)
  }
}
await rm('.prerender', { recursive: true, force: true })
