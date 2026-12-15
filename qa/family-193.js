(()=>{
 buildGrid();ready=true;load(fixture);close();applyIsland13('home');show('house');intro=null;
 assert.ok(!journalRows116().some(r=>r[0]==='family193'));
 const originalStock={...economy.stock};for(const k of supplyKeys)economy.stock[k]=0;
 routine.fridge={egg:2};economy.stock.bread=2;kitchenState38().pantry.carrot=2;
 function cook(key){
  assert.ok(openCooking38());cooking38.experiment118=true;
  for(const k of ['bread',key])assert.ok(addIngredient38(kitchenIngredients38().find(e=>e.key===k)));
  assert.ok(cookMeal38());close();
 }
 cook('carrot');assert.equal(routine.family193.length,0);cook('egg');assert.equal(routine.family193.join(),'pan');
 show('fishing');sessionCatches=[];leaveFishing();$('confirmLeave').click();assert.equal(routine.family193.length,1);
 show('fishing');sessionCatches=[{species:fishSpecies[0].id,size:19}];leaveFishing();$('stayFishing').click();assert.equal(routine.family193.length,1);
 leaveFishing();$('confirmLeave').click();assert.equal(routine.family193.join(),'pan,pier');
 function sunset(age,done){
  sunset74={age,slot:KEY,owner94:routine,state:quietState74()};
  assert.ok(validSunset94());assert.equal(quietWords74()[1],family193.sea[1]);finishSunset74(done);
 }
 sunset(5,false);assert.equal(routine.family193.length,2);sunset(25,true);
 assert.equal(routine.family193.length,3);assert.equal(remember193('pan'),false);
 persist();load(JSON.parse(localStorage.getItem(KEY)));assert.equal(routine.family193.length,3);
 const read=()=>{journalRows116().find(r=>r[0]==='family193')[3]();return $('modalBody').innerHTML;};
 routine.shrineSeen=false;assert.ok(!read().includes('spoon tap twice'));routine.shrineSeen=true;assert.ok(read().includes('spoon tap twice'));
 for(const [id,[title]] of Object.entries(family193))assert.equal(read().includes(title),routine.family193.includes(id));
 console.log('Meals, failed recipe, fishing recap, skip, sunset, reload and shrine reveal passed');
})();
