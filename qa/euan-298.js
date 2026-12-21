(()=>{
 buildGrid();ready=true;load(fixture);close();show('game');intro=null;pineReady13=reedReady19=true;
 routine.npcMet={};routine.fieldNotes100=false;applyIsland13('pinewatch');pineState13().patch=null;startForage13();
 for(const i of forestPatch13.items.filter(i=>woodlandRects[i.type]))for(let n=0;n<10;n++)brushForest13(i.x,i.y,4);
 assert.ok(!$('forestHint13').textContent.includes('coins'));assert.equal(claimResearch16(),0);
 $('forestExit13').click();applyIsland13('reedhaven');show('photo19');talkEuan19();
 assert.ok(dialogue15.lines.join(' ').includes('earlier sightings'));
 assert.ok(dialogue15.choices.some(c=>c.label.includes('camera')));
 const offer=dialogue15.choices.find(c=>c.label.includes('Show my journal'));assert.ok(offer);
 const amount=researchDue16().reduce((n,m)=>n+m.coins,0);assert.ok(amount>=55);
 endDialogue15(false);offer.action();const pay=$('claimResearch16').onclick,n=economy.coins;
 pay();pay();assert.equal(economy.coins,n+amount);assert.ok($('modalBody').innerHTML.includes('All three from Pinewatch'));
 close();persist();load(JSON.parse(localStorage.getItem(KEY)));close();show('photo19');assert.equal(claimResearch16(),0);
 console.log('Prior sightings, introduction, camera access, payment, duplicate tap and reload passed');
})();
