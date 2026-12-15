(()=>{
 buildGrid();ready=true;load(fixture);close();show('game');intro=null;profile.name='Robin';
 const house=()=>{stuartOuting130={owner:routine,slot:KEY,arrival132:'ferry'};show('stuartHome135');talkStuartHome140()};
 const woods=()=>{close();show('woods');routine.activeIsland='home';Object.assign(sceneActor15,localTargets15().find(t=>t.id==='shrine').approach);assert.ok(openRuneShrine76());};
 const reload=()=>{close();load(JSON.parse(localStorage.getItem(KEY)));close();show('game');};
 visitorState80().seen=false;assert.ok(!streamOpen228());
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
 for(const colour of ['green','gold']){
  delete routine.stream228;house();$('story228').click();$('try228').click();reload();
  assert.ok(sideQuests97().some(q=>q.id==='stream228'));
  woods();$('fold228').click();$('later228').click();assert.equal(routine.stream228.leaf,null);
  woods();$('fold228').click();const stale=$('gold228').onclick;$ (colour+'228').click();assert.equal(stale(),false);
  reload();assert.equal(routine.stream228.leaf,colour);
  house();$('story228').click();assert.ok($('modalBody').innerHTML.includes(colour==='green'?'backwards':'yellow'));reload();
  assert.ok(routine.stream228.told);assert.ok(!sideQuests97().some(q=>q.id==='stream228'));
 }
 console.log('Both boats, deferral, stale choice, trip reload and return passed');
})()
