(()=>{
 buildGrid();ready=true;load(fixture);close();show('game');intro=null;opening45().pineOpen=true;
 Object.assign(project47(),{complete:true,jamieDelivered:true,benDelivered:true});
 const t=timber43();Object.assign(t,{donated:10,boards:5,orders:[]});
 openBoardOrders43();const old=$('consign43').onclick;$('surplus208').click();old();
 assert.equal(t.boards,2);assert.equal(t.orders.length,1);assert.equal(t.orders[0].count,3);assert.equal(t.orders[0].due,calendar().day+2);close();
 reedReady19=true;applyIsland13('reedhaven');reedState19().introDone=true;
 routine.npcMet||={};routine.npcMet.euan=true;artReady29=true;player29={portrait(){},draw(){},track(){return {}},sprite(){return {}}};show('photo19');
 assert.ok(openWaterway85());$('waterwayAccept85').click();
 for(const [i,w] of wood85.entries()){
  $('wood85-'+w.id).click();$('waterwayLift85').click();assert.equal(waterwayState85().cleared.length,i+1);
  if(!i){finishWaterway85();assert.ok(openWaterway85());}
 }
 $('waterwayTell85').click();assert.ok($('leaveReedHide125').click());assert.equal(screen,'game');
 Object.assign(player,spots.find(s=>s.id==='reedBridge125').dest);
 assert.ok(openReedBridge125());const mend=$('mendReedBridge125').onclick;mend();mend();assert.equal(t.boards,0);assert.ok(reedChapter125().repaired);
 Object.assign(player,spots.find(s=>s.id==='field19').dest);assert.ok(openReedHut125());$('finishReed125').click();
 assert.ok(reedChapter125().finished);assert.ok(needsLanding177());console.log('Extra boards, interrupted cleanup, boardwalk and field hut passed');
})();
