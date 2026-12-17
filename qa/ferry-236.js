(()=>{
 buildGrid();ready=true;load(fixture);close();show('game');intro=null;
 pineReady13=reedReady19=emberReady27=true;
 opening45().pineOpen=true;project47().complete=true;emberState27().routeDelivered=1;
 const click=id=>$(id).click(),body=()=>$('modalBody').innerHTML;
 const at=(day,min)=>{economy.time=day*DAY+min-480};
 for(let day=0;day<7;day++){
  at(day,480);opening45().recall=null;
  assert.equal(scheduledBoat('ferry').scheduled,[1,3,5,0].includes(calendar().weekday));
  at(day,720);assert.ok(!scheduledBoat('ferry').scheduled);
 }
 assert.ok($('devTravel49').hidden);
 for(const island of ['home','pinewatch','reedhaven','emberstone']){
  close();applyIsland13(island);show('dock');assert.equal(island99(),island);
  opening45().recall=null;at(7,1245);motions.ferry={phase:'away',progress:0};
  assert.ok(!ferryAvailable15());openDockPhone45();const call=$('callFerry45').onclick;call();assert.ok(!call());
  assert.match(body(),/21:45/);assert.ok(!callFerry45());
  if(island==='home'){
   close();load(JSON.parse(localStorage.getItem(KEY)));close();show('dock');intro=null;
   assert.ok(opening45().recall);openDockPhone45();
  }
  click('wait236');assert.equal(calendar().minute,1305);
  for(let i=0;i<75;i++)updateBoatMotions(.1);
  assert.ok(ferryAvailable15());assert.equal(travelRow71('ferry').when.includes('22:45'),true);
  at(7,1365);assert.ok(!ferryAvailable15());assert.ok(!callFerry45());
  at(7,1260);opening45().recall=null;openDockPhone45();assert.match(body(),/finished/);assert.ok(!callFerry45());
  if(island!=='home'){click('camp45');assert.equal(calendar().minute,480);assert.equal(island99(),island);}
 }
 close();applyIsland13('home');stuartOuting130={owner:routine,slot:KEY,arrival132:'ferry'};show('stuartIsland130');at(9,900);
 assert.ok(!ready236(true));assert.ok(callFerry45());assert.ok(!scheduledBoat('ferry').scheduled);economy.time+=60;assert.ok(ready236(true));
 economy.time+=60;assert.ok(!ready236(true));at(9,1260);assert.ok(!callFerry45());
 console.log('Schedule, 20:45 recall, 21:00 cutoff, reload, all regular docks, camping and separate Stuart pickup passed');
})();
