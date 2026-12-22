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
 assert.ok(!craftingUnlocked53());
 function visit(){
 const s=landmark72(236,125);assert.equal(s.id,'patch307');
 goSpot({...s,auto72:true});for(let i=0;path.length&&i<500;i++)update(.1);
 }
 visit();assert.equal(dialogue15?.speaker,'self');endDialogue15();assert.ok(routine.tools307);
 assert.ok(!$('modal').classList.contains('hidden'));
 $('gardenBack120').onclick();assert.ok(freeMap99());
 persist();load(JSON.parse(localStorage.getItem(KEY)));close();show('game');
 assert.ok(routine.tools307);coopState39().built=true;syncCoopMap49();
 assert.equal(landmark72(307,133).id,'coop39');player={x:314,y:274,dir:'down'};
 visit();assert.ok(!$('modal').classList.contains('hidden'));assert.ok(!dialogue15);
 $('gardenBack120').onclick();assert.ok(visitActivity99('coop39'));for(let i=0;path.length&&i<500;i++)update(.1);assert.equal(screen,'coop39');
 console.log('Early garden, discovery, re-entry and adjacent coop passed');
})();
