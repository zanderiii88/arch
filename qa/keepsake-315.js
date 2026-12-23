(()=>{
 buildGrid();ready=true;load(fixture);close();show('game');intro=null;profile.name='Rowan';profile.islandName='Fern & Finch';
 const click=id=>$(id).click(),body=()=>$('modalBody').innerHTML;
 visitorState80().seen=true;
 stuartFriend128().visits=3;
 coveProgress129().checked=coveFinds129.map(f=>f.id);
 Object.assign(coveProgress129(),{secured:true,briefed:true});
 Object.assign(landingState131(),{readings:landingReadings131.map(r=>r.id),repaired:true});
 routine.stuartRoute132=true;
 Object.assign(pine46(),{jamieMet:true,benMet:true,chopLearned:true,sawLearned:true});
 Object.assign(project47(),{briefed:true,shopParts:true,driveWheel:true,jamieDelivered:true,benDelivered:true,complete:true,celebrationSeen:true});
 Object.assign(timber43(),{donated:10,guide:true,boards:3});
 herbState50().deliveries=1;
 Object.assign(springChapter127(),{started:true,traced:true,cleared:[...channelStones127],restored:true,supper:true,shared:true});
 Object.assign(reedState19(),{introDone:true,camera:true,routeDelivered:1});
 Object.assign(reedChapter125(),{repaired:true,finished:true});
 waterwayState85().claimed=true;
 emberState27().routeDelivered=1;
 routeProject().delivered=2;
 opening45().pineOpen=true;
 routine.homecoming160='accepted';stuartFriend128().tea215=true;
 const hall=()=>{close();stuartOuting130={owner:routine,slot:KEY,arrival132:'ferry'};show('stuartClubhouse134');};
 persist();const base=localStorage.getItem(KEY);
 for(const [key,expected] of Object.entries({table:'spare',ferry:'down the path',mugs:'Half nine',photo:'Euan only just'})){
  load(JSON.parse(base));hall();
  const rich=key==='mugs'||key==='photo',choice=key==='photo'?1:0;
  if(rich){
   routine.natMemory224=choice?'visitor':'tea';
   for(const id of ['mini','jamie','stuart'])routine.guests229[id]={day:0,choice};
   routine.stream228={begun:true,told:true,leaf:choice?'green':'gold'};
  }
  if(rich)routine.letters266={nell:{day:1,state:'done'}};
  assert.ok(beginGathering162());
  assert.equal(body().includes('drawing of a scallop shell'),rich);
  if(rich)assert.ok(body().includes(choice?'mystery grocer':'blue enamel'));
  click('gatheringNext162');
  if(rich)assert.ok(body().includes(choice?'biscuits':'carrot'));
  close();load(JSON.parse(localStorage.getItem(KEY)));hall();beginGathering162();
  click('gatheringNext162');
  if(rich){assert.ok(body().includes('Fern &amp; Finch'));assert.ok(body().includes(choice?'Still counts':'lemon'));}
  else assert.ok(!body().includes('lemon'));
  click('gatheringNext162');click('gatheringMemory162-'+key);
  click('startClosing163');click('closingCredits163');click('next195');
  if(!rich)assert.ok(body().includes('Fern &amp; Finch'));
  click('next195');assert.ok(body().includes(expected));click('next195');click('next195');click('closingContinue163');
  assert.ok(homecomingEnded163());routine.guests229.stuart={day:0,choice:1};persist();
  load(JSON.parse(localStorage.getItem(KEY)));close();show('game');openGatheringPhoto163(false);
  assert.ok(body().includes(expected));assert.equal(body().includes('biscuits'),key==='photo');
  close();show("house");moreHome65.onclick();$("home65-clubPrint").click();const before=economy.coins;const hang=$("hangGroup315").onclick;hang();assert.ok(routine.decor.group315);assert.ok(!hang());assert.equal(economy.coins,before);stopDecor65();close();persist();const saved315=JSON.parse(localStorage.getItem(KEY));assert.ok(saved315.routine.look315);load(saved315);assert.ok(homeObject58("group315"));assert.ok(routine.look315);
  close();
 }
 console.log('All four keepsakes, optional memories, reload at table and after credits, custom name and late visit passed');
})()
