(()=>{
 const dockNat236=()=>{
  if(!scheduledBoat('ferry').scheduled){
   assert.ok(callFerry45(),'Nat can take a call');economy.time+=60;
  }
  for(let n=0;n<75;n++)updateBoatMotions(.1);
  assert.ok(ferryAvailable15(),'Nat docked');
 };
 
 const click=id=>{assert.ok($(id),'Missing '+id);return $(id).click();};
 const save=()=>JSON.parse(localStorage.getItem(KEY));
 const dismiss=()=>{if(dialogue15)endDialogue15(false);close();};
 const land=()=>click('skipCrossing13');
 const fresh={version:1,name:'Hannah',appearance:{hair:0,skin:0,outfit:0,style:0}};
 load(fresh);show('game');
 assert.equal(mainQuest97().id,'home');
 assert.equal(devVisit49,false);
 for(const id of ['pinewatch','reedhaven','emberstone'])assert.equal(allowedIsland45(id),false,id);
 assert.equal(stuartRoute132(),false);
 assert.equal(confirmStuartFerry132(),false);
 // Feed the reservation routine two ordinary catch results, then exercise the actual route gate.
 introduceRoute();enterHouse();dismiss();
 assert.equal(opening45().houseSeen,true);
 const catchResult={species:'mackerel',cm:32,size:32,caughtAt:dayLabel(calendar().day)};
 bucket.push({...catchResult});sessionCatches.push(bucket.at(-1));reserveNeighbours45();
 assert.equal(routeOpen13(),false);
 bucket.push({...catchResult});sessionCatches.push(bucket.at(-1));reserveNeighbours45();advanceOpening45();
 assert.equal(opening45().fish.length,2);
 assert.equal(routeOpen13(),false);
 economy.time+=DAY;advanceOpening45();
 assert.equal(routeOpen13(),true);
 assert.equal(reedRouteOpen19(),false);
 readOpeningNews45();close();
 assert.equal(opening45().newsRead,true);
 // The map art is represented by the harness; real ferry controls and saves run as usual.
 pineReady13=reedReady19=emberReady27=true;
 coveArt129.ready15=skiffArt129.ready15=stuartIslandArt130.ready15=true;
 openDock15();dismiss();
 dockNat236();assert.equal(startCrossing13('reedhaven'),false);
 assert.equal(startCrossing13('pinewatch'),true);
 const before=economy.coins;
 click('sail115');
 assert.equal(economy.coins,before);
 persist();const from=save();load(from);show('game');
 assert.equal((routine.activeIsland||'home'),'home');assert.equal(trip90,null);
 assert.equal(economy.coins,before);
 openDock15();dismiss();dockNat236();startCrossing13('pinewatch');click('sail115');land();
 assert.equal(routine.activeIsland,'pinewatch');
 assert.equal(economy.coins,before);
 assert.equal(meetJamie46(),true);dismiss();
 assert.equal(giftFish46(),true);dismiss();
 assert.equal(giftFish46(),false);
 assert.equal(meetBen46(),true);dismiss();
 assert.equal(reedRouteOpen19(),false);
 // Use the yard lessons, tree impacts and saw strokes. Fast-forward animation time.
 openYard42();finishSceneTravel90();assert.ok(learnChop46());endDialogue15(true);
 let ms=0;performance.now=()=>ms;
 for(let n=0;n<3;n++){
  click('chooseTree43-'+n);
  const btn=$('swingTree43');
  for(let i=0;i<3;i++){
   btn.onpointerdown({pointerId:1,button:0});ms+=700;btn.onpointerup({pointerId:1});
   assert.ok(treeSwing44?.strong);clock+=1.4;tickInterface(.1);clock+=2;tickTreeFall114();
   assert.equal(timber43().trees[n].hits,[2,4,0][i]);
  }
 }
 assert.ok(materialCount('timber')>=6);close();assert.ok(learnSaw46());endDialogue15(true);
 for(let n=0;n<6;n++){
  assert.ok(loadLog43());for(let i=0;i<24&&timber43().credit;i++)assert.ok(sawStroke43());
 }
 assert.equal(timber43().boards,12);
 assert.ok(donateBoards43());click('keepBoards97');assert.equal(timber43().boards,12);assert.ok(donateBoards43());click('confirmBoards97');assert.equal(timber43().donated,10);dismiss();assert.equal(timber43().boards,2);
 leaveYard42();finishSceneTravel90();applyIsland13('home');show('game');newBeachPatch();
 const coins217=beachItems.filter(i=>i.type==='doubloon');assert.equal(coins217.length,3);
 assert.ok(beachHint296());console.log('Fresh game, three strong swings on each pine, saw, delivery and home beach hint passed');
})();