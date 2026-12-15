const {createCanvas:canvas,Image,loadImage}=require('@napi-rs/canvas'),fs=require('fs');
global.Image=Image;global.document={createElement:()=>canvas(192,208)};
for(const f of ['appearance-v221','player-v175','characters-v103','construction-v175'])require('../'+f+'.js');
(async()=>{
const images={};for(const [k,name]of Object.entries({walk:'player-walk-v28',actions:'player-actions-v29',faces:'player-faces-v28'})){images[k]=await loadImage('assets/'+name+'.png')}
const createCanvas=()=>document.createElement('canvas'),player=createPlayer29({images,createCanvas}),tools=Construction40.create({player,createCanvas});
await new Promise(r=>setTimeout(r,150));const c=createCanvas();c.width=432;c.height=220;const g=c.getContext('2d');g.fillStyle='#f7eaca';g.fillRect(0,0,c.width,c.height);g.imageSmoothingEnabled=false;

for(let i=0;i<3;i++){
 const a={hairStyle45:0,skin:0,hairColour45:2,bottom:i,topColour45:i,bottomColour45:i,build175:0,plain175:0};
 player.draw(g,72+144*i,186,a,{height:174,time:0,ambient:false,pose:'idle'});
}
fs.writeFileSync(process.argv[2]||'Outfits.png',c.toBuffer('image/png'));
})();
