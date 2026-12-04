import assert from 'node:assert/strict'
import { mkdir, writeFile } from 'node:fs/promises'

// Run Chrome with --remote-debugging-port=9222 and start dev/preview first.
const origin = process.env.QA_ORIGIN || 'http://127.0.0.1:5173'
const output = process.env.QA_OUTPUT || '/tmp/welcome-transition-qa'
await mkdir(output, { recursive: true })
const tab = await (await fetch('http://127.0.0.1:9222/json/new?about:blank', { method: 'PUT' })).json()
const ws = new WebSocket(tab.webSocketDebuggerUrl)
await new Promise(resolve => ws.addEventListener('open', resolve, { once: true }))
let next = 0
const pending = new Map(), results = [], errors = []
ws.onmessage = ({ data }) => {
  const message = JSON.parse(data)
  if (message.id) {
    const task = pending.get(message.id)
    if (!task) return
    pending.delete(message.id)
    clearTimeout(task.timer)
    if (message.error) task.reject(message.error)
    else task.resolve(message.result)
  } else if (message.method === 'Runtime.exceptionThrown') {
    errors.push(message.params.exceptionDetails.exception?.description || message.params.exceptionDetails.text)
  }
}
const send = (method, params = {}) => new Promise((resolve, reject) => {
  const id = ++next
  const timer = setTimeout(() => { pending.delete(id); reject(Error(`CDP timeout: ${method}`)) }, 30000)
  pending.set(id, { resolve, reject, timer })
  ws.send(JSON.stringify({ id, method, params }))
})
const evaluate = async expression => {
  const response = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })
  if (response.exceptionDetails) throw Error(response.exceptionDetails.exception?.description)
  return response.result.value
}
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms))

try {
  await send('Page.enable')
  await send('Runtime.enable')
  for (const [width, height, classic, firstVisit] of [
    [1440, 900, true, true], [1920, 1080, true, true],
    [768, 1024, false, true], [430, 932, false, true],
    [1440, 900, true, false],
  ]) {
    const profile = `${width}-${classic ? 'classic' : 'native'}-${firstVisit ? 'first' : 'return'}`
    await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width <= 768 })
    const observer = await send('Page.addScriptToEvaluateOnNewDocument', { source: `
      try { sessionStorage.setItem('portfolio:visited', '${firstVisit ? '0' : '1'}') } catch {}
      window.__welcomeQA = { frames: [], shifts: [], events: {}, done: false };
      const data = window.__welcomeQA;
      new PerformanceObserver(list => list.getEntries().forEach(entry => {
        if (!entry.hadRecentInput) data.shifts.push({ time: entry.startTime, value: entry.value });
      })).observe({type:'layout-shift', buffered:true});
      for (const name of ['loaderComplete', 'loaderExited']) {
        document.addEventListener(name, () => { data.events[name] = performance.now(); });
      }
      if (${classic}) document.addEventListener('DOMContentLoaded', () => {
        // Reproduce classic scrollbars even on Macs configured to hide them.
        const style = document.createElement('style');
        style.textContent = '::-webkit-scrollbar { width:16px; height:16px; }';
        document.head.append(style);
      });
      function sample() {
        if (data.done) return;
        const hero = document.querySelector('.hero_wrap');
        const loader = document.querySelector('.loader');
        const logo = document.querySelector('.logo_hero-wrapper');
        if (hero && loader && logo && window.gsap) {
          const rect = hero.getBoundingClientRect();
          data.frames.push({ time:performance.now(), width:rect.width,
            logoWidth:logo.getBoundingClientRect().width,
            loaderY:gsap.getProperty(loader, 'yPercent') });
        }
        requestAnimationFrame(sample);
      }
      requestAnimationFrame(sample);
    ` })
    await send('Page.navigate', { url: `${origin}/` })
    let finished = false
    for (let attempt = 0; attempt < 120; attempt++) {
      await sleep(150)
      finished = await evaluate(`Boolean(window.__welcomeQA?.events.loaderExited && document.querySelector('.loader')?.style.display === 'none')`)
      if (finished) break
    }
    assert(finished, `${profile}: Welcome exits`)
    await sleep(1200)
    const data = await evaluate(`(() => {
      __welcomeQA.done = true;
      const logo = document.querySelector('.logo_hero-wrapper');
      return {...__welcomeQA, logoOpacity:getComputedStyle(logo).opacity,
        logoY:gsap.getProperty(logo, 'y'), scrollStopped:window.lenis.isStopped};
    })()`)
    await writeFile(`${output}/${profile}.json`, JSON.stringify(data, null, 2))
    if (firstVisit) {
      const start = data.events.loaderComplete
      const end = data.events.loaderExited
      const frames = data.frames.filter(frame => frame.time >= start - 100 && frame.time <= end + 500)
      assert(frames.length >= 2, `${profile}: transition frames captured`)
      const widthChange = Math.max(...frames.map(frame => frame.width)) - Math.min(...frames.map(frame => frame.width))
      const logoWidthChange = Math.max(...frames.map(frame => frame.logoWidth)) - Math.min(...frames.map(frame => frame.logoWidth))
      const cls = data.shifts.filter(shift => shift.time >= start && shift.time <= end + 500)
        .reduce((sum, shift) => sum + shift.value, 0)
      assert(widthChange < 0.5, `${profile}: Home width changed by ${widthChange}px`)
      assert(logoWidthChange < 0.5, `${profile}: wordmark width changed by ${logoWidthChange}px`)
      assert(cls < 0.0001, `${profile}: layout shift during handoff: ${cls}`)
      const maxFrameGap = Math.max(...frames.slice(1).map((frame, index) => frame.time - frames[index].time))
      results.push({ profile, widthChange, logoWidthChange, cls, maxFrameGap })
    } else results.push({ profile, welcomeSkipped: true })
    assert.equal(data.logoOpacity, '1', `${profile}: wordmark visible`)
    assert.equal(data.logoY, 0, `${profile}: wordmark reaches its final position`)
    assert.equal(data.scrollStopped, false, `${profile}: scrolling restored`)
    console.log(`PASS ${profile}`)
    await send('Page.removeScriptToEvaluateOnNewDocument', { identifier: observer.identifier })
  }
  assert.deepEqual(errors, [])
  console.log(JSON.stringify(results, null, 2))
} finally {
  await writeFile(`${output}/results.json`, JSON.stringify({ results, errors }, null, 2))
  ws.close()
  await fetch(`http://127.0.0.1:9222/json/close/${tab.id}`)
}
