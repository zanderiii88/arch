(()=>{
 buildGrid();ready=true;load(fixture);close();show('game');intro=null;
 const find=type=>({type,foundAt:new Date().toISOString()});
 routine.beachBucket=['doubloon','shell','doubloon','shell','doubloon','key','key'].map(find);routine.chest.beach=[];
 const list=(source='pack')=>inventoryEntries(source).filter(e=>e.kind==='find'),first=()=>list()[0];
 openInventory('bag');const html=$('inventory-catches').innerHTML;assert.equal((html.match(/Pirate doubloon/g)||[]).length,1);assert.match(html,/<b>×3<\/b>/);close();
 assert.deepEqual(list().map(e=>e.count).join(','),'3,2,1,1');
 assert.ok(!binEntry72(first(),3));assert.equal(candidates268().filter(e=>e.key==='shell').length,2);
 const old=first();assert.ok(inventoryMove(old,'chest'));assert.ok(!inventoryMove(old,'chest',true));
 assert.equal(list().find(e=>e.key==='doubloon').count,2);assert.ok(inventoryMove(list().find(e=>e.key==='doubloon'),'chest',true));assert.equal(list('chest')[0].count,3);
 assert.ok(binEntry72(first(),2));assert.equal(first().key,'key');
 assert.ok(inventoryMove(list('chest')[0],'pack'));persist();load(JSON.parse(localStorage.getItem(KEY)));close();
 assert.equal(countDoubloons43(),3);assert.equal(list('chest')[0].count,2);
 show('dock');const original=boatState;boatState=id=>id==='trader'?{active:true}:original(id);project47().briefed=true;
 assert.ok(swapWheel47());assert.equal(countDoubloons43(),0);assert.ok(!swapWheel47());
 console.log('Stack split, merge, discard, sales, reload, protected items, stale move and wheel passed');
})();
