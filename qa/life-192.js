(()=>{
 buildGrid();ready=true;load(fixture);close();applyIsland13('home');show('game');intro=null;
 const sky={hour:12,rain:0,wind:1},state=id=>changes192(id,sky).join();
 const geom=()=>JSON.stringify([objects,trails,spots,Array.from(grid)]),before=geom();
 opening45().houseSeen=true;opening45().pineOpen=false;stormState72().cleared=[0];
 assert.equal(state('home'),'false,false');stormState72().cleared.push(2);
 assert.equal(state('home'),'true,false');opening45().pineOpen=true;
 assert.equal(state('home'),'true,true');sky.rain=1;assert.equal(state('home'),'true,false');
 sky.rain=0;sky.hour=18;assert.equal(state('home'),'true,false');sky.hour=12;
 project47().complete=true;assert.equal(state('pinewatch'),'true,false');
 Object.assign(pine46(),{jamieMet:true,benMet:true,chopLearned:true,sawLearned:true});
 reedChapter125().repaired=true;routine.npcMet.euan=true;reedState19().introDone=true;waterwayState85().claimed=true;
 springChapter127().restored=true;herbState50().deliveries=1;routine.npcMet.mini=true;
 assert.equal(state('emberstone'),'true,false');routine.npcMet.mona=true;
 for(const id of ['home','pinewatch','reedhaven','emberstone']){
  assert.equal(state(id),'true,true',id);const paint=t=>{const calls=[];life192({save(){},restore(){},fillRect(...a){calls.push(a)}},id,changes192(id,sky),t,sky);return JSON.stringify(calls)};
  assert.ok(paint(0).length>50);if(['home','emberstone'].includes(id))assert.notEqual(paint(0),paint(.35));
 }
 drawGroundMarkers(1);assert.equal(geom(),before);
 persist();load(JSON.parse(localStorage.getItem(KEY)));assert.equal(state('home'),'true,true');
 console.log('Four island changes, weather, time, motion, home reload and geometry passed');
})();
