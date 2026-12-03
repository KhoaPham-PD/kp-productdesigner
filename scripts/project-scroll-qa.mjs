import assert from 'node:assert/strict'

const origin = process.argv[2] || process.env.QA_ORIGIN || 'http://127.0.0.1:5173'
const port = process.env.QA_DEBUG_PORT || '9224'
const tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json()
const socket = new WebSocket(tabs.find(tab => tab.type === 'page').webSocketDebuggerUrl)
await new Promise(resolve => socket.addEventListener('open', resolve, { once: true }))
let next = 0
const pending = new Map(), errors = []
socket.addEventListener('message', ({ data }) => {
  const message = JSON.parse(data)
  if (message.id) {
    const task = pending.get(message.id)
    pending.delete(message.id)
    if (message.error) task.reject(message.error)
    else task.resolve(message.result)
  } else if (message.method === 'Runtime.exceptionThrown') {
    errors.push(message.params.exceptionDetails.exception?.description || message.params.exceptionDetails.text)
  } else if (message.method === 'Runtime.consoleAPICalled' && message.params.type === 'error') {
    errors.push(message.params.args.map(arg => arg.description || arg.value).join(' '))
  }
})
const send = (method, params = {}) => new Promise((resolve, reject) => {
  const id = ++next
  const timeout = setTimeout(() => reject(Error(`Timeout: ${method}`)), 20000)
  pending.set(id, { resolve: value => { clearTimeout(timeout); resolve(value) }, reject: error => { clearTimeout(timeout); reject(error) } })
  socket.send(JSON.stringify({ id, method, params }))
})
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms))
async function evaluate(expression) {
  const result = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })
  if (result.exceptionDetails) throw Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text)
  return result.result.value
}
async function waitFor(expression) {
  for (let i = 0; i < 120; i++) {
    if (await evaluate(expression)) return
    await sleep(100)
  }
  throw Error(`Condition not reached: ${expression}; ${JSON.stringify(await evaluate(`({y:scrollY, hash:location.hash, path:location.pathname, stopped:window.lenis?.isStopped, target:window.lenis?.targetScroll, services:document.querySelector('#career-journey')?.getBoundingClientRect().top, loader:getComputedStyle(document.querySelector('.loader')).display})`))}`)
}

try {
  await send('Page.enable')
  await send('Runtime.enable')
  for (const viewport of [1440, 390]) {
    await send('Emulation.setDeviceMetricsOverride', { width: viewport, height: 1000, deviceScaleFactor: 1, mobile: viewport < 768 })
    await send('Page.navigate', { url: `${origin}/course-management` })
    await waitFor(`!!window.lenis && !!document.querySelector('.cms-overview-banner')`)
    await evaluate('document.fonts.ready.then(() => true)')
    await sleep(800)
    await evaluate(`window.scrollRefreshes = 0; window.ScrollTrigger.addEventListener('refresh', () => window.scrollRefreshes++);`)
    for (let i = 0; i < 10; i++) {
      await evaluate(`window.lenis.scrollTo(scrollY + 450, { duration: .3 })`)
      await sleep(220)
    }
    const duringScroll = await evaluate('window.scrollRefreshes')
    assert(duringScroll <= 2, `Avoid full refresh during scroll: ${duringScroll}`)
    await evaluate(`window.lenis.scrollTo(document.querySelector('.cms-overview-banner'), { offset: -150, duration: .3 })`)
    await sleep(1000)
    const images = await evaluate(`[...document.querySelectorAll('main img, main svg[role="img"]')].filter(image => { const r=image.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight * .8 && (!(image instanceof HTMLImageElement) || image.complete) }).map(image => ({ opacity: +getComputedStyle(image).opacity, filter: getComputedStyle(image).filter, willChange: getComputedStyle(image).willChange, z: getComputedStyle(image).zIndex }))`)
    assert(images.length > 0, 'Visible case-study images')
    for (const image of images) {
      assert.equal(image.opacity, 1, 'Image finishes visible')
      assert.equal(image.filter, 'none', 'Blur released after reveal')
      assert.equal(image.willChange, 'auto', 'GPU hint released after reveal')
      assert.equal(image.z, '1000', 'Image stays above noise')
    }
    await send('Emulation.setEmulatedMedia', { features: [{ name:'prefers-reduced-motion', value:'reduce' }] })
    await sleep(200)
    assert.equal(await evaluate(`document.querySelectorAll('.project-blur-word').length`), 0, 'Word splits clean up on motion preference change')
    assert(await evaluate(`[...document.querySelectorAll('main img')].every(image => +getComputedStyle(image).opacity === 1)`), 'Reduced motion leaves images visible')
    await send('Emulation.setEmulatedMedia', { features: [] })
    console.log('PASS scroll, image reveal and cleanup', { width: viewport, duringScrollRefreshes: duringScroll, visibleImages: images.length })
  }
  assert.deepEqual(errors, [], 'No browser errors')
} finally {
  await send('Emulation.setEmulatedMedia', { features: [] })
  socket.close()
}
