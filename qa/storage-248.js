(()=>{
 buildGrid();ready=true;load(fixture);close();applyIsland13('home');show('game');intro=null;
 Object.assign(economy.stock,{bread:2,water:2,fruit:1});
 routine.fridge.bread=0;routine.fridge.water=0;
 const showStorage=()=>{
  openInventory('fridge');
  const entries=['pack','fridge'].flatMap(inventoryEntries);
  return batch91={mode:'fridge',owner:routine,slot:KEY,screen,serial:modalSerial65,entries,selected:new Set(),active:false};
 };
 const select=(s,source,key)=>selectBatch91(s.entries.findIndex(e=>e.source===source&&e.key===key),s);
 const a=showStorage();assert.ok(select(a,'pack','bread'));assert.ok(select(a,'pack','water'));
 assert.ok(moveBatch91('fridge',a));assert.equal(routine.fridge.bread,2);assert.equal(routine.fridge.water,2);
 assert.ok(!moveBatch91('fridge',a));
 const b=showStorage();assert.ok(select(b,'fridge','water'));assert.ok(!select(b,'pack','fruit'));
 assert.ok(moveBatch91('pack',b));assert.equal(economy.stock.water,2);
 persist();load(JSON.parse(localStorage.getItem(KEY)));assert.equal(routine.fridge.bread,2);assert.equal(economy.stock.water,2);
 console.log('Stack moves, stale actions, mixed sources, return and reload passed.');
})();
