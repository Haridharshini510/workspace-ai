const pp=require('puppeteer'),fs=require('fs');
(async()=>{let b=await pp.launch({headless:true,executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'});try{
let p=await b.newPage(),wait=t=>new Promise(r=>setTimeout(r,t)),ref=process.argv[2]==='ref',name=ref?'ref':'local'
for(let w of [1265,390,900]){
await p.setViewport({width:w,height:w===1265?665:850});await p.goto(ref?'https://verseo.framer.website/':'http://localhost:5173/',{waitUntil:'domcontentloaded',timeout:45000});await wait(ref?4800:2200);
await p.evaluate(y=>scrollTo({top:y,behavior:'instant'}),w===390?520:511);await wait(1600);
await p.screenshot({path:name+w+'.png'})
let data=await p.evaluate(()=>{let rect=e=>{let r=e.getBoundingClientRect();return [r.x,r.y,r.width,r.height].map(Math.round)},all=s=>[...document.querySelectorAll(s)].filter(e=>e.offsetWidth);return {scrollY,imgs:all('img').slice(0,8).map(rect),layers:document.elementsFromPoint(100,450).concat(document.elementsFromPoint(300,535)).map(e=>{let c=getComputedStyle(e);return [e.getAttribute('data-framer-name')||e.tagName,...rect(e),c.opacity,c.backgroundImage,c.maskImage,c.transform,c.filter,c.backgroundColor,c.objectPosition]})}})
fs.writeFileSync(name+w+'.json',JSON.stringify(data));console.log(w,data.imgs);await wait(1000);console.log(await p.evaluate(()=>[...document.images].filter(e=>e.offsetWidth).slice(0,5).map(e=>e.getBoundingClientRect().x)))}
}finally{await b.close()}})()
