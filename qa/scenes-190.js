(()=>{
 buildGrid();ready=true;load(fixture);close();show('game');intro=null;
 const click=i=>$('conversationChoice15-'+i).click(),next=()=>$('conversationNext15').click();
 const resume=()=>{load(JSON.parse(localStorage.getItem(KEY)));close();show('game');intro=null;};
 for(const id of ['jamie','mini']){
  routine.activeIsland=days189[id].island;
  if(id==='jamie'){
   Object.assign(pine46(),{jamieMet:true,benMet:true,chopLearned:true});assert.ok(!available189(id));opening45().pineOpen=true;Object.assign(project47(),{complete:true,jamieDelivered:true,benDelivered:true});emberState27().routeDelivered=1;
  }else{
   routine.npcMet.mini=true;herbState50().deliveries=1;Object.assign(friendState143('mini'),{heard:[favouriteTopics143.mini],gifted:true});assert.ok(!available189(id));routine.npcMet.mona=true;
  }
  const open=()=>{assert.ok(available189(id),[id,routine.activeIsland,friendStars140(id),routine.days189?.[id]].join());showFriendTalk143(id,()=>true,close);$('invite189').click();assert.ok(dialogue15);};
  open();click(1);assert.ok(!dialogue15);assert.ok(routine.days189[id]==null);
  open();click(0);endDialogue15(false);resume();open();
  for(let j=0;j<3;j++)next();
  const branch=id==='jamie'?1:0;click(branch);endDialogue15(false);resume();open();
  assert.deepEqual(dialogue15.day190,{id,stage:branch+1});paint190();assert.ok(!$("day190").hidden);
  assert.equal(dialogue15.lines[0],days189[id].paths[branch][0]);
  for(let j=0;j<4;j++)next();
  paint190();assert.ok($("day190").hidden);resume();assert.ok(!available189(id));assert.equal(routine.days189[id],branch+3);
  journalRows116().find(r=>r[0]==='days189')[3]();
  assert.ok($('modalBody').innerHTML.includes(days189[id].paths[branch][3]));
  assert.ok(!$('modalBody').innerHTML.includes(days189[id].paths[1-branch][3]));close();
 }
 console.log('Both invitations, gates, decline, resume, journal passed');
})();
