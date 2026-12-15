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
  load(JSON.parse(base));hall();
  for(let n=0;n<6;n++){
   const day=calendar().day;
   assert.equal(clubhouseVisitor136(),day%2?'nell':'jamie');
   if(!n){openClubhouse133();click('table235');}else seat235(day);
   const stale=$('play235-'+(1-i)).onclick;
   click('play235-'+i);stale();assert.equal(latest235().choice,i);assert.match(body(),/Tomorrow/);
   assert.equal(routine.table235.length,n+1);close();economy.time+=DAY;
  }
  persist();load(JSON.parse(localStorage.getItem(KEY)));hall();
  assert.equal(routine.table235.length,6);
  show('stuartHome135');
  for(const e of routine.table235){
   talkStuartHome140();click('catch235');assert.ok(e.told);
   assert.ok(body().includes(htmlText(table235[e.day%6][3+i][2])));close();
  }
  load(JSON.parse(localStorage.getItem(KEY)));assert.ok(routine.table235.every(e=>e.told));
  hall();seat235(calendar().day);click('play235-0');assert.equal(routine.table235.length,6);
 }
 console.log('Six days, twelve replies, guest rotation, replay, saved callbacks and rollover passed');
})();
