(()=>{
 buildGrid();ready=true;load(fixture);close();reedReady19=true;applyIsland13('reedhaven');show('game');intro=null;
 const visit=()=>{Object.assign(player,spots.find(s=>s.id==='panning75').dest);screen='game';assert.ok(openPan75());};
 visit();assert.ok(scoopPan75());
 const swish=()=>{panSession75.last={x:200,y:170};assert.ok(panMove75({x:255,y:171}));};
 swish();assert.equal(panState75().active.progress,10);
 close();assert.ok(!washPan75(9));load(JSON.parse(localStorage.getItem(KEY)));close();applyIsland13('reedhaven');show('game');intro=null;visit();
 assert.equal(panState75().active.progress,10);for(let i=0;i<9;i++)swish();
 assert.equal(panState75().active.progress,100);const batch=panState75().active;assert.ok(keepPan75(batch));assert.ok(!keepPan75(batch));console.log('River resume and single reward passed');
})();
