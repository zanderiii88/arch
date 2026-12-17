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
 const at=(group)=>{
  close();show('game');path=[];target=null;walking=false;
  if(group===0){routine.activeIsland='pinewatch';resetResidents20();actor(residents20.jamie,200);actor(residents20.ben,280);}
  if(group===1){routine.activeIsland='emberstone';resetWitches27();actor(witches27.mini,260);actor(witches27.mona,200);springGuide127=()=>null;}
  if(group===2){routine.activeIsland='home';show('dock');scenePath15=[];sceneTarget15=null;dockCamera26=220;
   for(const k of ['shop','trader'])Object.assign(motions[k],{phase:'docked',progress:1});}
 };
 Object.assign(routine.npcMet,{mini:true,mona:true,pip:true,mara:true});
 opening45().pineOpen=true;
 visitorState80().seen=true;
 for(const joined of [true,false]){
  economy.time=34*DAY+60;routine.heard187=[0,1,2].map(id=>({id,day:1,joined:false}));
  stuartFriend128().visits=1;at(0);assert.notEqual(pair187()?.id,18);
  stuartFriend128().visits=2;
  for(const group of [0,1,2]){at(group);hear(18+group,joined);}
  economy.time+=DAY;
  for(const group of [0,1,2]){at(group);assert.notEqual(pair187()?.id,21+group);}
  economy.time+=6*DAY;show('game');routine.activeIsland='home';persist();load(JSON.parse(localStorage.getItem(KEY)));close();show('game');
  const words=joined?['Eleven','windowsill','rings']:['inch','chicks','verse'];
  for(const group of [0,1,2]){
   at(group);assert.ok(tale258(21+group)[3].join(' ').includes(words[group]));hear(21+group,true);
  }
  show('game');routine.activeIsland='home';persist();load(JSON.parse(localStorage.getItem(KEY)));close();show('game');
  memories187();for(const word of words)assert.ok($('modalBody').innerHTML.includes(word));close();
  Object.assign(routine.npcMet,{mini:true,mona:true,pip:true,mara:true});
 }
 console.log('All three pairs, both choices, timing, reload and journal passed');
})();
