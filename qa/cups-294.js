(()=>{
 const dockNat236=()=>{
  if(!scheduledBoat('ferry').scheduled){
   assert.ok(callFerry45(),'Nat can take a call');economy.time+=60;
  }
  for(let n=0;n<75;n++)updateBoatMotions(.1);
  assert.ok(ferryAvailable15(),'Nat docked');
 };
 
 const click=id=>{assert.ok($(id),'Missing '+id);return $(id).click();};
 const save=()=>JSON.parse(localStorage.getItem(KEY));
 const dismiss=()=>{if(dialogue15)endDialogue15(false);close();};
 const land=()=>click('skipCrossing13');
 const fresh={version:1,name:'Hannah',appearance:{hair:0,skin:0,outfit:0,style:0}};
 load(fresh);show('game');
 assert.equal(mainQuest97().id,'home');
 assert.equal(devVisit49,false);
 for(const id of ['pinewatch','reedhaven','emberstone'])assert.equal(allowedIsland45(id),false,id);
 assert.equal(stuartRoute132(),false);
 assert.equal(confirmStuartFerry132(),false);
 // Feed the reservation routine two ordinary catch results, then exercise the actual route gate.
 introduceRoute();enterHouse();
 assert.equal(dialogue15.speaker,'self');assert.ok(dialogue15.lines[1].includes('biscuits, love and pot pourri'));assert.ok(dialogue15.shackTour45);assert.match(dialogue15.lines[1],/good cups/);
 for(let i=0;i<3;i++)click('conversationNext15');
 click('conversationChoice15-0');assert.equal(opening45().first284,'chest');
 assert.equal(dialogue15,null);
 persist();load(JSON.parse(localStorage.getItem(KEY)));close();show('game');enterHouse();
 assert.ok(!dialogue15?.shackTour45);console.log('First visit and reload passed');
})();