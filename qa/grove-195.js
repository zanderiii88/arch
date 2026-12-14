(()=>{
 buildGrid();ready=true;load(fixture);close();show('woods');intro=null;routine.activeIsland='home';
 Object.assign(sceneActor15,localTargets15().find(t=>t.id==='shrine').approach);
 stormState72().cleared=[];project47().complete=false;reedChapter125().finished=false;springChapter127().restored=false;
 assert.ok(!groveState195().bloom);assert.equal(markerLabel18('shrine'),'Rest by the stream');
 openMemorial14();assert.ok(dialogue15.lines.join().includes('Hello, you two'));endDialogue15(false);
 assert.ok(openRuneShrine76());assert.ok(!$('modalBody').innerHTML.includes('socket76'));assert.ok(!$('modalBody').innerHTML.includes('visitorMemory80'));close();
 for(const [key,doIt] of [['flowers',()=>stormState72().cleared.push(0,2)],['bench',()=>project47().complete=true],['bird',()=>reedChapter125().finished=true],['water',()=>springChapter127().restored=true]]){
  assert.ok(!groveState195()[key]);doIt();assert.ok(groveState195()[key]);assert.ok(!groveState195().bloom);
 }
 assert.ok(groveState195(true).bloom);assert.ok(!homecomingEnded163());
 assert.ok(leaveLocal15());assert.equal(screen,'game');
 console.log('Quiet first visit, bench, paths, woodland milestones and end gate passed');
})();
