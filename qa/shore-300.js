(()=>{
 buildGrid();ready=true;load(fixture);close();show('game');intro=null;
 pineReady13=reedReady19=emberReady27=true;
 const travel=id=>{close();applyIsland13(id);show('game');path=[];walking=false;target=null;layout.w=360;player.x=30;player.y=450;};
 travel('home');routine.letters266={};Object.assign(opening45(),{pineOpen:true,newsRead:true});routine.npcMet={nell:true,jamie:true,euan:true,mini:true};
 pine46().giftGiven=true;reedState19().introDone=true;springChapter127().supper=true;
 const day=calendar().day+1,at=(d,m=480)=>economy.time=(day+d)*DAY+m-480;
 at(0);routine.letters266={euan:{state:'active',day:calendar().day}};
 travel('pinewatch');assert.ok(shoreReminder300().includes('tonight'));
 at(0,1139);record266('owl181');assert.equal(routine.letters266.euan.state,'active');
 at(0,1152);assert.ok(shoreReminder300().includes('while I’m here'));record266('owl181');assert.equal(shoreReminder300(),'');
 travel('home');assert.ok(shoreReminder300().includes('mailbox'));persist();load(JSON.parse(localStorage.getItem(KEY)));close();show('game');
 letter266('euan');assert.ok($('modalBody').innerHTML.includes('19:12'));close();
 bucket.length=0;bucket.push({species:'mackerel',size:24});openInventory('bag');
 assert.ok($('inventory-catches').innerHTML.includes('1 fresh'));
 console.log('Arrival, evening window, journal time, reload, fresh catch guidance passed');
})();
