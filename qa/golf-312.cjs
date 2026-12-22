const assert=require('node:assert/strict');
require('../golf-v312.js');
const {holes,create,shoot,step,terrain,lie312,limit312}=Golf86;
function hit(s,x,y){
 const k=76*s.hole.scale312/limit312(s,'iron');
 shoot(s,(x-s.x)*k,(y-s.y)*k,'iron');
 for(let j=0;j<900&&s.moving;j++)step(s,1/120);
 assert.ok(!s.moving);return s;
}
let sand=0;
for(const [i,h] of holes.entries()){
 let s=create(i);
 assert.deepEqual(['putt','chip','iron'].map(m=>limit312(s,m)),[30,90,200]);
 const distance=Math.hypot(s.x-h.cup[0],s.y-h.cup[1])*h.scale312;
 assert.equal(distance>200,h.par===4);
 const direct=hit(s,...h.cup);
 console.log(i+1,h.par,Math.ceil(distance),direct.done,direct.message);
 assert.equal(direct.done,h.par===3);
 if(h.par===4){
 let won=false;
 outer:for(let y=120;y<207;y+=6)for(let x=30;x<211;x+=6){
 if(terrain(h,x,y)==='water')continue;
 const b=hit(create(i),x,y);
 if(b.strokes===1&&hit(b,...h.cup).done){won=true;break outer;}
 }
 assert.ok(won);
 }
 if(h.boat304){
 const b=create(i);b.x=h.boat304[0];b.y=h.boat304[1];b.moving=true;b.strokes=1;
 step(b,.01);assert.ok(b.toss304);
 for(let j=0;j<400&&b.moving;j++)step(b,1/120);
 console.log(h.boat304[2],lie312(b),limit312(b,'iron'));
 assert.notEqual(terrain(h,b.x,b.y),'water');assert.ok(Math.hypot(b.x-h.tee[0],b.y-h.tee[1])>30);
 if(lie312(b)==='Bunker'){sand++;assert.equal(limit312(b,'iron'),130);}
 }
}
assert.ok(sand);
