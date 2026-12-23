(()=>{
 buildGrid();ready=true;load(fixture);close();show('game');intro=null;
 stuartIslandArt130.ready15=true;
 Object.assign(reedState19(),{camera:true,introDone:true});
 economy.coins=100;settings.ambient=true;clock=2;
 const start=kind=>{
  close();stuartOuting130={owner:routine,slot:KEY,arrival132:kind,dock:{x:111,y:333}};
  show('stuartIsland130');scenePath15=[];sceneTarget15=null;Object.assign(sceneActor15,{x:166,y:410});
  assert.ok($('camera316').onclick());assert.equal(screen,'photo19');assert.ok(liveFieldCamera126());assert.ok($('swap305').hidden);
 };
 const frame=i=>{
  const p=photoSession19;p.age+=1.5;p.cove316.start=2-p.age;p.still=2;
  const a=subjects19()[i];p.aim={x:Math.max(82,Math.min(430,a.x)),y:a.y};
  tickPhoto19(.003);assert.ok(review312());assert.equal(p.shot304.id,ids316[i]);
 };
 const back=kind=>{
  close();$('photoBack19').onclick();assert.ok(onStuartIsland130());assert.equal(sceneActor15.x,166);assert.equal(sceneActor15.y,410);assert.equal(stuartOuting130.arrival132,kind);
 };
 const n=albumItems183().length;
 start('skiff');frame(0);const stale=$('keep312').onclick;$('discard312').click();assert.ok(!stale());assert.equal(albumItems183().length,n);back('skiff');
 start('ferry');
 for(let i=0;i<7;i++){frame(i%3);$('keep312').click();close();}
 back('ferry');assert.equal(seenCove315().length,3);
 assert.equal(albumItems183().length,n+7);
 show('game');openPhotoAlbum19();$('star316').click();$('browse316').click();$('next316').click();$('previous316').click();
 $('filter316').onchange({target:{value:'stars'}});$('openShot316-0').click();$('frame183').click();assert.equal(economy.coins,92);
 close();persist();load(JSON.parse(localStorage.getItem(KEY)));close();show('game');
 const a=albumItems183();assert.equal(a.length,n+7);assert.ok(a[0].photo.star316);assert.ok(studio183().copies[a[0].key]);
 viewCove315();$('shots316-0').click();assert.ok($('modalBody').innerHTML.includes('Oystercatcher'));
 close();profile=null;practice302=false;show('menu');menu302();assert.ok($('try302-coveCamera316').onclick());assert.ok(liveFieldCamera126());
 for(let i=0;i<3;i++){assert.equal(photoFocus19().id,ids316[i]);$('swap305').click();}
 pineReady13=reedReady19=emberReady27=true;
 for(const k of isles182){
  close();profile=null;practice302=false;show('menu');menu302();assert.ok($('try302-visitors-'+k).onclick());
  for(const id of Object.keys({...meadow181,...watch180}).filter(id=>places182(id).includes(k))){
   assert.equal(photoFocus19().id,id);assert.equal(photoSession19.night316,dusk181.has(id));$('swap305').click();
  }
 }
 console.log('Three cove species, both returns, discard, duplicate actions, grid, favourite, frame reload and practice passed');
})();
