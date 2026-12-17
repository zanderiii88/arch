(()=>{
 buildGrid();ready=true;load(fixture);close();show('game');intro=null;
 profile.name='Robin';const chat=id=>{routine.npcMet={nell:true,euan:true,jamie:true,ben:true,mini:true,mona:true};stuartFriend128().visits=3;assert.ok(showFriendTalk143(id,()=>true,()=>{}))};
 for(const pick of [0,1]){
  routine.replies225={};
  for(const [from,[topic,to,title,choices]] of Object.entries(replies225)){
   chat(from);$('friendTopic143-'+topic).click();const stale=$('reply225-'+pick).onclick;stale();assert.equal(stale(),false);
   if(from==='stuart'&&pick===1)assert.ok($('modalBody').innerHTML.includes('Robin'));
   close();assert.equal(later225(to).length,0);
  }
  economy.time+=DAY;persist();load(JSON.parse(localStorage.getItem(KEY)));close();show('game');
  for(const [from,[topic,to,title,choices]] of Object.entries(replies225)){
   chat(to);$('later225-'+from).click();assert.ok($('modalBody').innerHTML.includes(choices[pick][2].slice(0,8)));close();assert.equal(later225(to).length,0);
  }
  load(JSON.parse(localStorage.getItem(KEY)));close();show('game');
  for(const id of Object.keys(replies225))assert.ok(routine.replies225[id].read);
 }
 close();routine.activeIsland='emberstone';show('cottage27');catMode50=false;
 habitat161().advice=true;habitat161().plant=false;
 witches27.mini.space='cottage27';witches27.mini.night=false;
 delete routine.npcMet.mini;habitat161().advice=false;herbState50().seen.catnip=false;medicineState67().pages=[];
 talkWitch27('mini');assert.ok(!dialogue15.choices?.length);assert.ok(dialogue15.lines.at(-1).includes('basket'));assert.equal(dialogue15.lines.length,dialogue15.voices170.length);endDialogue15(false);
 habitat161().advice=true;talkWitch27('mini');assert.ok(dialogue15.choices.length>=2);
 endDialogue15(false);assert.ok(!habitat161().plant);
 talkWitch27('mini');const ask=dialogue15.choices.find(c=>c.label==='Ask about Reedhaven sedge');
 endDialogue15(false);assert.ok(ask.action());$('sedgeAct161').click();$('sedgeAct161').click();assert.ok(habitat161().plant);
 console.log('14 replies: delayed, saved, correct recipient, single read and custom name passed.');
})()
