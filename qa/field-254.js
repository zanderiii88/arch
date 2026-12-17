(()=>{
 buildGrid();ready=true;pineReady13=reedReady19=emberReady27=true;load(fixture);close();intro=null;
 const travel=id=>{close();applyIsland13(id);show('game');};
 travel('reedhaven');show('photo19');assert.ok(beginPhoto19(true));
 photoSession19.aim={x:135,y:610};photoDrag19=true;tickPhoto19(2);assert.ok($('photoHint19').textContent.includes('Lift'));assert.ok(!takePhoto19());
 photoDrag19=false;tickPhoto19(.3);assert.ok(!$('photoShutter19').classList.contains('ready19'));tickPhoto19(1);assert.ok($('photoHint19').textContent.includes('In focus'));takePhoto19();assert.ok(reedState19().photos.heron);$('photoBack19').click();
 travel('home');routine.herbs50=cleanHerbs50({});
 const arrive=()=>{const s=spots.find(s=>s.herb50);assert.ok(s);player.x=s.x;player.y=s.y;target=s;onArrival();return s;};
 const h=herbState50(),body=()=>$('modalBody').innerHTML;
 const mint=arrive();assert.ok(body().includes('roots'));$('gatherHerb50').click();assert.equal(h.stock.mint,1);close();arrive();assert.ok(body().includes('Growing back'));$('leave254').click();economy.time+=3*DAY;assert.ok(herbReady50(mint.key50));
 travel('emberstone');show('cottage27');openHerbBasket50();assert.ok(body().includes('Pinewatch')&&body().includes('Nepeta cataria')&&!body().includes('Unknown shore'));assert.ok(!body().includes('Catnip'));
 travel('pinewatch');h.stock.mint=1;h.stock.marshleaf=23;const s=arrive();assert.ok(!body().includes('swap254-mint'));const old=$('swap254-marshleaf').onclick;
 $('leave254').click();assert.ok(!old());assert.equal(h.stock.marshleaf,23);arrive();const swap=$('swap254-marshleaf').onclick;assert.ok(swap());assert.ok(!swap());assert.equal(herbCount50(),24);assert.equal(h.stock.yarrow,1);assert.equal(h.stock.marshleaf,22);
 close();persist();load(JSON.parse(localStorage.getItem(KEY)));assert.equal(herbState50().stock.yarrow,1);assert.ok(!herbReady50(s.key50));assert.ok(tips244().some(x=>x[0]==='Gathering herbs'));
 console.log('Camera focus, first herb, regrowth, basket clues, protected swap, stale taps and save passed');
})();
