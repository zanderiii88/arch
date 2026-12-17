(()=>{
 buildGrid();ready=true;load(fixture);close();applyIsland13('home');show('game');intro=null;
 const prep=()=>{rodStory73().ready=true;rodStory73().bait=false;collection48().owned=[0,1];collection48().rod=0;};
 prep();routine.guides={cast244:true};startFishing();
 assert.equal(fishState,'walking');assert.ok(!routine.guides.pier245);
 const arrive=()=>{for(let i=0;i<25&&fishState==='walking';i++)updateFishing(.1);assert.equal(fishState,'idle');};
 arrive();assert.ok(routine.guides.pier245);assert.ok($('fishHint').textContent.includes('little ripples'));assert.ok(!$('fishHint').classList.contains('hint-muted'));
 $('fishHelp').click();$('kitRods66').click();$('equipRod48-1').click();assert.equal(readyKit66().rod,1);assert.equal(rodStory73().bait,false);
 $('backKit66').click();assert.ok($('modalBody').innerHTML.includes('Coastal rod'));close();
 persist();load(JSON.parse(localStorage.getItem(KEY)));close();show('game');
 assert.equal(readyKit66().rod,1);assert.ok(routine.guides.pier245);
 $('fishHint').textContent='';startFishing();arrive();assert.ok(!$('fishHint').textContent.includes('little ripples'));
 rodStory73().bait=true;$('fishHelp').click();$('kitRods66').click();$('equipRod48-0').click();assert.equal(readyKit66().rod,0);close();
 fishMode('casting');assert.ok($('fishHelp').disabled);
 console.log('First arrival, old guide flag, reload, both rod menus, bait gate and cast lock passed.');
})();
