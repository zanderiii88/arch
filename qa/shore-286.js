(()=>{
 const dockNat236=()=>{
  if(!scheduledBoat('ferry').scheduled){
   assert.ok(callFerry45(),'Nat can take a call');economy.time+=60;
  }
  for(let n=0;n<75;n++)updateBoatMotions(.1);
  assert.ok(ferryAvailable15(),'Nat docked');
 };
 
 // In-memory browser harness: same movement grid and transaction code, no canvas raster or audio.
 buildGrid();ready=true;artReady29=true;player29=new Proxy({}, {get:(_,k)=>k==="track"?()=>({}):()=>{}});brothers29=player29;pineReady13=true;
 const walk=()=>{for(let i=0;path.length&&i<500;i++)update(.1);assert.equal(path.length,0);};
 const chat=()=>{for(let i=0;dialogue15&&i<20;i++){const d=dialogue15;if(d.index===d.lines.length-1&&d.choices?.length)$('conversationChoice15-'+(d.choices.length-1)).click();else $('conversationNext15').click();}assert.ok(!dialogue15);};
 const replay=()=>{persist();const bytes=localStorage.getItem(KEY);load(JSON.parse(bytes));close();show('game');};
 const start=()=>{close();show('creator');$('name').value='Robin';$('islandName').value='Old Rayne Isle';newIsland12();assert.ok(intro);finishArrival();assert.equal(dialogue15.speaker,'nell');$('conversationNext15').click();assert.equal(dialogue15.speaker,'self');chat();assert.equal(routeOpen13(),false);assert.equal(mainQuest97().id,'home');};
 const clear=(id,i)=>{assert.ok(blocked96(id));visitActivity99(id);if(id!=='woods')$('clearApproach96').click();walk();if(id==='woods')$('lift173').click();assert.ok(stormState72().cleared.includes(i));close();};
 const house=()=>{visitActivity99('home');walk();assert.equal(screen,'house');if(dialogue15)chat();};
 const room=id=>{roomAction(id);for(let i=0;i<350&&(roomPath.length||roomTarget);i++)updateRoom(.1);};
 const kit=()=>{roomAction('beach-kit116');for(let i=0;i<350&&(roomPath.length||roomTarget);i++)updateRoom(.1);assert.ok(kitOwned116());};
 start();house();kit();room('exit');
 const spot=id=>spots.find(s=>s.id===id);
 const verify=()=>{
  assert.ok(blocked96('fishing'));
  for(let i=0;i<reachable.length;i++)if(reachable[i]){
   const {x,y}=point(i);assert.ok(!(x>=330&&y>=526));assert.ok(shoreStep286(x,y,stormMask286));
  }
  for(const id of ['beach','pools','pots','home','ferry']){
   const s=spot(id);assert.ok(Math.hypot(s.dest.x-s.x,s.dest.y-s.y)<10,id);
   for(const p of route(s.dest.x,s.dest.y))assert.ok(shoreStep286(p.x,p.y,stormMask286));
  }
 };
 verify();persist();const save=JSON.parse(localStorage.getItem(KEY));save.player={x:418,y:598};
 load(save);show('game');close();assert.ok(player.x<330);verify();
 assert.equal(mainQuest97().counts,'0/6 cleared');
 startBeach();chat();assert.ok(tidy170('beach',1));$('beachExit').click();replay();
 assert.equal(mainQuest97().counts,'1/6 cleared');
 startPools();chat();assert.ok(tidy170('pools',0));$('poolExit').click();replay();
 const cleanup=sideQuests97().find(q=>q.id==='storm104');assert.match(cleanup.next,/1\/6 cleared/);assert.match(cleanup.next,/1\/4 cleared/);
 assert.ok(visitActivity99('fishing'));const old=$('clearApproach96').onclick;$('laterApproach96').click();old();verify();
 assert.ok(visitActivity99('fishing'));$('clearApproach96').click();walk();close();
 assert.ok(!blocked96('fishing'));assert.equal(stormMask286,5);assert.ok(!collectStorm72(3));
 replay();assert.ok(!blocked96('fishing'));assert.ok(spot('fishing').dest.x>400);assert.ok(blocked96('woods'));
 rodStory73().ready=true;opening45().fish=[{species:'mackerel',size:25}];
 assert.match(mainQuest97().next,/one more/);assert.match(storyPlan114().label,/one more/);
 console.log('Closed pier, reachable pots, beach and pool progress, cancel and retry, old position, reload and one remaining fish passed.');
})();
