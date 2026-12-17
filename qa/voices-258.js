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
 for(const joined of [true,false]){
  routine.heard187=Array.from({length:12},(_,id)=>({id,day:0,joined:false}));
  economy.time=34*DAY+60;
  timber43().made=0;herbState50().deliveries=0;routine.skipper241={pool:true,pot:true,name:'Wee Jean'};
  for(const group of [0,1,2]){at(group);assert.ok(!pair187(),'early '+group);}
  timber43().made=2;herbState50().deliveries=1;routine.skipper241.return257='pool';
  for(const group of [0,1,2]){at(group);hear(group+12,joined);}
  economy.time+=DAY;at(0);assert.ok(!pair187());at(1);assert.ok(!pair187());
  economy.time+=6*DAY;
  for(const group of [0,1,2]){
   at(group);const expected=tale258(group+15)[3];
   assert.ok(expected.join(' ').includes((joined?['new frame','flask','map']:['fringe','gate','family'])[group]));
   hear(group+15,true);
  }
  show('game');at(0);assert.ok(!pair187());routine.activeIsland='home';persist();
  load(JSON.parse(localStorage.getItem(KEY)));close();show('game');assert.equal(heard187().length,18);
  memories187();const text=$('modalBody').innerHTML;
  assert.ok(text.includes(joined?'tiny map':'whole family'));assert.ok(text.includes('Tea for two'));assert.ok(text.includes('Emberstone'));
  const old=$('voices258-1').onclick;$('voices258-2').click();old();
  assert.ok(!$('modalBody').innerHTML.includes('Level ground'));assert.ok($('modalBody').innerHTML.includes('Tea for two'));
  $('voices258-0').click();assert.ok($('modalBody').innerHTML.includes('Level ground'));
  if(joined)console.log(JSON.stringify({k:'voices',cls:$('modal').className,body:$('modalBody').innerHTML,title:'Overheard',eyebrow:'ISLAND VOICES'}));
  close();Object.assign(routine.npcMet,{mini:true,mona:true,pip:true,mara:true});opening45().pineOpen=true;
 }
 at(1);routine.heard187=[{id:1,day:0,joined:false}];springChapter127().supper=true;herbState50().catnipKnown=false;
 assert.notEqual(pair187()?.id,4);herbState50().catnipKnown=true;assert.equal(pair187()?.id,4);
 console.log('Six new encounters, both sets of choices, delay, milestones, journal replay and herb reveal passed.');
})();
