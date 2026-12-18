(()=>{
 buildGrid();ready=true;artReady29=true;player29=new Proxy({}, {get:(_,k)=>k==='track'?()=>({}):()=>{}});brothers29=player29;
 load(fixture);close();show('creator');$('name').value='Robin';$('islandName').value='Fern';newIsland12();
 intro.natLine72=0;natWords72();assert.equal($('dialogueName').textContent,'Skipper');assert.ok(!natLines72.join(' ').includes('Nat'));
 finishArrival();assert.equal($('conversationName15').textContent,'Skipper');
 for(let j=0;j<20&&dialogue15;j++){
  if(j===2)assert.equal(dialogue15.lines[j],'Robin?!');
  if(j===3)assert.match(dialogue15.lines[j],/Nat.*yellow wellies/);
  if(j===4)assert.equal($('conversationName15').textContent,'Nat');
  $('conversationNext15').click();
 }
 const locked=()=>{
  assert.ok(blocked96('woods')&&closed285);
  const pier=spots.find(s=>s.id==='fishing');
  assert.ok(blocked96('fishing')&&pier.dest.x<330);
  for(let i=0;i<reachable.length;i++)if(reachable[i]){const p=point(i);assert.ok(p.y>=268&&!(p.x<262&&p.y<306));}
  for(const k of ['home','beach','ferry','pots','pools']){
   const s=spots.find(p=>p.id===k);assert.ok(Math.hypot(s.dest.x-s.x,s.dest.y-s.y)<12,k);
  }
 };
 locked();persist();const old=JSON.parse(localStorage.getItem(KEY));old.player={x:286,y:146};load(old);close();show('game');intro=null;
 locked();assert.ok(player.y>=268);assert.ok(gardenTap285(276,141));assert.equal(target?.storm72,1);
 for(let k=0;k<600&&path.length;k++)update(.1);
 assert.ok(branch173);assert.ok(player.y>=306);assert.ok(lift173());close();assert.ok(!blocked96('woods'));assert.ok(!closed285);
 function walk(x,y){
  player={x:314,y:274,dir:'down'};const points=route(x,y),end=points.at(-1);
  assert.ok(Math.hypot(end.x-x,end.y-y)<10,JSON.stringify(end));
  for(const [ax,ay] of [[213,284],[209,247],[221,209],[224,163]])assert.ok(points.some(p=>Math.hypot(p.x-ax,p.y-ay)<11),ax+','+ay);
 }
 walk(282,146);assert.ok(!gardenTap285(282,146));
 persist();load(JSON.parse(localStorage.getItem(KEY)));close();show('game');walk(282,146);
 coopState39().built=true;syncCoopMap49();const c=spots.find(s=>s.id==='coop39');walk(c.dest.x,c.dest.y);
 assert.equal(landmark72(308,143).id,'coop39');assert.equal(landmark72(218,201),null);assert.ok(visitActivity99('coop39'));for(let i=0;path.length&&i<500;i++)update(.1);assert.equal(screen,'coop39');
 leaveCoop39();close();
 const built=JSON.parse(localStorage.getItem(KEY));built.routine.storm72.cleared=built.routine.storm72.cleared.filter(i=>i!==1);
 load(built);show('game');close();locked();assert.equal(coopState39().built,true);
 assert.ok(visitActivity99('coop39'));assert.equal(target?.storm72,1);assert.equal(screen,'game');
 assert.equal(openCoop39(),false);
 pineReady13=true;applyIsland13('pinewatch');assert.ok(!closed285);assert.ok(!gardenTap285(282,146));
 applyIsland13('home');locked();assert.equal(stormState72().cleared.includes(1),false);
 console.log('Skipper, dock reveal, locked route, old position, branch, path, reload and built coop passed.');
})();
