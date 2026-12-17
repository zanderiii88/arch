(()=>{
 buildGrid();ready=true;artReady29=true;player29=new Proxy({}, {get:(_,k)=>k==="track"?()=>({}):()=>{}});brothers29=player29;
 load(fixture);assert.ok(!routine.natMemory224);
 close();show('creator');$('name').value='Robin';$('islandName').value='Isle';newIsland12();finishArrival();
 const scene=dialogue15,lines=[];
 while(dialogue15){
  const d=dialogue15;assert.ok(d===scene&&lines.length<20);
  assert.ok(!d.choices?.length&&!$('conversationNext15').disabled);
  assert.equal(merchantOptions31('nell').surprised,d.index===2);
  if(d.index===2)assert.equal(d.lines[d.index],'Robin?!');
  lines.push([d.speaker,d.lines[d.index]]);
  $('conversationNext15').click();
 }
 assert.equal(lines.at(-4)[0],'self');assert.ok(lines.at(-4)[1].includes('Did he leave a name?'));
 assert.equal(lines.at(-3)[0],'nell');assert.ok(lines.at(-3)[1].includes('ask around'));
 assert.equal(mainQuest97().id,'home');assert.equal(routine.natMemory224,'visitor');
 const save=localStorage.getItem(KEY);
 for(const [key,other,ps] of [['visitor','tea','wee boat'],['tea','visitor','biscuits']]){
 const data=JSON.parse(save);if(key==='tea')data.routine.natMemory224='tea';
 load(data);close();show('game');
 assert.equal(routine.natMemory224,key);assert.ok(!routeOpen13());
 opening45().pineOpen=true;readOpeningNews45();assert.ok($('modalBody').innerHTML.includes(ps));close();
 showFriendTalk143('nell',()=>true,()=>{});assert.ok(!$('modalBody').innerHTML.includes('friendTopic143-'+other));
 $('friendTopic143-'+key).click();assert.ok(friendState143('nell').heard.includes(key));endDialogue15(false);close();
 }
 load(JSON.parse(save));close();show('game');
 for(const visits of [1,2]){
  stuartFriend128().visits=visits;
  showFriendTalk143('nell',()=>true,()=>{});$('friendTopic143-visitor').click();
  assert.equal(dialogue15.lines.join(' ').includes('Stuart'),visits===2);
  assert.ok(!dialogue15.choices);endDialogue15(false);close();
 }
 const old=JSON.parse(localStorage.getItem(KEY));delete old.routine.natMemory224;
 load(old);close();show('game');showFriendTalk143('nell',()=>true,()=>{});
 $('wellies224').click();for(let i=0;i<6;i++){assert.equal(merchantOptions31('nell').surprised,i===3);$('conversationNext15').click();}
 $('conversationChoice15-0').click();assert.equal(routine.natMemory224,'tea');
 console.log('Both memories, portrait timing, personalised bulletin, topic gates, legacy and reload passed.');
})()
