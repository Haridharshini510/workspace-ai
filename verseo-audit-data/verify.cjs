const pp=require('puppeteer'),fs=require('fs');
(async()=>{let b=await pp.launch({headless:true,executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'});try{let p=await b.newPage(),wait=t=>new Promise(r=>setTimeout(r,t));p.on('pageerror',e=>console.error(e.message));let url='http://127.0.0.1:4173/'
for(let w of [1280,390,900,1440,320,810,1199]){
await p.setViewport({width:w,height:900});await p.goto(url,{waitUntil:'domcontentloaded'});await wait(2600);
let d=await p.evaluate(()=>{let rect=e=>{let r=e.getBoundingClientRect();return [r.x,r.y,r.width,r.height].map(Math.round)},all=s=>[...document.querySelectorAll(s)];return {width:document.body.scrollWidth,h:all('h1,h2').map(e=>rect(e)[1]-(e.classList.contains('in')?0:20)),hero:['h1','.hero-btns','.promptbar','.hero-mock'].map(s=>rect(document.querySelector(s))),sections:all('section,footer').map(e=>[e.id||e.className,...rect(e)]),overflow:all('.wrap *').filter(e=>e.clientWidth>0&&e.scrollWidth>e.clientWidth+5).map(e=>e.className).filter(x=>typeof x==='string').slice(0,15)}});console.log(w,d.h.join(','),d.hero[1],d.overflow.join(','));fs.writeFileSync('check'+w+'.json',JSON.stringify(d));if(w>=390)await p.screenshot({path:'check'+w+'.jpg',quality:85})
if(w===390){
await p.click('.burger');await wait(500);console.log('menu',await p.$eval('.burger',e=>e.ariaExpanded));await p.keyboard.press('Escape');console.log('esc',await p.$eval('.burger',e=>e.ariaExpanded))}
if(w===1280){
await p.hover('.hero .btn');await wait(450);console.log('hover',await p.$eval('.hero .roll span',e=>getComputedStyle(e).transform));await p.mouse.move(0,0);
for(let y of [1300,2200,3100,4700,6950,8010,9620,10400,11500,13000]){await p.evaluate(y=>scrollTo({top:y,behavior:'instant'}),y);await wait(1000);await p.screenshot({path:'after'+y+'.jpg',quality:80})}for(let y of [4200,5000,5800,3900]){await p.evaluate(y=>scrollTo({top:y,behavior:'instant'}),y);await wait(400);console.log(y,await p.evaluate(()=>[document.querySelector('.step-label').getBoundingClientRect().y,document.querySelector('.step.on .step-label').innerText]))}
for(let s of ['.uc-shut','.toggle button:last-child','.faq-grid button:last-of-type']){let el=await p.$(s);if(el){await el.evaluate(e=>e.scrollIntoView({behavior:'instant',block:'center'}));await wait(800);await el.click();await wait(550);console.log(s,await p.evaluate(()=>[document.querySelector('.uc-open h3')?.innerText,document.querySelector('[aria-selected=true]')?.innerText,document.querySelector('.price')?.className,document.querySelectorAll('.faq-grid [aria-expanded=true]').length]))}}}
}
for(let path of ['contact-us','privacy-policy','terms-of-service','404','login','app']){await p.goto(url+path);await wait(600);
if(path==='contact-us'){
await p.type('input[type=email]','test@example.com');await p.type('textarea','Preview');await p.evaluate(()=>document.querySelectorAll('.contact-panel input[type=text],.contact-panel input:not([type])').forEach(e=>e.value='Example'));await p.click('button[type=submit]');await wait(200);console.log('status',await p.evaluate(()=>document.querySelector('[role=status]')?.textContent))}
console.log(path,p.url(),await p.evaluate(()=>document.body.innerText.slice(0,65)))}
await p.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);await p.goto(url);await wait(350);console.log('reduced',await p.evaluate(()=>[document.getAnimations().length,getComputedStyle(document.querySelector('h1')).opacity]))
}finally{await b.close()}})()

