// Browser regression: slow hydration, repeated viewport entries, reduced motion,
// and readable fallback when the application JavaScript cannot load.
import fs from "node:fs";
import path from "node:path";
import http from "node:http";
import { spawn } from "node:child_process";
import assert from "node:assert/strict";
const root=path.resolve("out"),shots=path.resolve("shots/hero-skills");
fs.mkdirSync(shots,{recursive:true});fs.mkdirSync(".taste-skill",{recursive:true});
const profile=fs.mkdtempSync(path.resolve(".taste-skill/chrome-hero-skills-"));
const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
const mime={".html":"text/html; charset=utf-8",".css":"text/css",".js":"text/javascript",".woff2":"font/woff2",".svg":"image/svg+xml",".webp":"image/webp",".jpeg":"image/jpeg"};
const server=http.createServer((req,res)=>{
  let file=path.resolve(root,"."+decodeURIComponent(new URL(req.url,"http://local").pathname));
  if(file!==root&&!file.startsWith(root+path.sep)){res.writeHead(403);res.end();return;}
  try{
    if(fs.statSync(file).isDirectory())file=path.join(file,"index.html");
    const deliver=()=>{res.writeHead(200,{"content-type":mime[path.extname(file)]||"application/octet-stream","cache-control":"no-store"});fs.createReadStream(file).pipe(res)};
    if(file.endsWith(".js"))setTimeout(deliver,3200);else deliver();
  }catch{res.writeHead(404);res.end();}
});
await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
const url=`http://127.0.0.1:${server.address().port}/`;
const chrome=[process.env.CHROME_PATH,"C:/Program Files/Google/Chrome/Application/chrome.exe","C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"].find(p=>p&&fs.existsSync(p));
assert(chrome,"Chrome or Edge is required");
const browser=spawn(chrome,["--headless=new",`--user-data-dir=${profile}`,"--remote-debugging-port=0","--no-first-run","--no-default-browser-check","--disable-extensions","--disable-gpu","--hide-scrollbars","about:blank"],{stdio:"ignore",windowsHide:true});
const guard=setTimeout(()=>{browser.kill();server.closeAllConnections();server.close();console.error("Motion regression timed out");process.exit(1)},45000);
let socket;
try{
  const portFile=path.join(profile,"DevToolsActivePort");
  for(let i=0;i<100&&!fs.existsSync(portFile);i++)await sleep(50);
  const [port,endpoint]=fs.readFileSync(portFile,"utf8").trim().split(/\r?\n/);
  socket=new WebSocket(`ws://127.0.0.1:${port}${endpoint}`);
  await new Promise((resolve,reject)=>{socket.addEventListener("open",resolve,{once:true});socket.addEventListener("error",reject,{once:true})});
  let id=0;const pending=new Map();
  socket.addEventListener("message",e=>{const m=JSON.parse(e.data);if(pending.has(m.id)){const p=pending.get(m.id);pending.delete(m.id);m.error?p.reject(new Error(JSON.stringify(m.error))):p.resolve(m.result)}});
  const request=(method,params={},sessionId)=>new Promise((resolve,reject)=>{const n=++id;pending.set(n,{resolve,reject});socket.send(JSON.stringify({id:n,method,params,...(sessionId?{sessionId}:{})}))});
  const {targetId}=await request("Target.createTarget",{url:"about:blank"});
  const {sessionId}=await request("Target.attachToTarget",{targetId,flatten:true});
  const send=(method,params)=>request(method,params,sessionId);
  const evaluate=async expression=>{const result=await send("Runtime.evaluate",{expression,returnByValue:true,awaitPromise:true});if(result.exceptionDetails)throw new Error(result.exceptionDetails.text);return result.result.value};
  const waitFor=async(expression,timeout=7000)=>{const start=Date.now();while(Date.now()-start<timeout){if(await evaluate(expression))return;await sleep(40)}throw new Error(`Timed out: ${expression}`)};
  const screenshot=async name=>{const {data}=await send("Page.captureScreenshot",{format:"png"});fs.writeFileSync(path.join(shots,name),Buffer.from(data,"base64"))};
  await send("Page.enable");await send("Runtime.enable");await send("Network.enable");
  await send("Emulation.setDeviceMetricsOverride",{width:1440,height:900,deviceScaleFactor:1,mobile:false});
  await send("Emulation.setEmulatedMedia",{features:[{name:"prefers-reduced-motion",value:"no-preference"}]});
  await send("Page.navigate",{url});
  await waitFor("!!document.querySelector('.hero-line > span')",1500);
  const early=await evaluate("({state:document.documentElement.dataset.heroState,visibility:getComputedStyle(document.querySelector('.hero-line > span')).visibility})");
  assert(["pending","entering"].includes(early.state));
  await waitFor("document.documentElement.dataset.heroState==='entering' && document.querySelector('.hero-line > span').getAnimations().some(a=>a.playState==='running')",2500);
  await screenshot("hero-entering.png");
  console.log("PASS: the name entrance is visibly running before delayed React bundles arrive");
  await waitFor("document.documentElement.dataset.heroState==='ready' && Number(getComputedStyle(document.querySelector('.hero-line > span')).opacity)>.999 && getComputedStyle(document.querySelector('.hero-line > span')).visibility==='visible'");
  await sleep(400);await screenshot("hero-stable.png");
  console.log("PASS: font-ready name entrance finishes visibly without a late reset");
  await waitFor("document.querySelector('.skill-row').style.getPropertyValue('--skill-trace')!==''");
  const enterSkills="(()=>{const r=document.querySelector('.skill-row').getBoundingClientRect();window.scrollTo({top:scrollY+r.top-innerHeight*.65,behavior:'instant'})})()";
  const firstOpacity="Number(getComputedStyle(document.querySelector('.skill-chip')).opacity)";
  for(const direction of ["down","up","down"]){
    if(direction==="up")await evaluate("window.scrollTo({top:document.body.scrollHeight,behavior:'instant'})");
    else await evaluate("window.scrollTo({top:0,behavior:'instant'})");
    await sleep(150);await evaluate(enterSkills);await sleep(80);
    assert((await evaluate(firstOpacity))<.99,`Skill entrance did not restart scrolling ${direction}`);
    await sleep(1100);assert((await evaluate(firstOpacity))>.999,"Skills did not settle fully visible");
    console.log(`PASS: skill animation restarts scrolling ${direction}`);
  }
  await screenshot("skills-settled.png");
  await evaluate("document.querySelector('.domain-1').click()");
  assert(await evaluate("document.querySelector('.domain-1').getAttribute('aria-pressed')==='true' && document.querySelector('#domain-detail').textContent.includes('Agents')"));
  await evaluate("document.querySelector('.domain-3').focus()");
  assert(await evaluate("document.querySelector('.domain-3').getAttribute('aria-pressed')==='true'"));
  console.log("PASS: hero nodes respond to clicks and keyboard focus");
  for (const index of [0,2,5,1]) {
    await evaluate(`document.querySelectorAll('.showcase-story')[${index}].scrollIntoView({behavior:'instant',block:'center'})`);
    await sleep(180);
    assert(await evaluate(`document.querySelectorAll('.showcase-frame')[${index}].classList.contains('is-current')`), `Preview did not follow story ${index}`);
  }
  await sleep(900); await screenshot("work-interactive-desktop.png");
  console.log("PASS: project previews follow scrolling down and back up");
  await evaluate("document.querySelectorAll('.showcase-controls button')[4].click()");
  await sleep(1200);
  assert(await evaluate("document.querySelectorAll('.showcase-frame')[4].classList.contains('is-current')"));
  await evaluate("document.querySelector('.skill-category-button').click()");
  await sleep(100);
  assert(await evaluate("document.querySelector('.skill-category-button').getAttribute('aria-expanded')==='true' && !document.querySelector('.skill-projects').hidden && document.querySelectorAll('.skill-projects:not([hidden]) a').length===2"));
  await evaluate("document.querySelector('.skill-category-button').click()");
  assert(await evaluate("document.querySelector('.skill-projects').hidden"));
  console.log("PASS: project navigation and skill disclosures work");
  await send("Emulation.setEmulatedMedia",{features:[{name:"prefers-reduced-motion",value:"reduce"}]});
  await sleep(150);
  assert(await evaluate("Array.from(document.querySelectorAll('.skill-chip')).every(e=>Number(getComputedStyle(e).opacity)===1 && getComputedStyle(e).transform==='none')"));
  console.log("PASS: reduced motion restores all skill chips to static, readable content");
  await send("Emulation.setDeviceMetricsOverride",{width:390,height:844,deviceScaleFactor:1,mobile:true});
  await sleep(150);await evaluate(enterSkills);
  assert(await evaluate("document.documentElement.scrollWidth<=innerWidth && Array.from(document.querySelectorAll('.skill-chip')).every(e=>{const r=e.getBoundingClientRect();return r.left>=0 && r.right<=innerWidth})"));
  await screenshot("skills-mobile.png");
  await evaluate("window.scrollTo({top:0,behavior:'instant'});document.querySelector('.domain-2').click()");
  assert(await evaluate("document.querySelector('.domain-2').getAttribute('aria-pressed')==='true' && getComputedStyle(document.querySelector('.hero-explorer')).display!=='none' && document.documentElement.scrollWidth<=innerWidth"));
  assert(await evaluate("getComputedStyle(document.querySelector('.showcase-stage')).display==='none' && Array.from(document.querySelectorAll('.showcase-mobile-image')).every(e=>getComputedStyle(e).display!=='none')"));
  await sleep(1300);
  await screenshot("hero-interactive-mobile.png");
  assert(await evaluate("Number(getComputedStyle(document.querySelector('.hero-line > span')).opacity)>.99 && getComputedStyle(document.querySelector('.hero-explorer')).visibility==='visible'"));
  await screenshot("hero-interactive-mobile.png");
  console.log("PASS: mobile hero controls and vertical project layout remain accessible");
  console.log("PASS: skill chips wrap within the mobile viewport without overflow");
  await send("Emulation.setEmulatedMedia",{features:[{name:"prefers-reduced-motion",value:"no-preference"}]});
  await send("Network.setBlockedURLs",{urls:["*/*.js"]});await send("Page.reload",{ignoreCache:true});
  await sleep(3000);
  assert(await evaluate("document.documentElement.dataset.heroState==='ready' && getComputedStyle(document.querySelector('.hero-line > span')).visibility==='visible'"));
  console.log("PASS: blocked application JavaScript falls back to a readable name");
}finally{
  socket?.close();browser.kill();server.closeAllConnections();await new Promise(resolve=>server.close(resolve));clearTimeout(guard);
}
