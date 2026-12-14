(()=>{
 buildGrid();ready=true;load(fixture);close();applyIsland13('home');show('game');intro=null;
 const cal=calendar;let day=0;calendar=()=>({...cal(),day,hour:9,minute:540});
 const known=knownFriend140;knownFriend140=()=>false;
 assert.ok(!kindness188(3));knownFriend140=known;
 Object.assign(pine46(),{jamieMet:true,chopLearned:true,benMet:true,sawLearned:true});
 assert.ok(!kindness188(0));
 const room=fridgeRoom;fridgeRoom=()=>0;assert.ok(!kindness188(3));fridgeRoom=room;
 const bread=routine.fridge.bread||0;
 day=2;routine.post.lastFerry=-1;const boat=boatState;boatState=id=>id==='ferry'?{active:true}:boat(id);
 tickPost();tickPost();assert.equal(routine.fridge.bread,bread+1);assert.equal(unread188(),1);
 assert.ok(!kindness188(4));assert.ok(mailState99().attention);
 persist();load(JSON.parse(localStorage.getItem(KEY)));close();
 assert.equal(unread188(),1);assert.equal(routine.fridge.bread,bread+1);
 openMailbox();$('note188-jamie').click();assert.equal(unread188(),0);$('back188').click();$('note188-jamie').click();
 assert.equal(routine.fridge.bread,bread+1);
 load(JSON.parse(localStorage.getItem(KEY)));assert.equal(unread188(),0);assert.equal(kindness188(5),'ben');
 assert.ok(!routine.notes188.stuart);console.log('Kindness checks passed');
})();
