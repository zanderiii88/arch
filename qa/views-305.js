(()=>{
 buildGrid();ready=artReady29=true;player29=new Proxy({}, {get:(_,k)=>k==='track'?()=>({}):()=>{}});brothers29=player29;pineReady13=reedReady19=emberReady27=true;
 function start(id){close();profile=null;practice302=false;show('menu');menu302();assert.ok($('try302-'+id).onclick(),id);}
 for(const [id,label,land] of field304){
  start(id);assert.ok(liveFieldCamera126());assert.equal(photoSession19.field.island,land);
  $("swap305").onclick();photoSession19.still=2;drawPhoto19(clock);assert.equal(photoSession19.shot304?.subject.id,fieldSubjects126()[1].id);assert.ok(takePhoto19());close();photoSession19.age+=2;$("swap305").onclick();
  const a=fieldSubjects126()[0];photoSession19.aim={x:Math.min(430,a.x),y:a.y};photoSession19.still=2;drawPhoto19(clock);
  assert.ok(photoSession19.shot304);assert.ok(takePhoto19());assert.equal(fieldPhotos126()[land].species,a.id);
 }
 start('axe');const b=$('swingTree43');b.onpointerdown({pointerId:1,button:0});assert.ok(windup304?.pose>0);b.onpointercancel({pointerId:1});assert.equal(windup304,null);
 b.onpointerdown({pointerId:1,button:0});b.onpointerup({pointerId:1,detail:1});assert.ok(treeSwing44.start<clock);
 start('river');scoopPan75();const p=$('panCanvas75');p.getBoundingClientRect=()=>({left:0,top:0,width:512,height:360});
 const event=(x,y)=>({clientX:x,clientY:y,pointerId:2,preventDefault(){}});
 p.onpointerdown(event(180,160));p.onpointermove(event(312,160));assert.ok(panSession75.offset304>0);p.onpointermove(event(117,160));assert.ok(panSession75.offset304<0);p.onpointerup(event(117,160));assert.equal(panSession75.offset304,0);
 start('stream');
 for(const w of wood85){
  const c=$('waterwayCanvas85');c.getBoundingClientRect=()=>({left:0,top:0,width:512,height:480});
  c.onpointerdown(event(w.x,w.y));c.onpointerup(event(418,165));assert.ok(!waterwayScene85.pending);
  c.onpointerdown(event(w.x,w.y));
  for(let i=0;i<runs304[w.id].length;i++){const r=eddy304(waterwayScene85,w.id,i);c.onpointermove(event(r.x,r.y));}
  c.onpointermove(event(418,165));c.onpointerup(event(418,165));assert.equal(waterwayScene85.pending,w.id);tickInterface(.01);
 }
 assert.ok(waterwayRestored85());
 console.log('Four field cameras, axe hold and cancel, live pan and three waterway routes passed');
})();
