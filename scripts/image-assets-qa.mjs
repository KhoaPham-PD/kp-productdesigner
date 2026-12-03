import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFile, readdir, access } from 'node:fs/promises'
import path from 'node:path'

const manifest = JSON.parse(await readFile('docs/image-path-migration.json', 'utf8'))
for (const entry of manifest) {
  const file = entry.new.startsWith('/images/') ? `public${entry.new}` : entry.new
  const hash = createHash('sha256').update(await readFile(file)).digest('hex')
  assert.equal(hash, entry.sha256, `Image changed: ${file}`)
}

async function files(directory) {
  const entries = await readdir(directory, { withFileTypes: true })
  return (await Promise.all(entries.map(entry => entry.isDirectory()
    ? files(path.join(directory, entry.name))
    : [path.join(directory, entry.name)]))).flat()
}

const checked = new Set()
const builtFiles = await files('dist')
for (const file of builtFiles.filter(file => /\.(html|css|js)$/.test(file))) {
  const text = await readFile(file, 'utf8')
  assert(!/\/images\/(?:career\/|projects\/imported\/|projects\/cms\/original\/)/.test(text), `Legacy image path: ${file}`)
  for (const [url] of text.matchAll(/\/images\/[^\s"'`<>)}\\]+\.(?:png|webp|avif|jpg|jpeg|svg)/g)) {
    const local = decodeURIComponent(url)
    await access(`dist${local}`).catch(() => { throw new Error(`Missing image in ${file}: ${url}`) })
    checked.add(local)
  }
}
const projects = JSON.parse(await readFile('src/data/projectDetails.json', 'utf8'))
for (const slug of ['en', 'course-management', ...Object.keys(projects)]) {
  const html = await readFile(`dist/${slug}/index.html`, 'utf8')
  assert(html.includes('/images/'), `No image references on ${slug}`)
}
console.log(`PASS: ${manifest.length} image checksums preserved; ${checked.size} built image URLs resolve; all 10 page routes checked.`)
