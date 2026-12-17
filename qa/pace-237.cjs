const f=require('../fishing-v169.js'),{rods}=require('../collection-v48.js');
for(const [rod,gift] of [[0,true],[0,false],[1,false],[2,false]]){
 const times=[];
 for(let n=1;n<=100;n++){
  let seed=n,random=()=>((seed=seed*16807%2147483647)/2147483647),id='mackerel',s=f.fresh(id,random),o={id,rod,rods,gift,pixels:280,progress:0,tension:18,held:true,aim:.5};
  for(let i=0;i<1800;i++){
   if(i%9===0){
    o.aim=f.target117(s.age,o).x+(random()-.5)*.16;
    o.held=gift||s.phase!=='surge'&&o.tension<75;
   }
   const q=f.step(s,1/30,o,random);o.progress=q.progress;o.tension=q.tension;
   if(q.lost)break;
   if(q.progress>=100){times.push((i+1)/30);break;}
  }
 }
 console.log(rods[rod].name,gift?'opening':'regular',times.length,'caught, median seconds',times.sort((a,b)=>a-b)[Math.floor(times.length/2)]?.toFixed(1));
}
