(()=>{
 buildGrid();ready=true;load(fixture);close();applyIsland13('home');show('game');intro=null;
 routine.pots=freshPots();routine.potGear25=freshGear25();economy.time=954.3;
 for(const k in foodTypes)economy.stock[k]=0;
 const enter=()=>{openPots();for(let i=0;i<26;i++)updatePots25(.1);};
 const panel=()=>$('potChoices25').innerHTML;
 economy.stock.bait=0;enter();choosePot25(1);$('potAddBait25').click();assert.ok(panel().includes('Katie'));
 economy.stock.bait=2;economy.stock.bread=2;economy.stock.fruit=1;economy.stock.water=3;renderPotControls25();
 assert.ok(panel().includes('potFood25-bait')&&!panel().includes('potFood25-water'));
 console.log(JSON.stringify({k:'bait',body:panel()}));
 $('potFood25-bait').click();assert.equal(economy.stock.bait,1);assert.equal(economy.stock.bread,2);assert.ok(!baitPotGame25('bread'));
 audioPrefs.music=false;const wheel=$('potWheel25');wheel.getBoundingClientRect=()=>({left:0,top:0,width:140,height:140});
 const e=(a,n)=>({pointerId:5,clientX:70+52*Math.cos(a),clientY:70+52*Math.sin(a),timeStamp:n*50,preventDefault(){}});
 function turn(phase,direction){
  const fire=(type,ev)=>wheel.events[type](ev);
  fire('pointerdown',e(0,0));assert.equal(potScene25.phase,phase);
  for(let i=1;i<450&&potScene25.phase===phase;i++){
   clock+=.05;fire('pointermove',e(direction*i*.16,i));updatePots25(.05);
   if(i===28){fire('pointerup',e(0,i));const d=potScene25.physics.depth;updatePots25(.08);assert.equal(potScene25.physics.depth,d);fire('pointerdown',e(direction*i*.16,i));}
  }
  fire('pointerup',e(0,450));
 }
 turn('lowering',1);assert.equal(potScene25.phase,'landing');for(let i=0;i<16;i++)updatePots25(.1);
 economy.time+=181;updatePots25(.1);assert.ok(!panel().includes('potHaul25'));assert.ok(!$('potMotion25').classList.contains('hidden'));
 turn('raising',-1);assert.equal(potScene25.phase,'catch');assert.ok(claimPot25(false));assert.ok(!claimPot25(false));
 console.log('Reel-only drop, braking, soak, haul and single collection passed');
})();
