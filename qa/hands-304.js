(()=>{
 buildGrid();ready=true;pineReady13=reedReady19=emberReady27=true;
 load(fixture);close();intro=null;applyIsland13('home');project47().complete=true;show('house');
 routine.garden120={};openGarden120();
 function drag(x,y,u,v){
  const c=$('bed304-carrot');c.getBoundingClientRect=()=>({left:0,top:0,width:288,height:116});
  c.onpointerdown({clientX:x,clientY:y,pointerId:1});
  c.onpointermove({clientX:u,clientY:v,pointerId:1});c.onpointerup({pointerId:1});
 }
 for(const x of [60,140,220])drag(x,60,x,12);
 assert.equal(bed304(gardenCrops120[0]).weeds,0);
 drag(40,45,240,45);assert.equal(bed304(gardenCrops120[0]).soil,7);
 for(const x of [60,140,220])drag(x,60,x,60);
 assert.equal(gardenPlots120().carrot.wateredAt,null);
 drag(240,60,50,60);assert.ok(gardenPlots120().carrot.wateredAt>=0);
 economy.time+=3*DAY;openGarden120();const old=kitchenState38().pantry.carrot||0;drag(60,60,60,14);
 assert.equal(kitchenState38().pantry.carrot,old+2);assert.ok(!gardenPlots120().carrot);
 close();show('game');economy.time=60;coopState39().built=true;stormState72().cleared=[0,1,2,3];openCoop39();
 const h=coopScene39.hens[0];assert.ok(pet304(coopScene39,h.x,h.y));assert.equal(h.love304,clock);
 close();applyIsland13('emberstone');show('game');openMinerals27();
 const node=mineralPatch27().nodes[0];
 for(let i=0;i<2;i++){strike304(node);clock+=.25;drawMinerals27(clock);clock+=.4;drawMinerals27(clock);}
 assert.equal(node.clean,1);assert.ok(recordMineral27(0));assert.ok(!recordMineral27(0));
 close();applyIsland13('reedhaven');show('photo19');reedState19().camera=true;reedState19().introDone=true;settings.ambient=true;
 beginPhoto19();photoSession19.age=11;photoSession19.still=2;const a=subjects19().find(v=>v.id==='dragonfly');
 photoSession19.aim={x:a.x,y:a.y};drawPhoto19(clock);assert.ok(takePhoto19());assert.equal(reedState19().photos.dragonfly.x,a.x);
 close();const site=fieldSites126.reedhaven,pos=dart304(3,site.x,site.y,.8);
 fieldPhotos126().reedhaven={island:'reedhaven',species:'dragonfly',quality:1,pose:0,day:1,aimX:site.x,aimY:site.y,...pos};
 persist();load(JSON.parse(localStorage.getItem(KEY)));assert.equal(fieldPhotos126().reedhaven.x,pos.x);
 for(const w of wood85){
  const s={age:1},d={id:w.id,p:w,step:0};
  for(let i=0;i<runs304[w.id].length;i++)guide304(s,d,eddy304(s,w.id,i));
  assert.ok(!d.blocked);assert.equal(d.step,runs304[w.id].length);
 }
 console.log('Garden cycle, hen, two strikes, photo capture, moving photo reload, current paths passed');
})();
