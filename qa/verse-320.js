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
 const home=()=>{hall();show('stuartHome135');talkStuartHome140();};
 const reload=()=>{close();load(JSON.parse(localStorage.getItem(KEY)));};
 for(const id of ['whistle','beat']){
  load(JSON.parse(base));home();assert.ok(!body().includes('tune320'));
  remember193('song');home();click('tune320');const stale=$('verse320-beat').onclick;
  click('verse320-'+id);assert.ok(!stale());assert.equal(routine.tune320,id);reload();
  assert.equal(routine.tune320,id);journalRows116().find(r=>r[0]==='family193')[3]();assert.ok(body().includes('For my girl')&&body().includes(verses320[id][2]));
  hall();beginGathering162();click('gatheringNext162');reload();hall();beginGathering162();click('gatheringNext162');
  assert.ok(body().includes(hallSong320(id)));assert.ok(keepsake230().includes(hallSong320(id)));
 }
 load(JSON.parse(base));hall();beginGathering162();remember193('song');routine.tune320='beat';persist();reload();
 assert.ok(!routine.evening230.tune320);assert.ok(!keepsake230().includes('the whole room'));
 routine.homecomingMemory162='table';routine.homecomingEnded163=true;delete routine.tune320;home();click('tune320');click('verse320-beat');assert.equal(routine.tune320,'beat');
 console.log('Both responses, reload, late find and postgame passed');
})();
