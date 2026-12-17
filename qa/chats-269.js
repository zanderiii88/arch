(()=>{
 buildGrid();ready=true;load(fixture);close();show('game');intro=null;
 const body=()=>$('modalBody').innerHTML;
 const chat=id=>{routine.npcMet={nell:true,euan:true,jamie:true,ben:true,mini:true,mona:true};assert.ok(showFriendTalk143(id,()=>true,()=>{}));};
 const reload=()=>{close();persist();load(JSON.parse(localStorage.getItem(KEY)));close();show('game');};
 assert.deepEqual(Object.keys(chats269).sort(),Object.keys(letters266).sort());
 for(const pick of [0,1]){
  economy.time+=DAY;routine.letters266={};
  for(const [key,[first,second,title,opening,options]] of Object.entries(chats269)){
   const n=routine.letters266[key]={day:calendar().day,state:'reply'};
   chat(first);assert.ok(!body().includes('post269-'+key));close();
   letter266(key);assert.ok(body().includes('stay for a chat'));close();
   chat(first);$('post269-'+key).click();assert.ok(body().includes(opening));
   const stale=$('choice269-0').onclick;$('return269').click();assert.ok(!stale());assert.equal(n.pick269,undefined);
   $('post269-'+key).click();
   if(!pick&&key==='capsule')console.log(JSON.stringify({k:'chat',cls:$('modal').className,body:body(),title,eyebrow:'AFTER THE POST'}));
   const decide=$('choice269-'+pick).onclick;assert.ok(decide());assert.ok(!decide());assert.ok(body().includes(options[pick][1]));
   close();assert.ok(!topics269(second).some(([k])=>k===key));
  }
  economy.time+=DAY;reload();
  for(const [key,[first,second,title,opening,options]] of Object.entries(chats269)){
   chat(second);assert.ok(body().includes('post269-'+key));$('post269-'+key).click();
   assert.ok(body().includes(options[pick][2]));close();assert.ok(!topics269(second).some(([k])=>k===key));
  }
  reload();chat('nell');close();writeFriendPage140();
  for(const [key,[,,,,options]] of Object.entries(chats269)){
   assert.ok(routine.letters266[key].told269);assert.ok(body().includes(options[pick][2]));
  }
  close();
 }
 console.log('All six letters, 12 branches, deferred selection, stale inputs, day gates, recipients, journal and reload passed');
})()
