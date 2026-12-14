(()=>{
 buildGrid();ready=true;load(fixture);close();applyIsland13('home');show('game');intro=null;
 Object.assign(layout,{w:360,h:540,x:0,y:0});walking=false;target=null;path=[];
 const cal=calendar;let minute=480;calendar=()=>({...cal(),minute,day:0});
 const bag=packUsed(),n=routine.creatures.length;
 for(const [id,[name,land,x,y]] of Object.entries(meadow181)){
  routine.activeIsland=land;player.x=265;player.y=590;
  for(const [ax,ay] of Object.values(activityPlaces99[land]))assert.ok(Math.hypot(ax-x,ay-y)>74,id);
  minute=dusk181.has(id)?1140:1125;
  refresh180();assert.equal(landVisitor181()?.id,id);
  const tap=landBtn181.onclick;
  assert.ok(!foundSpecies16(id));walking=true;assert.equal(tap(),false);walking=false;
  minute=dusk181.has(id)?480:1140;assert.equal(tap(),false);
  minute=dusk181.has(id)?105:480;assert.ok(tap());assert.ok(foundSpecies16(id));$('backCollection48').click();
  player.x=x;player.y=y;assert.equal(landVisitor181(),null);
 }
 assert.equal(packUsed(),bag);assert.equal(routine.creatures.length,n);
 calendar=cal;routine.activeIsland='home';routine.fieldNotes100=true;researchContact161=()=>true;
 assert.equal(researchDue16().filter(m=>m.id.endsWith('181')).length,2);
 assert.ok(claimResearch16()>=155);assert.equal(claimResearch16(),0);
 persist();load(JSON.parse(localStorage.getItem(KEY)));
 for(const id of Object.keys(meadow181))assert.ok(foundSpecies16(id));
 assert.equal(researchDue16().length,0);console.log('Eight visitors, time boundaries, location spacing, inventory, rewards and save passed');
})();
