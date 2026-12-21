(()=>{
 buildGrid();ready=true;load(fixture);close();intro=null;applyIsland13('home');show('game');
 profile.islandName='Fern & Finch';opening45().houseSeen=true;opening45().pineOpen=true;
 routine.found191=[];routine.letters266={nell:{state:'reply',day:calendar().day}};
 assert.ok(!tinLead301());letter266('nell');assert.ok($('modalBody').innerHTML.includes('flash of blue'));close();
 assert.ok(sideQuests97().some(q=>q.id==='tin301'&&q.where.includes(profile.islandName)));
 show('beach');newBeachPatch();const tin=beachItems.find(i=>i.type==='tin239');assert.ok(tin);
 selectBeachTool('detector');detectorAt(tin.x,tin.y);assert.ok(tin.marked);
 selectBeachTool('spade');for(let i=0;i<20&&exposure(tin)<1;i++)strokeBeach(tin,null);
 assert.equal(exposure(tin),1);beachHeld={item:tin,x:438,y:671};releaseBeach(false);close();
 assert.ok(!sideQuests97().some(q=>q.id==='tin301'));persist();load(JSON.parse(localStorage.getItem(KEY)));close();assert.ok(routine.found191.includes('home'));
 show('fishing');opening45().pineOpen=true;rodStory73().catches=4;sessionCatches=[];bucket.length=0;
 const id='req-301';routine.post.requests=[{kind:'fish',status:'finding',id,deadline:nextCollection()+DAY}];
 function land(size){
  fishState='reeling';fishOn=fishSpecies.find(f=>f.id==='mackerel');catchSize89=()=>size;landFish();
  const btn=$('castAgain');assert.equal(btn.classList.contains('match239'),size===25);
  if(size===20)assert.ok($('catchHome170').textContent.includes('too small'));
  if(size===25)assert.ok($('catchHome170').textContent.includes('35 coins'));
  btn.click();
 }
 land(20);land(25);land(33);assert.equal(bucket.filter(activeHold240).length,1);
 assert.ok(!candidates268().some(e=>activeHold240(e.ref)));
 const old=notify,m=[];notify=x=>m.push(x);routine.collapseAt=absoluteMinute()+60;lateNotice301();lateNotice301();
 assert.equal(m.length,1);assert.ok(m[0].includes('mackerel'));notify=old;
 assert.ok(packRequest(id));assert.equal(routine.post.requests[0].parcel.size,25);
 console.log('Tin clue, detection, dig, save, size gates, single warning and packing passed');
})();
