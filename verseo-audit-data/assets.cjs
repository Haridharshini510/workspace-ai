const fs=require('fs'),https=require('https'),dir='../client/public/verseo/';fs.mkdirSync(dir,{recursive:true})
let list={},imgs=require('./live-1280.json').imgs;
for(let [i,s] of [[0,'sky'],[1,'dashboard'],[47,'post'],[48,'email'],[49,'product'],[28,'workflow']])list[s]=imgs[i][5];
for(let [i,n,key] of [[2,5,'logo'],[29,9,'app'],[50,6,'tool'],[74,3,'avatar']])for(let k=0;k<n;k++)list[key+k]=imgs[i+k][5]
fs.writeFileSync('sources.json',JSON.stringify(list,null,2));
let queue=Object.entries(list);async function get(){while(queue.length){let [name,url]=queue.shift();await new Promise(resolve=>{https.get(url,res=>{let chunks=[];res.on('data',x=>chunks.push(x));res.on('end',()=>{let data=Buffer.concat(chunks);if(res.statusCode===200&&res.headers['content-type'].startsWith('image/'))fs.writeFileSync(dir+name+'.'+new URL(url).pathname.split('.').pop(),data);console.log(name,res.statusCode,data.length);resolve()})}).on('error',e=>{console.log(e.message);resolve()})})}}Promise.all(Array.from({length:5},get))
