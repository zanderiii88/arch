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
 const drop=(s,i)=>{const [,x,y]=shorePieces170[s][i],c=s==='beach'?beachCanvas:poolCanvas,r=c.getBoundingClientRect();
 const ev=(x,y)=>({target:c,pointerId:2,clientX:r.left+x/W*r.width,clientY:r.top+y/H*r.height,preventDefault(){},stopImmediatePropagation(){}});
 const before=bits170(s);
 for(const [kind,tx,ty] of [['pointercancel',434,668],['pointerup',230,110]]){
  shoreTouch170(s,'pointerdown',ev(x,y));shoreTouch170(s,'pointermove',ev(tx,ty));shoreTouch170(s,kind,ev(tx,ty));
  assert.equal(bits170(s),before);assert.equal(drag170,null);
 }
 shoreTouch170(s,'pointerdown',ev(x,y));shoreTouch170(s,'pointermove',ev(362,590));shoreTouch170(s,'pointerup',ev(362,590));assert.ok(bits170(s)&1<<i);};
 start();house();kit();room('exit');assert.equal(screen,'game');assert.equal(storyPlan114().activity,'beach');startBeach();assert.equal(screen,'beach');assert.equal(dialogue15?.speaker,'self');chat();$('beachExit').click();assert.equal(screen,'game');startBeach();assert.ok($('modal').classList.contains('hidden'));const stock=routine.beachBucket.length;drop('beach',1);$('beachExit').click();replay();startBeach();assert.equal(bits170('beach'),2);assert.equal(remaining170('beach'),5);assert.ok($('modal').classList.contains('hidden'));for(const i of [0,2,3,4,5])drop('beach',i);assert.equal(routine.beachBucket.length,stock);assert.ok(!pendingShore104(0));assert.ok(pendingShore104(2));

 const tin=beachItems.find(i=>i.type==='tin239');assert.ok(tin);
 selectBeachTool('detector');detectorAt(tin.x,tin.y);assert.ok(tin.marked);
 selectBeachTool('spade');for(let k=0;k<20&&exposure(tin)<1;k++)strokeBeach(tin,null);
 assert.equal(exposure(tin),1);beachHeld={item:tin,x:438,y:671};releaseBeach(false);
 assert.ok(routine.found191.includes('home'));close();
 const before=JSON.stringify(beachItems);$('beachExit').click();replay();startBeach();
 assert.equal(JSON.stringify(beachItems),before);
 $('beachExit').click();economy.time+=DAY;startBeach();
 assert.ok(!beachItems.some(i=>i.type==='tin239'));assert.ok(!pendingShore104(0));
 assert.equal(beachItems.filter(i=>i.type in buriedKinds96).length,3);
 console.log('Tin dug, collected once, same-day reload, fresh day with all rod parts.');
})()