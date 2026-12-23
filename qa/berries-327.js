(()=>{
 buildGrid();ready=true;load(fixture);close();show('game');intro=null;
 pineReady13=reedReady19=emberReady27=artReady29=true;
 player29=new Proxy({}, {get:(_,k)=>k==="track"?()=>({}):()=>{}});brothers29=player29;
 Object.assign(reedState19(),{introDone:true,camera:true});
 project47().complete=true;show('house');routine.garden120={};routine.beds304={};openGarden120();
 const press=id=>$(id).click(),row=()=>$('bed304-carrot');
 row().onpointerdown({preventDefault(){}});assert.ok($('modalBody').innerHTML.includes('plant326-blueberry327'));
 press('plant326-blueberry327');assert.equal(row326(gardenCrops120[0]).kind,'blueberry327');
 const key=()=>row().onkeydown({key:'Enter',preventDefault(){}});
 for(let i=0;i<12;i++)key();
 assert.ok(Number.isFinite(gardenPlots120().carrot.wateredAt));close();persist();load(JSON.parse(localStorage.getItem(KEY)));close();show('house');
 assert.equal(row326(gardenCrops120[0]).kind,'blueberry327');economy.time+=DAY*4;
 const start=kitchenState38().pantry.blueberry327||0;openGarden120();key();assert.equal(kitchenState38().pantry.blueberry327,start+2);close();
 assert.ok(kitchenState38().known.includes("blueBowl327"));persist();load(JSON.parse(localStorage.getItem(KEY)));assert.equal(kitchenState38().pantry.blueberry327,start+2);
 applyIsland13('reedhaven');show('photo19');routine.npcMet.euan=true;
 Object.assign(waterwayState85(),{briefed:true,cleared:[]});assert.ok(startWaterway85());
 function swipe(x,y,a,b){
 const c=$('waterwayCanvas85'),p=(x,y)=>({clientX:x*400/512,clientY:y*700/480,pointerId:1,preventDefault(){}});
 c.onpointerdown(p(x,y));c.onpointermove(p(a,b));c.onpointerup(p(a,b));
 }
 swipe(200,360,220,360);assert.equal(waterwayState85().cleared.length,0);
 swipe(200,360,344,360);assert.equal(waterwayState85().cleared.length,1);
 for(let i=0;i<3;i++)swipe(174+i*82,230,174+i*82,110);
 assert.equal(waterwayState85().cleared.length,2);
 for(let i=0;i<2;i++){swipe(196,102,320,102);swipe(320,102,196,102);}
 assert.ok(waterwayRestored85());finishWaterway85();close();
 for(const place of ['fishing','forage']){
  applyIsland13('pinewatch');show(place);fishState='idle';settings.ambient=true;clock=2;economy.time=70;
  assert.ok(openNear326(place));const p=photoSession19;
  p.age=2;p.still=2;const a=subjects19().find(v=>v.reveal312===1);assert.ok(a);p.aim={x:a.x,y:a.y};
  assert.ok($('zoom326').onclick());assert.ok(p.crop326);assert.ok(review312());press('keep312');close();
  assert.equal(albumItems183()[0].photo.place326,place);$('leaveLens326').onclick();assert.equal(screen,place);
 }
 console.log('Seed choice and reload, blueberry327 harvest, channel and 2x camera returns passed');
})();
