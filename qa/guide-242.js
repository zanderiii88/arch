(()=>{
 buildGrid();ready=true;load(fixture);close();applyIsland13('home');show('game');intro=null;
 profile.islandName='Fern & Finch';
 const body=()=>$('modalBody').innerHTML;
 assert.ok(range242(['home']).includes('Fern &amp; Finch'));
 assert.ok(!range242(['home','pinewatch']).includes('Pinewatch'));
 routine.lands198=[...isles182];
 for(const {id} of researchSpecies16()){
  const keys=places182(id);
  assert.ok(keys.length,id);
  if(fishSpecies.some(s=>s.id===id))assert.deepEqual(keys,isles182.filter(k=>Collection48.habitats[k].some(([key])=>key===id)));
  openSpecies48(id);
  assert.ok(body().includes(range242(keys)),id);
  assert.ok(!/camera|Slide stones|rod required|daylight|tap the animal|fish-requirement66/i.test(body()),id);
  close();
 }
 routine.fieldNotes100=true;
 assert.ok(openBook101('herbs'));
 $('bookEntry101-catnip').click();assert.ok(body().includes('Emberstone'));assert.ok(!body().includes('Catnip'));
 $('herbBack242').click();assert.equal(bookView101.section,'herbs');close();
 routine.beachRecords.star239=2;emberState27().minerals.quartz=1;
 openFieldJournal13();$('journal77-finds242').click();assert.ok(body().includes('Sand dollar')&&body().includes('Quartz'));$('findsBack242').click();
 console.log('Island ranges, custom names, hidden destinations, herb return and little finds passed.');
})();
