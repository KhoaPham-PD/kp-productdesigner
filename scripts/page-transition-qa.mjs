import assert from 'node:assert/strict'

const origin = process.argv[2] || process.env.QA_ORIGIN || 'http://127.0.0.1:5173'
const width = Number(process.argv[3] || 1440)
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
async function clickNav(hash) {
  await evaluate(`(() => {const button = document.querySelector('.nav-menu-toggle'); if (button && getComputedStyle(button).display !== 'none' && button.getAttribute('aria-expanded') === 'false') button.click()})()`)
  await sleep(50)
  await evaluate(`document.querySelector('.nav_link[href="/${hash}"]').click()`)
  await waitFor(`Math.abs(document.querySelector('${hash}').getBoundingClientRect().top) < innerHeight * .2 && scrollY > 100`)
}
try {
  await send('Page.enable')
  await send('Runtime.enable')
  await send('Emulation.setDeviceMetricsOverride', { width, height: 1000, deviceScaleFactor: 1, mobile: width < 768 })
  await send('Page.navigate', { url: `${origin}/en` })
  await waitFor(`!!window.lenis && !!document.querySelector('.loader') && getComputedStyle(document.querySelector('.loader')).display === 'none'`)
  await evaluate(`document.fonts.ready.then(() => { window.ScrollTrigger.refresh(); return true })`)
  await sleep(300)
  // Same-document hash navigation must not be mistaken for a route change.
  await evaluate('void (window.anchorLenis = window.lenis)')
  await clickNav('#career-journey')
  await evaluate(`(() => {
    const push = history.pushState.bind(history);
    history.pushState = (...args) => {
      window.projectPushes = (window.projectPushes || 0) + 1;
      const wave = document.querySelector('.page-transition-wave');
      const rect = wave.getBoundingClientRect();
      window.waveAtCommit = { clip: getComputedStyle(wave).clipPath, edge: rect.top + rect.height * 24 / 124, bottom: rect.bottom, viewport: innerHeight };
      return push(...args);
    };
  })()`)
  assert(await evaluate('window.anchorLenis === window.lenis'), 'Career Journey keeps the current route and scroll instance')
  await clickNav('#about')
  await clickNav('#career-journey')
  await evaluate(`window.transitionDocument = performance.timeOrigin; window.transitionRevealAt = null; addEventListener('project-page-reveal', () => window.transitionRevealAt = performance.now());`)
  const href = await evaluate(`document.querySelector('.portfolio-job-project-link').getAttribute('href')`)
  await evaluate(`window.lenis.scrollTo(document.querySelector('#career-journey'), { immediate:true }); document.querySelector('.portfolio-job-project-link').dispatchEvent(new Event('pointerover', { bubbles:true }));`)
  await evaluate(`window.transitionClickAt = performance.now(); window.transitionSourceScroll = scrollY; document.querySelector('.portfolio-job-project-link').click()`)
  assert(await evaluate(`document.documentElement.classList.contains('page-transition-cover')`))
  await waitFor(`location.pathname === ${JSON.stringify(href)} && window.transitionRevealAt !== null`)
  const result = await evaluate(`({sameDocument:window.transitionDocument === performance.timeOrigin, elapsed:window.transitionRevealAt - window.transitionClickAt, top:scrollY, hero:!!document.querySelector('.hero-blur-word'), stopped:window.lenis.isStopped})`)
  assert(result.sameDocument, 'No document reload')
  const cover = await evaluate('window.waveAtCommit')
  assert(cover.clip.startsWith('polygon('), 'Wave clip is active when swapping content')
  assert(cover.edge < .5 && cover.bottom >= cover.viewport - .5, 'Wave fully covers the viewport before swapping content')
  console.log('Transition timing', result)
  assert(result.top < 2, 'Destination starts at top')
  assert(result.hero, 'Hero words prepared')
  assert(!result.stopped, 'New smooth scroll is running')
  await sleep(1000)
  assert(await evaluate(`getComputedStyle(document.querySelector('.page-transition-wave')).visibility === 'hidden' && !document.documentElement.className.includes('page-transition-')`), 'Wave and interaction blocking are cleared after reveal')
  await waitFor(`[...document.querySelectorAll('.hero-blur-word')].every(word => +getComputedStyle(word).opacity > .99) && !document.querySelector('.project-text-pending')`)
  assert.equal(await evaluate('window.projectPushes'), 1, 'One history entry per project navigation')
  const scroll = await evaluate('window.transitionSourceScroll')
  await evaluate(`history.back()`)
  await waitFor(`location.pathname === '/' && !!document.querySelector('#career-journey')`)
  await sleep(400)
  const backScroll = await evaluate('({y:scrollY, height:document.documentElement.scrollHeight, stopped:window.lenis?.isStopped})')
  assert(Math.abs(backScroll.y - scroll) < 5, `Back restores home scroll: ${JSON.stringify({expected:scroll, ...backScroll})}`)
  assert.equal(await evaluate(`document.querySelectorAll('.contour-background canvas').length`), 1, 'Home effects remount once')
  await evaluate('history.forward()')
  await waitFor(`location.pathname === ${JSON.stringify(href)} && !!document.querySelector('.cms-hero')`)
  await sleep(1000)
  assert.equal(await evaluate(`document.querySelectorAll('.cms-hero').length`), 1)
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] })
  const nextHref = await evaluate(`document.querySelector('.cms-project-end a[href]:last-child')?.getAttribute('href')`)
  if (nextHref && !nextHref.includes('#')) {
    await evaluate(`document.querySelector('.cms-project-end a[href]:last-child').click()`)
    await waitFor(`location.pathname === ${JSON.stringify(nextHref)}`)
    await sleep(250)
    assert(await evaluate(`!document.documentElement.className.includes('page-transition-')`), 'Reduced motion leaves no curtain')
  }
  assert.deepEqual(errors, [], 'No browser errors')
  console.log('PASS seamless project navigation, hero reveal, scroll restoration, Back/Forward and reduced motion', result)
} finally {
  await send('Emulation.setEmulatedMedia', { features: [] })
  socket.close()
}
