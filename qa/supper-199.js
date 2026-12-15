(()=>{
 buildGrid();ready=true;load({version:1,name:'Hannah',appearance:{hair:0,skin:0,outfit:0,style:0}});close();applyIsland13('home');show('house');intro=null;
 assert.equal(new Set(Object.values(dishes199).map(mealPic199)).size,20);
 assert.ok(openCooking38());$("book176").click();const body=$("modalBody").innerHTML;assert.ok(body.includes("Ingredients available"));assert.ok(body.indexOf("dish176-soup")<body.indexOf("dish176-mackerel"));close();
 const fresh=JSON.stringify(routine.fridge);
 for(const [id,name,cost] of specials199.slice(0,6)){
  close();assert.ok(openCooking38());$('experiment118').click();assert.ok(!kitchenState38().known.includes(id));
  for(const [key,n]of Object.entries(cost))for(let i=0;i<n;i++){
   const e=kitchenIngredients38().find(a=>a.key===key&&ingredientLeft38(a)>0);assert.ok(e,key+fresh);assert.ok(addIngredient38(e));
  }
  assert.equal(cookingPlan38().recipe.id,id);assert.ok(cookMeal38(),name);assert.equal(economy.stock[id],1);assert.ok(!cookMeal38());
 }
 persist();load(JSON.parse(localStorage.getItem(KEY)));
 for(const [id]of specials199.slice(0,6)){assert.ok(kitchenState38().known.includes(id));assert.equal(economy.stock[id],1);}
 console.log('Six discoveries from fresh stock retained after reload, no duplicate meals.');
})();
