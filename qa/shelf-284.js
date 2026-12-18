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
 start();house();
 assert.equal(opening45().first284,'pack');assert.ok(economy.stock.outfit201);
 assert.match(mainQuest97().next,/coffee table/);
 const owner=routine,slot=KEY;
 const lounge=routine.homeLounge92;
 routine.homeLounge92=false;
 assert.match(mainQuest97().next,/kitchen counter/);
 assert.equal(storyTarget114().home,'beach-kit116');
 routine.homeLounge92=lounge;
 assert.ok(!shelf284().includes('Stuart'));kit();
 assert.ok(keyItems98().find(i=>i.id==='beach-kit').description.includes('Rake'));
 room('exit');replay();assert.equal(opening45().first284,'pack');
 assert.ok(!settle284(owner,slot,'chest'));assert.equal(mainQuest97().id,'beach-first116');
 openFieldJournal13();$('journal77-family193').click();
 assert.match($('modalBody').innerHTML,/The bottom shelf/);assert.ok(!$('modalBody').innerHTML.includes('Stuart'));
 close();const v=JSON.parse(localStorage.getItem(KEY));delete v.routine.opening45.first284;
 load(v);assert.equal(shelf284(),'');v.routine.opening45.first284='corrupt';load(v);assert.equal(shelf284(),'');
 console.log('Real arrival, kept clothes, both kit positions, journal, reload, stale choice and legacy save passed.');
})();
