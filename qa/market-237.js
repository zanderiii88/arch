(()=>{
 buildGrid();ready=true;load({version:1,name:'Robin',appearance:{hair:0,skin:0,outfit:0,style:0}});close();intro=null;applyIsland13('home');show('game');
 console.log('Starting balance',economy.coins);
 opening45().pineOpen=true;project47().briefed=true;
 show('beach');newBeachPatch();
 for(const item of beachItems.filter(e=>e.type==='doubloon')){
  selectBeachTool('detector');detectorAt(item.x,item.y);assert.ok(item.marked);
  selectBeachTool('spade');for(let i=0;i<5;i++)brushSand(item.x,item.y,8);
  beachHeld={item,x:420,y:650};releaseBeach();close();
 }
 assert.equal(countDoubloons43(),3);
 show('dock');economy.time=DAY;economy.coins=0;motions.shop={phase:'docked',progress:1};
 const fish=size=>({species:'mackerel',size,caughtAt:new Date().toISOString()});
 const mail=fish(28),bruce={...fish(24),forBruce174:true},cold=fish(23);
 const min=catchSize89(fishSpecies.find(f=>f.id==='mackerel'),()=>0);
 console.log('Minimum catch',min);assert.equal(min,22);
 bucket.push(mail,fish(min),fish(min));inventoryArray('fridge','fish').push(cold,bruce);
 routine.post.requests=[{kind:'fish',id:'test',status:'finding',deadline:nextCollection()+DAY}];
 showStore('shop');$('sellHarvest').click();$('pack237').click();
 const sell=$('sell237').onclick;assert.ok(sell());sell();assert.equal(economy.coins,20);
 assert.ok(bucket.includes(mail));assert.equal(countDoubloons43(),3);
 assert.ok(inventoryArray('fridge','fish').includes(cold));assert.ok(inventoryArray('fridge','fish').includes(bruce));
 $('buyParts47').click();assert.ok(project47().shopParts);assert.equal(economy.coins,2);
 close();economy.time=2*DAY;motions.trader={phase:'docked',progress:1};
 assert.ok(swapWheel47());assert.equal(countDoubloons43(),0);
 showStore('trader');$('sale174').click();assert.equal(economy.coins,13);assert.ok(!inventoryArray('fridge','fish').includes(bruce));
 assert.ok(inventoryArray('fridge','fish').includes(cold));assert.ok(bucket.includes(mail));
 console.log('Doubloons, 0 to 20, mail reserve, cold storage, parts, wheel and Bruce passed');
})();
