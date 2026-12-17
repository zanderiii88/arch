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

 buildGrid();ready=true;reedReady19=true;
 routine.npcMet||={};routine.npcMet.euan=true;
 applyIsland13('reedhaven');show('photo19');close();
 Object.assign(reedState19(),{introDone:false,thanksPaid:false,camera:false});
 routine.waterway85=freshWaterway85();reedChapter125().finished=false;emberState27().routeDelivered=0;
 const coins=economy.coins;artReady29=true;player29=new Proxy({}, {get:(_,k)=>k==='track'?()=>({}):()=>{}});brothers29=player29;
 assert.ok(beginPhoto19(true));assert.equal(storyTarget114().id,'photoShutter19');
 function snap(){photoSession19.aim={x:135,y:610};photoDrag19=false;tickPhoto19(1.4);assert.ok(takePhoto19());}
 snap();assert.equal(economy.coins,coins+20);assert.ok($('modalBody').innerHTML.includes('askPath265'));
 const stale=$('askPath265').onclick;assert.ok(stale());assert.equal(stale(),false);
 $('waterwayLater85').click();assert.ok(photoSession19);assert.equal(storyTarget114().id,'photoEuan19');
 snap();assert.equal(economy.coins,coins+20);assert.ok(!$('modalBody').innerHTML.includes('askPath265'));close();
 assert.ok(openWaterway85());$('waterwayAccept85').click();assert.ok(waterwayState85().briefed);
 finishWaterway85();artReady29=false;persist();load(JSON.parse(localStorage.getItem(KEY)));close();show('photo19');
 assert.equal(mainQuest97().id,'reed-water125');assert.equal(storyTarget114().id,'photoEuan19');assert.ok(!reedState19().camera);
 waterwayState85().cleared=wood85.map(w=>w.id);timber43().boards=0;
 assert.equal(storyPlan114().island,'pinewatch');timber43().boards=2;assert.equal(storyPlan114().activity,'reedBridge125');
 console.log('Heron reward once, optional path, stale tap, repeat photo, reload and boardwalk passed');
})()
