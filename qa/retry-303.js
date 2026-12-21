(()=>{
 buildGrid();ready=true;close();show('menu');
 const cache=new Map();globalThis.sessionStorage={getItem:k=>cache.get(k),setItem:(k,v)=>cache.set(k,v),removeItem:k=>cache.delete(k)};
 const reset=()=>{close();profile=null;practice302=false;show('menu');assert.ok(return302());assert.equal(cache.size,0);};
 menu302();assert.ok($('try302-garden').onclick());
 const pantry=kitchenState38().pantry,n=pantry.beetroot||0;
 const use=id=>$('bed304-'+id).onkeydown({key:'Enter',preventDefault(){}});
 use('beetroot');assert.equal(pantry.beetroot,n+2);
 neighbourProjects151().beetBed=true;gardenPlots120().beetroot={wateredAt:0};openGarden120();use('beetroot');assert.equal(pantry.beetroot,n+5);
 for(let i=0;i<3;i++)use('potato');for(let i=0;i<9;i++)use('carrot');
 assert.ok(gardenPlots120().carrot);
 $('retry303').click();reset();assert.equal(current303,'garden');assert.ok(gardenPlots120().beetroot);assert.ok(!gardenPlots120().carrot);
 $('tests302').click();reset();assert.ok(!practice302);
 for(let i=0;i<9;i++){
  assert.ok($('try302-hole'+i).onclick());
  assert.equal(golfSession86.state().hole.name,Golf86.holes[i].name);
  $('tests302').click();reset();
 }
 console.log('Harvest, plant, water, repeat, picker and all individual golf holes passed');
})();
