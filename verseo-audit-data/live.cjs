const pp=require('puppeteer'),fs=require('fs');
(async()=>{const b=await pp.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});try{
const p=await b.newPage(),wait=t=>new Promise(r=>setTimeout(r,t));await p.setViewport({width:1280,height:900});for(let path of ['','contact-us','privacy-policy','terms-of-service','404']){
await p.goto('https://verseo.framer.website/'+path,{waitUntil:'domcontentloaded',timeout:60000});await wait(3700)
for(let w of path?[1280]:[1280,390,900,1440,768,810,1199,1200]){
await p.setViewport({width:w,height:900});await wait(1000)
let data=await p.evaluate(()=>{let rect=e=>{let r=e.getBoundingClientRect();return [r.x,r.y,r.width,r.height].map(Math.round)},els=s=>[...document.querySelectorAll(s)].filter(e=>rect(e)[2]);return {text:document.body.innerText,imgs:els('img').map(e=>[e.alt,...rect(e),e.src,e.currentSrc]),heads:els('h1,h2,h3').map(e=>[e.innerText.slice(0,20),...rect(e),getComputedStyle(e).fontSize]),links:els('a').map(e=>[e.innerText.slice(0,16),...rect(e),e.getAttribute('href')]),fields:els('input,textarea,select').map(e=>[e.placeholder,e.type]),boxes:els('[data-framer-name]').map(e=>[e.getAttribute('data-framer-name'),...rect(e)]),svg:els('svg').slice(0,12).map(e=>[...rect(e),e.outerHTML.slice(0,180)])}})
fs.writeFileSync('live-'+path+w+'.json',JSON.stringify(data));console.log(path,w)
if(!path&&w===1280){await p.screenshot({path:'settled.jpg'});await p.evaluate(()=>scrollTo(0,4500));await wait(1100);await p.evaluate(()=>scrollTo(0,5200));await wait(1000);await p.evaluate(()=>scrollTo(0,5800));await wait(1000);await p.evaluate(()=>scrollTo(0,0));await wait(1300)}
if(path)await p.screenshot({path:path+'.jpg'})
}
}}finally{await b.close()}})()
