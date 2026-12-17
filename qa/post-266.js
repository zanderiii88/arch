(()=>{
 buildGrid();ready=true;load(fixture);close();show('game');intro=null;
 pineReady13=reedReady19=emberReady27=true;
 const travel=id=>{close();applyIsland13(id);show('game');path=[];walking=false;target=null;layout.w=360;player.x=30;player.y=450;};
 travel('home');routine.letters266={};Object.assign(opening45(),{pineOpen:true,newsRead:true});routine.npcMet={nell:true,jamie:true,euan:true,mini:true};
 pine46().giftGiven=true;reedState19().introDone=true;springChapter127().supper=true;
 const day=calendar().day+1,at=(d,m=480)=>economy.time=(day+d)*DAY+m-480;
 const mail=id=>routine.letters266[id],read=id=>{openMailbox();assert.ok($('modalBody').innerHTML.includes('letter266-'+id));$('letter266-'+id).click();};
 const act=()=>{const fn=$('act266').onclick;assert.ok(fn());assert.ok(!fn());close();};
 const pick=()=>{beachHeld={item:{type:'shell'},x:420,y:640};releaseBeach(false);};
 for(const [i,id] of ['nell','euan','jamie','mini'].entries()){
  const d=i*4;at(d);morning266();assert.equal(mail(id).state,'new');read(id);$('back266').click();close();assert.equal(mail(id).state,'later');
  if(!i){pick();assert.equal(mail(id).state,'later');}
  read(id);act();assert.equal(mail(id).state,'active');assert.ok(sideQuests97().some(q=>q.id==='letter266-'+id));
  if(!i){
   persist();load(JSON.parse(localStorage.getItem(KEY)));close();show('game');assert.equal(mail(id).state,'active');
   routine.npcMet={nell:true,jamie:true,euan:true,mini:true};pine46().giftGiven=true;reedState19().introDone=true;springChapter127().supper=true;opening45().pineOpen=true;
   pick();
  }
  if(i===2){poolHeld={type:'animal',item:{kind:'crab',size:4,x:400,y:650}};releasePool(false);assert.equal(mail(id).size,4);}
  if(i===1||i===3){
   travel(i===1?'pinewatch':'emberstone');
   at(d,1320);paintVisitor181(landBtn181,landVisitor181);assert.ok(landBtn181.onclick());close();assert.equal(mail(id).state,'active');
   at(d+1,1140);paintVisitor181(landBtn181,landVisitor181);assert.ok(landBtn181.onclick());close();travel('home');
  }
  assert.equal(mail(id).state,'ready');read(id);
  if(i===1)console.log(JSON.stringify({k:'owl',cls:$('modal').className,body:$('modalBody').innerHTML,title:letters266[id].title,eyebrow:'NEIGHBOUR POST'}));act();assert.equal(mail(id).state,'sent');morning266();assert.equal(mail(id).state,'sent');
  at(d+2);morning266();assert.equal(mail(id).state,'reply');read(id);assert.equal(mail(id).state,'done');close();
  at(d+3);morning266();assert.equal(Object.keys(routine.letters266).length,i+1);
 }
 persist();load(JSON.parse(localStorage.getItem(KEY)));close();show('game');assert.equal(Object.values(routine.letters266).filter(n=>n.state==='done').length,4);
 console.log('Four letters, deferred acceptance, spacing, repeated sightings, time windows, reply and archive passed');
})()
