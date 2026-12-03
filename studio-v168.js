// The studio splash uses the same native-pixel presentation as the title.
(function(){
 const fade=(elapsed,length)=>Math.min(1,Math.max(0,elapsed/length));
 function studioFrame(age,reduced){
  const holdStart=reduced?0:1200;
  const holdEnd=holdStart+3700;
  return {
   water:reduced?1:fade(age,650),
   logo:reduced?1:fade(age-650,550),
   opacity:reduced?1:1-fade(age-holdEnd,1100),
   done:age>=holdEnd+(reduced?0:1100)
  };
 }
 function drawShore(g,time){
  const {width,height}=g.canvas;
  const block=2;
  const tide=6*Math.sin(time*1.65)+3*Math.sin(time*.75);
  const shore=x=>height*.45+11*Math.sin(x*.021)+5*Math.sin(x*.056+1)+tide;
  g.fillStyle='#e8cfa5';
  g.fillRect(0,0,width,height);
  // Warm, fine sand below the wash.
  for(let i=0;i<320;i++){
   const x=i*73%width,y=i*113%height;
   if(y<shore(x)+12)continue;
   g.fillStyle=i%3?'#e0c59c':'#f0d9b2';
   g.fillRect(x,y,i%5===0?3:1,1);
  }
  for(let x=0;x<width;x+=block){
   const lip=Math.round(shore(x));
   g.fillStyle='#c9b591';g.fillRect(x,lip-2,block,8);
   g.fillStyle='#a7cfc1';g.fillRect(x,0,block,lip+1);
   g.fillStyle='#59a1a4';g.fillRect(x,0,block,lip-12);
   g.fillStyle='#347d91';g.fillRect(x,0,block,lip-36);
   g.fillStyle='#246479';g.fillRect(x,0,block,Math.round(lip*.47));
   g.fillStyle='#f3ecce';g.fillRect(x,lip-2,block,2+Math.round(1+Math.sin(x*.30+time*3)));
   const wash=Math.sin(x*.07+time*1.4);
   if(wash>-.4){
    g.fillStyle=wash>.5?'#c9dfc8':'#83b9b4';
    g.fillRect(x,lip-17-Math.round(3*Math.sin(x*.038+time*2)),block,1+(wash>.7));
   }
   if(Math.sin(x*.091-time*.75)+Math.sin(x*.035)>1.1){
    g.fillStyle='#69abad';
    g.fillRect(x,lip-43-Math.round(4*Math.sin(x*.022+time)),block,1);
   }
  }
  // Broken crests, each stepped along the shape of the incoming swell.
  for(let i=0;i<140;i++){
   const x=i*53%width,crest=i*31%174;
   const distance=(crest-time*(6+i%4)%174+174)%174;
   const length=3+i*19%19;
   for(let dx=0;dx<length;dx+=block){
    const px=x+dx;
    const y=Math.round(shore(px)-6-distance+Math.sin(px*.11+i)*1.6);
    if(y<0)continue;
    g.fillStyle=distance<24?'#e3e7c9':i%3?'#4a8d9b':'#68a9ac';
    g.fillRect(px,y,block,1+(i%7===0));
   }
  }
 }
 window.RowieStudio162={studioFrame,drawShore};
})();
