(()=>{
 buildGrid();ready=true;load(fixture);close();show('game');intro=null;
 pineReady13=reedReady19=emberReady27=true;
 opening45().pineOpen=true;
 Object.assign(project47(),{complete:true,jamieDelivered:true,benDelivered:true});
 Object.assign(timber43(),{boards:0,donated:10});
 reedState19().introDone=true;
 Object.assign(reedChapter125(),{finished:true,repaired:true});
 waterwayState85().claimed=true;
 emberState27().routeDelivered=1;
 const hut=()=>{close();applyIsland13('reedhaven');show('game');Object.assign(player,spots.find(s=>s.id==='field19').dest);assert.ok(openReedHut125())};
 const cottage=()=>{close();applyIsland13('emberstone');show('cottage27');assert.ok(springCottage127())};
 const take=n=>{assert.equal(birdStep231(),n);$('bird231').click();const act=$('take231').onclick;act();act();assert.equal(birdStep231(),n+1)};
 const task=()=>sideQuests97().find(q=>q.id==='birds231');
 hut();assert.ok(!task());take(0);assert.match(task().next,/Orders/);
 applyIsland13('pinewatch');show('pineyard42');yard42={};openBoardOrders43();take(1);assert.equal(timber43().boards,0);yard42=null;
 hut();take(2);
 springChapter127().restored=false;cottage();assert.ok(!$('modalBody').innerHTML.includes('bird231'));close();
 Object.assign(springChapter127(),{started:true,traced:true,cleared:[...channelStones127],restored:true,supper:true});
 panState75().garden209=4;persist();const saved=localStorage.getItem(KEY);
 for(const [btn,n] of [['left231',4],['right231',5]]){
  close();load(JSON.parse(saved));assert.equal(birdStep231(),3);cottage();$('bird231').click();$(btn).click();assert.equal(birdStep231(),n);endDialogue15(false);
  load(JSON.parse(localStorage.getItem(KEY)));assert.equal(birdStep231(),n);assert.ok(!task());assert.ok(journalRows116().some(row=>row[0]==='birds231'));
 }
 console.log('Offcut, spring gate, both flower beds and saved journal passed');
})();
