const {createCanvas,loadImage}=require('@napi-rs/canvas'),assert=require('node:assert/strict'),fs=require('fs');
global.document={createElement:()=>createCanvas(192,208)};
for(const file of ['appearance-v279','player-v236','characters-v103'])require('../'+file+'.js');
(async()=>{
 const images={};for(const key of ['actions-v29','walk-v28','faces-v28','tools-v45'])images[key.split('-')[0]]=await loadImage('assets/player-'+key+'.png');
 const player=createPlayer29({images,createCanvas:()=>createCanvas(192,208)});
 const strip=createCanvas(660,480),g=strip.getContext('2d');g.fillStyle='#d0e2cb';g.fillRect(0,0,660,480);g.imageSmoothingEnabled=false;
 for(let i=0;i<5;i++)for(let j=0;j<6;j++){
 const a={skin:i,bottom:1,hairStyle45:j,hairColour45:(j+i)%4,beard175:j===5?4:0};
 g.drawImage(player.sprite(a),34,16,110,96,110*j,96*i,110,96);
 }
 fs.writeFileSync(process.argv[2],strip.toBuffer('image/png'));
})()
