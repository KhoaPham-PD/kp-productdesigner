import assert from 'node:assert/strict'
import { mkdir, writeFile } from 'node:fs/promises'

// Start Chrome separately with --remote-debugging-port=9222.
const origin = process.env.QA_ORIGIN || 'http://127.0.0.1:5173'
const output = process.env.QA_OUTPUT || '/tmp/portfolio-browser-qa'
const layoutOnly = process.env.QA_LAYOUT_ONLY === '1'
const standalone = process.env.QA_STANDALONE !== '0'
const react = process.env.QA_REACT !== '0'
const lifecycle = process.env.QA_LIFECYCLE === '1'
await mkdir(output, { recursive: true })
const tabs = await (await fetch('http://127.0.0.1:9222/json')).json()
const ws = new WebSocket(tabs.find(tab => tab.type === 'page').webSocketDebuggerUrl)
await new Promise(resolve => ws.addEventListener('open', resolve, { once: true }))
let next = 0
const pending = new Map(), errors = [], failedRequests = [], results = []
ws.addEventListener('message', ({ data }) => {
  const message = JSON.parse(data)
  if (message.id) {
    const task = pending.get(message.id)
    pending.delete(message.id)
    if (message.error) task.reject(message.error)
    else task.resolve(message.result)
  } else if (message.method === 'Runtime.exceptionThrown') {
    errors.push(message.params.exceptionDetails.exception?.description || message.params.exceptionDetails.text)
  } else if (message.method === 'Runtime.consoleAPICalled' && message.params.type === 'error') {
    errors.push(message.params.args.map(arg => arg.description || arg.value || '').join(' '))
  } else if (message.method === 'Network.responseReceived') {
    const { response } = message.params
    if (response.url.startsWith(origin) && response.status >= 400) failedRequests.push(response)
  }
})
const send = (method, params = {}) => new Promise((resolve, reject) => {
  const id = ++next
  const timeout = setTimeout(() => { pending.delete(id); reject(new Error(`CDP timed out: ${method}`)) }, 20000)
  pending.set(id, { resolve: value => { clearTimeout(timeout); resolve(value) }, reject: error => { clearTimeout(timeout); reject(error) } })
  ws.send(JSON.stringify({ id, method, params }))
})
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms))
async function waitFor(expression, description, attempts = 15) {
  for (let attempt = 0; attempt < attempts; attempt++) {
    if (await evaluate(expression)) return
    await sleep(80)
  }
  throw new Error(`${description}: ${JSON.stringify(await evaluate(`({y:scrollY, button:document.querySelector('.back-to-top')?.className, ready:document.readyState})`))}`)
}
async function evaluate(expression) {
  const response = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })
  if (response.exceptionDetails) throw new Error(response.exceptionDetails.exception?.description)
  return response.result.value
}
async function screenshot(name) {
  const shot = await send('Page.captureScreenshot', { format: 'png' })
  await writeFile(`${output}/${name}.png`, Buffer.from(shot.data, 'base64'))
}
async function layoutSnapshot() {
  return evaluate(`(() => {
    const selectors = ['body', '.underlay-nav__container', '.nav-logo', '.nav_link',
      '.hero_wrap', '.hero_wrap-inner', '.hero-text', '.hero-headline', '.hero-description',
      '.logo_hero-wrapper', '.sticky-title-wrapper', '.sticky-title-container', '.sticky-title-inner',
      '.sticky-title-el', '#projects', '#projects .container', '#projects .label', '#projects .work_divider',
      '.about-grid', '.about-image img', '.about-info h2', '.about-info p', '#services',
      '.portfolio-job', '.portfolio-job-company', '.portfolio-job-project', '.portfolio-project-title h3',
      '#contact', '.footer', '.footer_a', '.modal__card', '.modal__p', '.back-to-top'];
    const props = ['display','position','width','height','box-sizing','margin-top','margin-right',
      'margin-bottom','margin-left','padding-top','padding-right','padding-bottom','padding-left',
      'font-family','font-size','font-weight','line-height','letter-spacing','color','background-color',
      'grid-template-columns','row-gap','column-gap','border-radius','filter','align-items','justify-content'];
    return Object.fromEntries(selectors.map(selector => [selector, [...document.querySelectorAll(selector)].map(node => {
      const style = getComputedStyle(node);
      return Object.fromEntries(props.map(prop => [prop, style.getPropertyValue(prop)]));
    })]));
  })()`)
}
const scrollTo = async expression => {
  await evaluate(`window.lenis.scrollTo(${expression}, { immediate: true })`)
  await sleep(350)
}
try {
  // Start from a clean document, not callbacks left by the previous HMR session.
  await send('Page.enable')
  await send('Page.navigate', { url: 'about:blank' })
  await sleep(150)
  await send('Runtime.enable')
  await send('Network.enable')
  if (lifecycle) {
    await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false })
    await send('Page.navigate', { url: `${origin}/scripts/fixtures/react-lifecycle.html` })
    await waitFor('!!window.lifecycleTest', 'Lifecycle fixture loaded', 100)
    // Simulate cancellation while the asynchronous WebGL scene is still loading.
    for (const delay of [0, 10, 50]) {
      await evaluate('window.lifecycleTest.mount()')
      await sleep(delay)
      await evaluate('window.lifecycleTest.unmount()')
      await sleep(650)
    }
    await evaluate('window.lifecycleTest.mount()')
    for (let attempt = 0; attempt < 60; attempt++) {
      if (await evaluate('window.lifecycleTest.snapshot().loaded')) break
      await sleep(150)
    }
    const mounted = await evaluate('window.lifecycleTest.snapshot()')
    assert.equal(mounted.scenes, 1)
    assert.equal(mounted.contour, 1)
    assert.equal(mounted.wave, 1)
    assert(mounted.scrollTriggers > 0)
    assert(mounted.loaded)
    await evaluate('window.lifecycleTest.unmount()')
    await sleep(1000)
    const unmounted = await evaluate('window.lifecycleTest.snapshot()')
    assert.equal(unmounted.scenes, 0, 'WebGL scenes disposed')
    assert.equal(unmounted.contour, 0, 'canvas disposed')
    assert.equal(unmounted.wave, 0, 'wave disposed')
    assert.equal(unmounted.scrollTriggers, 0, 'ScrollTriggers disposed')
    assert.equal(unmounted.lenis, false, 'smooth-scroll instance disposed')
    results.push({ mounted, unmounted })
    console.log('PASS React mount/unmount/remount', JSON.stringify({ mounted, unmounted }))
  }
  const viewports = lifecycle ? [] : layoutOnly
    ? [375, 479, 480, 767, 768, 991, 992, 1280, 1920].map(width => ({ width, height: width < 768 ? 844 : 1000 }))
    : [{ width: 1440, height: 1000 }, { width: 834, height: 1112 }, { width: 390, height: 844 }]
  for (const viewport of viewports) {
    console.log(`Checking ${viewport.width}px`)
    const mobile = viewport.width < 768
    await send('Emulation.setDeviceMetricsOverride', { ...viewport, deviceScaleFactor: 1, mobile })
    await send('Emulation.setTouchEmulationEnabled', { enabled: mobile })
    await send('Page.navigate', { url: `${origin}${mobile ? '/' : '/en'}` })
    for (let attempt = 0; attempt < 60; attempt++) {
      await sleep(250)
      if (await evaluate(`!!window.lenis && getComputedStyle(document.querySelector('.loader')).display === 'none'`)) break
    }
    await sleep(400)
    if (standalone) {
      assert(await evaluate(`typeof window.Webflow === 'undefined' && typeof window.jQuery === 'undefined'`), 'no platform runtime globals')
      assert(await evaluate(`!document.querySelector('[data-wf-page], [data-wf-site], [class*="w-inline-block"], [class*="w-embed"]')`), 'no platform markup')
      assert(await evaluate(`!performance.getEntriesByType('resource').some(entry => /webflow|jquery|website-files/.test(entry.name))`), 'no platform resource requests')
    }
    if (react) {
      assert(await evaluate(`Object.keys(document.getElementById('root')).some(key => key.startsWith('__reactContainer'))`), 'React owns the root')
      assert.equal(await evaluate(`document.querySelectorAll('.contour-background canvas').length`), 1, 'one contour canvas after React lifecycle initialization')
      assert.equal(await evaluate(`document.querySelectorAll('[data-shutter-scroll-panel]').length`), 1, 'one wave panel after React lifecycle initialization')
    }
    const metrics = await evaluate(`(() => {
      const grid = document.querySelector('.about-grid'), img = grid.querySelector('img');
      return { width: innerWidth, scrollWidth: document.documentElement.scrollWidth,
        height: document.documentElement.scrollHeight,
        loader: getComputedStyle(document.querySelector('.loader')).display,
        aboutColumns: getComputedStyle(grid).gridTemplateColumns,
        aboutParagraphs: document.querySelectorAll('.about-info p').length,
        filter: getComputedStyle(img).filter,
        divider: getComputedStyle(document.querySelector('#projects .work_divider')).height,
        bg: getComputedStyle(document.body).backgroundColor,
        fonts: [...document.fonts].filter(f => f.status === 'loaded').map(f => f.family),
        heroCanvas: !!document.querySelector('.unicorn_scene-wrap canvas'),
        wave: !!document.querySelector('[data-shutter-direction="wave"] [data-shutter-scroll-panel]'),
        chroma: document.querySelector('.portfolio-jobs').classList.contains('project-chroma-enabled') };
    })()`)
    assert.equal(metrics.loader, 'none', 'loader must finish')
    assert(metrics.scrollWidth <= metrics.width + 1, 'no horizontal overflow')
    assert.equal(metrics.aboutParagraphs, 4)
    assert(metrics.wave, 'hero wave remains')
    if (!mobile) assert(metrics.heroCanvas, 'Unicorn hero must render')
    await writeFile(`${output}/${viewport.width}-layout.json`, JSON.stringify(await layoutSnapshot(), null, 2))
    if (layoutOnly) {
      results.push(metrics)
      console.log(`PASS layout ${viewport.width}px`, JSON.stringify(metrics))
      continue
    }
    console.log('Loader and layout checked; capturing hero')
    await screenshot(`${viewport.width}-hero`)
    if (!mobile && viewport.width === 1440) {
      await scrollTo('590')
      assert(!await evaluate(`document.querySelector('.back-to-top').classList.contains('is-visible')`), 'hidden before 600px')
      await scrollTo('650')
      assert(await evaluate(`document.querySelector('.back-to-top').classList.contains('is-visible')`), 'visible after 600px')
      await sleep(3200)
      assert(!await evaluate(`document.querySelector('.back-to-top').classList.contains('is-visible')`), 'hides after 3 seconds')
    }
    await scrollTo(`document.querySelector('[data-contour-background]').getBoundingClientRect().top + scrollY + innerHeight * .8`)
    const contourBefore = await evaluate(`document.querySelector('.contour-background canvas').toDataURL()`)
    assert(contourBefore.length > 2000, 'contour must draw')
    if (await evaluate(`matchMedia('(hover:hover) and (pointer:fine)').matches`)) {
      await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: Math.round(viewport.width * .78), y: Math.round(viewport.height * .64) })
      await sleep(650)
      assert.notEqual(await evaluate(`document.querySelector('.contour-background canvas').toDataURL()`), contourBefore, 'contour pointer deformation')
    }
    await screenshot(`${viewport.width}-contour`)
    console.log('Contour checked')
    await scrollTo(`document.querySelector('#projects').getBoundingClientRect().top + scrollY`)
    await sleep(500)
    assert(await evaluate(`document.querySelector('.about-image img').naturalWidth > 0`), 'about image loads')
    await screenshot(`${viewport.width}-about`)
    await scrollTo(`document.querySelector('#services').getBoundingClientRect().top + scrollY`)
    if (metrics.chroma) {
      const point = await evaluate(`(() => {const r=document.querySelector('.portfolio-job-project').getBoundingClientRect();return {x:r.left+r.width/2,y:Math.min(innerHeight-20,r.top+50)}})()`)
      await send('Input.dispatchMouseEvent', { type: 'mouseMoved', ...point })
      await sleep(650)
      assert(await evaluate(`Number(document.querySelector('.portfolio-jobs').style.getPropertyValue('--chroma-power')) > .5`), 'chroma pointer reveal')
    }
    await screenshot(`${viewport.width}-career`)
    console.log('About and Chroma checked')
    await scrollTo('window.scrollY - 120')
    await waitFor(`document.querySelector('.back-to-top').classList.contains('is-visible')`, 'Back to top reappears on upward scroll')
    await evaluate(`document.querySelector('.back-to-top').click()`)
    await sleep(1800)
    assert(await evaluate('scrollY < 10'), 'back to top returns to zero')
    await evaluate(`document.querySelector('.nav_link[href="#projects"]').click()`)
    await sleep(1800)
    assert(await evaluate(`Math.abs(document.querySelector('#projects').getBoundingClientRect().top) < 100`), 'navigation anchor works')
    await scrollTo(`document.querySelector('#contact').getBoundingClientRect().top + scrollY`)
    await evaluate(`document.querySelector('[data-modal-target]').click()`)
    assert.equal(await evaluate(`document.querySelector('[data-modal-name]').dataset.modalStatus`), 'active')
    await evaluate(`document.querySelector('[data-modal-close]').click()`)
    await sleep(450)
    assert.equal(await evaluate(`document.querySelector('[data-modal-group-status]').dataset.modalGroupStatus`), 'not-active')
    assert.equal(await evaluate(`new URL(document.querySelector('link[rel="icon"]').href).pathname`), '/logo-k-white.png')
    results.push(metrics)
    console.log(`PASS ${viewport.width}px`, JSON.stringify(metrics))
  }
  assert.deepEqual(errors, [], 'no uncaught runtime errors')
  assert.deepEqual(failedRequests, [], 'no failed local asset responses')
} finally {
  await writeFile(`${output}/results.json`, JSON.stringify({ results, errors, failedRequests }, null, 2))
  ws.close()
}
