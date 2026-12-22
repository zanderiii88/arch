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
 buildGrid();ready=true;reedReady19=true;applyIsland13('reedhaven');show('game');close();
 reedState19().introDone=false;routine.npcMet={euan:false};routine.thoughts309=[];
 assert.equal(mainQuest97().id,'reed');assert.match(arrivalThought309(),/hide/);
 assert.equal(arrivalThought309(),'');persist();load(JSON.parse(localStorage.getItem(KEY)));close();show('game');
 assert.equal(arrivalThought309(),'');routine.npcMet.euan=true;assert.match(arrivalThought309(),/heron/);
 economy.stock.repairkit=routine.chest.items.repairkit=0;
 routine.beachBucket=[];routine.chest.beach=[];economy.stock.timber=routine.chest.items.timber=0;
 assert.match(landingWords309(),/logs/);economy.stock.timber=3;
 assert.match(landingWords309(),/raking/);routine.beachBucket.push({type:'wood'});
 assert.match(landingWords309(),/everything/);routine.chest.items.repairkit=1;assert.match(landingWords309(),/Nat/);
 applyIsland13('home');Object.assign(rodStory73(),{ready:false,found:[0,1,2]});collection48().owned=[];
 assert.ok(!places308().some(p=>p.id==='rod308'));
 openInventory('bag');$('bagCraft88').click();assert.ok(validCraft88());
 for(let i=0;i<3;i++)assert.ok(placePiece88(i));assert.ok(finishRod88());assert.ok(ownRod73());
 console.log('Arrival reminders, reloading, landing supplies and backpack assembly passed');
})();
