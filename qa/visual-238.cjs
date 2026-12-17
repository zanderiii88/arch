const {createCanvas:canvas,Image,loadImage}=require('@napi-rs/canvas'),fs=require('fs');
global.Image=Image;global.document={createElement:()=>canvas(192,208)};
for(const f of ['appearance-v238','player-v236','characters-v103','construction-v175'])require('../'+f+'.js');
(async()=>{
const images={};for(const [k,name]of Object.entries({walk:'player-walk-v28',actions:'player-actions-v29',faces:'player-faces-v28'})){images[k]=await loadImage('assets/'+name+'.png')}
const createCanvas=()=>document.createElement('canvas'),player=createPlayer29({images,createCanvas}),tools=Construction40.create({player,createCanvas});
await new Promise(r=>setTimeout(r,150));const c=createCanvas();c.width=864;c.height=570;const g=c.getContext('2d');g.fillStyle='#f7eaca';g.fillRect(0,0,c.width,c.height);g.imageSmoothingEnabled=false;

for(let i=0;i<6;i++){
 const a={hairStyle45:i,skin:0,hairColour45:2,bottom:0,topColour45:0,bottomColour45:0,build175:0,plain175:0};
 for(let j=0;j<1;j++)player.draw(g,72+144*i,181+190*j,{...a,hairColour45:j===0?2:j===1?1:0},{height:174,time:1.25,ambient:true,pose:['idle','walk','wave'][j]});
}
const coast=new Function(fs.readFileSync('game.js','utf8').split('// begin coast238')[1].split('// end coast238')[0]+';return coast238')();
const out=canvas(1024,576),o=out.getContext('2d');
o.fillStyle='#f7eaca';o.fillRect(0,0,1024,576);o.drawImage(c,0,0,864,186,80,0,864,186);
let x=0;
for(const id of ['home','pinewatch','reedhaven','emberstone']){
 o.fillStyle='#205154';o.fillRect(x,194,256,38);o.fillStyle='#fff5d2';o.font='bold 20px sans-serif';o.textAlign='center';o.fillText(id==='home'?'Home':id[0].toUpperCase()+id.slice(1),x+128,220);
 for(const port of [true,false]){
 const src=await loadImage('assets/'+(port?'harbour-':'fishing-')+id+(port?'-v64':'-v61')+'.png');
 const layer=canvas(port?1280:512,768),ctx=layer.getContext('2d');
 coast(ctx,id,0,port);const frame=layer.toBuffer('image/png');
 ctx.clearRect(0,0,layer.width,768);coast(ctx,id,1,port);
 if(layer.toBuffer('image/png').equals(frame)||ctx.getImageData(0,160,layer.width,608).data.some(Boolean))throw Error(id);
 ctx.globalCompositeOperation='destination-over';ctx.drawImage(src,0,0);
 o.drawImage(layer,port?768:0,0,512,port?256:432,x,port?232:360,256,port?128:216);
 }
 x+=256;
}
fs.writeFileSync(process.argv[2]||'/tmp/preview.png',out.toBuffer('image/png'));
})();
