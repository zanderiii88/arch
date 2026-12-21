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
   if(id==='rod'){for(let j=0;j<3;j++)assert.ok(placePiece88(j));assert.ok(finishRod88());assert.ok(ownRod73());keyScene101=null;}
   if(id==='photo')assert.ok(photoSession19);
   if(id==='river'){assert.ok(scoopPan75());for(let j=0;j<10;j++)assert.ok(washPan75(10));const b=panState75().active;assert.ok(keepPan75(b));assert.ok(!keepPan75(b));}
   if(id==='saw'){const s=timber43(),n=s.boards;for(let j=0;j<24&&s.credit;j++)assert.ok(sawStroke43());assert.equal(s.boards,n+2);}
   if(id==='axe')assert.ok($('modalBody').innerHTML.includes('Tree43'));
   if(id==='clean')assert.ok(remaining170('beach'));
   if(id==='metal')assert.equal(beachTool,'detector');
   if(id==='cook'){
    cookbook176();assert.ok($('fill300-marketBowl300').onclick());
    assert.ok(cookMeal38());assert.equal(economy.stock.marketBowl300,1);assert.ok(!cookMeal38());
   }
   if(id==='pots'||id==='haul'){for(let i=0;i<28;i++)updatePots25(.1);if(id==='haul')assert.ok(beginHaul25());}
   console.log(id,'OK');
  }catch(e){console.error(id,e.message.slice(0,85));process.exitCode=1;}
 }
})();
