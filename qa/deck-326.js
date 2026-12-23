(()=>{
 buildGrid();ready=artReady29=true;player29=new Proxy({}, {get:(_,k)=>k==='track'?()=>({}):()=>{}});brothers29=player29;pineReady13=reedReady19=emberReady27=true;
 function start(id){close();profile=null;practice302=false;show('menu');menu302();assert.ok($('try302-'+id).onclick(),id);}
 start('garden');assert.equal(screen,'game');assert.ok(gardenAvailable120());$('gardenBack120').onclick();assert.ok(freeMap99());
 start('fish');fishState='idle';assert.ok($('fishingLens326').onclick());$('leaveLens326').onclick();assert.equal(screen,'fishing');
 start('forage');assert.ok($('forageLens326').onclick());$('leaveLens326').onclick();assert.equal(screen,'forage');
 console.log('Practice garden returns outdoors, pier and foraging toggle passed');
})();
