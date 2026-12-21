(()=>{
 buildGrid();ready=true;load(fixture);close();show('game');intro=null;
 pineReady13=reedReady19=emberReady27=true;
 const travel=id=>{close();applyIsland13(id);show('game');path=[];walking=false;target=null;layout.w=360;player.x=30;player.y=450;};
 const at=m=>{economy.time=DAY*2+m-480;};
 for(const island of ['home','pinewatch','reedhaven','emberstone']){
  travel(island);layout.h=540;at(540);refreshFieldTap126();
  const shore=visitor180(),land=landVisitor181();assert.ok(shore&&land,island);
  const buttons=[watchBtn180,landBtn181],old=landBtn181.onclick;
  for(const stage of ['target','path','walking','near','stop']){
   target=stage==='target'?{id:'home'}:null;path=stage==='path'?[{x:100,y:200}]:[];walking=stage==='walking'||stage==='near';
   if(stage==='near')Object.assign(player,{x:land.x,y:land.y});
   clock+=.35;refreshFieldTap126();
   assert.equal(landVisitor181().id,land.id);assert.equal(visitor180().id,shore.id);
   for(const b of buttons){assert.ok(!b.classList.contains('hidden'));assert.equal(b.disabled,stage!=='stop');assert.ok(b.innerHTML.includes('svg'));}
   if(stage!=='stop')assert.equal(old(),false);
  }
  assert.ok(landBtn181.onclick());close();
  at(1200);walking=true;refresh180();assert.notEqual(landVisitor181().id,land.id);
  at(1230);refresh180();assert.ok(watchBtn180.classList.contains('hidden'));walking=false;
 }
 console.log('Four islands: destination, path, walk, proximity, stop, observation and night rotation passed');
})();
