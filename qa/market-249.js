(()=>{
 buildGrid();ready=true;load({version:1,name:'Hannah',appearance:{hair:0,skin:0,outfit:0,style:0}});close();intro=null;applyIsland13('home');show('game');
 economy.coins=8;
 const item={id:'bread',price:12};
 assert.ok(purchaseNote249(item,false,true).includes('4 more coins'));
 assert.equal(purchaseNote249(item,true,false),'');
 economy.stock.bread=PACK_STACK;
 assert.ok(purchaseNote249(item,false,false).includes('Stack limit'));
 economy.stock.bread=0;
 assert.ok(purchaseNote249(item,false,false).includes('Make room'));
 show('house');routine.fridge.egg=3;kitchenState38().pantry.oil=4;assert.ok(openCooking38());
 for(const key of ['egg','oil'])addIngredient38(kitchenIngredients38().find(e=>e.key===key));
 assert.ok(cookingPlan38().ok);
 console.log('Shop hints and egg cooking plan passed');
})();
