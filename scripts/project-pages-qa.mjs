import assert from 'node:assert/strict'
import { readFile, mkdir, writeFile } from 'node:fs/promises'
const origin = process.env.QA_ORIGIN || 'http://127.0.0.1:4180'
const debugPort = process.env.QA_DEBUG_PORT || '9223'
const output = process.env.QA_OUTPUT || '/tmp/portfolio-project-pages-qa'
const projects = JSON.parse(await readFile('src/data/projectDetails.json', 'utf8'))
const routes = process.argv.length > 2 ? process.argv.slice(2) : ['cms', ...Object.keys(projects)]
const tabs = await (await fetch(`http://127.0.0.1:${debugPort}/json`)).json()
const ws = new WebSocket(tabs.find(tab => tab.type === 'page').webSocketDebuggerUrl)
await new Promise(resolve => ws.addEventListener('open', resolve, { once: true }))
let next = 0
const pending = new Map(), errors = [], failed = []
ws.addEventListener('message', ({ data }) => {
  const message = JSON.parse(data)
  if (message.id) {
    const task = pending.get(message.id)
    pending.delete(message.id)
    if (message.error) task.reject(message.error)
    else task.resolve(message.result)
  } else if (message.method === 'Runtime.exceptionThrown') errors.push(message.params.exceptionDetails.exception?.description || message.params.exceptionDetails.text)
  else if (message.method === 'Runtime.consoleAPICalled' && message.params.type === 'error') errors.push(message.params.args.map(arg => arg.value || arg.description || '').join(' '))
  else if (message.method === 'Network.responseReceived' && message.params.response.url.startsWith(origin) && message.params.response.status >= 400) failed.push(message.params.response.url)
})
function send(method, params = {}) {
  const id = ++next
  return new Promise((resolve, reject) => { pending.set(id, { resolve, reject }); ws.send(JSON.stringify({ id, method, params })) })
}
async function evaluate(expression) {
  const response = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true }).catch(error => {
    if (error.code === -32000 && /navigated|context|closed/i.test(error.message)) return null
    throw error
  })
  if (!response) return undefined
  if (response.exceptionDetails) throw Error(response.exceptionDetails.text)
  return response.result.value
}
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms))
await mkdir(output, { recursive: true })
try {
  await send('Page.enable')
  await send('Runtime.enable')
  await send('Network.enable')
  for (const width of [1440, 390]) {
    await send('Emulation.setDeviceMetricsOverride', { width, height: 1000, deviceScaleFactor: 1, mobile: width < 768 })
    for (const slug of routes) {
      const html = await (await fetch(`${origin}/${slug}`)).text()
      assert(html.includes('cms-detail'), `${slug}: prerendered HTML`)
      await send('Page.navigate', { url: `${origin}/${slug}` })
      for (let i = 0; i < 80; i++) {
        if (await evaluate(`location.pathname === '/${slug}' && !!window.lenis && !!document.querySelector('.cms-detail')`)) break
        await sleep(100)
      }
      await evaluate(`Promise.all([...document.querySelectorAll('main img')].map(img => { img.loading = 'eager'; return img.decode().catch(() => null) }))`)
      await sleep(200)
      const metrics = await evaluate(`(() => ({title: document.querySelector('h1').textContent, width: innerWidth, scrollWidth: document.documentElement.scrollWidth, sections: document.querySelectorAll('.cms-original-section').length, broken: [...document.querySelectorAll('main img')].filter(img => !img.complete || !img.naturalWidth).map(img => img.src)}))()`)
      assert(metrics.scrollWidth <= width + 1, `${slug} ${width}: horizontal overflow ${metrics.scrollWidth}`)
      assert.deepEqual(metrics.broken, [], `${slug}: images`)
      if (projects[slug]) {
        assert.equal(metrics.title, projects[slug].title)
        assert.equal(metrics.sections, projects[slug].sections.length)
      }
      const layout = await evaluate(`(() => {
        const overview = document.querySelector('.cms-original-section');
        const banner = overview.querySelector('.cms-overview-banner').getBoundingClientRect();
        return { overviewImages: overview.querySelectorAll('img').length, ratio: banner.width / banner.height,
          typographyImages: [...document.querySelectorAll('.cms-style-columns')].reduce((total, el) => total + el.querySelectorAll('img').length, 0),
          timelines: [...document.querySelectorAll('.cms-original-section')].filter(el => el.querySelector('h2').textContent.includes('Timeline')).map(el => ({ images: el.querySelectorAll('img').length, chart: !!el.querySelector('.cms-timeline') })) };
      })()`)
      assert.equal(layout.overviewImages, 1, `${slug}: exactly one overview banner`)
      assert(Math.abs(layout.ratio - 1.5) < .01, `${slug}: same overview ratio as Courses`)
      assert.equal(layout.typographyImages, 0, `${slug}: live typography`)
      for (const timeline of layout.timelines) {
        assert.equal(timeline.images, 0, `${slug}: timeline is not an image`)
        assert(timeline.chart, `${slug}: timeline chart exists`)
      }
      await evaluate(`window.lenis.scrollTo(document.querySelectorAll('.cms-original-section')[1]?.offsetTop || 0, { immediate: true })`)
      await sleep(700)
      const visibleText = await evaluate(`(() => {const words = [...document.querySelectorAll('.cms-reveal-word')].filter(el => {const r=el.getBoundingClientRect();return r.top>100 && r.bottom<innerHeight*.8});return words.filter(el=>Number(getComputedStyle(el).opacity)<.9).length})()`)
      assert.equal(visibleText, 0, `${slug}: visible text revealed`)
      assert(await evaluate(`!document.querySelector('.cms-lightbox') && ![...document.querySelectorAll('main img')].some(img => img.closest('button'))`), `${slug}: images are static without popup controls`)
      if (['pepsi', 'doctor', 'nuti', 'nobiware', 'cms'].includes(slug)) {
        const target = slug === 'pepsi' ? 'Typography & Colors' : slug === 'doctor' ? 'Solution' : ''
        await evaluate(`(() => {const s=[...document.querySelectorAll('.cms-original-section')].find(s=>s.querySelector('h2').textContent.includes(${JSON.stringify(target)})); window.lenis.scrollTo(s?.offsetTop || 0,{immediate:true})})()`)
        await sleep(900)
        const shot = await send('Page.captureScreenshot', { format: 'png' })
        await writeFile(`${output}/${slug}-${width}.png`, Buffer.from(shot.data, 'base64'))
      }
      console.log(`PASS /${slug} ${width}px (${metrics.sections} sections)`)
    }
  }
  // Cross-document links must land on Career Journey after homepage layout settles.
  for (const width of [1440, 390]) {
    await send('Emulation.setDeviceMetricsOverride', { width, height: 1000, deviceScaleFactor: 1, mobile: width < 768 })
    for (const slug of ['cms', 'nuti']) {
      await send('Page.navigate', { url: `${origin}/${slug}` })
      for (let i = 0; i < 80; i++) {
        if (await evaluate(`location.pathname === '/${slug}' && !!document.querySelector('.cms-back [data-split-hover]') && !!window.lenis`)) break
        await sleep(100)
      }
      await evaluate(`document.querySelector('.cms-back').click()`).catch(error => {
        // A real cross-page click can destroy the old execution context first.
        if (error.code !== -32000) throw error
      })
      let landed = false
      for (let i = 0; i < 120; i++) {
        if (await evaluate(`location.hash === '#services' && !!window.lenis && !!document.querySelector('.loader') && getComputedStyle(document.querySelector('.loader')).display === 'none' && Math.abs(document.querySelector('#services').getBoundingClientRect().top) < 3`)) { landed = true; break }
        await sleep(100)
      }
      assert(landed, `${slug} ${width}: Career Journey destination`)
      await sleep(1000)
      assert(await evaluate(`Math.abs(document.querySelector('#services').getBoundingClientRect().top) < 3`), `${slug}: anchor remains aligned`)
      console.log(`PASS Career Journey from /${slug} ${width}px`)
    }
  }
  // Reduced motion must leave words and charts fully readable.
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] })
  await send('Page.navigate', { url: `${origin}/doctor` })
  await sleep(600)
  assert.equal(await evaluate(`document.querySelectorAll('.cms-reveal-word').length`), 0)
  assert(await evaluate(`[...document.querySelectorAll('.project-chart-bar')].every(bar => getComputedStyle(bar).transform === 'none')`))
  assert.deepEqual(errors, [], 'no browser errors')
  assert.deepEqual(failed, [], 'no missing local assets')
  console.log('PASS reduced motion, runtime errors and local assets')
} finally {
  await writeFile(`${output}/results.json`, JSON.stringify({ errors, failed }, null, 2))
  ws.close()
}
