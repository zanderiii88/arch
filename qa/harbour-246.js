(()=>{
 buildGrid();ready=true;load(fixture);close();applyIsland13('home');show('game');intro=null;
 assert.ok(deck246&&bird246);
 const g=bird246.getContext('2d');
 for(const width of [320,360,412,500])rail246({width,getContext:()=>g});
 const states=new Set();
 for(let i=0;i<460;i++){
  const p=gullPose246(i/10);gull246(g,p);
  states.add(p.head);if(p.blink)states.add('blink');if(p.flap)states.add('flap');
 }
 assert.equal(states.size,5);
 const old=settings.ambient;settings.ambient=true;quiet246.matches=false;harbour246(.1);
 const before=elapsed246;assert.ok(before>0);
 settings.ambient=false;harbour246(.1);assert.equal(elapsed246,before);
 settings.ambient=true;quiet246.matches=true;harbour246(.1);assert.equal(elapsed246,before);
 settings.ambient=old;
 console.log('Four widths, three head directions, blink, wing stretch and both motion settings passed.');
})();
