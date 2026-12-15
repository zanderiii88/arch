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
 hall();assert.ok(!hallHere234());routine.homecomingMemory162='table';routine.homecomingEnded163=true;
 pineReady13=reedReady19=emberReady27=true;
 persist();const base=localStorage.getItem(KEY);
 for(const i of [0,1]){
  load(JSON.parse(base));hall();openClubhouse133();click('book234');click('start234');
  assert.ok(routine.book234.started);
  for(const k of ['ember','reed','pine']){
   close();show('game');stuartOuting130=null;
   if(k==='ember'){applyIsland13('emberstone');show('cottage27');assert.ok(springCottage127());}
   if(k==='reed'){applyIsland13('reedhaven');Object.assign(player,spots.find(s=>s.id==='field19').dest);assert.ok(openReedHut125());}
   if(k==='pine'){applyIsland13('pinewatch');show('pineyard42');yard42={};openBoardOrders43();}
   click('ask234');const stale=$('dish234'+(1-i)).onclick;click('dish234'+i);stale();
   assert.equal(routine.book234[k],i+1);assert.ok(kitchenState38().known.includes(cooks234[k][3+i][0]));yard42=null;
  }
  close();load(JSON.parse(localStorage.getItem(KEY)));hall();book234();
  for(const k of ['pine','ember','reed']){click('share234'+k);assert.equal(routine.book234[k],3+i);click('back234');}
  assert.ok(!sideQuests97().some(q=>q.id==='book234'));assert.match(body(),/Fern &amp; Finch/);
  close();load(JSON.parse(localStorage.getItem(KEY)));hall();book234();assert.match(body(),/Collected by Rowan/);
 }
 console.log('Six recipe branches, out of order, stale selection, cookbook and reload passed');
})();
