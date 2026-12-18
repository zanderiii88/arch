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
  const setUp=()=>{
   routine.fares277={bits:['pot','beach','pool'],choice};
   routine.wager270={day:calendar().day,pick:choice,done:true};
  };
  if(rich)setUp();
  assert.ok(beginGathering162());
  if(!rich)setUp();
  click('gatheringNext162');
  const check=(word)=>assert.equal(body().includes(word),rich);
  const cargo=choice?'most icing':'four familiar',ticket=choice?'foghorn blast':'never expires';
  check(cargo);close();load(JSON.parse(localStorage.getItem(KEY)));hall();beginGathering162();check(cargo);
  click('gatheringNext162');click('gatheringNext162');click('gatheringMemory162-'+key);
  click('startClosing163');check(ticket);click('closingCredits163');
  for(let i=0;i<4;i++)click('next195');
  click('closingContinue163');assert.ok(homecomingEnded163());
  close();load(JSON.parse(localStorage.getItem(KEY)));close();show('game');openGatheringPhoto163(false);check(cargo);check(ticket);close();
 }
 console.log('Both Nat and Stuart callbacks, late exclusions, four keepsakes and reload passed');
})()
