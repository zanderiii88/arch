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
 start();house();kit();room('exit');assert.equal(screen,'game');assert.equal(storyPlan114().activity,'beach');startBeach();assert.equal(screen,'beach');assert.equal(dialogue15?.speaker,'self');assert.ok(dialogue15.lines[1].includes('rake'));chat();$('beachExit').click();assert.equal(screen,'game');startBeach();assert.ok(!dialogue15);assert.ok($('modal').classList.contains('hidden'));const stock=routine.beachBucket.length;drop('beach',1);$('beachExit').click();replay();startBeach();assert.equal(bits170('beach'),2);assert.equal(remaining170('beach'),5);
 $('beachHelp').click();assert.ok($('modalBody').innerHTML.includes('drag it to the bag'));$('resume251').click();
 assert.ok($('tool-rake').disabled);assert.ok(tips244().some(t=>t[0]==='After the storm'));
 assert.ok($('modal').classList.contains('hidden'));for(const i of [0,2,3,4,5])drop('beach',i);assert.ok(routine.guides.beach);assert.ok(!$('tool-rake').disabled);assert.equal(routine.beachBucket.length,stock);assert.ok(!pendingShore104(0));assert.ok(pendingShore104(2));
 for(let mask=1;mask<7;mask++){
  const rod=rodStory73(),saved=rod.found;rod.found=[0,1,2].filter(i=>mask&(1<<i));
  const q=mainQuest97();assert.equal(q.id,'rod-find');assert.equal(storyPlan114().label,q.next);
  assert.ok(rodCard73().includes(q.next));
  for(const i of [0,1,2])assert.equal(q.next.includes(salvageNames73[i].toLowerCase()),!rod.found.includes(i));
  if(mask===6)assert.ok(q.hint.includes('detector'));
  rod.found=saved;
 }
 for(const i of [1,2,0]){const item=beachItems.find(o=>buriedKinds96[o.type]===i&&!o.collected);assert.ok(item);if(i===0){selectBeachTool('detector');detectorAt(item.x,item.y);assert.ok(item.marked);}selectBeachTool(i===0?'spade':'rake');for(let k=0;k<20&&exposure(item)<1;k++)strokeBeach(item,null);assert.equal(exposure(item),1);beachHeld={item,x:438,y:671};releaseBeach(false);assert.ok(rodStory73().found.includes(i));close();}assert.ok(rodCard73().includes('Backpack > Craft'));$('beachExit').click();assert.ok(openCraft88());for(let i=0;i<3;i++)assert.ok(placePiece88(i));assert.ok(finishRod88());keyScene101.age=1;finishMoment101();close();assert.ok(ownRod73());
 clear('fishing',3);
 let frames280=[],tries280=0;
 const origMotion=motion184,raf=requestAnimationFrame;
 motion184=()=>tries280!==2;requestAnimationFrame=fn=>frames280.push(fn);fishArtReady=true;creatureImage52.ready15=true;guide280.ready15=true;
 assert.equal(new Set([...roster280,...Creatures52.ids]).size,46);
 for(const s of researchSpecies16())assert.ok(tile280(s.id),s.id);
 const choose170=Fishing66.choose;Fishing66.choose=()=>'mackerel';const size170=catchSize89;catchSize89=()=>31;let postalCheers=0;startFishing();assert.equal(screen,'fishing');for(let k=0;k<10000&&(opening45().fish.length<2||!bucket.length);k++){
 clock+=.1;updateFishing(.1);
 if(fishState==='idle'&&rippleSpots.length)castAt(rippleSpots[0]);
 if(fishState==='reeling'&&aimSession117){const t=Fishing66.target117(fight48.age,{...castRig66,pixels:aimPixels117()});pointAim117({clientX:t.x*400,clientY:280});if(tension>78||pullPhase==='surge')clearAimInput117();}
 if(fishState==='caught'){
 const c=$('catchFish'),saved=localStorage.getItem(KEY);
 const run280=ms=>{const arr=frames280.filter(f=>f.name==='frame');frames280=[];arr.forEach(f=>f(ms));};
 if(tries280===2)assert.ok(!c.onclick);
 else {
  assert.ok(c.onclick);run280(450);
  if(!tries280){c.click();assert.ok(!c.onclick);run280(2000);}
  if(tries280>2){run280(2000);assert.ok(!c.onclick);}
 }
 assert.equal(saved,localStorage.getItem(KEY));tries280++;
 if($('modalBody').innerHTML.includes('fits the Outbox request'))postalCheers++;if(!bucket.length&&$('mailCatch170')){$('mailCatch170').click();assert.equal($('mailCatch170').disabled,true);}close();run280(2050);fishMode('idle');}
 }assert.ok(tries280>=3);motion184=origMotion;requestAnimationFrame=raf;assert.equal(postalCheers,1);assert.ok(routine.catchCheers171.includes('neighbours'));Fishing66.choose=choose170;catchSize89=size170;assert.ok(bucket.some(c=>c.species==='mackerel'&&c.size>=25));assert.ok(packRequest(routine.post.requests[0].id));assert.equal(opening45().fish.length,2);assert.ok(!routeOpen13());leaveFishing();$('confirmLeave').click();house();room('bed');$('sleepNow').click();for(let i=0;i<120&&sleeping;i++)updateSleep(.25);assert.ok(routeOpen13());openMailbox();$('openingLetter45').click();close();room('exit');openDock15();dockNat236();assert.ok(startCrossing13('pinewatch'));$('sail115').click();assert.ok(trip90);skipTrip90();assert.equal(routine.activeIsland,'pinewatch');talkResident20('jamie');while(dialogue15.index<dialogue15.lines.length-1)$('conversationNext15').click();const gi=dialogue15.choices.findIndex(q=>q.label==='Offer the two fish');assert.ok(gi>=0);$('conversationChoice15-'+gi).click();chat();openWorkshop20();for(let k=0;k<500&&sceneTravel90;k++)tickInterface(.1);assert.equal(screen,'workshop20');talkResident20('ben');chat();assert.ok(pine46().benMet);
 replay();assert.ok(routine.catchCheers171.includes('req-1'));console.log('Main: arrival, shack kit, outdoor paths, beach only, rod, two catches, sleep, news, ferry, Jamie and Ben.');
 applyIsland13('home');start();visitActivity99('woods');path=[];target=null;assert.ok(blocked96('woods'));clear('woods',1);startPools();assert.equal(screen,'pools');assert.equal(dialogue15?.speaker,'self');assert.ok(dialogue15.lines[0].includes('rocks'));chat();$('poolExit').click();replay();startPools();assert.ok(!dialogue15);drop('pools',1);$('poolExit').click();assert.equal(screen,'game');replay();startPools();assert.equal(remaining170('pools'),3);drop('pools',0);drop('pools',2);drop('pools',3);
 assert.ok(tips244().some(t=>t[0]==='Rock pools'));
 assert.ok($('poolMessage').textContent.includes('slide one'));
 revealStone({...poolStones[0],empty:true,revealed:false});assert.ok($('poolMessage').textContent.includes('Just sand'));
 const crab=()=>({...poolStones[1],empty:false,kind:'crab',revealed:false});
 revealStone(crab());assert.ok($('poolMessage').textContent.includes('Drag it'));assert.ok(poolAnimals.at(-1).wait>=5);
 revealStone(crab());assert.equal(poolAnimals.at(-1).wait,.65);
 assert.ok(pendingShore104(0));$('poolExit').click();assert.equal(screen,'game');assert.ok(!routeOpen13());replay();assert.ok(routine.guides.creature251&&routine.guides.pools);
 for(const l of routine.post.letters)readLetter(l.id);close();const req=routine.post.requests.find(r=>r.kind==='fish');bucket.push({species:'mackerel',size:30,caughtAt:new Date().toISOString()});assert.ok(mailState99().pack);assert.ok(packRequest(req.id));assert.ok(mailState99().outbox);assert.equal(mailState99().attention,false);replay();assert.equal(mailState99().attention,false);assert.ok(routine.post.requests.find(r=>r.id===req.id).parcel);assert.equal(remaining170('pools'),0);assert.ok(pendingShore104(0));house();room('bed');$('sleepNow').click();for(let k=0;k<120&&sleeping;k++)updateSleep(.25);assert.ok(!routeOpen13());replay();assert.ok(routine.guides.creature251&&routine.guides.pools);
 console.log('Detour: Woodland first/later, first-find receipt, partial pools, exit/load, independent cleanup, eligible fish, sealed Outbox and reload.');
})()
