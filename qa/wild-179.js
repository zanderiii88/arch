(()=>{
 buildGrid();ready=true;load(fixture);close();applyIsland13('home');show('pools');intro=null;
 for(const a of tide179){
  let stone;
  for(let i=0;i<8&&!stone;i++){newPoolStones();stone=poolStones.find(s=>s.kind===a.id);}
  assert.ok(stone);revealStone(stone);const animal=poolAnimals.at(-1);assert.equal(animal.kind,a.id);
  Object.assign(animal,{x:420,y:660});poolHeld={type:'animal',item:animal};releasePool();
  assert.equal(routine.creatures.at(-1).species,a.id);assert.ok(foundSpecies16(a.id));
 }
 Object.assign(reedState19(),{camera:true,introDone:true});
 for(const [id,[name,island,x,y]] of Object.entries(birds179)){
  routine.activeIsland=island;show('photo19');close();
  const site=fieldSites126[island];
  photoSession19={field:{island,owner:routine,slot:KEY},age:1.5,still:1.5,lastShot:-10,aim:{x:site.x,y:site.y}};
  assert.ok(takePhoto19());close();const original=fieldPhotos126()[island];
  Object.assign(photoSession19,{age:3.5,still:3.5,aim:{x,y}});
  assert.equal(photoFocus19().id,id);assert.ok(takePhoto19());close();
  assert.equal(fieldPhotos126()[island],original);assert.equal(reedState19().photos[id].quality,2);
  assert.ok(foundSpecies16(id));assert.ok(creatureIcon(id).includes('rect'));
 }
 photoSession19=null;show('game');routine.activeIsland='home';openPhotoAlbum19();close();
 assert.equal(researchDue16().filter(m=>m.id.endsWith('179')).length,2);
 researchContact161=()=>true;routine.fieldNotes100=true;assert.ok(claimResearch16()>=135);assert.equal(claimResearch16(),0);
 persist();load(JSON.parse(localStorage.getItem(KEY)));
 for(const id of Object.keys(birds179))assert.ok(reedState19().photos[id],id);
 for(const a of tide179)assert.ok(routine.creatures.some(c=>c.species===a.id),a.id);
 assert.equal(researchDue16().length,0);console.log('Six records, separate photos, bucket, rewards and reload passed');
})();
