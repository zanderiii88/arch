(()=>{
 buildGrid();ready=true;load(fixture);close();applyIsland13('home');show('game');intro=null;
 const ids=researchSpecies16().map(s=>s.id),all=new Set();
 assert.ok(openBook101());assert.equal(bookView101.land,'home');
 assert.ok(!browse182('home').includes('pinewatch'));assert.equal(knownLands198().length,1);
 close();pineReady13=reedReady19=emberReady27=true;for(const k of ['pinewatch','reedhaven','emberstone','home'])applyIsland13(k);
 persist();load(JSON.parse(localStorage.getItem(KEY)));show('game');close();assert.ok(openBook101());
 const stale=$('next182').onclick;
 for(const land of isles182){
  assert.equal(bookView101.land,land);
  const items=ids.filter(id=>places182(id).includes(land));
  assert.ok(items.length);
  for(const id of items){assert.ok($('bookEntry101-'+id),id);all.add(id);}
  const control=$('bookEntry101-'+items[0]);control.click();$('backCollection48').click();
  assert.equal(bookView101.land,land);
  $('next182').click();
 }
 assert.equal(all.size,46);assert.equal(bookView101.land,'home');
 $('prev182').click();assert.equal(bookView101.land,'emberstone');assert.equal(stale(),false);
 $('isle182').onchange({target:{value:'pinewatch'}});assert.equal(bookView101.land,'pinewatch');
 $('bookTab101-fish').click();$('bookTab101-islands').click();assert.equal(bookView101.land,'pinewatch');
 const prior=bookView101;close();assert.ok(!bookLive101(prior));
 for(const id of ids)research16().seen[id]=true;
 assert.ok(openBook101());assert.ok($('modalBody').innerHTML.includes('Page complete!'));assert.ok($('modalBody').innerHTML.includes('46/46'));
 console.log('46 species across 4 maps, fact returns, tabs, stale actions and completion passed.');
})();
