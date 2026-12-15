(()=>{
 buildGrid();ready=true;load(fixture);close();show('game');intro=null;profile.name='Robin';routine.activeIsland='home';
 const click=id=>$(id).click(),next=()=>click('conversationNext15');
 settingsPanel();click('renameIsland');$('renameIslandInput').value="Finch & O'Brien";click('saveIslandName');
 assert.equal(islandLabel(),"Finch & O'Brien");assert.ok(friends143.nell.topics.lunch[1].includes(islandLabel()));
 opening45().started=false;assert.ok(mainQuest97().title.includes(islandLabel()));
 economy.time=6*60;assert.equal(guest229(),null);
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
 routine.npcMet={mini:true,jamie:true};routine.seat226={accepted:true,day:0,thanks:true};routine.stream228={begun:true,leaf:'gold',told:true};
 const seen=new Set();
 for(let n=0;n<3;n++){
  const id=guest229();assert.ok(id);assert.ok(!seen.has(id));seen.add(id);
  assert.equal(outing186(),neighbours229[id].spot);
  assert.ok(greet229(id));assert.equal($('conversationName15').textContent,friends143[id].name);
  if(!n){endDialogue15(false);assert.equal(guest229(),id);assert.ok(greet229(id));}
  next();next();click('conversationChoice15-'+n%2);next();next();assert.ok(!dialogue15);assert.ok(!guest229());
  economy.time+=DAY;persist();load(JSON.parse(localStorage.getItem(KEY)));close();show('game');
  assert.equal(routine.guests229[id].choice,n%2);
 }
 assert.ok(!guest229());assert.equal(seen.size,3);
 settingsPanel();click('renameIsland');$('renameIslandInput').value='Gull & Rock';click('saveIslandName');
 openFieldJournal13();click('journal77-visitors229');const body=$('modalBody').innerHTML;
 assert.ok(body.includes('Gull &amp; Rock'));assert.ok(!body.includes('Old Rayne'));assert.ok(!body.includes('Finch'));
 console.log('Renaming, three neighbours, missed visits, journal, custom names and reload passed');
})()
