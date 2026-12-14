(()=>{
 buildGrid();ready=true;load(fixture);close();applyIsland13('home');show('game');intro=null;
 Object.assign(layout,{w:360,h:540,x:0,y:0});walking=false;target=null;path=[];
 opening45().houseSeen=true;stormState72().cleared=[];assert.ok(!live191());
 stormState72().cleared.push(0);refresh191();const stale=find191.onclick;
 walking=true;assert.equal(stale(),false);walking=false;
 assert.ok(stale());endDialogue15(false);assert.ok(!routine.found191.length);
 assert.ok(!journalRows116().some(r=>r[0]==='past191'));
 opening45().pineOpen=true;project47().complete=true;emberState27().routeDelivered=1;
 for(const id of ['home','emberstone','pinewatch','reedhaven']){
  routine.activeIsland=id;
  if(id!=='home'){assert.ok(!live191());assert.equal(stale(),false);}
  if(id==='emberstone')routine.npcMet.mona=routine.npcMet.mini=true;
  if(id==='pinewatch')pine46().benMet=true;
  if(id==='reedhaven')reedState19().introDone=true;
  refresh191();assert.equal(live191(),id);assert.ok(find191.onclick());
  for(let j=0;j<3;j++)$('conversationNext15').click();
  assert.ok(!dialogue15);assert.ok(!live191());
  journalRows116().find(r=>r[0]==='past191')[3]();
  for(const key of Object.keys(keeps191))assert.equal($('modalBody').innerHTML.includes(keeps191[key][2]),routine.found191.includes(key));
  close();
 }
 routine.activeIsland='home';persist();load(JSON.parse(localStorage.getItem(KEY)));assert.equal(routine.found191.length,4);
 assert.equal(stale(),false);console.log('Four keepsakes, interruptions, hidden stories, stale taps and reload passed');
})();
