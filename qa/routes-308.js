(()=>{
 buildGrid();ready=artReady29=true;player29=new Proxy({}, {get:(_,k)=>k==='track'?()=>({}):()=>{}});brothers29=player29;pineReady13=reedReady19=emberReady27=true;
 for(const [island,ids] of Object.entries({home:['home','ferry','beach','pools','pots','fishing','patch307','coop39'],pinewatch:['forage','yard42','workshop20'],reedhaven:['panning75','photo19','field19'],emberstone:['minerals27','springs27','cottage27']})){
 for(const id of ids){
  load(fixture);close();intro=null;show('game');applyIsland13(island);show('game');
  stormState72().cleared=[0,1,2,3];Object.assign(pine46(),{benMet:true,jamieMet:true,chopLearned:true,sawLearned:true});
  Object.assign(project47(),{complete:true});Object.assign(reedState19(),{introDone:true,camera:true});reedChapter125().repaired=reedChapter125().finished=true;cottageArt27.ready15=workshopShell30.ready15=workshopProps30.ready15=furnitureReady=true;
  Object.assign(rodStory73(),{ready:true,found:[0,1,2]});enforceRod73();coopState39().built=true;syncCoopMap49();buildGrid();
  const spot=spots.find(p=>p.id===id);
  const ok=visitActivity99(id);for(let i=0;path.length&&i<600;i++)update(.1);
  if(sceneTravel90)finishSceneTravel90();
  assert.ok(ok,id);assert.equal(screen,({home:'house',ferry:'dock',pots:'pots25',patch307:'game',yard42:'pineyard42',panning75:'game',field19:'game',springs27:'game'})[id]||id,id);if(['patch307','panning75','field19'].includes(id))assert.ok(!$('modal').classList.contains('hidden'),id);if(id==='springs27')assert.ok(dialogue15);
  console.log(id,ok,screen,$('modal').classList.contains('hidden')?'':$('modalTitle').textContent,dialogue15?.speaker,Math.round(Math.hypot(player.x-spot.x,player.y-spot.y)));
  if(dialogue15)endDialogue15(false);close();show('game');
 }
 }
})();
