(()=>{
 buildGrid();ready=true;load(fixture);close();intro=null;reedReady19=emberReady27=true;
 opening45().pineOpen=true;project47().complete=true;emberState27().routeDelivered=1;
 const cottage=()=>{applyIsland13('emberstone');show('cottage27');close();assert.ok(springCottage127());$('garden209').click();};
 cottage();$('gardenAct209').click();assert.ok(gardenTask209());
 for(let n=1;n<=2;n++){
  applyIsland13('reedhaven');show('game');close();Object.assign(player,spots.find(s=>s.id==='panning75').dest);
  assert.ok(openPan75());assert.ok(scoopPan75());for(let i=0;i<10;i++)assert.ok(washPan75(10));
  assert.equal(panState75().active.marker209,n);assert.ok(!washPan75(10));
  if(n===1){close();load(JSON.parse(localStorage.getItem(KEY)));close();applyIsland13('reedhaven');show('game');Object.assign(player,spots.find(s=>s.id==='panning75').dest);assert.ok(openPan75());assert.equal(panState75().active.marker209,1);}
  assert.ok(keepPan75(panState75().active,n===2));close();
 }
 const h=spots.find(s=>s.herb50==='marshleaf');Object.assign(player,{x:h.x,y:h.y});assert.ok(pickHerb50(h.key50));close();
 const coins=economy.coins,stock=herbState50().stock.marshleaf;
 cottage();const give=$('gardenAct209').onclick;assert.ok(give());assert.ok(!give());assert.equal(economy.coins,coins+16);assert.equal(herbState50().stock.marshleaf,stock-1);
 assert.ok(!springChapter127().supper);assert.ok(!gardenTask209());load(JSON.parse(localStorage.getItem(KEY)));assert.equal(panState75().garden209,4);
 console.log('Both markers, reload, return, keep, herb picking, single payout and independent supper passed.');
})();
