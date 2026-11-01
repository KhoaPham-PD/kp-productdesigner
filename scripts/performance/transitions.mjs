// Run against a production preview and an isolated Chrome with CDP enabled.
import { writeFile } from 'node:fs/promises';
const base = process.env.PERF_URL || 'http://127.0.0.1:4173';
const tabs = await (await fetch('http://127.0.0.1:9223/json/list')).json();
const ws = new WebSocket(tabs.find(tab => tab.type === 'page').webSocketDebuggerUrl);
await new Promise(resolve => ws.addEventListener('open', resolve, { once: true }));
let id = 0;
const pending = new Map();
ws.addEventListener('message', event => {
  const msg = JSON.parse(event.data);
  if (msg.id) {
    const callback = pending.get(msg.id);
    pending.delete(msg.id);
    if (msg.error) callback.reject(new Error(JSON.stringify(msg.error)));
    else callback.resolve(msg.result);
  }
});
function send(method, params = {}) {
  return new Promise((resolve, reject) => {
    pending.set(++id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params }));
  });
}
async function evaluate(expression) {
  const result = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
  if (result.exceptionDetails) throw new Error(JSON.stringify(result.exceptionDetails));
  return result.result.value;
}
const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
await send('Page.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
await send('Page.navigate', { url: `${base}/#career-journey` });
await pause(2500);
const results = [];
for (const rate of [1, 4]) {
  await send('Emulation.setCPUThrottlingRate', { rate });
  for (const [selector, name] of [
    ['.portfolio-job-project-link[href="/cms"]', 'open-cms'],
    ['.project-back-button', 'back-career'],
    ['.portfolio-job-project-link[href="/nobiware"]', 'open-nobiware'],
    ['.project-back-button', 'back-career'],
  ]) {
    const result = await evaluate(`(async () => {
      const target = document.querySelector(${JSON.stringify(selector)});
      if (!target) throw new Error('Missing navigation target');
      let previous = performance.now(), live = true;
      const gaps = [], tasks = [], errors = [];
      const observer = new PerformanceObserver(list => tasks.push(...list.getEntries().map(e => ({ start: e.startTime, duration: e.duration }))));
      observer.observe({ type: 'longtask' });
      const tick = now => {
        if (!live) return;
        if (document.documentElement.hasAttribute('data-route-transition')) gaps.push(now - previous);
        previous = now;
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      const start = performance.now();
      target.click();
      await new Promise(resolve => setTimeout(resolve, 3600));
      live = false;
      observer.disconnect();
      gaps.sort((a,b) => a-b);
      return { frames: gaps.length, p95: gaps[Math.floor(gaps.length * .95)], max: gaps.at(-1), gapsOver50ms: gaps.filter(n => n > 50).length,
        longTasks: tasks.filter(t => t.start >= start), url: location.pathname + location.hash,
        stuck: document.documentElement.hasAttribute('data-route-transition'), inert: document.querySelector('.page-transition-content').inert,
        journeyTop: document.querySelector('#journey-title')?.getBoundingClientRect().top };
    })()`);
    results.push({ rate, name, ...result });
    console.log(JSON.stringify(results.at(-1)));
    await pause(600);
  }
}
await send('Emulation.setCPUThrottlingRate', { rate: 1 });
if (process.argv[2]) await writeFile(process.argv[2], JSON.stringify(results, null, 2));
ws.close();
