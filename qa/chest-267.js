(()=>{
 buildGrid();ready=true;artReady29=true;player29=new Proxy({}, {get:(_,k)=>k==="track"?()=>({}):()=>{}});brothers29=player29;load(fixture);close();applyIsland13('home');show('house');intro=null;
 routine.fridge={egg:2};kitchenState38().pantry.oil=3;assert.ok(openCooking38());
 const put=k=>assert.ok(addIngredient38(kitchenIngredients38().find(e=>e.key===k)));
 put('egg');$('book176').click();
 const stale=$('resetPan256').onclick;
 $('filter256').click();assert.ok($('modalBody').innerHTML.includes('Show all recipes'));assert.ok(!$('modalBody').innerHTML.includes('missing176'));assert.ok(!stale());
 console.log(JSON.stringify({k:'book',cls:$('modal').className,title:$('modalTitle').textContent,eyebrow:$('modalKicker').textContent,body:$('modalBody').innerHTML}));
 $('back176').click();assert.equal(cooking38.pan.length,1);
 $('book176').click();$('resetPan256').click();assert.equal(cooking38.pan.length,0);assert.equal(routine.fridge.egg,2);assert.ok(!stale());
 close();assert.ok(beginDecor65());const before=homeObject58('chest');assert.ok(chooseFurniture65('chest'));
 previewFurniture65(256,552);assert.ok(!homeEdit58.valid);assert.ok($('houseHint').textContent.includes('doorway'));assert.ok(!placeHome58());assert.ok(!routine.family193.includes('marks'));
 let found=false;for(let y=288;!found&&y<552;y+=24)for(let x=112;x<405;x+=24){previewFurniture65(x,y);if(homeEdit58.valid){found=true;break;}}
 assert.ok(found);assert.ok(placeHome58());assert.ok(!$('undo256').hidden);assert.ok(undoMove256());assert.ok(routine.family193.includes('marks'));assert.ok(!undoMove256());assert.equal(homeObject58('chest').x,before.x);assert.equal(homeObject58('chest').y,before.y);
 chooseFurniture65('chest');rotateHome59();cancelHomeEdit58();assert.equal(homeObject58('chest').facing,before.facing);stopDecor65();
 console.log('Recipe filter, pan reset, stale controls, doorway, move, undo and rotate cancel passed');
})();
