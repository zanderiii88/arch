(()=>{
 buildGrid();ready=true;pineReady13=reedReady19=emberReady27=true;
 load(fixture);close();intro=null;applyIsland13('home');project47().complete=true;show('house');
 let now=100,frame,poses=[];
 performance.now=()=>now;requestAnimationFrame=f=>{if(f.name==='meadow')frame=f};
 player29={draw(g,x,y,a,o){poses.push([x,y,o.walking,o.phase])}};
 routine.garden120={};openGarden120();assert.equal(poses[0][1],257);
 const key=()=>$('bed304-beetroot').onkeydown({key:'Enter',preventDefault(){}});
 key();for(let i=0;i<10;i++){now+=40;frame();}
 assert.ok(poses.at(-1)[1]>260&&poses.at(-1)[1]<340&&poses.at(-1)[2]);
 for(let i=0;i<8;i++)key();
 assert.ok(poses.at(-1)[1]>295&&poses.at(-1)[1]<330);
 key();key();key();
 for(let i=0;i<60;i++){now+=40;frame();}
 assert.equal(poses.at(-1)[1],595);assert.ok(!poses.at(-1)[2]);
 assert.ok(poses.every((p,i)=>!i||Math.abs(p[1]-poses[i-1][1])<=9));
 console.log('Opening frame, walk continuity across planting and watering, and arrival passed');
})();
