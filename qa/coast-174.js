(()=>{
 buildGrid();ready=true;load(fixture);intro=null;close();show('fishing');opening45().pineOpen=true;
 fishMode('idle');const random=Math.random;Math.random=()=>.25;let max=0,quiet=false;
 for(let i=0;i<400;i++){updateRipples(.1);max=Math.max(max,rippleSpots.length);if(max===2&&!rippleSpots.length)quiet=true;}
 Math.random=random;assert.equal(max,2);assert.ok(quiet);
 const a={x:100,y:400,age:1,life:3},b={...a,x:176};
 rippleSpots=[a,b];assert.equal(rippleAt219(141,400,.6),b);assert.equal(rippleAt219(52,400,.5),a);
 b.age=3;assert.equal(rippleAt219(176,400,.6),null);assert.equal(rippleAt219(100,520,.5),null);
 function catchOne(id){fishOn=fishSpecies.find(f=>f.id===id);fishMode('reeling');landFish();return sessionCatches.at(-1);}
 const prior=economy.records.goby.count;const first=catchOne('goby');assert.equal(economy.records.goby.count,prior+1);assert.ok(first);assert.ok(!bucket.includes(first));close();assert.ok(!bucket.includes(first));
 const next=catchOne('goby');$('keep174').click();assert.ok(bucket.includes(next));
 const trade=catchOne('goby');$('trade174').click();assert.ok(bucket.includes(trade)&&trade.forBruce174);
 close();show('dock');const oldBoat=boatState;boatState=id=>({...oldBoat(id),active:true});showStore('trader');const sell=$('sale174');assert.ok(sell);const before=economy.coins;sell.click();assert.ok(economy.coins>before);const after=economy.coins;sell.click();assert.equal(economy.coins,after);assert.ok(!bucket.includes(trade));assert.ok(bucket.includes(next));boatState=oldBoat;
 console.log('Two simultaneous ripples and a quiet interval; ordinary release on close; keep; mark, sell once, keep unrelated catch.');
})()
