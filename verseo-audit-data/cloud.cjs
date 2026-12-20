const pp=require('puppeteer'),fs=require('fs');
(async()=>{let b=await pp.launch({headless:true,executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'});try{
const p=await b.newPage();await p.setViewport({width:1265,height:665});await p.goto('https://verseo.framer.website/',{waitUntil:'domcontentloaded'});for(let y of [0,511,800]){
await p.evaluate(y=>scrollTo({top:y,behavior:'instant'}),y);await new Promise(r=>setTimeout(r,y?1500:5500));
let layers=await p.evaluate(()=>[...document.images].filter(e=>e.offsetWidth).slice(0,4).map(e=>{let a=[e.src];for(let i=0;i<8&&e;i++,e=e.parentElement){let c=getComputedStyle(e),r=e.getBoundingClientRect();a.push([e.getAttribute('data-framer-name'),Math.round(r.x),Math.round(r.y),c.width,c.height,c.objectFit,c.objectPosition,c.opacity,c.background,c.maskImage,c.transform,c.filter,c.mixBlendMode])}return a}));fs.writeFileSync('cloud'+y+'.json',JSON.stringify(layers))}}finally{await b.close()}})()
