(()=>{
 buildGrid();ready=true;load(fixture);close();show('game');intro=null;
 profile.islandName='Fern & Finch';routine.fieldNotes100=false;routine.npcMet={};
 const task=()=>sideQuests97().find(q=>q.id==='survey299');
 const r=research16();Object.assign(r.seen,{mackerel:true,herring:true,plaice:true,goby:true});r.paid=[];assert.ok(!task());
 routine.npcMet.euan=routine.fieldNotes100=true;
 assert.ok(euanLead299().includes('Fern & Finch'));assert.ok(!euanLead299().includes('pollock'));const n=surveyTotal299();assert.ok(n>0);assert.ok(task().counts.includes(String(n)));
 openFieldJournal13();assert.ok($('modalBody').innerHTML.includes(n+' coins ready'));
 $('journal77-research100').click();const html=$('modalBody').innerHTML;
 assert.ok(html.includes('Fern &amp; Finch'));assert.ok(!html.includes('id="claimResearch16"'));assert.equal(claimResearch16(),0);
 close();reedReady19=true;applyIsland13('reedhaven');show('photo19');openResearch16();
 const before=economy.coins;$('claimResearch16').click();assert.equal(economy.coins,before+n);assert.ok(!task());assert.ok($('modalBody').innerHTML.includes('Already shared'));
 close();persist();load(JSON.parse(localStorage.getItem(KEY)));assert.ok(!task());assert.equal(surveyTotal299(),0);
 console.log('Gating, custom island name, field notes card, research payment, checklist and reload passed');
})();
