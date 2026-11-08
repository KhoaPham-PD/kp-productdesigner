import { writeFile } from 'node:fs/promises'

const tabs = await (await fetch('http://127.0.0.1:9222/json')).json()
const ws = new WebSocket(tabs.find(t => t.type === 'page').webSocketDebuggerUrl)
await new Promise(resolve => ws.addEventListener('open', resolve, { once: true }))
let next = 0
const pending = new Map()
const errors = []
ws.addEventListener('message', event => {
  const message = JSON.parse(event.data)
  if (message.id) {
    const promise = pending.get(message.id)
    pending.delete(message.id)
    message.error ? promise.reject(message.error) : promise.resolve(message.result)
  } else if (message.method === 'Runtime.exceptionThrown') errors.push(message.params.exceptionDetails)
})
function send(method, params = {}) {
  return new Promise((resolve, reject) => {
    const id = ++next
    pending.set(id, { resolve, reject })
    ws.send(JSON.stringify({ id, method, params }))
  })
}
const sleep = ms => new Promise(r => setTimeout(r, ms))
const evaluate = async expression => (await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })).result.value
await send('Runtime.enable')
await send('Page.enable')
await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false })
await send('Page.navigate', { url: 'http://127.0.0.1:5173/en' })
await sleep(13000)
console.log('Desktop', await evaluate(`JSON.stringify({title:document.title,width:innerWidth,scrollWidth:document.documentElement.scrollWidth,loader:document.querySelector('.loader')?.getBoundingClientRect().toJSON(),images:[...document.images].filter(i=>!i.complete||!i.naturalWidth).map(i=>i.src),gsap:!!window.gsap,webflow:!!window.Webflow})`))
await writeFile('/tmp/davide-desktop.png', Buffer.from((await send('Page.captureScreenshot', { format: 'png' })).data, 'base64'))
console.log('FAQ before', await evaluate(`JSON.stringify([...document.querySelectorAll('[data-click="faq"]')].map(x=>({text:x.innerText,classes:x.className})))`))
await evaluate(`document.querySelector('[data-click="faq"]').click()`)
await sleep(1000)
console.log('FAQ after', await evaluate(`JSON.stringify([...document.querySelectorAll('[data-click="faq"]')].slice(0,1).map(x=>({classes:x.className,html:x.outerHTML.slice(0,300)})))`))
await evaluate(`document.querySelector('#projects').scrollIntoView()`)
await sleep(2500)
console.log('Project images', await evaluate(`JSON.stringify([...document.querySelectorAll('.work_img')].map(i=>({loaded:i.complete&&i.naturalWidth>0,source:i.currentSrc})))`))
await writeFile('/tmp/davide-projects.png', Buffer.from((await send('Page.captureScreenshot', { format: 'png' })).data, 'base64'))
await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true })
await send('Page.navigate', { url: 'http://127.0.0.1:5173/en' })
await sleep(10000)
console.log('Mobile', await evaluate(`JSON.stringify({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,bodyHeight:document.body.scrollHeight})`))
await writeFile('/tmp/davide-mobile.png', Buffer.from((await send('Page.captureScreenshot', { format: 'png' })).data, 'base64'))
console.log('Exceptions', JSON.stringify(errors))
ws.close()
