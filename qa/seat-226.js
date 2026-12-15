(()=>{
 buildGrid();ready=true;load(fixture);close();show('game');intro=null;
 routine.activeIsland='pinewatch';Object.assign(pine46(),{jamieMet:true,benMet:true});routine.npcMet={jamie:true,ben:true,nell:true};
 const chat=id=>{showFriendTalk143(id,()=>true,()=>{});$('seat226').click()};
 project47().complete=false;assert.ok(!seatOffer226('jamie'));project47().complete=true;
 chat('jamie');$('seatCommit226').click();endDialogue15(false);assert.ok(sideQuests97().some(q=>q.id==='seat226'));
 timber43().boards=2;chat('ben');const give=$('seatCommit226').onclick;give();assert.equal(give(),false);assert.equal(timber43().boards,1);endDialogue15(false);
 assert.ok(!seatReady226());economy.time+=DAY;persist();load(JSON.parse(localStorage.getItem(KEY)));close();
 assert.ok(seatReady226());routine.activeIsland='home';show('dock');chat('nell');assert.ok(dialogue15.lines.join(' ').includes('gull'));endDialogue15(false);
 assert.ok(!sideQuests97().some(q=>q.id==='seat226'));assert.ok(!seatOffer226('nell'));
 assert.ok(furnitureRects.bench);
 console.log('Bench: work gate, handoff, board spend, overnight reload, Nat and checklist passed.');
})()
