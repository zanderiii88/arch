(()=>{
 buildGrid();ready=true;load(fixture);close();show('game');intro=null;
 pineReady13=reedReady19=true;applyIsland13('pinewatch');pineState13().patch=null;
 assert.ok(startForage13());assert.ok(validForestPatch13(forestPatch13));
 const patch=forestPatch13,n=routine.creatures.length;
 for(const item of patch.items.filter(i=>woodlandRects[i.type])){
  for(let j=0;j<10;j++)brushForest13(item.x,item.y,4);
  assert.ok(foundSpecies16(item.type));assert.ok(observe297(item));
  const leave=$('leave297').onclick;assert.ok(leave());assert.equal(routine.creatures.length,n);
 }
 const due=()=>researchDue16().find(m=>m.id==='habitat-pine-woods');
 assert.equal(due().coins,55);routine.npcMet||={};routine.npcMet.euan=true;woodlandHint297();assert.ok($('forestHint13').textContent.includes('55'));
 $('forestExit13').click();assert.ok(startForage13());assert.equal(forestPatch13,patch);
 $('forestExit13').click();applyIsland13('reedhaven');show('photo19');routine.fieldNotes100=true;routine.npcMet={euan:true};
 assert.ok(claimResearch16()>=55);assert.ok(!due());assert.equal(claimResearch16(),0);
 persist();load(JSON.parse(localStorage.getItem(KEY)));assert.ok(!due());
 close();show('game');routine.npcMet={nell:true,euan:true,jamie:true,ben:true,mini:true,mona:true};stuartFriend128().visits=3;
 for(const [id,key] of Object.entries(favouriteTopics143)){
  assert.ok(showFriendTalk143(id,()=>true,()=>{}));$('friendTopic143-'+key).click();
  assert.ok($('modalBody').innerHTML.includes(follow297[id][0]),id);$('nextTopic143').click();
  assert.ok($('modalBody').innerHTML.includes(follow297[id][1]),id);close();
 }
 for(const y of [488,540,600])assert.ok(!Dock26.floor(95,y));
 const path297=Dock26.route({x:1232,y:536},{x:0,y:590});
 assert.ok(path297.length>100&&path297.every(p=>Dock26.floor(p.x,p.y)));
 assert.ok(path297.at(-1).x<180);assert.ok(Dock26.floor(1040,506));
 console.log('Three sightings, no captured animals, single payment, reload, seven exchanges and pier route passed');
})();
