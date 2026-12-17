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
 start();
 function haul(){routine.pots||=freshPots();routine.pots[0]={readyAt:absoluteMinute(),catch:null};assert.ok(collectPot(0,false));assert.ok(!collectPot(0,false));}
 function pool(cancel){poolHeld={type:'animal',item:{kind:'crab',size:3,x:400,y:650}};releasePool(cancel);}
 haul();assert.ok(!routine.skipper241?.pot);
 opening45().pineOpen=true;
 pool(true);assert.ok(!routine.skipper241?.pool);
 haul();assert.ok(routine.skipper241.pot);replay();
 assert.ok(routine.skipper241.pot);
 opening45().pineOpen=true;
 pool(false);assert.ok(routine.skipper241.pool);
 openFieldJournal13();$('journal77-skipper241').click();$('ship241-1').click();
 replay();assert.equal(routine.skipper241.name,'The Unsinkable II');
 opening45().pineOpen=true;haul();assert.ok(!routine.skipper241.return257);
 economy.time+=DAY;pool(true);assert.ok(!routine.skipper241.return257);
 pool(false);assert.equal(routine.skipper241.return257,'pool');haul();replay();
 assert.equal(routine.skipper241.return257,'pool');openFieldJournal13();$('journal77-skipper241').click();
 assert.ok($('modalBody').innerHTML.includes('hermit crab'));close();
 start();assert.ok(!routine.skipper241?.name);
 opening45().pineOpen=true;pool(false);haul();assert.ok(routine.skipper241.pool&&routine.skipper241.pot);
 skipperPage241();$('ship241-0').click();close();economy.time+=DAY;haul();assert.equal(routine.skipper241.return257,'pot');
 skipperPage241();assert.ok($('modalBody').innerHTML.includes('moored'));close();replay();assert.equal(routine.skipper241.return257,'pot');
 console.log('Both routes, cancellation, empty haul, repeat claim, journal, name, reload and fresh island passed.');
})()