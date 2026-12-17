(()=>{
 buildGrid();ready=true;artReady29=true;player29=new Proxy({}, {get:(_,k)=>k==="track"?()=>({}):()=>{}});brothers29=player29;pineReady13=true;load(fixture);close();applyIsland13('pinewatch');intro=null;economy.time=120;
 const yard=()=>{audioPrefs.music=false;show('game');openYard42();finishSceneTravel90();assert.equal(screen,'pineyard42');};
 routine.pine46={...freshPine46(),jamieMet:true,giftGiven:true,benMet:true};
 yard();routine.timber43=Timber43.fresh();routine.chest.items.timber=0;
 assert.ok(!learnSaw46());assert.ok(learnChop46());endDialogue15(true);
 $('chooseTree43-0').click();const logs=materialCount('timber');
 for(let i=0;i<5;i++){assert.ok(chopTree43());assert.ok(!chopTree43());clock+=1.4;tickInterface(.1);clock+=2;tickTreeFall114();}
 assert.equal(materialCount('timber'),logs+2);assert.ok($('treeSaw97').textContent.includes('stored'));
 $('treeSaw97').click();for(let i=0;i<500&&yard42.target;i++)updateYard42(.1);
 assert.ok(dialogue15);endDialogue15(true);
 const hint=()=>$('cutCue253').textContent;
 assert.ok(hint().includes('Load one'));$('loadLog43').click();assert.equal(timber43().credit,2);
 $('sawUp43').click();assert.ok($('sawUp43').disabled);assert.ok(hint().includes('Pull down'));
 const state=timber43().progress;assert.ok(!buttonSaw43(-1));assert.equal(timber43().progress,state);
 for(let i=1;i<10;i++)$(i%2?'sawDown43':'sawUp43').click();
 assert.equal(timber43().boards,1);assert.ok(hint().includes('Second board'));assert.equal(timber43().donated,0);
 close();persist();load(JSON.parse(localStorage.getItem(KEY)));close();applyIsland13('pinewatch');intro=null;yard();openSaw43();
 assert.ok(hint().includes('Second board'));assert.ok($('loadLog43').disabled);
 const c=$('sawHandle44'),b=c.getBoundingClientRect(),y=handleY44();
 const ev=v=>({clientX:b.left+b.width*.25,clientY:b.top+b.height*v/320,pointerId:2,preventDefault(){}});
 assert.ok(c.onpointerdown(ev(y)));
 for(let i=0;i<10;i++)c.onpointermove(ev(i%2?y:y-75));c.onpointerup(ev(y));
 assert.equal(timber43().boards,2);assert.equal(timber43().credit,0);assert.equal(materialCount('timber'),logs+1);assert.equal(timber43().donated,0);
 assert.ok(hint().includes('faster'));
 routine.chest.items.timber=4;
 let moves=20;
 for(let log=0;log<4;log++){
  assert.ok(loadLog43());
  for(let i=0;i<12;i++){
   assert.ok(sawStroke43());moves++;
   if(i===2&&log===0){
    close();persist();load(JSON.parse(localStorage.getItem(KEY)));close();applyIsland13('pinewatch');intro=null;yard();openSaw43();
    assert.equal(timber43().progress,51);
   }
   assert.equal(timber43().boards,2+log*2+Math.floor((i+1)/6));
  }
  assert.equal(timber43().credit,0);
 }
 assert.equal(moves,68);assert.equal(timber43().donated,0);
 routine.chest.items.timber=1;assert.ok(loadLog43());neighbourProjects151().brace=true;
 for(let i=0;i<4;i++)assert.ok(sawStroke43());
 assert.equal(timber43().boards,11);assert.equal(timber43().credit,1);
 console.log('68 movements, reload, brace passed');
 console.log('Pinewatch lessons, double tap, five swings, bench walk, arrows, reload, drag, two boards passed');
})();
