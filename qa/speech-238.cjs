const {createCanvas:canvas,Image,loadImage}=require('@napi-rs/canvas'),fs=require('fs');
global.Image=Image;global.document={createElement:()=>canvas(192,208)};
for(const f of ['appearance-v238','player-v236','characters-v103','construction-v175'])require('../'+f+'.js');
(async()=>{
const images={};for(const [k,name]of Object.entries({walk:'player-walk-v28',actions:'player-actions-v29',faces:'player-faces-v28'})){images[k]=await loadImage('assets/'+name+'.png')}
const createCanvas=()=>document.createElement('canvas'),player=createPlayer29({images,createCanvas}),tools=Construction40.create({player,createCanvas});
const assert=require('node:assert/strict');
for(let i=0;i<6;i++)for(let beard175 of [0,4]){
 const a={hairStyle45:i,skin:0,hairColour45:2,bottom:0,topColour45:0,bottomColour45:0,build175:0,beard175};
 const data=t=>player.sprite(a,{pose:'talk',time:t}).getContext('2d').getImageData(0,0,192,208).data;
 const rest=data(3/7);
 for(const t of [0,1/7]){
  const d=data(t);let count=0;
  for(let j=0;j<d.length;j+=4)if(d[j]!==rest[j]){const x=j/4%192,y=Math.floor(j/768);assert.ok(x>=102&&x<114&&y>=82&&y<90);count++;}
  assert.ok(count>0);
 }
 if(!i&&!beard175&&process.argv[2])for(let k=0;k<14;k++){
  const c=canvas(192,192),g=c.getContext('2d');g.fillStyle='#ffefcd';g.fillRect(0,0,192,192);player.portrait(g,a,{pose:'talk',time:(k+.01)/7});fs.writeFileSync(process.argv[2]+String(k).padStart(2,'0')+'.png',c.toBuffer('image/png'));
 }
}
console.log('12 looks: each vowel moves only the mouth');
})();
