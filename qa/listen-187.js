(()=>{
 buildGrid();ready=true;load(fixture);close();show('game');intro=null;path=[];walking=false;target=null;
 routine.activeIsland='pinewatch';resetResidents20();Object.assign(pine46(),{jamieMet:true,benMet:true,giftGiven:true});
 Object.assign(project47(),{jamieDelivered:true,benDelivered:true,complete:true});
 const actor=(a,x)=>Object.assign(a,{x,y:345,space:'game',moving:false,route:[],night:false});
 actor(residents20.jamie,200);actor(residents20.ben,280);
 const next=()=>$('conversationNext15').click();
 const hear=(i,join)=>{
  const p=pair187();assert.equal(p?.id,i);assert.ok(listen187(p));
  const t=tale258(i);
  for(let j=0;j<t[3].length;j++){assert.equal(dialogue15.speaker,t[1+j%2]);next();}
  assert.ok(dialogue15);$('conversationChoice15-'+(join?0:1)).click();
  if(join){assert.equal(dialogue15.speaker,'self');next();next();}
  assert.ok(!dialogue15);assert.equal(focus187,null);assert.equal(heard187().at(-1).joined,join);assert.ok(!pair187());
 };
 pine46().benMet=false;assert.equal(pair187(),null);pine46().benMet=true;
 refresh187();assert.ok(cues187[0].onclick);const stale=cues187[0].onclick;
 residents20.ben.moving=true;assert.equal(stale(),false);residents20.ben.moving=false;
 stale();next();$('conversationClose15').click();assert.equal(heard187().length,0);assert.ok(!focus187);
 hear(0,true);
 routine.activeIsland='emberstone';resetWitches27();actor(witches27.mini,260);actor(witches27.mona,200);
 Object.assign(routine.npcMet,{mini:true,mona:true,pip:true,mara:true});herbState50().catnipKnown=true;springChapter127().supper=true;springGuide127=()=>null;
 hear(1,false);
 routine.activeIsland='home';show('dock');scenePath15=[];sceneTarget15=null;dockCamera26=0;
 economy.time=6*1440+60;assert.equal(calendar().weekday,0);
 routine.npcMet.pip=false;assert.ok(!scheduledBoat('shop').scheduled);routine.npcMet.pip=true;
 for(const k of ['shop','trader']){assert.ok(scheduledBoat(k).scheduled);Object.assign(motions[k],{phase:'docked',progress:1});}
 dockCamera26=220;opening45().pineOpen=true;
 assert.equal(pair187()?.id,2);
 motions.shop.phase='leaving';assert.ok(!pair187());motions.shop.phase='docked';
 hear(2,true);economy.time+=7*1440;hear(5,false);economy.time+=7*1440;hear(8,true);
 show('game');routine.activeIsland='pinewatch';actor(residents20.jamie,200);actor(residents20.ben,280);hear(3,false);economy.time+=1440;assert.ok(!pair187());reedChapter125().repaired=true;hear(6,true);
 routine.activeIsland='emberstone';actor(witches27.mini,260);actor(witches27.mona,200);hear(4,true);economy.time+=1440;springChapter127().restored=true;hear(7,true);
 routine.seat226={accepted:true,day:0,thanks:true};routine.replies225={mini:{read:true,pick:1,day:0}};
 economy.time+=1440;hear(10,true);
 routine.activeIsland='pinewatch';actor(residents20.jamie,200);actor(residents20.ben,280);hear(9,true);
 routine.activeIsland='home';show('dock');dockCamera26=220;economy.time=34*1440+60;
 for(const k of ['shop','trader'])Object.assign(motions[k],{phase:'docked',progress:1});
 hear(11,true);show('game');
 routine.activeIsland='home';persist();load(JSON.parse(localStorage.getItem(KEY)));close();show('game');assert.equal(heard187().length,12);
 assert.equal(tales187.length,24);
 openFieldJournal13();$('journal77-heard187').click();assert.ok($('modalBody').innerHTML.includes('The good hammer'));$('journalBack187').click();
 console.log('Twelve scenes, interrupted exchange, missing or moving actors, daily limits and journal reload passed.');
})();
