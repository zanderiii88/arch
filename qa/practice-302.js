(()=>{
 buildGrid();ready=artReady29=true;player29=new Proxy({}, {get:(_,k)=>k==='track'?()=>({}):()=>{}});brothers29=player29;pineReady13=reedReady19=emberReady27=true;
 const save=window.localStorage,original=KEY;
 save.setItem(original,'untouched');
 const screens=['fishing','game','beach','beach','pools','beach','pots25','pots25','house','house','coop39','forage','pineyard42','pineyard42','game','photo19','photo19','minerals27','pools','dock','game','game'];
 for(const [i,[id]] of games302.entries()){
  close();profile=null;practice302=false;KEY=original;show('menu');$('games302').click();
  const run=$('try302-'+id).onclick;
  try{
   assert.ok(run());assert.equal(screen,screens[i]);persist();assert.equal(save.getItem(original),'untouched');assert.ok(!save.getItem(KEY));
   assert.ok(!run());
   if(id==='rod')assert.ok(placePiece88(0));
   if(id==='photo')assert.ok(photoSession19);
   if(id==='river')assert.ok(scoopPan75());
   if(id==='saw')assert.ok(sawStroke43());
   if(id==='axe')assert.ok($('modalBody').innerHTML.includes('Tree43'));
   if(id==='clean')assert.ok(remaining170('beach'));
   if(id==='metal')assert.equal(beachTool,'detector');
   if(id==='cook')assert.ok(addIngredient38(kitchenIngredients38().find(e=>e.key==='egg')));
   if(id==='pots'||id==='haul'){for(let i=0;i<28;i++)updatePots25(.1);if(id==='haul')assert.ok(beginHaul25());}
   console.log(id,'OK');
  }catch(e){console.error(id,e.message.slice(0,85));process.exitCode=1;}
 }
})();
