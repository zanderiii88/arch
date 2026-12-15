(()=>{
 buildGrid();ready=true;load(fixture);close();applyIsland13('home');show('game');intro=null;
 const walk=()=>{for(let i=0;path.length&&i<500;i++)update(.1);assert.equal(path.length,0);};
 Object.assign(player,{x:358,y:310});assert.ok(mapMail99());assert.ok(path.length);assert.ok($('modal').classList.contains('hidden'));walk();
 assert.ok(!$('modal').classList.contains('hidden'));close();
 for(const l of routine.post.letters)l.read=true;openMailbox();assert.ok($('modalBody').innerHTML.includes('Old letters'));close();
 rodStory73().ready=false;rodStory73().found=[];routine.discovery116.kit=true;
 for(const i of [1,0,2]){assert.ok(awardRepair96(i));close();toggleChecklist(true);assert.ok($('requestChecklist').innerHTML.includes('Sturdy twig'));toggleChecklist(false);}
 assert.ok($('requestChecklist').innerHTML.includes('All parts found'));
 persist();load(JSON.parse(localStorage.getItem(KEY)));assert.ok(repairReady73());
 console.log('Walking to postbox, read letters, concurrent rod checklist and reload passed.');
})();
