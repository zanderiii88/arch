(()=>{
 buildGrid();ready=true;load(fixture);close();applyIsland13('home');show('game');intro=null;
 const calls=[],g={save(){this.n++},restore(){this.n--},n:0,fillRect(...r){assert.ok(r.every(Number.isFinite));calls.push(r)}};
 for(const land of Object.keys(climates184)){
  let rainy=false,dry=false;
  for(let m=480;m<480+1440*5;m+=15){
   const w=sky184(land,m);rainy||=w.rain===1;dry||=!w.rain;
   for(const k of ['wet','shade','wind','rain','mist'])assert.ok(w[k]>=0&&w[k]<=1);
   assert.ok(Math.abs(w.rain-sky184(land,m-.01).rain)<.01);
  }
  assert.ok(rainy&&dry);
 }
 const rain=sky184('home',900);assert.equal(rain.rain,1);assert.equal(rain.wet,1);
 assert.ok(sky184('home',970).wet>0);assert.equal(sky184('home',1030).wet,0);
 for(const scene of ['game','woods','dock','beach','pools','forage','fishing','pots25','minerals27']){
  calls.length=0;weatherPaint184(g,rain,scene,3,false);assert.ok(calls.every(r=>r[2]===W));
  calls.length=0;weatherPaint184(g,rain,scene,3,true);assert.ok(calls.length>1);assert.equal(g.n,0);
  if(scene==='fishing')assert.ok(calls.every(([x,y,w])=>w===W||y<=206||x<=48||x>=W-49));
 }
 calls.length=0;puddles184(g,rain,2,true);assert.ok(calls.length);
 const motion=reduce184.matches;reduce184.matches=false;settings.ambient=true;
 economy.time=420;assert.ok(roam184('frog181',.5)[1]<0);settings.ambient=false;assert.equal(roam184('frog181',.5).join(','),'0,0');
 reduce184.matches=motion;const before=JSON.stringify(sky184());persist();load(JSON.parse(localStorage.getItem(KEY)));assert.equal(JSON.stringify(sky184()),before);
 console.log('Five days on four islands, rain, puddles, fishing clearance, ambient motion and reload passed.');
})();
