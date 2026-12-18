const fs=require('fs'),{loadImage,createCanvas}=require('@napi-rs/canvas');
(async()=>{
 const src=fs.readFileSync('game.js','utf8');
 const draw=new Function('document',src.slice(src.indexOf('const fork285='),src.indexOf('const travelCost='))+'return drawFork285;')({createElement:()=>createCanvas(1,1)});
 const c=createCanvas(512,768),g=c.getContext('2d');g.imageSmoothingEnabled=false;
 g.drawImage(await loadImage('assets/island-v34.png'),0,0,512,768);
 draw(g);
 const wild=require('../wildlife-v33.js').createWildlife33({image:await loadImage('assets/wildlife-v33.png'),createCanvas:()=>createCanvas(1,1)});
 for(const [x,y,mirror] of [[249,137,false],[284,150,true],[317,144,false]]){
  g.fillStyle='#32524644';g.fillRect(x-6,y,13,2);wild.draw(g,'chicken',x,y-10,{time:.25,motion:'idle',size:28,ambient:false,mirror});
 }
 const out=createCanvas(580,450);const b=out.getContext('2d');b.imageSmoothingEnabled=false;b.drawImage(c,100,95,290,225,0,0,580,450);
 fs.writeFileSync(process.argv[2],out.toBuffer('image/png'));
})();
