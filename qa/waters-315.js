(()=>{
 buildGrid();ready=true;load(fixture);close();show('game');intro=null;opening45().pineOpen=true;rodStory73().catches=4;
 pineReady13=reedReady19=emberReady27=true;layout.w=360;layout.h=540;
 const all=Collection48.habitats;
 for(const k of isles182){
  applyIsland13(k);show('game');
  const roster=all[k].map(([id])=>id);
  const local=roster.filter(id=>places182(id).length===1);
  assert.ok(local.length>=3,k);assert.ok(roster.length>local.length);
  const kit={rod:2,bait:'bait'};
  const id=Object.keys(coast315).find(id=>coast315[id][1]===k);
  assert.ok(Fishing66.roster(all,k,kit).some(a=>a[0]===id));
  assert.ok(Array.from({length:1000},(_,i)=>Fishing66.choose(all,k,kit,()=>i/1000)).includes(id));
  assert.ok(!isles182.some(l=>l!==k&&all[l].some(a=>a[0]===id)));
  assert.ok(fishPixels315(id).every(([x,y,n])=>x>=0&&x+n<=96&&y>=0&&y<80));
  const fish=fishSpecies.find(f=>f.id===id);
  assert.ok(bookIcon101(fish,true).includes('path'));assert.ok(tile280(id));
  const c={species:id,size:fish.min,caughtAt:new Date().toISOString()};
  assert.ok(validCatch(c));show('fishing');fishState='reeling';fishOn=fish;
  const before=economy.records[id].count;landFish();assert.equal(economy.records[id].count,before+1);
  assert.equal(bucket.at(-1).species,id);assert.ok($('modalBody').innerHTML.includes(fish.name));
  close();show('game');
  const visits=new Set();
  for(let m=510;m<1180;m+=15){economy.time=m-480;const a=visitor180();if(a){visits.add(a.id);assert.ok(places182(a.id).includes(k));}}
  for(const a of Object.keys(watch180))if(places182(a).includes(k))assert.ok(visits.has(a),k+' '+a);
  console.log(k,local.length,'local fish',visits.size,'shore visitors');
 }
 persist();load(JSON.parse(localStorage.getItem(KEY)));close();show('game');
 for(const id of Object.keys(coast315)){assert.ok(bucket.some(f=>f.species===id));assert.ok(foundSpecies16(id));}
 applyIsland13('reedhaven');show('photo19');routine.npcMet={euan:true};routine.fieldNotes100=true;
 assert.equal(researchDue16().find(m=>m.id==='habitat-local315').coins,80);
 assert.ok(claimResearch16()>=80);assert.equal(claimResearch16(),0);
 persist();load(JSON.parse(localStorage.getItem(KEY)));show('game');close();assert.ok(research16().paid.includes('habitat-local315'));
 stuartIslandArt130.ready15=true;assert.ok(openStuartIsland130(true));
 clock=2;for(const a of sightings315(clock)){assert.ok(observeCove315(a.x,a.y));close();}
 assert.equal(seenCove315().length,3);assert.equal(routine.coveLife315.length,0);
 stuartOuting130.tour=false;
 for(const a of sightings315(clock)){assert.ok(observeCove315(a.x,a.y));close();}
 persist();load(JSON.parse(localStorage.getItem(KEY)));close();show('game');
 assert.equal(seenCove315().length,3);journalRows116().find(r=>r[0]==='coveLife315')[3]();
 assert.ok($('modalBody').innerHTML.includes('Harbour porpoise'));
 console.log('Island ranges, fishing pools, records, cove tour isolation and persistent sightings passed');
})();
