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

 function pick(type,cancel=false){beachHeld={item:{type},x:410,y:660};releaseBeach(cancel);}
 for(const i of [0,1]){
  if(i)start();
  assert.ok(!routine.post259);pick('shell');assert.ok(!routine.post259);
  opening45().pineOpen=true;pick('pebble',true);pick('glass');assert.ok(!routine.post259);
  const n=routine.beachBucket.length;pick(i?'shell':'pebble');assert.equal(routine.beachBucket.length,n+1);
  replay();openFieldJournal13();$('journal77-post259').click();
  const stale=$('riddle259-'+(1-i)).onclick;$('riddle259-'+i).click();stale();assert.equal(routine.post259.sent,i);
  close();opening45().pineOpen=true;haul();haul();assert.ok(!routine.post259.back);
  replay();opening45().pineOpen=true;economy.time+=DAY;haul();replay();assert.ok(routine.post259.back);
  postPage259();assert.ok($('modalBody').innerHTML.includes(i?'starfish':'towel'));close();
 }
 console.log('Both riddles, save, timing, inventory and cancellation passed');
})()
