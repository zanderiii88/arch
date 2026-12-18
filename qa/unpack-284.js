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
 introduceRoute();enterHouse();
 assert.ok(dialogue15.shackTour45);assert.match(dialogue15.lines[1],/good cups/);
 for(let i=0;i<3;i++)click('conversationNext15');
 click('conversationChoice15-0');assert.equal(opening45().first284,'chest');
 assert.ok(!settle284(routine,KEY,'pack'));assert.ok(!shelf284().includes('Stuart'));
 assert.ok(journalRows116().some(r=>r[0]==='family193'));dismiss();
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
 readOpeningNews45();assert.match($('modalBody').innerHTML,/two fish you set aside/);close();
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
 for(let n=0;n<3;n++){
  click('chooseTree43-'+n);
  for(let i=0;i<5;i++){
   assert.ok(chopTree43(),'swing '+n+':'+i);clock+=1.4;tickInterface(.1);clock+=2;tickTreeFall114();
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
 // Simulate picking up the three finds; split them between bag and storage.
 routine.beachBucket.push(...coins217.slice(0,2));routine.chest.beach.push(coins217[2]);
 openDock15();dismiss();
 const waitBoat=id=>{for(let i=0;i<8&&!scheduledBoat(id).scheduled;i++)economy.time+=DAY;
  for(let i=0;i<100;i++)updateBoatMotions(.1);assert.ok(boatState(id).active,id);};
 waitBoat('trader');if(!boatState('shop').active)assert.equal(mainQuest97().id,'wheel');assert.ok(swapWheel47());assert.ok(!swapWheel47());assert.equal(countDoubloons43(),0);
 waitBoat('shop');economy.coins=17;assert.ok(!buyParts47());assert.match(mainQuest97().hint,/1 more coin/);economy.coins=18;assert.ok(buyParts47());assert.equal(economy.coins,0);
 assert.equal(mainQuest97().id,'fixings');assert.equal(fare115('pinewatch').amount,0);
 applyIsland13('pinewatch');show('game');assert.ok(deliverPart47('jamie'));dismiss();
 assert.ok(!mainQuest97().counts.includes('Doubloons: 0/3'));
 assert.ok(deliverPart47('ben'));dismiss();assert.ok(beginCelebration47());click('skipCelebrate47');assert.ok(dialogue15.lines.join().includes('spare boards'));dismiss();assert.ok(!commitProject47());
 project47().celebrationSeen=true;pineHelp42().cutPending=false;
 economy.coins=25;
 openDock15();dismiss();dockNat236();startCrossing13('reedhaven');click('sail115');
 assert.equal(economy.coins,25);land();
 assert.equal(routine.activeIsland,'reedhaven');assert.equal(economy.coins,20);
 land();assert.equal(economy.coins,20);
 load(save());show('game');
 assert.equal(routine.activeIsland,'reedhaven');assert.equal(economy.coins,20);
 assert.equal(emberRouteOpen27(),false);
 // With the Reedhaven and cottage activities finished, the checklist leads into the woodland and landing story.
 Object.assign(reedState19(),{introDone:true,camera:true,routeDelivered:1});
 Object.assign(reedChapter125(),{repaired:true,finished:true});
 waterwayState85().claimed=true;
 emberState27().routeDelivered=1;
 Object.assign(springChapter127(),{started:true,traced:true,cleared:[...channelStones127],restored:true,supper:true});
 assert.equal(emberRouteOpen27(),true);
 assert.equal(mainQuest97().id,'woods164');
 applyIsland13('home',{x:142,y:351});dismiss();intro=null;show('woods');artReady29=true;player29=new Proxy({}, {get:(_,k)=>k==='track'?()=>({}):()=>{}});
 Object.assign(sceneActor15,localTargets15().find(t=>t.id==='shrine').approach);
 assert.equal(markerLabel18('shrine'),'Meet the visitor');
 assert.ok(offerVisitor80());click('visitorLater80');assert.ok(openRuneShrine76());click('visitorMemory80');
 for(let visit=1;visit<=3;visit++){
  if(visit>1){economy.time+=DAY;assert.equal(markerLabel18('shrine'),'Sit with Stuart');assert.ok(openRuneShrine76());click('stuartVisit128');}
  assert.ok(visitorScene80);
  if(visit===2){
   assert.equal(opening45().first284,'chest');assert.ok(stuartPassages128().some(r=>r.text.includes('second')));assert.match(stuartPassages128().map(x=>x.text).join(' '),/Thank you, Stuart.*most folk.*Oh, thanks,/);
   click('visitorNext80');click('visitorSkip80');assert.ok(!stuartFriend128().tea215);assert.ok(startVisitor80(2));
  }
  if(visit===2){
   for(let i=0;i<18&&!$('modalBody').innerHTML.includes('sip of his tea');i++)click('visitorNext80');
   const body=$('modalBody').innerHTML;
   assert.match(body,/narration216.*sip of his tea/);assert.doesNotMatch(body,/visitor-speech80|<b>/);
   click('visitorNext80');assert.match($('modalBody').innerHTML,/visitor-speech80.*Stuart.*most folk/);
  }
  if(visit===3){
   const choose=()=>{
    for(let i=0;i<20&&!$('modalBody').innerHTML.includes('paper282');i++)click('visitorNext80');
    assert.match($('modalBody').innerHTML,/Bring the crossword/);
   };
   choose();const stale=$('paper282').onclick;
   click('visitorNext80');assert.equal(stale(),false);click('visitorSkip80');
   assert.equal(stuartFriend128().visits,2);assert.ok(!routine.promise282&&!coveInvited129());
   assert.ok(startVisitor80(3));choose();click('paper282');assert.match($('modalBody').innerHTML,/Grandad always/);
  }
  for(let i=0;i<30&&visitorScene80;i++)click(visitorScene80.phase==='topics'?'visitorDone83':'visitorNext80');
  assert.equal(stuartFriend128().visits,visit);assert.equal(coveInvited129(),visit===3);
  if(visit<3)assert.equal(mainQuest97().id,'woodsWait164');
 }
 persist();load(save());show('game');assert.ok(coveInvited129());assert.ok(stuartFriend128().tea215);
 assert.equal(routine.promise282,'paper');assert.equal(mainQuest97().id,'landing164');
 applyIsland13('home',{x:142,y:351});openDock15();dismiss();
 assert.equal(confirmStuartFerry132(),false);
 dockNat236();openPassenger115();click('boardSkiff129');
 close();assert.equal(onStuartIsland130(),true);assert.equal(dockScene26,null);
 assert.equal(storyTarget114().id,'stuartIsland130-survey');
 assert.equal(rowHome130(),true);
 assert.equal(screen,'dock');assert.ok(dockScene26);
 dockNat236();openPassenger115();click('boardSkiff129');openCove129();assert.match($('modalBody').innerHTML,/folded newspaper/);
 for(const find of coveFinds129)click('checkCove129-'+find.id);
 click('secureCove129');close();assert.equal(storyTarget114().id,'stuartIslandBack130');rowHome130();
 briefNat129();assert.match($('modalBody').innerHTML,/youthful/);click('saveCoveBrief129');assert.match($('modalBody').innerHTML,/Friday at the hall/);click('chart282');
 assert.match($('modalBody').innerHTML,/Take a sounding/);
 click('landingSound131-'+landingReadings131[0].id);persist();
 load(save());show('game');openDock15();
 assert.equal(landingState131().readings.length,1);assert.ok(mainQuest97().next.includes('1/3'));
 assert.equal(confirmStuartFerry132(),false);
 openSounding131();
 for(const reading of landingReadings131.slice(1))click('landingSound131-'+reading.id);
 close();dockNat236();openPassenger115();click('boardSkiff129');openCove129();
 assert.equal(storyTarget114().id,'stuartIsland130-survey');
 const once=$('repairLanding131').onclick;
 assert.equal(click('repairLanding131'),true);
 assert.equal(once(),false);assert.equal(timber43().boards,0);
 close();rowHome130();
 dockNat236();assert.equal(confirmStuartFerry132(),true);click('sailStuart132');
 assert.equal(stuartRoute132(),false);
 land();assert.equal(stuartRoute132(),true);assert.equal(economy.coins,20);
 close();
 assert.equal(confirmStuartFerry132(true),true);click('sailStuart132');land();
 assert.equal(economy.coins,20);
 assert.equal(screen,'dock');assert.ok(dockScene26);
 const oldTime=dockScene26.time;updateLocal15(.1);assert.ok(dockScene26.time>oldTime,'Dock should tick after the ferry returns');
 assert.equal(mainQuest97().id,'clubhouse164');
 dockNat236();assert.equal(confirmStuartFerry132(),true);click('sailStuart132');land();
 assert.equal(economy.coins,15);
 close();
 // Use the real local route and noticeboard buttons through the end of the story.
 workshopShell30.ready15=workshopProps30.ready15=furnitureReady=true;
 const walk=()=>{for(let n=0;n<240&&sceneTarget15;n++)updateLocal15(.1);};
 click('stuartIsland130-clubhouse');walk();assert.equal(screen,'stuartClubhouse134');
 assert.equal($('clubhouseGroupPrint164').classList.contains('hidden'),true);
 assert.ok(talkClubhouseGuest136());click('tea206');assert.match($('modalBody').innerHTML,/kettle|squeak/);click('doneTea206');
 click('clubhouse134-notice');walk();
 profile.name='Robin';click('clubhouseHomecoming160');assert.ok($('modalBody').innerHTML.includes('Robin,'));click('acceptHomecoming160');click('joinGathering162');assert.match($('modalBody').innerHTML,/two chairs/);
 click('gatheringNext162');assert.match($('modalBody').innerHTML,/minute I put my clothes/);assert.match($('modalBody').innerHTML,/guestbook pen/);assert.ok($('modalBody').innerHTML.includes('Robin'));assert.match($('modalBody').innerHTML,/Oh, thanks Robin!.*Stuart smiles and takes his seat/);click('gatheringNext162');click('gatheringNext162');
 assert.match(mainQuest97().next,/choose a memory/);
 close();load(JSON.parse(localStorage.getItem(KEY)));close();intro=null;
 assert.equal(routine.gathering212,3);
 stuartOuting130={owner:routine,slot:KEY,arrival132:'ferry'};
 show('stuartClubhouse134');openHomecoming160(true);
 assert.match($('modalBody').innerHTML,/Continue the gathering/);
 click('joinGathering162');assert.match($('modalBody').innerHTML,/book is still open/);
 click('gatheringMemory162-mugs');assert.equal(homecomingMemory162(),'mugs');
 assert.equal(routine.gathering212,undefined);
 assert.equal(storyTarget114().id,'clubhouse134-ledger');
 assert.equal(mainQuest97().id,'evening164');
 click('startClosing163');click('closingCredits163');for(let i=0;i<4;i++)click('next195');click('closingContinue163');
 assert.equal(homecomingEnded163(),true);
 assert.equal(screen,'game');assert.equal(routine.activeIsland,'home');
 assert.equal(economy.coins,15);
 assert.equal(mainQuest97().title,'Back to island life');
 openDock15();dismiss();dockNat236();
 talkNpc('nell');
 assert.ok(dialogue15?.lines.some(line=>line.includes('Euan did catch me smiling')));
 assert.equal(dialogue15.voices170.slice(0,3).join(','),'nell,self,nell');assert.match(dialogue15.lines[2],/bread/);
 dismiss();
 assert.ok(routine.natPhoto223);
 load(JSON.parse(localStorage.getItem(KEY)));close();show('game');openDock15();dismiss();dockNat236();
 assert.ok(routine.natPhoto223);talkNpc('nell');assert.ok(dialogue15&&!dialogue15.lines.some(line=>line.includes('Euan did catch me smiling')));dismiss();
 assert.equal(devVisit49,false);
 console.log('Passed fresh-save gates, free first crossing, settled fare on reload, partial soundings, single-use boards, trial, both dock returns, clubhouse entrance, credits and Nat’s post-story dialogue.');
})()
