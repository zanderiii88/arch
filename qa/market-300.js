(()=>{
 buildGrid();ready=true;load(fixture);close();intro=null;applyIsland13('home');show('dock');
 routine.npcMet||={};routine.npcMet.pip=true;
 const old=boatState;boatState=id=>id==='shop'?{active:true}:old(id);
 economy.coins=120;economy.stock={};showStore('shop');
 for(const [key,p] of [['banana300',4],['orange300',4],['fruit',3]]){
  const before=economy.coins;assert.equal(availableStock('shop').filter(i=>i.id===key).length,1);
  const click=$('buy-'+key).onclick;click();click();
  assert.equal(economy.coins,before-p);assert.equal(economy.stock[key],1);
 }
 close();persist();load(JSON.parse(localStorage.getItem(KEY)));close();intro=null;show('house');
 for(const key of ['banana300','orange300','fruit'])assert.equal(economy.stock[key],1);
 for(const id of ['bananaToast300','marketBowl300','sunrise300','appleToast'])assert.ok(kitchenState38().known.includes(id));
 assert.ok(openCooking38());cookbook176();const fill=$('fill300-marketBowl300').onclick;assert.ok(fill());assert.equal(cooking38.pan.length,3);assert.equal(economy.stock.orange300,1);assert.ok(!fill());assert.equal(cookingPlan38().recipe.id,'marketBowl300');cooking38.pan=[];renderCooking38();cooking38.recipe='eggyBread';
 for(const key of ['fruit','orange300','banana300'])assert.ok(addIngredient38(kitchenIngredients38().find(e=>e.key===key)));
 assert.equal(cookingPlan38().recipe.id,'marketBowl300');
 assert.ok(cookingPlan38().ok);
 console.log('Purchases, old controls, reload, recipes and free mixing passed');
})();
