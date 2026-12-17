(()=>{
 buildGrid();ready=true;load(fixture);close();show('game');intro=null;visitorState80().seen=true;
 const chat=()=>showFriendTalk143('stuart',()=>true,()=>{}),body=()=>$('modalBody').innerHTML;
 for(const i of [0,1]){
  routine.wager270=null;stuartFriend128().visits=1;assert.ok(!ferryGame270('stuart'));
  stuartFriend128().visits=2;assert.ok(!ferryGame270('nell'));chat();$('ferry270').click();$('again270').click();assert.ok(!routine.wager270);
  $('ferry270').click();$('guess270-'+i).click();assert.ok(!ferryGame270('stuart'));close();
  economy.time+=DAY;persist();load(JSON.parse(localStorage.getItem(KEY)));close();show('game');
  chat();$('ferry270').click();assert.ok(body().includes(wagers270[i][2]));close();
  load(JSON.parse(localStorage.getItem(KEY)));assert.ok(routine.wager270.done);assert.ok(!ferryGame270('stuart'));
 }
 console.log('Both cargo stories passed');
})();
