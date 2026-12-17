(()=>{
 const dockNat236=()=>{
  if(!scheduledBoat('ferry').scheduled){
   assert.ok(callFerry45(),'Nat can take a call');economy.time+=60;
  }
  for(let n=0;n<75;n++)updateBoatMotions(.1);
  assert.ok(ferryAvailable15(),'Nat docked');
 };
 
 load(fixture);applyIsland13('home');close();show('game');intro=null;
 Object.assign(opening45(),{started:true,houseSeen:true,pineOpen:true});
 discovery116().kit=true;rodStory73().ready=true;
 Object.assign(pine46(),{jamieMet:true,benMet:true,giftGiven:true,chopLearned:true,sawLearned:true});
 Object.assign(project47(),{complete:true,briefed:true});routeProject().delivered=2;
 reedState19().introDone=true;waterwayState85().claimed=false;reedChapter125().finished=false;
 show('dock');assert.equal(openEmberProject27(),false);assert.ok(!allowedIsland45('emberstone'));
 routine.npcMet||={};routine.npcMet.euan=true;Object.assign(waterwayState85(),{briefed:true,complete:true,cleared:wood85.map(w=>w.id),claimed:true});Object.assign(reedChapter125(),{finished:true,repaired:true});
 economy.stock.timber=0;routine.chest.items.timber=1;routine.beachBucket=[];routine.chest.beach=[];
 assert.equal(storyPlan114().yard,'yardChop97');assert.match(mainQuest97().counts,/1\/3/);
 const t=timber43(),today=calendar().day;
 t.trees.forEach((tree,i)=>tree.day=today-(i===1?2:0));
 assert.ok(mainQuest97().next.includes(dayLabel(today+1)));
 routine.chest.items.timber=0;
 assert.equal(boardGoal208(0),pineWait273());
 t.credit=1;assert.ok(boardGoal208(0).includes('another log'));assert.ok(boardGoal208(1).includes('one more board'));
 t.credit=2;assert.ok(boardGoal208(0).includes('two spare boards'));
 t.credit=0;economy.time+=DAY;assert.equal(pineWait273(),'');assert.ok(boardGoal208(0).startsWith('Chop'));
 routine.chest.items.timber=1;assert.ok(boardGoal208(0).startsWith('Load'));
 economy.stock.timber=2;assert.equal(storyPlan114().activity,'beach');
 newBeachPatch();assert.ok(beachItems.some(x=>x.type==='wood'));
 routine.beachBucket.push({type:'wood'});assert.ok(storyPlan114().craft);
 show('house');assert.ok(canCraft('repairkit'),'craft available');
 moreHome65.onclick();$('home65-craft').click();$('craft-repairkit').click();
 assert.equal(materialCount('repairkit'),1);assert.ok(!canCraft('repairkit'));
 const reload=()=>{persist();load(JSON.parse(localStorage.getItem(KEY)));close();show('dock');};
 reload();assert.equal(storyPlan114().activity,'ferry');assert.equal(materialCount('repairkit'),1);dockNat236();assert.ok(openPassenger115());
 $('landing177').click();const old=$('emberKit27').onclick;$('back177').click();old();
 assert.equal(materialCount('repairkit'),1);
 $('landing177').click();const give=$('emberKit27').onclick,coins=economy.coins;give();give();
 assert.equal(materialCount('repairkit'),0);assert.ok(allowedIsland45('emberstone'));
 for(let i=0;dialogue15&&i<8;i++)$('conversationNext15').click();
 assert.equal(economy.coins,coins);assert.equal(island99(),'home');
 reload();assert.ok(allowedIsland45('emberstone'));assert.equal(materialCount('repairkit'),0);
 dockNat236();assert.ok(openPassenger115());assert.ok($('modalBody').innerHTML.includes('route115-emberstone'));
 console.log('Emberstone handover and reload passed');
})();
