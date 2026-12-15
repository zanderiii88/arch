(()=>{
 buildGrid();ready=true;load(fixture);close();applyIsland13('home');show('game');intro=null;
 Object.assign(layout,{w:360,h:540,x:0,y:0});walking=false;target=null;path=[];
 const cal=calendar;let day=0,hour=10;calendar=()=>({...cal(),day,hour,minute:hour*60});
 routine.npcMet.euan=false;assert.equal(outing186(),null);
 routine.npcMet.euan=true;reedState19().introDone=true;opening45().pineOpen=true;project47().complete=true;pine46().benMet=true;emberState27().routeDelivered=1;routine.npcMet.mona=true;
 for(const v of trips186.slice(0,3)){
  routine.activeIsland=v[0];day=trips186.indexOf(v);hour=v[3];assert.equal(outing186(),v);
  syncGuest186();const tap=visitorBtn186.onclick;
  hour=v[4];assert.equal(tap(),false);hour=v[3];assert.ok(tap());assert.equal(dialogue15.speaker,'euan');
  $('conversationNext15').click();assert.equal(dialogue15.speaker,'self');endDialogue15(false);
  day=3;assert.equal(outing186(),null);
 }
 const weather=sky184;
 stormState72().cleared=[0,2];springChapter127().restored=true;
 for(const v of trips186.slice(0,3)){
  routine.activeIsland=v[0];day=4+trips186.indexOf(v);hour=v[3];
  sky184=()=>({hour,rain:0});assert.equal(outing186(),returnTrips218[v[0]]);
  sky184=()=>({hour,rain:1});assert.equal(outing186(),v);
 }
 sky184=weather;
 routine.activeIsland='home';day=0;hour=10;
 for(const id of Object.keys(chat186)){
  routine.npcMet[id]=true;
  if(id==='stuart')continue;
  showFriendTalk143(id,()=>true,()=>{});$('today186').click();assert.equal(dialogue15.speaker,id);endDialogue15(false);
 }
 economy.time=420;assert.ok(linger186({space:'game',id:'jamie'},10)<10);assert.ok(linger186({space:'cottage27',id:'mona'},10)>10);assert.equal(linger186({night:true},10),10);
 console.log('Guest schedule, first meeting gate, departure, conversation replies, weather and rest passed');
})();
