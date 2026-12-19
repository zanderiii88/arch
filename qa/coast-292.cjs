const {createCanvas,loadImage}=require('@napi-rs/canvas'),fs=require('fs');
const src=fs.readFileSync('game.js','utf8');
const art=new Function('document',src.slice(src.indexOf('let goldSvg292'),src.indexOf('function golfSkiff198'))+'return litter198')({createElement:()=>createCanvas(36,36)});
const c=createCanvas(720,108),g=c.getContext('2d');g.fillStyle='#ffedc6';g.fillRect(0,0,720,108);g.imageSmoothingEnabled=false;
['doubloon','drum','plastic','buoy','slat','wrapper','net'].forEach((k,i)=>g.drawImage(art(k),18+i*102,18,72,72));
fs.writeFileSync(process.argv[2],c.toBuffer('image/png'));
