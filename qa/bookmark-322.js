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
 Object.assign(opening45(),{started:true,houseSeen:true,pineOpen:true});discovery116().kit=true;rodStory73().ready=true;pine46().giftGiven=true;
 routine.homecoming160='accepted';stuartFriend128().tea215=true;
 const hall=()=>{close();stuartOuting130={owner:routine,slot:KEY,arrival132:'ferry'};show('stuartClubhouse134');};
 persist();const base=localStorage.getItem(KEY);
 const entry=()=>journalRows116().find(r=>r[0]==='homecoming160')[3]();
 const reload=()=>{close();load(JSON.parse(localStorage.getItem(KEY)));close();show('game');intro=null;};
 entry();assert.ok(!body().includes('resumeGathering291'));assert.ok(!openGathering162(0,true));
 hall();assert.ok(beginGathering162());
 const balance=economy.coins;
 for(let i=0;i<=3;i++){
  reload();assert.equal(routine.gathering212||0,i);assert.ok(homeJournal291());assert.equal(storyTarget114().id,'journal');
  openFieldJournal13();click('journal77-story322');assert.ok(body().includes('continue322'));
  const stale=$('continue322').onclick;click('continue322');assert.equal(stale(),false);
  if(i===1){click('leaveGathering162');close();entry();click('resumeGathering291');}
  if(i<3)click('gatheringNext162');
 }
 assert.match(body(),/book is still open/);
 const old=$('gatheringMemory162-photo').onclick;click('gatheringMemory162-table');assert.equal(old(),false);
 assert.equal(homecomingMemory162(),'table');assert.match(body(),/startClosing163/);
 click('startClosing163');click('closingCredits163');for(let n=0;n<4;n++)click('next195');
 reload();openFieldJournal13();click('journal77-story322');click('entry322');click('resume274');click('closingContinue163');reload();
 assert.ok(homecomingEnded163());assert.equal(economy.coins,balance);assert.equal(homecomingMemory162(),'table');
 console.log('Clubhouse start, home journal at all four stages, stale controls, credits and balance passed');
})();
