import {writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict'
const tabs=await(await fetch('http://127.0.0.1:9222/json')).json();
const ws=new WebSocket(tabs.find(t=>t.type==='page').webSocketDebuggerUrl);
await new Promise(r=>ws.addEventListener('open',r,{once:true}));
let id=0;const pending=new Map();
ws.onmessage=({data})=>{const m=JSON.parse(data);if(m.id){const p=pending.get(m.id);pending.delete(m.id);m.error?p.reject(m.error):p.resolve(m.result)}};
const send=(method,params={})=>new Promise((resolve,reject)=>{const n=++id;pending.set(n,{resolve,reject});ws.send(JSON.stringify({id:n,method,params}))});
const evaluate=async expression=>(await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true})).result.value;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const errors=[],results=[];
ws.addEventListener('message',({data})=>{const m=JSON.parse(data);if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text)});
const viewports=[[1920,1080],[1440,900],[1024,768],[768,1024],[430,932],[375,667]];
const measure=()=>evaluate(`(()=>{
 const logo=document.querySelector('.logo_hero-wrapper'),text=logo.querySelector('text'),hero=document.querySelector('.hero_wrap');
 const rect=e=>{const r=e.getBoundingClientRect();return {x:r.x,y:r.y,width:r.width,height:r.height,bottom:r.bottom,right:r.right}};
 const r=text.getBoundingClientRect();
 return {width:innerWidth,height:innerHeight,y:scrollY,logo:rect(logo),text:rect(text),hero:rect(hero),opacity:Number(getComputedStyle(logo).opacity),visibility:getComputedStyle(logo).visibility,offset:window.gsap.getProperty(logo,'y'),loader:getComputedStyle(document.querySelector('.loader')).display,canvas:!!document.querySelector('.unicorn_scene-wrap canvas'),parallax:document.querySelector('.hero_wrap').dataset.parallax,hit:document.elementsFromPoint(r.x+r.width/2,r.y+r.height/2).some(e=>!!e.closest('.logo_hero-wrapper'))};
})()`);
async function check(mode,width,height) {
 const m=await measure();results.push({mode,...m});
 assert.equal(m.loader,'none',`${mode}/${width}: loader finished`);
 assert.equal(m.opacity,1,`${mode}/${width}: wordmark visible`);
 assert.equal(m.visibility,'visible');assert.equal(Number(m.offset),0,`${mode}/${width}: entrance offset reset`);
 assert(m.logo.width>0 && m.text.height>0);
 assert(m.logo.bottom<=height+1 && m.text.bottom<=height+1,`${mode}/${width}: wordmark entirely inside viewport: ${JSON.stringify(m)}`);
 assert(m.logo.bottom<=m.hero.bottom+1);assert(m.text.x>=-1 && m.text.right<=width+1);
 assert(m.hit,`${mode}/${width}: background does not cover wordmark`);
 assert(m.canvas);assert.equal(m.parallax,'trigger');
 const shot=await send('Page.captureScreenshot',{format:'png'});await writeFile(`/tmp/wordmark-${mode}-${width}.png`,Buffer.from(shot.data,'base64'));
 console.log(`PASS ${mode} ${width}x${height}`);
}
async function load(width,height,firstVisit) {
 await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<=768});
 await send('Page.navigate',{url:'http://127.0.0.1:5173/en'});
 // Reload after changing storage so the module's first-visit decision is fresh.
 for(let i=0;i<80;i++){await sleep(100);if(await evaluate(`!!document.querySelector('.hero_wrap')`))break}
 await evaluate(firstVisit ? `sessionStorage.removeItem('portfolio:visited')` : `sessionStorage.setItem('portfolio:visited','1')`);
 await send('Page.reload');await sleep(400);
 for(let i=0;i<160;i++){await sleep(100);if(await evaluate(`!!window.lenis && getComputedStyle(document.querySelector('.loader')).display==='none'`))break}
 await evaluate('document.fonts.ready');await sleep(1000);
 await evaluate('window.lenis.scrollTo(0,{immediate:true})');await sleep(300);
}
try {
 await send('Page.enable');await send('Runtime.enable');
 for(const firstVisit of [true,false])for(const [width,height] of viewports){await load(width,height,firstVisit);await check(firstVisit?'first':'return',width,height)}
 for(const [width,height] of [...viewports,...viewports.toReversed()]){
  await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<=768});await sleep(1200);
  await evaluate('window.lenis.scrollTo(0,{immediate:true})');await sleep(300);await check('resize',width,height);
 }
 for(const [width,height] of [[430,667],[375,568],[1440,700]]){
  await load(width,height,false);await check('short',width,height);
  await evaluate('window.lenis.scrollTo(700,{immediate:true})');await sleep(500);
  await evaluate('window.lenis.scrollTo(0,{immediate:true})');await sleep(3000);await check('scroll-return',width,height);
 }
 assert.deepEqual(errors,[]);console.log(`PASS ${results.length} wordmark checks; no runtime errors`);
}finally{await writeFile('/tmp/hero-wordmark-results.json',JSON.stringify({results,errors},null,2));ws.close()}
