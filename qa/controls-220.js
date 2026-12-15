(()=>{
 buildGrid();ready=true;load(fixture);close();applyIsland13('home');show('house');intro=null;
 const costs=document.createElement('div'),query=document.querySelector;
 let buttons=[];costs.append=b=>buttons.push(b);
 document.querySelector=k=>k==='.recipe-cost38'?costs:query(k);
 routine.fridge.egg=3;kitchenState38().pantry.oil=4;assert.ok(openCooking38());
 const egg=buttons.find(b=>/egg/i.test(b.getAttribute('aria-label')));
 assert.ok(egg);buttons=[];assert.ok(egg.click());assert.ok(!egg.onclick());
 assert.equal(cooking38.pan.length,1);assert.equal(routine.fridge.egg,3);
 assert.ok(buttons.some(b=>b.disabled&&b.innerHTML.includes('✓')));
 close();document.querySelector=query;
 opening45().pineOpen=true;project47().complete=true;reedReady19=true;applyIsland13('reedhaven');show('game');
 Object.assign(player,spots.find(s=>s.id==='panning75').dest);
 assert.ok(openPan75());assert.ok(scoopPan75());
 const c=$('panCanvas75'),e=x=>({clientX:x*400/512,clientY:320,pointerId:1,preventDefault(){}});
 c.onpointerdown(e(100));c.onpointermove(e(390));assert.equal(panState75().active.progress,10);
 c.onpointercancel(e(390));c.onpointermove(e(100));assert.equal(panState75().active.progress,10);
 c.onpointerdown(e(380));c.onpointermove(e(500));c.onpointermove(e(110));assert.equal(panState75().active.progress,10);
 c.onpointermove(e(200));assert.equal(panState75().active.progress,20);
 audioPrefs.music=false;close();pineReady13=true;applyIsland13('pinewatch');show('game');
 Object.assign(pine46(),{jamieMet:true,benMet:true,chopLearned:true,sawLearned:true});
 Object.assign(timber43(),{guide:true,credit:2,progress:0});
 openYard42();finishSceneTravel90();
 for(const height of [180,320]){
  assert.ok(openSaw43());const saw=$('sawHandle44'),prev=timber43().progress,y=handleY44();
  saw.getBoundingClientRect=()=>({width:120,height,left:0,top:0});
  const touch=v=>({pointerId:4,clientX:38,clientY:v*height/320,preventDefault(){}});
  assert.ok(saw.onpointerdown(touch(y)));saw.onpointermove(touch(y-70));assert.equal(timber43().progress,prev+10);
  saw.onpointercancel(touch(y-70));saw.onpointermove(touch(y));assert.equal(timber43().progress,prev+10);close();
 }
 console.log('Two handle sizes, cancelled stroke and reopening the loaded log passed');
 console.log('Recipe button, stale tap, stock, fast pan swipe, cancellation and re-entry passed');
})();
