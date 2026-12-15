(()=>{
 buildGrid();ready=true;load({version:1,name:'Robin',appearance:{hair:0,skin:0,outfit:0,style:0}});show('game');close();intro=null;
 stuartIslandArt130.ready15=workshopShell30.ready15=workshopProps30.ready15=furnitureReady=true;
 const before=mainQuest97().id,walk=()=>{for(let n=0;n<300&&sceneTarget15;n++)updateLocal15(.1);assert.ok(!sceneTarget15);};
 assert.ok(!openStuartIsland130());openDeveloper49();$('tour204').click();assert.ok(onStuartIsland130());
 for(const [id,room] of [['home','stuartHome135'],['clubhouse','stuartClubhouse134']]){
 $('stuartIsland130-'+id).click();walk();assert.equal(screen,room);
 for(const a of id==='home'?['kitchen','stuartTalk','bed']:['notice','ledger']){
 const q=localTargets15().find(t=>t.id===a).approach;
 moveLocal15(a);walk();assert.ok(Math.hypot(sceneActor15.x-q.x,sceneActor15.y-q.y)<15,a);assert.ok($('modal').classList.contains('hidden'));
 }
 moveLocal15('door');walk();assert.ok(onStuartIsland130());
 }
 $('stuartIsland130-survey').click();walk();assert.ok($('modal').classList.contains('hidden'));
 $('stuartIslandBack130').click();assert.equal(screen,'game');assert.ok(!stuartOuting130);assert.equal(mainQuest97().id,before);assert.ok(!coveInvited129()&&!stuartRoute132()&&!devVisit49);
 console.log('Fresh visit, cottage, hall, landing and return without story unlock passed.');
})();
