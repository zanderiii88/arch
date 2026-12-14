(()=>{
 buildGrid();ready=true;load(fixture);close();applyIsland13('home');show('game');intro=null;
 Object.assign(layout,{w:360,h:540,x:0,y:0});walking=false;target=null;path=[];
 const cal=calendar;let minute=555;calendar=()=>({...cal(),minute,day:0});
 for(const s of researchSpecies16())assert.ok(facts180[s.id],s.id);
 for(const [id,[name,land]] of Object.entries(watch180)){
  routine.activeIsland=land;refresh180();assert.equal(visitor180()?.id,id);
  const tap=watchBtn180.onclick;
  assert.ok(!foundSpecies16(id));walking=true;assert.equal(tap(),false);walking=false;
  minute=1300;assert.equal(tap(),false);minute=555;
  routine.activeIsland=land==='home'?'pinewatch':'home';assert.equal(tap(),false);routine.activeIsland=land;
  assert.ok(tap());assert.ok(foundSpecies16(id));$('backCollection48').click();assert.ok(freeMap99());
 }
 calendar=cal;routine.activeIsland='home';routine.fieldNotes100=true;
 researchContact161=()=>true;assert.ok(researchDue16().some(m=>m.id==='habitat-shore180'));assert.ok(claimResearch16()>=75);assert.equal(claimResearch16(),0);
 persist();load(JSON.parse(localStorage.getItem(KEY)));
 for(const id of Object.keys(watch180))assert.ok(foundSpecies16(id));
 assert.ok(openBook101('animals'));$('bookEntry101-seal180').click();assert.ok($('backCollection48'));$('backCollection48').click();assert.ok($('bookEntry101-seal180'));
 console.log(researchSpecies16().length,'species, all islands, stale taps, return to journal, one-time payout and reload passed.');
})();
