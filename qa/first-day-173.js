(()=>{
 buildGrid();ready=artReady29=true;player29=new Proxy({}, {get:()=>()=>({})});brothers29=player29;
 load(fixture);applyIsland13('home');close();show('game');intro=null;
 const reset=()=>{if(dialogue15)endDialogue15(false);close();show('dock');routine.npcMet.pip=false;};
 const service=boatState,crew=presentNPCs15;boatState=id=>id==='shop'?{active:true}:service(id);presentNPCs15=()=>['pip'];
 for(const choice of [0,1]){reset();assert.ok(talkNpc('pip'));assert.equal(dialogue15.speaker,'pip');$('conversationNext15').click();assert.equal(dialogue15.speaker,'self');$('conversationNext15').click();assert.ok($('conversationNext15').disabled);$('conversationNext15').onclick();assert.ok(dialogue15.choices);$('conversationChoice15-'+choice).click();assert.equal(dialogue15.speaker,'pip');if(!choice){$('conversationNext15').click();$('conversationNext15').click();$('conversationNext15').click();assert.ok(!dialogue15);assert.ok($('modal').classList.contains('hidden'));}else assert.match(dialogue15.lines[0],/recipe/);}
 boatState=service;presentNPCs15=crew;endDialogue15(false);show('game');close();
 routine.namedIsles173=[];settings.fullNames173=false;tickInterface(.1);assert.ok(routine.namedIsles173.includes('home'));
 for(let i=0;i<58;i++)tickInterface(.1);assert.ok($('labels').classList.contains('compact173'));renderLabels();
 const b=$('activity99-home');target=null;b.click();assert.equal(target,null);assert.equal(picked173,'home');b.click();assert.equal(picked173,'');assert.ok(target?.id==='home'||screen==='house');
 path=[];target=null;arrived=null;walking=false;close();story16().cutscenePending=false;project47().complete=true;assert.ok(!visitorReady80());springChapter127().supper=true;stormState72().cleared.push(1);show('game');openWoodland15();const shrine=localTargets15().find(t=>t.id==='shrine');Object.assign(sceneActor15,shrine.approach);assert.ok(startVisitor80());assert.ok(visitorScene80);drawLocal15(clock);$('visitorSkip80').click();assert.equal(visitorScene80,null);$('woodsBack15').click();assert.equal(screen,'game');
 const horn=shipHorn,dues=scheduledBoat;let calls=0;shipHorn=()=>calls++;
 for(const id of ['ferry','shop','trader']){scheduledBoat=k=>({scheduled:k===id});for(const k of ['ferry','shop','trader'])Object.assign(motions[k],{phase:'away',progress:0});const old=calls;for(let k=0;k<80;k++)updateBoatMotions(.1);assert.equal(calls,old+1);updateBoatMotions(.1);assert.equal(calls,old+1);}
 shipHorn=horn;scheduledBoat=dues;
 console.log('Katie greeting and both replies, text guard, compact markers, single destination and later woodland meeting passed.');
})()
