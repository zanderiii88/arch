const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const scope='https://example.org/arch/',h={},files=new Set();
let status=503;
const cache={addAll(paths){for(const p of paths){assert.ok(fs.existsSync(p.split("?")[0]),p);files.add(new URL(p,scope).href)}},match(url){if(files.has(url))return new Response('stored')}};
vm.runInNewContext(fs.readFileSync('sw.js','utf8'),{URL,Response,self:{registration:{scope},addEventListener:(k,f)=>h[k]=f,skipWaiting(){}},caches:{open:async()=>cache},fetch:async()=>{if(!status)throw Error();return new Response('live',{status})}});
(async()=>{
 await new Promise(resolve=>h.install({waitUntil:resolve}));
 function read(path,headers){let result;h.fetch({request:new Request(new URL(path,scope),{headers}),respondWith:p=>result=p});return result}
 assert.equal(await (await read('?update=1')).text(),'stored');
 status=200;assert.equal(await (await read('index.html')).text(),'live');
 status=0;assert.equal(await (await read('./')).text(),'stored');
 for(const path of ['version.json?check=1','../outside','private'])assert.equal(read(path),undefined);
 const version=JSON.parse(fs.readFileSync('version.json','utf8')).version;
 const html=fs.readFileSync('index.html','utf8');
 for(const path of ['game.js','style.css']){
  const tagged=path+'?v='+version;
  assert.ok(html.includes('"'+tagged+'"'));
  assert.ok(files.has(scope+tagged));
  assert.equal(read(path+'?v=older'),undefined);
 }
 for(const u of files)if(/\.(js|css)$/.test(new URL(u).pathname))assert.equal(await (await read(u)).text(),'stored');
 const song=[...files].find(u=>u.endsWith('.mp3'));
 assert.equal(await (await read(song,{range:'bytes=0-2'})).text(),'sto');
 assert.equal((await read(song,{range:'bytes=9-'})).status,416);
 console.log(files.size,'offline entries checked');
})();
