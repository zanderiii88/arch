const assert=require('node:assert/strict');
require('../golf-v304.js');
const {holes,outing,terrain,land,create,shoot,step}=Golf86;
assert.equal(holes.length,9);
assert.deepEqual(holes.slice(0,3),outing);
function run(s,a,p,mode='chip'){
 assert.ok(shoot(s,Math.cos(a)*p,Math.sin(a)*p,mode));
 for(let i=0;i<1000&&s.moving;i++)step(s,1/120);
 assert.equal(s.moving,false);
 return s;
}
for(const h of holes){
 assert.equal(terrain(h,...h.tee),'grass');
 assert.equal(terrain(h,...h.cup),'grass');
 assert.ok(h.coast.length>=20);
 assert.ok(h.groves.length>=3);
}
assert.equal(terrain(holes[3],90,208),'water','real gap between tee and middle islet');
assert.equal(terrain(holes[3],108,155),'grass','landing islet');
assert.equal(terrain(holes[7],110,172),'water','south tidal pool');
assert.equal(terrain(holes[7],146,111),'water','north tidal pool');
assert.ok(land(59,172,holes[7])&&land(187,172,holes[7]),'both banks are playable');

// The new greens are different sizes and none paints over a hazard.
const inside=(points,x,y)=>points.reduce((found,[a,b],i)=>{
 const [c,d]=points.at(i-1);
 return (b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a?!found:found;
},false);
const surfaces=holes.slice(3).map(h=>{
 assert.ok(inside(h.green,...h.cup),h.name+' cup on the green');
 let area=0;
 for(let y=0;y<120;y++)for(let x=0;x<240;x++){
  if(!inside(h.green,x+.5,y+.5))continue;
  area++;
  assert.equal(terrain(h,x+.5,y+.5),'grass',h.name+' no green over a hazard');
  assert.ok(!h.rocks.some(([a,b,r])=>Math.hypot(x+.5-a,y+.5-b)<r+3),h.name+' green clear of rocks');
 }
 return area;
});
assert.ok(Math.max(...surfaces)>4*Math.min(...surfaces));
assert.equal(surfaces[0],Math.min(...surfaces),'Kelp Steps is the smallest green');
assert.equal(surfaces[5],Math.max(...surfaces),'Homeward Turn is the largest green');

// Physically bound the carry plus its fastest possible roll. On these holes
// even the nearest edge of the green exceeds that bound for either shot mode.
for(const index of [0,1,2,3,5,6,7,8]){
 const h=holes[index],carry=185*h.pace;
 const longestChip=carry+(carry*.24)**2/(2*40);
 const longestPutt=92**2/(2*40);
 const nearestVertex=Math.min(...h.green.map(([x,y])=>Math.hypot(x-h.tee[0],y-h.tee[1])));
 const longestEdge=Math.max(...h.green.map(([x,y],i)=>Math.hypot(x-h.green[(i+1)%h.green.length][0],y-h.green[(i+1)%h.green.length][1])));
 assert.ok(nearestVertex-longestEdge/2>Math.max(longestChip,longestPutt)+1,h.name);
}
const lines=[
 [0,-Math.PI/2,64,-Math.PI/2,49],
 [1,-1.111413084269082,64,-1.111413084269082,58],
 [2,-1.1406791231345845,72,-1.1406791231345845,48],
 [3,5.301,76,-.995,51],
 [5,4.811,76,-2.112,36],
 [6,4.811,76,-1.389,37],
 [7,4.761,76,-1.592,43],
 [8,4.172,76,-2.096,49]
];
for(const [i,a,p,b,q] of lines){
 const s=run(create(i),a,p);
 assert.equal(s.strokes,1,holes[i].name+' playable first landing');
 assert.equal(s.done,false);
 run(s,b,q);
 assert.equal(s.strokes,2,holes[i].name+' no penalty');
 assert.ok(s.done||Math.hypot(s.x-s.hole.cup[0],s.y-s.hole.cup[1])<9,holes[i].name+' reachable approach');
}
const short=run(create(4),4.123,67);
assert.ok(short.done||Math.hypot(short.x-short.hole.cup[0],short.y-short.hole.cup[1])<9,'the short par 3 is reachable');
console.log('Nine holes, new water hazards, limited carries and playable approach lines passed.');

const offGreen=run(create(0),0,20,'putt');
assert.equal(offGreen.mode,'putt');
assert.equal(shoot(offGreen,20,0),true);
assert.equal(offGreen.flight,null);
const green=create(0);
[green.x,green.y]=[120,74];
run(green,Math.PI/2,76,'putt');
assert.equal(green.done,false);
assert.ok(!inside(green.hole.green,green.x,green.y));
assert.equal(green.mode,'putt','a missed putt that leaves the green stays a putt');
assert.equal(shoot(green,20,0),true);
assert.equal(green.flight,null);

const noop=()=>{},button=()=>({setAttribute:noop});
global.document={addEventListener:noop,removeEventListener:noop};
global.requestAnimationFrame=noop;
const context=new Proxy({},{get:(o,k)=>o[k]||noop});
const resume=checkpoint=>Golf86.mount({canvas:{...button(),getContext:()=>context,addEventListener:noop,removeEventListener:noop},status:{},stats:{},power:{},next:{},chip:button(),putt:button(),checkpoint});
const round=resume();
assert.ok(shoot(round.state(),10,-55,'chip'));step(round.state(),.1);
const snap=round.checkpoint();round.stop();
const again=resume(snap);
assert.deepEqual(again.state(),round.state());
step(again.state(),.1);assert.notEqual(again.state().flight.age,snap.ball.flight.age);
while(again.state().moving)step(again.state(),1/120);
run(again.state(),0,12,'putt');
const settled=resume(again.checkpoint()).state();
for(const k of ['mode','x','y','strokes','index'])assert.equal(settled[k],again.state()[k]);
console.log('First hole, independent mid-flight snapshot and settled putt resume passed.');
for(const [i,h] of holes.entries()){
 if(h.turn304)assert.notEqual(terrain(h,...h.turn304),'water');
 if(!h.boat304)continue;
 const [x,y]=h.boat304;
 assert.equal(terrain(h,x,y),'water');
 const s=create(i),v=Math.hypot(x-s.x,y-s.y);
 let hit=false;
 for(let p=15;p<=76&&!hit;p++){
  const game=create(i);shoot(game,(x-s.x)*p/v,(y-s.y)*p/v,'chip');
  for(let j=0;j<1000&&game.moving;j++){step(game,.01);if(game.toss304)hit=true;}
  if(hit){assert.equal(game.strokes,1);assert.equal(game.moving,false);assert.equal(terrain(h,game.x,game.y),'grass');}
 }
 assert.ok(hit,h.name+' should let a low shot reach the boat');
 console.log(h.name,'boat reachable from tee',hit);
}
