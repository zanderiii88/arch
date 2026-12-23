(()=>{
 buildGrid();ready=true;load(fixture);close();show('game');intro=null;
 pineReady13=reedReady19=emberReady27=true;layout.w=360;layout.h=540;
 Object.assign(reedState19(),{camera:true,introDone:true});
 const initial=albumItems183().length;
 for(const land of isles182){
  close();applyIsland13(land);show('game');walking=false;path=[];target=null;
  for(const time of [540,1260]){
   economy.time=DAY*2+time-480;
   const visitor=landVisitor181();assert.ok(visitor);
   const shore=visitor180();
   assert.ok(openFieldCamera126());const p=photoSession19;
   assert.equal(!!p.night316,time===1260);
   for(const a of [visitor,shore].filter(Boolean)){
    p.still=2;p.age+=2;
    const animal=subjects19().find(v=>v.id===a.id);assert.ok(animal,a.id);
    p.aim={x:Math.max(82,Math.min(430,animal.x)),y:animal.y};
    for(let j=0;j<100&&photoFocus19()?.id!==a.id;j++)p.age+=.1;
    assert.equal(photoFocus19()?.id,a.id);
    assert.ok(review312());$('keep312').click();close();
    const photo=albumItems183()[0].photo;
    assert.equal(photo.species,a.id);assert.equal(photo.island,land);assert.ok(foundSpecies16(a.id));
    assert.equal(photo.night316,p.night316);assert.ok(valid313(photo));
    snapshot19(photoG19,photo);
   }
   $('photoBack19').click();
  }
 }
 assert.equal(albumItems183().length,initial+12);
 persist();load(JSON.parse(localStorage.getItem(KEY)));close();show('game');
 assert.equal(albumItems183().length,initial+12);
 openPhotoAlbum19();$('browse316').click();$('filter316').onchange({target:{value:'home'}});
 $('openShot316-9').click();$('next183').click();assert.ok($('modalBody').innerHTML.includes('2 / 3'));
 console.log('12 field shots, night scenes, research entries, album reload and filtered navigation passed');
})();
