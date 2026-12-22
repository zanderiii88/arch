(()=>{
 buildGrid();ready=true;load(fixture);close();show('game');intro=null;profile.name='Rowan';profile.islandName='Fern & Finch';
 const click=id=>$(id).click(),body=()=>$('modalBody').innerHTML;
 visitorState80().seen=true;
 stuartFriend128().visits=3;
 coveProgress129().checked=coveFinds129.map(f=>f.id);
 Object.assign(coveProgress129(),{secured:true,briefed:true});
 Object.assign(landingState131(),{readings:landingReadings131.map(r=>r.id),repaired:true});
 routine.stuartRoute132=true;
 Object.assign(pine46(),{jamieMet:true,benMet:true,chopLearned:true,sawLearned:true});
 Object.assign(project47(),{briefed:true,shopParts:true,driveWheel:true,jamieDelivered:true,benDelivered:true,complete:true,celebrationSeen:true});
 Object.assign(timber43(),{donated:10,guide:true,boards:3});
 herbState50().deliveries=1;
 Object.assign(springChapter127(),{started:true,traced:true,cleared:[...channelStones127],restored:true,supper:true,shared:true});
 Object.assign(reedState19(),{introDone:true,camera:true,routeDelivered:1});
 Object.assign(reedChapter125(),{repaired:true,finished:true});
 waterwayState85().claimed=true;
 emberState27().routeDelivered=1;
 routeProject().delivered=2;
 opening45().pineOpen=true;
 routine.homecoming160='accepted';stuartFriend128().tea215=true;
 const hall=()=>{close();stuartOuting130={owner:routine,slot:KEY,arrival132:'ferry'};show('stuartClubhouse134');};
 hall();assert.ok(clubhouseGolfHere167());Object.assign(sceneActor15,{x:256,y:585});moveLocal15('clubs308');
 for(let i=0;i<100&&scenePath15.length;i++)updateLocal15(.1);
 assert.ok($('modalBody').innerHTML.includes('clubGolf-nine'));
 close();stuartOuting130=null;show('game');intro=null;artReady29=true;player29=new Proxy({}, {get:(_,k)=>k==='track'?()=>({}):()=>{}});brothers29=player29;pineReady13=reedReady19=emberReady27=true;
 function walk(id){
 const p=places308().find(p=>p.id===id);assert.ok(p,id);
 assert.equal(landmark72(p.x,p.y).id,id);assert.ok(visitActivity99(id));
 for(let j=0;j<450&&path.length;j++)update(.1);
 }
 applyIsland13('home');stormState72().cleared=[0,1,2,3];project47().complete=true;coopState39().built=false;syncCoopMap49();
 Object.assign(rodStory73(),{ready:false,found:[0,1,2]});collection48().owned=[];assert.ok(!places308().some(p=>p.id==='rod308'));assert.ok(openCraft88());assert.ok(validCraft88());
 close();walk('build308');assert.equal(screen,'coop39');leaveCoop39();close();
 applyIsland13('reedhaven');show('game');routine.npcMet={euan:false};assert.ok(!places308().length);
 routine.npcMet.euan=true;routine.waterway85=freshWaterway85();reedChapter125().finished=false;walk('flow308');assert.equal(screen,'photo19');$('waterwayAccept85').click();assert.ok(waterwayCurrent85());
 console.log('Clubhouse clubs, backpack rod assembly, coop construction site and gated waterway passed');
})();
