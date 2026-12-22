(()=>{
 buildGrid();ready=artReady29=true;player29=new Proxy({}, {get:(_,k)=>k==='track'?()=>({}):()=>{}});brothers29=player29;pineReady13=reedReady19=emberReady27=true;
 const original=KEY,cache=new Map();
 window.localStorage.setItem(original,'keep');
 globalThis.sessionStorage={getItem:k=>cache.get(k),setItem:(k,v)=>cache.set(k,v),removeItem:k=>cache.delete(k)};
 const reset=()=>{close();profile=null;practice302=false;KEY=original;show('menu');};
 const ids=groups303.slice(0,2).flatMap(r=>r[1]);assert.equal(new Set(ids).size,13);
 for(const id of ids){
  reset();menu302();assert.ok($('try302-'+id).onclick(),id);
  const land=available303.find(r=>r[0]===id)[2];
  for(let i=0;i<2;i++){
   assert.equal(island99(),land);assert.equal(current303,id);
   if(id.startsWith('fish')){
    assert.equal(screen,'fishing');assert.ok(ownRod73());assert.ok(economy.stock.bait>0);
    for(let j=0;j<15;j++){const chosen=chooseFish48().id;const rig=makeRig66();assert.equal(rig.island,land);assert.ok(Collection48.habitats[land].some(([key])=>key===rig.id),rig.id);assert.ok(Collection48.habitats[land].some(([key])=>key===chosen),chosen);}
   }else if(id==='photo'){assert.equal(screen,'photo19');assert.ok(photoSession19&&!photoSession19.field);}
   else{
    assert.ok(liveFieldCamera126());const ix=id.startsWith('bird-')?1:0;
    assert.equal($('view305').textContent,views310[land][ix]);photoSession19.still=2;drawPhoto19(clock);
    assert.equal(photoSession19.shot304?.subject.id,fieldSubjects126()[ix].id,id);assert.ok(takePhoto19());
   }
   persist();assert.equal(window.localStorage.getItem(original),'keep');
   if(!i){$('retry303').click();reset();assert.ok(return302());}
  }
  console.log(id,land,'passed');
 }
})();
