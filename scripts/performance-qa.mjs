import { mkdir, writeFile } from 'node:fs/promises'

// Production-only lab measurements through Chrome CDP; no invented Lighthouse score.
const origin = process.env.QA_ORIGIN || 'http://127.0.0.1:4173'
const output = process.env.QA_OUTPUT || '/tmp/portfolio-performance'
const runs = Number(process.env.QA_RUNS || 3)
await mkdir(output, { recursive: true })
const tabs = await (await fetch('http://127.0.0.1:9222/json')).json()
const ws = new WebSocket(tabs.find(tab => tab.type === 'page').webSocketDebuggerUrl)
await new Promise(resolve => ws.addEventListener('open', resolve, { once: true }))
let sequence = 0
const pending = new Map(), errors = []
ws.addEventListener('message', ({ data }) => {
  const message = JSON.parse(data)
  if (message.id) {
    const task = pending.get(message.id)
    if (!task) return
    pending.delete(message.id)
    clearTimeout(task.timeout)
    if (message.error) task.reject(message.error)
    else task.resolve(message.result)
  } else if (message.method === 'Runtime.exceptionThrown') {
    errors.push(message.params.exceptionDetails.exception?.description || message.params.exceptionDetails.text)
  }
})
const send = (method, params = {}) => new Promise((resolve, reject) => {
  const id = ++sequence
  const timeout = setTimeout(() => { pending.delete(id); reject(new Error(`CDP timeout: ${method}`)) }, 45000)
  pending.set(id, { resolve, reject, timeout })
  ws.send(JSON.stringify({ id, method, params }))
})
async function evaluate(expression) {
  const result = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })
  if (result.exceptionDetails) throw Error(result.exceptionDetails.exception?.description)
  return result.result.value
}
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms))
const records = []
try {
  await send('Page.enable')
  await send('Runtime.enable')
  await send('Network.enable')
  await send('Performance.enable')
  await send('Network.setCacheDisabled', { cacheDisabled: true })
  const observer = await send('Page.addScriptToEvaluateOnNewDocument', { source: `
    window.__lab = { lcp: 0, cls: 0, shiftSession: {start:0,last:0,value:0}, longTasks: [], loaderComplete: 0 };
    new PerformanceObserver(list => { for (const entry of list.getEntries()) window.__lab.lcp = entry.startTime; }).observe({type:'largest-contentful-paint', buffered:true});
    new PerformanceObserver(list => {
      for (const entry of list.getEntries()) if (!entry.hadRecentInput) {
        const session=window.__lab.shiftSession;
        if(session.last && entry.startTime-session.last<1000 && entry.startTime-session.start<5000) session.value+=entry.value;
        else {session.start=entry.startTime;session.value=entry.value;}
        session.last=entry.startTime;window.__lab.cls=Math.max(window.__lab.cls,session.value);
      }
    }).observe({type:'layout-shift', buffered:true});
    new PerformanceObserver(list => { for (const entry of list.getEntries()) window.__lab.longTasks.push({start:entry.startTime,duration:entry.duration}); }).observe({type:'longtask', buffered:true});
    document.addEventListener('loaderComplete', () => { window.__lab.loaderComplete = performance.now(); }, {once:true});
  ` })
  for (const profile of ['desktop', 'mobile']) {
    const mobile = profile === 'mobile'
    await send('Emulation.setDeviceMetricsOverride', { width: mobile ? 390 : 1440, height: mobile ? 844 : 1000, deviceScaleFactor: 1, mobile })
    await send('Emulation.setTouchEmulationEnabled', { enabled: mobile })
    await send('Emulation.setCPUThrottlingRate', { rate: mobile ? 4 : 1 })
    await send('Network.emulateNetworkConditions', { offline: false, latency: mobile ? 40 : 0, downloadThroughput: mobile ? 500000 : -1, uploadThroughput: mobile ? 125000 : -1 })
    for (let run = 1; run <= runs; run++) {
      await send('Network.clearBrowserCache')
      await send('Page.navigate', { url: `${origin}/en?performance-run=${profile}-${run}` })
      let ready = false
      for (let attempt = 0; attempt < 160; attempt++) {
        await sleep(150)
        ready = await evaluate(`document.readyState === 'complete' && !!window.lenis && !!document.querySelector('.loader') && getComputedStyle(document.querySelector('.loader')).display === 'none'`)
        if (ready) break
      }
      if (!ready) throw Error('Loader did not complete during performance measurement')
      await sleep(1000)
      const initial = await evaluate(`(() => {
        const resources = performance.getEntriesByType('resource');
        const navigation = performance.getEntriesByType('navigation')[0];
        const fcp = performance.getEntriesByName('first-contentful-paint')[0]?.startTime || 0;
        const blocking = window.__lab.longTasks.filter(task => task.start >= fcp).reduce((sum,task) => sum + Math.max(0,task.duration-50),0);
        return { fcpMs:fcp, lcpMs:window.__lab.lcp, cls:window.__lab.cls,
          loaderCompleteMs:window.__lab.loaderComplete, loadEventMs:navigation.loadEventEnd,
          initialBlockingMs:blocking, longTasks:window.__lab.longTasks.length,
          resourceCount:resources.length,
          transferredBytes:navigation.transferSize+resources.reduce((sum,r)=>sum+r.transferSize,0),
          scriptBytes:resources.filter(r=>r.initiatorType==='script').reduce((sum,r)=>sum+r.encodedBodySize,0),
          decodedScriptBytes:resources.filter(r=>r.initiatorType==='script').reduce((sum,r)=>sum+r.decodedBodySize,0),
          compressedResources:resources.filter(r=>r.encodedBodySize && r.encodedBodySize<r.decodedBodySize).length };
      })()`)
      // Compare retained heap, not garbage left by whichever page ran previously.
      await send('HeapProfiler.collectGarbage')
      const metrics = Object.fromEntries((await send('Performance.getMetrics')).metrics.map(metric => [metric.name, metric.value]))
      const frames = await evaluate(`new Promise(resolve => {
        const section = document.querySelector('[data-contour-background]');
        const start = section.getBoundingClientRect().top + scrollY + innerHeight*.3;
        window.lenis.scrollTo(start,{immediate:true});
        const samples=[];let last=0;let begun=0;
        const frame = now => {
          if (!begun) begun=now;
          if (last) samples.push(now-last);
          last=now;
          window.lenis.scrollTo(start+Math.min(1000,(now-begun)*.5),{immediate:true});
          if(now-begun<2000) requestAnimationFrame(frame);else resolve(samples);
        };requestAnimationFrame(frame);
      })`)
      const sorted = [...frames].sort((a,b) => a-b)
      const record = { profile, run, ...initial, scriptCpuMs:metrics.ScriptDuration*1000,
        layoutCpuMs:metrics.LayoutDuration*1000, jsHeapMiB:metrics.JSHeapUsedSize/1048576,
        domNodes:metrics.Nodes, scrollFrameP95Ms:sorted[Math.floor((sorted.length-1)*.95)],
        scrollFrames:frames.length, scrollFramesOver50Ms:frames.filter(value => value>50).length }
      records.push(record)
      console.log(JSON.stringify(record))
    }
  }
  await send('Page.removeScriptToEvaluateOnNewDocument', { identifier: observer.identifier })
} finally {
  await send('Emulation.setCPUThrottlingRate', { rate: 1 })
  await send('Network.emulateNetworkConditions', { offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1 })
  await send('Network.setCacheDisabled', { cacheDisabled: false })
  const median = values => [...values].sort((a,b)=>a-b)[Math.floor(values.length/2)]
  const summary = Object.fromEntries(['desktop','mobile'].map(profile => {
    const group = records.filter(record => record.profile === profile)
    return [profile,Object.fromEntries(Object.keys(group[0] || {}).filter(key => !['profile','run'].includes(key)).map(key => [key,median(group.map(record => record[key]))]))]
  }))
  await writeFile(`${output}/results.json`,JSON.stringify({ origin,runs,conditions:{desktop:'CPU 1x, unthrottled network',mobile:'CPU 4x, 40ms latency, 4Mbps down/1Mbps up',cache:'disabled each run',heap:'after explicit garbage collection',scroll:'2 seconds through contour',note:'Lab LCP/FCP/CLS; initialBlockingMs is a long-task proxy, not a Lighthouse TBT or field INP score.'},records,summary,errors},null,2)+'\n')
  ws.close()
}
if(errors.length) throw Error(errors.join('\n'))
