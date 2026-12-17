(()=>{
 buildGrid();ready=true;load(fixture);close();applyIsland13('home');show('game');intro=null;
 routine.guides={fishing:true};routine.pots=freshPots();
 const topics=()=>tips244().map(a=>a[0]);
 assert.ok(!topics().includes('Crab pots'));
 show('fishing');pierThought245();assert.ok(routine.guides.pier245);
 show('game');
 assert.ok(openBook101());assert.ok($('modalBody').innerHTML.includes('island clue'));$('bookEntry101-hermit').click();$('backCollection48').click();assert.ok(!$('modalBody').innerHTML.includes('island clue'));
 close();persist();load(JSON.parse(localStorage.getItem(KEY)));close();show('game');assert.ok(routine.guides.entry244&&routine.guides.pier245);
 openFieldJournal13();$('journal77-tips244').click();assert.ok($('modalBody').innerHTML.includes('bright patch'));$('tipsBack244').click();close();
 openPots();assert.ok(topics().includes('Crab pots'));leavePots25();
 pine46().sawLearned=true;assert.ok(topics().includes('Ben’s workbench'));
 console.log('First-use prompts, persistence, journal return and earned reminders passed.');
})();
