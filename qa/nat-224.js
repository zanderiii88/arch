(()=>{
 buildGrid();ready=true;artReady29=true;player29=new Proxy({}, {get:(_,k)=>k==="track"?()=>({}):()=>{}});brothers29=player29;
 load(fixture);assert.ok(!routine.natMemory224);
 for(const [choice,key,other,ps] of [[0,'visitor','tea','wee boat'],[1,'tea','visitor','biscuits']]){
 close();show('creator');$('name').value='Robin';$('islandName').value='Isle';newIsland12();finishArrival();
 for(let i=0;i<10;i++){
 assert.equal(dialogue15.index,i);assert.equal(merchantOptions31('nell').surprised,i===2);
 if(i===2)assert.equal(dialogue15.lines[i],'Robin?!');
 if(i<9)$('conversationNext15').click();
 }
 assert.ok($('conversationNext15').disabled);
 $('conversationChoice15-'+choice).click();assert.equal(routine.natMemory224,key);
 endDialogue15(false);load(JSON.parse(localStorage.getItem(KEY)));close();show('game');
 assert.equal(routine.natMemory224,key);assert.ok(!routeOpen13());
 opening45().pineOpen=true;readOpeningNews45();assert.ok($('modalBody').innerHTML.includes(ps));close();
 showFriendTalk143('nell',()=>true,()=>{});assert.ok(!$('modalBody').innerHTML.includes('friendTopic143-'+other));
 $('friendTopic143-'+key).click();assert.ok(friendState143('nell').heard.includes(key));endDialogue15(false);close();
 }
 const old=JSON.parse(localStorage.getItem(KEY));delete old.routine.natMemory224;
 load(old);close();show('game');showFriendTalk143('nell',()=>true,()=>{});
 $('wellies224').click();for(let i=0;i<5;i++){assert.equal(merchantOptions31('nell').surprised,i===3);$('conversationNext15').click();}
 $('conversationChoice15-0').click();assert.equal(routine.natMemory224,'tea');
 console.log('Both memories, portrait timing, personalised bulletin, topic gates, legacy and reload passed.');
})()
