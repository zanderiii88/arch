(()=>{
 buildGrid();ready=true;load(fixture);close();applyIsland13('home');show('house');intro=null;
 const seen=()=>routine.family193?.includes('song');
 beginDecor65();chooseFurniture65('bed');previewFurniture65(256,552);assert.ok(!placeHome58()&&!seen());cancelHomeEdit58();
 function move(){
  chooseFurniture65('bed');const b=homeObject58('bed');
  for(let y=312;y<=552;y+=24)for(let x=112;x<=400;x+=24){
   if(x===b.x&&y===b.y)continue;
   previewFurniture65(x,y);if(homeEdit58.valid)return placeHome58();
  }
 }
 assert.ok(move()&&seen());assert.ok(undoMove256());$('doneDecor65').click();
 assert.ok($('modalBody').innerHTML.includes('For my girl'));assert.ok(!/photograph|<img/.test($('modalBody').innerHTML));$('turn318').click();assert.ok($('modalBody').innerHTML.includes('Tuesday'));$('keep318').click();
 load(JSON.parse(localStorage.getItem(KEY)));close();show('house');assert.ok(seen());
 journalRows116().find(r=>r[0]==='family193')[3]();assert.ok($('modalBody').innerHTML.includes('Grandad’s guitar'));assert.ok(!$('modalBody').innerHTML.includes('<img'));close();
 beginDecor65();assert.ok(move());$('houseDecor').click();assert.ok($('modal').classList.contains('hidden'));assert.equal(routine.family193.filter(x=>x==='song').length,1);
 console.log('Passed');
})();
