const pp=require('puppeteer'),fs=require('fs');
(async()=>{const b=await pp.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});try{
await Promise.all(['https://verseo.framer.website/','http://127.0.0.1:4173/'].map(async(url,i)=>{
let p=await b.newPage();await p.setViewport({width:1280,height:900});await p.goto(url,{waitUntil:'domcontentloaded',timeout:60000});let wait=t=>new Promise(r=>setTimeout(r,t));await wait(6000);
console.log(i,await p.evaluate(()=>[...document.querySelectorAll('h1,h2')].filter(e=>e.offsetWidth).map(e=>Math.round(e.getBoundingClientRect().top))));
for(let [k,y] of (i?[0,1140,1910,2690,3650,4640,5550,6430,7440,8240,9220,10100,11030,11720,13000]:[0,1140,1930,2710,3700,4750,5720,6650,7660,8460,9370,10270,11240,11870,13300]).entries()){
await p.evaluate(y=>window.scrollTo({top:y,behavior:'instant'}),y);await wait(1550);await p.screenshot({path:'section'+i+'-'+k+'.jpg',quality:82})
}}))}finally{await b.close()}})()
