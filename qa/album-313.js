(()=>{
 buildGrid();ready=true;load(fixture);close();applyIsland13('home');show('house');intro=null;
 const s=reedState19();s.introDone=true;
 economy.coins=120;
 s.photos={heron:{...cataloguePhoto19('heron'),quality:2,day:1}};
 routine.fieldPhotos126={};
 const base=albumItems183()[0];assert.ok(mount183(base));assert.ok(toggleDecor('photoprint'));
 const save=()=>JSON.parse(localStorage.getItem(KEY));
 persist();const legacy=save();delete legacy.routine.studio183.frames;
 load(legacy);show('house');close();assert.equal(studio183().frames[0],base.key);
 for(let day=2;day<=4;day++)record313({...base.photo,quality:1,day});
 assert.equal(albumItems183().length,4);assert.equal(reedState19().photos.heron.day,1);
 for(let i=0;i<2;i++){
  openPhotoAlbum19(false,i);$('frame183').onclick();assert.ok(toggleDecor(frames313[i+1]));close();
 }
 assert.equal(economy.coins,96);
 persist();load(save());show('house');close();
 assert.equal(albumItems183().length,4);
 assert.deepEqual(studio183().frames,['own:heron','shot:3','shot:2']);
 for(const id of frames313)assert.ok(homeObject58(id),id);
 openPhotoAlbum19(false,2);$('frame183').onclick();const stale=$('replace313-1').onclick;
 $('cancel313').onclick();assert.ok(!stale());assert.equal(economy.coins,96);
 $('frame183').onclick();$('replace313-1').onclick();assert.equal(economy.coins,88);assert.equal(studio183().frames[1],'shot:1');
 openPhotoAlbum19();$('frame183').onclick();$('replace313-1').onclick();assert.equal(economy.coins,88);
 console.log('Legacy migration, repeated species, three wall frames, reload, cancellation and free reuse passed');
})();
