(()=>{
 buildGrid();ready=true;load(fixture);close();applyIsland13('home');show('house');intro=null;
 for(const [id,name,land] of fish176){
  assert.ok(bookSpecies101('fish').find(s=>s.id===id));assert.ok(economy.records[id]);
  const p=Fishing66.profiles[id];assert.ok(Fishing66.roster(Collection48.habitats,land,{rod:p.rod,bait:p.bait==='any'?'none':p.bait}).some(x=>x[0]===id));
  assert.equal(Object.values(Collection48.habitats).filter(list=>list.some(x=>x[0]===id)).length,1);
  assert.ok(noteCreature48(id,22));assert.ok(foundSpecies16(id));
 }
 assert.ok(researchDue16().some(m=>m.id==='habitat-four-waters'));
 const prior=researchContact161;researchContact161=()=>true;routine.fieldNotes100=true;assert.ok(claimResearch16()>=95);assert.equal(claimResearch16(),0);researchContact161=prior;
 for(const k of supplyKeys)economy.stock[k]=0;
 routine.fridge={egg:2};economy.stock.bread=2;kitchenState38().pantry.oil=5;kitchenState38().pantry.carrot=2;
 const fresh={species:'haddock',size:32,caughtAt:new Date().toISOString()};
 bucket=[fresh,{...fresh,spoiled:true},{...fresh,forBruce174:true}];
 assert.ok(openCooking38());$('experiment118').click();assert.ok(cooking38.experiment118);
 const put=k=>{const el=kitchenIngredients38().find(e=>e.key===k);assert.ok(el,k);assert.ok(addIngredient38(el));};
 assert.equal(recipeHave40('fish:haddock'),1);
 put('egg');put('bread');$('book176').click();assert.ok($('back176'));$('back176').click();assert.equal(cooking38.pan.length,2);
 assert.ok(cookMeal38());assert.ok(!cookMeal38());assert.equal(economy.stock.eggRoll,1);assert.equal(economy.stock.bread,1);assert.equal(routine.fridge.egg,1);assert.ok(kitchenState38().known.includes('eggRoll'));
 function again(){close();assert.ok(openCooking38());cooking38.experiment118=true;}
 again();put('oil');put('fish:haddock');assert.ok(cookMeal38());assert.equal(bucket.length,2);assert.equal(economy.stock.sear_haddock,1);
 again();put('bread');put('carrot');assert.ok(cookingPlan38().recipe.mishap);assert.equal($('cookStart38').textContent,'Risk it');assert.ok(cookMeal38());assert.equal(economy.stock.scorch176,1);assert.ok(!kitchenState38().known.includes('scorch176'));assert.ok(!cooking38.discovery118);
 again();put('egg');put('oil');routine.fridge.egg=0;const before=kitchenState38().pantry.oil;assert.ok(!cookMeal38());assert.equal(kitchenState38().pantry.oil,before);
 for(const [id,name,cost]of dishes176){const items=Object.entries(cost).flatMap(([key,n])=>Array.from({length:n},()=>({key})));assert.equal(Kitchen38.match(items.reverse(),[]).id,id);assert.ok(foodIcon(id).includes('shore-table-v176'));}
 persist();load(JSON.parse(localStorage.getItem(KEY)));assert.ok(kitchenState38().known.includes('eggRoll'));assert.equal(economy.stock.eggRoll,1);assert.equal(economy.stock.sear_haddock,1);assert.equal(researchDue16().length,0);assert.ok(foundSpecies16('smelt'));
 console.log(dishes176.length+' combinations, cookbook, stock, failed experiment, four habitats, discovery and one-time reward passed.');
})()
