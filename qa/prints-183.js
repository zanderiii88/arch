(()=>{
 buildGrid();ready=true;load(fixture);close();applyIsland13('home');show('game');intro=null;
 Object.assign(reedState19(),{camera:true,introDone:true});economy.coins=80;
 function shoot(t){
  close();show('photo19');photoSession19={field:{island:'home',owner:routine,slot:KEY},age:t,still:t,lastShot:-10,aim:{x:336,y:665}};
  assert.ok(takePhoto19());close();photoSession19=null;show('game');
 }
 shoot(1.5);openPhotoAlbum19();const stale=$('frame183').onclick;$('frame183').click();stale();assert.equal(economy.coins,72);
 shoot(3.5);assert.equal(reedState19().photos.puffin.quality,2);assert.equal(studio183().copies['own:puffin'].quality,1);
 openPhotoAlbum19();$('job183').click();assert.equal(studio183().task.id,'puffin');assert.ok(!studio183().task.ready);
 shoot(1.5);assert.ok(studio183().task.ready);assert.equal(reedState19().photos.puffin.quality,2);
 const reload=()=>{close();persist();load(JSON.parse(localStorage.getItem(KEY)));close();show('house');};
 reload();assert.equal(studio183().copies['own:puffin'].quality,1);
 moreHome65.onclick();$('home65-photos').click();const pay=$('job183').onclick;pay();pay();assert.equal(economy.coins,102);assert.ok(!offer183());
 $('frame183').click();assert.equal(economy.coins,102);assert.equal(studio183().copies['own:puffin'].quality,2);
 $('hang183').click();assert.ok(routine.decor.photoprint);stopDecor65();
 reload();assert.ok(routine.decor.photoprint);assert.equal(studio183().selected,'own:puffin');assert.ok(!offer183());
 const g=$('shot183')||document.createElement('canvas');drawHomeObject58(g.getContext('2d'),homeObject58('photoprint'));
 openPhotoAlbum19(true);economy.coins=0;$('frame183').click();assert.equal(studio183().selected,'own:puffin');assert.equal(economy.coins,0);
 console.log('Print freeze, retake, fresh request, one payment, wall placement, insufficient funds and reload passed');
})();
