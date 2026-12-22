(()=>{
 buildGrid();ready=true;load(fixture);close();reedReady19=true;applyIsland13('reedhaven');show('game');intro=null;
 const visit=()=>{Object.assign(player,spots.find(s=>s.id==='panning75').dest);screen='game';assert.ok(openPan75());};
 visit();
 for(const id of Object.keys(riverFinds75)){
  assert.ok(scoopPan75());let a=panState75().active;a.find=id;panState75().garden209=1;
  const n=panState75().counts[id]||0;
  for(let j=0;j<10;j++)assert.ok(washPan75(10));
  for(let j=0;j<6;j++)tickInterface(.1);
  assert.ok(!panSession75.inspecting);tickInterface(.1);assert.ok(panSession75.inspecting);
  assert.equal($('modalTitle').textContent,riverFinds75[id].name);
  assert.equal(a.marker209,1);assert.ok($('modalBody').innerHTML.includes('Garden marker 1'));
  const old=$('panKeep75').onclick;
  close();load(JSON.parse(localStorage.getItem(KEY)));close();applyIsland13('reedhaven');visit();
  for(let j=0;j<10;j++)tickInterface(.1);
  assert.ok(!panSession75.inspecting);assert.ok(!old());assert.ok($('inspect311').onclick());
  const take=$('panKeep75').onclick;assert.ok(take());assert.ok(!take());assert.equal(panState75().counts[id],n+1);
  scoopPan75();panState75().active.find=id;for(let j=0;j<10;j++)washPan75(10);
  for(let j=0;j<8;j++)tickInterface(.1);
  assert.ok($('panReturn75').onclick());assert.equal(panState75().counts[id],n+1);assert.ok(!panState75().active);
 }
 console.log('All four river finds, delay, marker, stale click, reload, keep, double tap and return passed');
})();
