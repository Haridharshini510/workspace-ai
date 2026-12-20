const pp=require('puppeteer'),fs=require('fs');
(async()=>{const b=await pp.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});try{
await Promise.all(['https://verseo.framer.website/','http://127.0.0.1:4173/'].map(async(url,i)=>{
const p=await b.newPage();await p.setViewport({width:1280,height:900});await p.goto(url,{waitUntil:'domcontentloaded',timeout:60000});
for(let w of [1280,390,900,1440]){
await p.setViewport({width:w,height:900});await new Promise(r=>setTimeout(r,w===1280?4500:1850));
let info=await p.evaluate(async()=>{await document.fonts.ready;let r=e=>{let {x,y,width,height}=e.getBoundingClientRect();return [x,y,width,height].map(Math.round)}, els=s=>[...document.querySelectorAll(s)].filter(e=>r(e)[2]>0),row=e=>{let c=getComputedStyle(e);return [e.tagName,e.innerText?.slice(0,25),...r(e),c.fontFamily.split(',')[0],c.fontSize,c.fontWeight,c.lineHeight,c.letterSpacing].join(' ')};
return {height:document.body.scrollHeight,heads:els('h1,h2,h3').map(row),blocks:els('section,nav,footer,header').map(e=>[e.id||e.className||e.getAttribute('data-framer-name'),...r(e)]),links:els('a').map(e=>[e.innerText.slice(0,22),e.getAttribute('href'),...r(e)]),imgs:els('img').map(e=>[e.alt.slice(0,32),...r(e)]),text:els('p,button').slice(0,15).map(row),copy:document.body.innerText}});
fs.writeFileSync('audit'+i+w+'.json',JSON.stringify(info));if(w<1400)await p.screenshot({path:'audit'+i+w+'.jpg',quality:80});console.log(i,w,info.height)
}}))}finally{await b.close()}})()
