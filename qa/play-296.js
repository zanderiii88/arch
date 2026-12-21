(()=>{
 ready=true;load(fixture);close();show('game');intro=null;economy.time=120;
 const fish={species:'mackerel',size:20,caughtAt:new Date().toISOString()};
 bucket.length=0;bucket.push(fish);routine.post.requests=[];assert.equal(scraps296().ref,fish);
 fish.mail240='hold';assert.equal(scraps296(),undefined);delete fish.mail240;
 routine.pots=freshPots();routine.potGear25=freshGear25();openPots();for(let i=0;i<26;i++)updatePots25(.1);
 $('potAddBait25').click();assert.ok(!baitPotGame25('food'));assert.ok(baitPotGame25('scraps',fish));assert.equal(bucket.length,0);leavePots25();
 show('dock');assert.ok(!localTargets15().some(e=>e.id==='freezer'));show('house');openInventory('fridge');$('cold296').click();assert.equal(inventoryMode,'freezer');close();
 show('house');economy.stock.egg=2;economy.stock.oil=2;openCooking38();cooking38.recipe='soup';cooking38.experiment118=false;
 for(const key of ['egg','oil'])assert.ok(addIngredient38(kitchenIngredients38().find(e=>e.key===key)));
 assert.ok(cookingPlan38().ok);assert.notEqual(cookingPlan38().recipe.id,'soup');close();
 console.log('Spare fish, request protection, mixed cooking OK');
 show('fishing');opening45().pineOpen=true;rodStory73().catches=4;fishState='reeling';fishOn=fishSpecies.find(e=>e.id==='pollock');sessionCatches=[];landFish();
 assert.ok($('trade174'));const sell=$('trade174').onclick;sell();sell();assert.equal(routine.crate268.items.length,1);assert.equal(bucket.length,0);
 console.log('Dock sale from catch screen OK');
 close();show('game');pineReady13=true;applyIsland13('pinewatch');intro=null;show('pineyard42');yard42={path:[],actor:{x:240,y:420}};routine.timber43=Timber43.fresh();
 routine.pine46={...freshPine46(),jamieMet:true,giftGiven:true,benMet:true};
 talkResident20('jamie');assert.ok(dialogue15.choices.some(c=>c.label==='Chop logs'));endDialogue15(false);
 assert.ok(learnChop46());endDialogue15(true);const b=$('swingTree43');let ms=0;performance.now=()=>ms;
 for(let i=0;i<3;i++){
 b.onpointerdown({button:0,pointerId:5});ms+=720;b.onpointerup({pointerId:5});
 clock+=1.4;impactTree44();treeSwing44=null;updateTree43();clock+=2;tickTreeFall114();
 assert.equal(timber43().trees[tree43].hits,[2,4,0][i]);
 }
 console.log('Yard lesson and strong swings OK');
})();
