(()=>{
 // In-memory browser harness: same movement grid and transaction code, no canvas raster or audio.
 buildGrid();ready=true;artReady29=true;player29=new Proxy({}, {get:(_,k)=>k==="track"?()=>({}):()=>{}});brothers29=player29;pineReady13=true;
 const walk=()=>{for(let i=0;path.length&&i<500;i++)update(.1);assert.equal(path.length,0);};
 const chat=()=>{for(let i=0;dialogue15&&i<20;i++){const d=dialogue15;if(d.index===d.lines.length-1&&d.choices?.length)$('conversationChoice15-'+(d.choices.length-1)).click();else $('conversationNext15').click();}assert.ok(!dialogue15);};
 const replay=()=>{persist();const bytes=localStorage.getItem(KEY);load(JSON.parse(bytes));close();show('game');};
 const start=()=>{close();show('creator');$('name').value='Robin';$('islandName').value='Old Rayne Isle';newIsland12();assert.ok(intro);finishArrival();assert.equal(dialogue15.speaker,'nell');$('conversationNext15').click();assert.equal(dialogue15.speaker,'self');chat();assert.equal(routeOpen13(),false);assert.equal(mainQuest97().id,'home');};
 const house=()=>{visitActivity99('home');walk();assert.equal(screen,'house');if(dialogue15)chat();};
 const room=id=>{roomAction(id);for(let i=0;i<350&&(roomPath.length||roomTarget);i++)updateRoom(.1);};
 const kit=()=>{roomAction('beach-kit116');for(let i=0;i<350&&(roomPath.length||roomTarget);i++)updateRoom(.1);assert.ok(kitOwned116());};

 const enter=()=>{visitActivity99('woods');walk();assert.equal(screen,'woods');};
 const freshPath=()=>{start();house();kit();room('exit');assert.equal(screen,'game');visitActivity99('woods');$('laterApproach96').click();assert.ok(blocked96('woods'));visitActivity99('woods');$('clearApproach96').click();walk();assert.ok(!blocked96('woods'));};
 freshPath();$('stayIsland172').click();assert.ok(freeMap99());replay();
 const count=routine.beachBucket.length;
 let entries=0;const showBase=show;show=function(id){if(id==='woods')entries++;return showBase(id);};
 enter();assert.equal(entries,1);for(let i=0;i<4;i++)frame(2000+i*80);
 moveLocal15('exit18');for(let i=0;i<300&&screen==='woods';i++)update(.1);assert.equal(screen,'game');
 enter();moveLocal15('memorial');$('woodsBack15').click();assert.equal(screen,'game');assert.equal(scenePath15.length,0);
 enter();const drawBase=drawLocal15;drawLocal15=()=>{throw Error('QA simulated paint failure');};frame(5000);drawLocal15=drawBase;assert.equal(screen,'game');assert.ok(freeMap99());assert.equal(routine.beachBucket.length,count);
 freshPath();$('enterClearing172').click();walk();assert.equal(screen,'woods');$('woodsBack15').click();house();assert.equal(screen,'house');
 console.log('Woodland entrance, decline, reload, both exits, mid-walk exit and failed frame recovery passed.');
})()
