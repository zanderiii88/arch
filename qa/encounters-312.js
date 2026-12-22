(()=>{
 buildGrid();ready=artReady29=true;player29=new Proxy({}, {get:(_,k)=>k==='track'?()=>({}):()=>{}});brothers29=player29;pineReady13=reedReady19=emberReady27=true;
 function start(id){close();profile=null;practice302=false;show('menu');menu302();assert.ok($('try302-'+id).onclick(),id);}
 start('stream');close();drawNPC15=()=>{};drawPhoto19(0);assert.equal($('photoEuan19').disabled,false);
 reedState19().camera=true;reedState19().introDone=false;reedState19().thanksPaid=false;
 beginPhoto19();const p=photoSession19;p.still=2;p.aim={x:135,y:610};
 const balance=economy.coins;
 assert.ok(review312());const stale=$('keep312').onclick;assert.ok($('discard312').onclick());assert.ok(!stale());assert.equal(economy.coins,balance);assert.ok(!reedState19().introDone);
 p.still=2;assert.ok(review312());$('keep312').onclick();assert.equal(economy.coins,balance+20);assert.ok(reedState19().introDone);
 close();settings.ambient=true;let paired=false;for(let t=2;t<120;t+=.1){p.age=t;const list=subjects19();const a=list.find(a=>list.some(b=>b!==a&&Math.abs(a.x-b.x)<100&&Math.abs(a.y-b.y)<75&&(a.reveal312??1)>.95&&(b.reveal312??1)>.95));if(!a)continue;const b=list.find(b=>b!==a&&Math.abs(a.x-b.x)<100&&Math.abs(a.y-b.y)<75);p.aim={x:(a.x+b.x)/2,y:(a.y+b.y)/2};p.still=2;drawPhoto19(0);if(!p.shot304?.other)continue;assert.ok(review312());$("keep312").onclick();assert.equal(economy.coins,balance+25);paired=true;break;}assert.ok(paired);
 assert.ok(albumItems183().length>=2);const newest313=albumItems183()[0].key;
 close();practice302=false;KEY="test312";persist();const saved=JSON.parse(localStorage.getItem(KEY));load(saved);assert.equal(routine.pairs312.length,1);assert.equal(albumItems183()[0].key,newest313);
 start("stream");for(const w of wood85){selectWood85(w.id);removeWood85(w.id);};assert.ok(waterwayRestored85());$("waterwayLeave85").onclick();drawPhoto19(0);$("photoEuan19").onclick();assert.ok(dialogue15||!$("modal").classList.contains("hidden"));
 console.log('Photo discard, stale keep and heron progress passed');
})();
