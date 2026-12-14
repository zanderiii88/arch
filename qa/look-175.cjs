const {createCanvas:canvas,Image,loadImage}=require('@napi-rs/canvas'),fs=require('fs');
global.Image=Image;global.document={createElement:()=>canvas(192,208)};
for(const f of ['appearance-v175','player-v175','characters-v103','construction-v175'])require('../'+f+'.js');
(async()=>{
const images={};for(const [k,name]of Object.entries({walk:'player-walk-v28',actions:'player-actions-v29',faces:'player-faces-v28'})){images[k]=await loadImage('assets/'+name+'.png')}
const createCanvas=()=>document.createElement('canvas'),player=createPlayer29({images,createCanvas}),tools=Construction40.create({player,createCanvas});
await new Promise(r=>setTimeout(r,150));const c=createCanvas();c.width=960;c.height=940;const g=c.getContext('2d');g.fillStyle='#f7eaca';g.fillRect(0,0,c.width,c.height);g.imageSmoothingEnabled=false;
for(let i=0;i<6;i++){
const a={hairStyle45:i,skin:[0,2,3,1,4,0][i],face175:i%3,beard175:[0,2,0,4,3,1][i],hairColour45:[2,3,0,2,0,1][i],bottom:i%3,topColour45:i%3,bottomColour45:i%3,build175:i%3,plain175:i%2};
for(let j=0;j<5;j++){
const o=[{pose:'idle'},{pose:'wave',time:1.2},{pose:'walk',phase:1},{pose:'fish-cast'},{tool:'hammer',frame:2}][j];
const src=j===4?tools.sprite(a,o):player.sprite(a,o);g.drawImage(src,20,12,160,188,160*i,188*j,160,188);
}}

fs.writeFileSync('/tmp/look175.png',c.toBuffer('image/png'));
const c2=createCanvas();c2.width=960;c2.height=530;const z=c2.getContext('2d');z.fillStyle='#f7eaca';z.fillRect(0,0,960,530);z.imageSmoothingEnabled=false;
for(let i=0;i<5;i++){
 const a={hairStyle45:3,skin:0,face175:2,beard175:i,hairColour45:2,bottom:2,topColour45:2,bottomColour45:2,build175:2,plain175:1};
 z.drawImage(player.sprite(a,{pose:'idle'}),48,22,96,96,192*i,0,192,192);
 z.drawImage(player.sprite(a,{pose:'talk',time:.38}),48,22,96,96,192*i,174,192,192);
 z.drawImage(tools.sprite(a,{tool:'hammer',frame:i}),8,0,192,190,192*i,340,192,190);
}
fs.writeFileSync('/tmp/proof175.png',c2.toBuffer('image/png'));
const sheet=canvas(960,570),pen=sheet.getContext('2d');pen.imageSmoothingEnabled=false;pen.fillStyle='#f7eaca';pen.fillRect(0,0,960,570);pen.fillStyle='#284e47';pen.font='bold 26px sans-serif';pen.fillText('Archipelago   /   Island faces',30,44);
pen.drawImage(c,0,0,960,188,0,56,960,188);
pen.fillStyle='#e2cd9f';pen.fillRect(30,264,900,3);
pen.drawImage(c2,0,0,960,172,0,302,960,172);
pen.fillStyle='#284e47';pen.textAlign='center';pen.font='bold 21px sans-serif';
['None','Stubble','Moustache','Short beard','Full beard'].forEach((t,i)=>pen.fillText(t,96+192*i,518));
fs.writeFileSync('/tmp/Island-faces-175.png',sheet.toBuffer('image/png'));
})()
