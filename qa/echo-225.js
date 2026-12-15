(()=>{
 buildGrid();ready=true;load(fixture);close();show('game');intro=null;
 profile.name='Robin';const chat=id=>{routine.npcMet={jamie:true,ben:true,mini:true,mona:true};stuartFriend128().visits=3;assert.ok(showFriendTalk143(id,()=>true,()=>{}))};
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
 console.log('10 replies: delayed, saved, correct recipient, single read and custom name passed.');
})()
