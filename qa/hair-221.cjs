const {createCanvas:canvas,Image,loadImage}=require('@napi-rs/canvas'),fs=require('fs');
global.Image=Image;global.document={createElement:()=>canvas(192,208)};
for(const f of ['appearance-v221','player-v175','characters-v103','construction-v175'])require('../'+f+'.js');
(async()=>{
const images={};for(const [k,name]of Object.entries({walk:'player-walk-v28',actions:'player-actions-v29',faces:'player-faces-v28'})){images[k]=await loadImage('assets/'+name+'.png')}
const createCanvas=()=>document.createElement('canvas'),player=createPlayer29({images,createCanvas}),tools=Construction40.create({player,createCanvas});
await new Promise(r=>setTimeout(r,150));const c=createCanvas();c.width=864;c.height=570;const g=c.getContext('2d');g.fillStyle='#f7eaca';g.fillRect(0,0,c.width,c.height);g.imageSmoothingEnabled=false;

for(let i=0;i<6;i++){
 const a={hairStyle45:i,skin:0,hairColour45:2,bottom:0,topColour45:0,bottomColour45:0,build175:0,plain175:0};
 for(let j=0;j<3;j++)player.draw(g,72+144*i,181+190*j,{...a,hairColour45:j===0?2:j===1?1:0},{height:174,time:1.25,ambient:true,pose:['idle','walk','wave'][j]});
}
fs.writeFileSync(process.argv[2]||'Outfits.png',c.toBuffer('image/png'));
})();
