(()=>{
 buildGrid();ready=true;load(fixture);close();applyIsland13('home');show('game');intro=null;
 const ids=[0,1,2,3],original=pile263;
 let drawn=[];
 pile263=(g,id)=>drawn.push(id);
 try{
 for(let mask=0;mask<16;mask++){
  stormState72().cleared=ids.filter(i=>mask&(1<<i));
  syncStorm72();
  persist();load(JSON.parse(localStorage.getItem(KEY)));close();show('game');
  drawn=[];drawGroundMarkers(0);
  assert.deepEqual(drawn.sort(),ids.filter(i=>!(mask&(1<<i))));
 }
 }finally{pile263=original;}
 console.log('All 16 combinations of piles and associated scraps after reload passed.');
})()
