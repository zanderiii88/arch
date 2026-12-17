(()=>{
 buildGrid();ready=true;load(fixture);close();applyIsland13('home');show('game');intro=null;
 const act={
 beach(cancel){beachHeld={item:{type:'glass'},x:420,y:660};releaseBeach(cancel);},
 pool(cancel){poolHeld={type:'animal',item:{kind:'crab',size:3,x:400,y:650}};releasePool(cancel);},
 pot(){routine.pots||=freshPots();routine.pots[0]={readyAt:absoluteMinute(),catch:null};assert.ok(collectPot(0,false));assert.ok(!collectPot(0,false));}
 };
 const reload=()=>{close();persist();load(JSON.parse(localStorage.getItem(KEY)));close();show('game');};
 opening45().pineOpen=true;project47().complete=false;act.beach();act.pool();act.pot();
 assert.ok(!routine.fares277?.bits.length);project47().complete=true;
 act.pool(true);act.beach(true);assert.ok(!routine.fares277?.bits.length);
 let n=0;
 for(const a of Object.keys(act))for(const b of Object.keys(act)){
  if(a===b)continue;
  const c=Object.keys(act).find(k=>k!==a&&k!==b);
  routine.fares277={bits:[]};routine.npcMet.nell=true;opening45().pineOpen=true;project47().complete=true;
  routine.skipper241={pool:true,pot:true};
  act[a]();act[a]();act[b]();assert.equal(routine.fares277.bits.length,2);assert.ok(!fareTalk277('nell'));
  act[c]();assert.deepEqual(routine.fares277.bits,[a,b,c]);assert.ok(fareTalk277('nell'));
  if(!n)reload();
  routine.npcMet.nell=true;
  showFriendTalk143('nell',()=>true,()=>{});$('cup277').click();const stale=$('fare277-0').onclick;$('later277').click();assert.equal(stale(),false);
  $('cup277').click();$('fare277-'+(n%2)).click();assert.equal(routine.fares277.choice,n%2);
  if(n<2)reload();
  assert.ok(!fareTalk277('nell'));openFieldJournal13();$('journal77-fares277').click();assert.ok($('modalBody').innerHTML.includes(fareReplies277[n%2][2]));close();n++;
 }
 console.log('Six orders, duplicate protection, cancellations, deferred conversation, both replies and journal reload passed');
})()
