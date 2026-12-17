(()=>{
 buildGrid();ready=true;load({version:1,name:'Robin',appearance:{hair:0,skin:0,outfit:0,style:0}});close();intro=null;applyIsland13('home');show('game');
 const fish=size=>({species:'mackerel',size,caughtAt:new Date().toISOString()});
 const held=fish(28),fresh=fish(22),cold=fish(24);
 bucket.push(held,fresh,{...fish(35),forBruce174:true},{...fish(30),spoiled:true});
 inventoryArray('fridge','fish').push(cold);
 routine.post.requests=[{kind:'fish',id:'test',status:'finding',deadline:nextCollection()+9*DAY}];
 const find=type=>({type,foundAt:new Date().toISOString()});
 routine.beachBucket=['wood','key','doubloon','shell','spiral'].map(find);
 const deadline=routine.post.requests[0].deadline;routine.post.requests[0].deadline=nextCollection()-1;
 assert.ok(candidates268().some(e=>e.ref===held));routine.post.requests[0].deadline=deadline;
 assert.ok(!candidates268().some(e=>e.ref===held));
 const balance=economy.coins;assert.equal(candidates268().length,3);
 openMailbox();assert.ok($('modalBody').innerHTML.includes('crate268'));$('crate268').click();
 const stale=$('in268-0').onclick;assert.ok(stale());assert.ok(!stale());assert.ok(!bucket.includes(fresh)&&bucket.includes(held));
 $('out268-0').click();assert.ok(bucket.includes(fresh));assert.equal(routine.crate268.items.length,0);
 economy.time=DAY-480+30;
 openCrate268();$('in268-0').click();$('in268-0').click();
 const total=total268(routine.crate268.items);assert.equal(total,13);
 console.log(JSON.stringify({k:'crate',cls:$('modal').className,body:$('modalBody').innerHTML,title:'The dock crate',eyebrow:'MORNING COLLECTION'}));
 const replay=()=>{close();persist();load(JSON.parse(localStorage.getItem(KEY)));close();show('game');};
 replay();assert.equal(routine.crate268.items.length,2);assert.equal(economy.coins,balance);assert.equal(routine.crate268.due,DAY+480);
 openCrate268();$('out268-0').click();assert.ok(bucket.some(c=>c.size===22));assert.equal(routine.crate268.items.length,1);
 close();economy.time=DAY-1;assert.ok(!collect268());economy.time=DAY;tickV7(.01);assert.equal(economy.coins,balance+3);assert.ok(!collect268());
 replay();assert.ok(!collect268());assert.equal(economy.coins,balance+3);
 journalRows116().find(r=>r[0]==='sales268')[3]();assert.ok($('modalBody').innerHTML.includes('Scallop shell'));close();
 routine.activeIsland='pinewatch';openMailbox();assert.ok(!$('modalBody').innerHTML.includes('crate268'));
 close();routine.activeIsland='home';show('beach');routine.beachRecords.glass=0;
 for(let i=1;i<=2;i++){beachHeld={item:{type:'glass'},x:420,y:660};releaseBeach(false);assert.equal($('beachMessage').textContent.includes('First find'),i===1);assert.ok($('beachMessage').textContent.includes(i+' in bucket'));}
 console.log('Overnight sale, held items, cold storage, recovery, stale controls, payout once and receipt passed');
})()
