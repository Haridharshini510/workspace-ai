const pp=require('puppeteer'),fs=require('fs');
(async()=>{let b=await pp.launch({headless:true,executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'});try{await Promise.all(['https://verseo.framer.website/'].map(async(url,i)=>{
let p=await b.newPage();await p.bringToFront();await p.setViewport({width:1280,height:900});let wait=t=>new Promise(r=>setTimeout(r,t)),out={},save=()=>fs.writeFileSync('foreground'+i+'.json',JSON.stringify(out));
await p.goto(url,{waitUntil:'domcontentloaded',timeout:50000});
await p.evaluate(()=>{
window.findLabel=s=>[...document.querySelectorAll('body *')].find(e=>e.childElementCount<4&&e.textContent.trim().toLowerCase()===s.toLowerCase()&&e.offsetWidth);
window.stats=e=>{let r=e.getBoundingClientRect(),c=getComputedStyle(e);return [r.x,r.y,r.width,r.height].map(Math.round).concat([+c.opacity,c.transform,c.filter,c.backgroundColor])};
window.trace=(name,ms)=>{let t=performance.now(),arr=window.samples=[];function tick(){let dt=Math.round(performance.now()-t),e=name==='hero'?document.querySelector('h1'):findLabel(name),row=[];if(e)for(let j=0;j<7&&e;j++,e=e.parentElement)row.push(stats(e));arr.push([dt,row,document.getAnimations().filter(a=>a.playState==='running').map(a=>[a.effect?.target?.textContent?.trim().slice(0,15),a.effect?.getTiming().duration,a.effect?.getTiming().delay,a.effect?.getKeyframes().map(k=>Object.keys(k).filter(x=>!["computedOffset","offset","easing","composite"].includes(x))).flat().slice(0,4)]).slice(0,30)]);if(dt<ms)setTimeout(tick,55)}tick()}
trace('hero',2100)
});await wait(4000);out.frames=await p.evaluate(()=>document.getAnimations().slice(0,20).map(a=>[a.effect.target?.textContent.slice(0,14),a.effect.getKeyframes().map(k=>[k.transform,k.opacity,k.filter,k.easing]).slice(0,2)]));out.intro=await p.evaluate(()=>samples);save();
let scroll=async y=>{await p.evaluate(y=>scrollTo({top:y,behavior:'instant'}),y);await wait(480)};
for(let s of ['Get Started','For founders','Annual','Can I customize the generated content?']){
try{await p.evaluate(s=>findLabel(s)?.scrollIntoView({block:'center',behavior:'instant'}),s);await wait(1300);let pos=await p.evaluate(s=>{let e=findLabel(s);if(!e)return;let [x,y,w,h]=stats(e);trace(s,1250);return [x+w/2,y+h/2]},s);if(!pos)continue;
await p.mouse.move(...pos);if(s!=='Get Started')await p.mouse.click(...pos);await wait(1500);out[s]=await p.evaluate(()=>samples);save();await p.mouse.move(3,3)}catch(e){console.log(e.message)}}
out.scroll=[];for(let y of [0,200,400,600,1900,3800,4200,4600,5000,5400,5800,6200,3900]){
await scroll(y);out.scroll.push(await p.evaluate(()=>[scrollY,stats(document.querySelector('.window')||[...document.images].find(e=>e.alt.includes('dashboard')&&e.offsetWidth)),...['step 1','step 2','step 3'].map(s=>{let e=findLabel(s);return e?[stats(e)[1],getComputedStyle(e).color,...[e,e.parentElement,e.parentElement.parentElement].map(n=>getComputedStyle(n).backgroundColor)]:null}),[...document.images].filter(e=>e.width>200&&e.width<850&&stats(e)[1]<900&&stats(e)[1]>-400).map(e=>e.alt||e.src.slice(-14))]));save()}
console.log(i,Object.keys(out))
}))}finally{await b.close()}})()

