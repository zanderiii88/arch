(()=>{
 buildGrid();ready=true;load(fixture);close();applyIsland13('home');show('house');intro=null;
 opening45().houseSeen=true;routine.npcMet={nell:true,mona:true};springChapter127().supper=true;
 routine.letters266={nell:{day:1,state:'done'}};economy.time=DAY*7;
 const act=id=>{openMailbox();$('letter266-'+id).click();$('act266').click();close();};
 assert.ok(!letters266.capsule.eligible());routine.found191=['home'];assert.ok(letters266.capsule.eligible());
 routine.letters266.capsule={day:6,state:'new'};act('capsule');show('beach');
 const glass=cancel=>{beachHeld={item:{type:'glass'},x:410,y:660};releaseBeach(cancel);};
 glass(true);assert.equal(routine.letters266.capsule.state,'active');glass(false);assert.equal(routine.letters266.capsule.state,'ready');
 show('game');letter266('capsule');assert.ok($('modalBody').innerHTML.includes('yellow wellies'));$('act266').click();close();
 show('house');routine.fridge={egg:2};economy.stock.bread=2;
 const cook=()=>{assert.ok(openCooking38());cooking38.experiment118=true;for(const k of ['bread','egg'])assert.ok(addIngredient38(kitchenIngredients38().find(e=>e.key===k)));assert.ok(cookMeal38());close();};
 cook();assert.ok(routine.family193.includes('hinge'));assert.ok(letters266.mona.eligible());
 routine.letters266.mona={day:7,state:'new'};act('mona');cook();assert.equal(routine.letters266.mona.state,'ready');
 visitorScene80={visit128:2};assert.ok(stuartPassages128().some(p=>p.text.includes('belt')));visitorScene80=null;
 economy.time+=DAY;morning266();assert.equal(routine.letters266.capsule.state,'reply');
 persist();load(JSON.parse(localStorage.getItem(KEY)));close();
 assert.equal(routine.letters266.mona.state,'ready');assert.equal(routine.letters266.capsule.state,'reply');
 console.log('Tin gate, cancellation, jar, cooking, Stuart, replies and reload passed');
})()
