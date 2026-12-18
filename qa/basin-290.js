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
 snap();const click=id=>$(id).click(),body=()=>$('modalBody').innerHTML;
 click('askPath265');click('waterwayAccept85');
 for(const w of wood85){click('wood85-'+w.id);click('waterwayLift85');}
 click('waterwayTell85');click('leaveReedHide125');assert.equal(screen,'game');
 timber43().boards=2;Object.assign(player,spots.find(s=>s.id==='reedBridge125').dest);
 assert.ok(openReedBridge125());click('mendReedBridge125');assert.equal(timber43().boards,0);
 persist();const branch=localStorage.getItem(KEY);
 const reload=()=>{persist();load(JSON.parse(localStorage.getItem(KEY)));close();show('game');};
 for(const send of [true,false]){
  load(JSON.parse(branch));close();applyIsland13('reedhaven');show('game');intro=null;
  assert.ok(!routine.print283);
  Object.assign(player,spots.find(s=>s.id==='field19').dest);assert.ok(openReedHut125());assert.match(body(),/send283/);
  const other=$(send?'finishReed125':'send283').onclick;
  click(send?'send283':'finishReed125');assert.equal(other(),false);assert.equal(!!routine.print283,send);
  assert.equal(routine.chest.items[kingId85],1);assert.equal(mainQuest97().id,'ember');
  if(dialogue15)endDialogue15(false);
  const old=reedState19().photos.heron.aimX;reedState19().photos.heron.aimX=old+1;
  applyIsland13('home');reload();if(send)assert.equal(routine.print283.aimX,old);
  openFieldJournal13();click('journal77-crossings283');assert.equal(body().includes('print283'),send);assert.ok(!body().includes('Mona’s garden'));close();
  routine.chest.items.repairkit=1;show('dock');dockNat236();assert.ok(landingHere177());openEmberProject27();assert.match(body(),/emberKit27/);click('emberKit27');
  assert.equal(dialogue15.lines.join().includes('chart case'),send);assert.equal(materialCount('repairkit'),0);
  endDialogue15(false);reload();emberReady27=true;applyIsland13('emberstone');show('cottage27');
  for(const [mini,mona,expected] of [[false,false,'That’s my gran'],[true,false,'I’m Mona'],[false,true,'I’m Mini'],[true,true,'']]){
   Object.assign(routine.npcMet,{mini,mona});
   if(expected)assert.ok(basinHello290().includes(expected));else assert.equal(basinHello290(),'');
  }
  Object.assign(routine.npcMet,{mini:send,mona:send});
  assert.ok(springCottage127());assert.equal(body().includes('That’s my gran'),!send);
  assert.equal(knownFriend140('mini'),send);assert.equal(body().includes('your heron'),send);click('startSpring127');
  assert.ok(knownFriend140('mona')&&knownFriend140('mini'));assert.ok(!catsToday50());
  assert.ok(springChapter127().started);finishSceneTravel90();close();show('game');path=[];target=null;
  Object.assign(player,spots.find(s=>s.id===channel127.id).dest);assert.ok(springTrace127());click('traceSpring127');path=[];target=null;
  Object.assign(player,spots.find(s=>s.id==='springs27').dest);assert.ok(springHead127());
  for(const id of channelStones127)click('springStone127-'+id);
  click('mendSpring127');assert.ok(springChapter127().restored);close();show('cottage27');
  assert.ok(springCottage127());click('sitSpring127');assert.equal(body().includes('print283'),send);
  click('finishSpring127');assert.ok(visitorReady80());assert.equal(mainQuest97().id,'woods164');
  assert.match(dialogue15.lines.join(' '),/Ben told me/);
  endDialogue15(false);routine.npcMet.mini=false;routine.npcMet.mona=false;persist();reload();assert.ok(knownFriend140('mini')&&knownFriend140('mona'));assert.equal(!!routine.print283,send);assert.ok(visitorReady80());
 }
 console.log('Both print choices passed through the heron, channel, boardwalk, hut, Nat, spring, supper and woodland unlock.');
})();
