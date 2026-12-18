const {createCanvas,loadImage,GlobalFonts}=require('@napi-rs/canvas'),fs=require('fs'),assert=require('node:assert/strict');
global.document={createElement:()=>createCanvas(192,208)};
for(const f of ['appearance-v279','player-v236','characters-v103','creatures-v52'])require('../'+f+'.js');
(async()=>{
const src=fs.readFileSync('game.js','utf8'),images={},cc=()=>createCanvas(192,208);
for(const k of ['actions-v29','walk-v28','faces-v28'])images[k.split('-')[0]]=await loadImage('assets/player-'+k+'.png');
const player29=createPlayer29({images,createCanvas:cc}),fishBase=await loadImage('assets/fishing-home-v61.png');
const art=Creatures52.create({image:await loadImage('assets/creatures-v52.png'),createCanvas:cc}),art52=()=>art;
const guide280=await loadImage('assets/field-guide-v280.png');guide280.ready15=true;
const motion184=()=>true,fishSpecies=[...Creatures52.ids.slice(0,11),'trout','redMullet','haddock','smelt'].map(id=>({id}));
const {lift280,specimen280,catchWidth281,portraitWidth281,ids}=new Function('guide280','art52','motion184','fishSpecies',src.slice(src.indexOf('const roster280='),src.indexOf('const oldIcon280='))+src.slice(src.indexOf('const tiles280='),src.indexOf('const oldDraw280='))+src.slice(src.indexOf('function lift280('),src.indexOf('const caught280='))+'return {lift280,specimen280,catchWidth281,portraitWidth281,ids:roster280.concat(Creatures52.ids)}')(guide280,art52,motion184,fishSpecies);
const frame=createCanvas(300,260),ink=frame.getContext('2d');
for(const id of ids){
 const modes=[[portraitWidth281(id),150,true]];
 if(fishSpecies.some(s=>s.id===id))modes.push([catchWidth281(id),110,false]);
 for(const [width,height,moving] of modes)for(const t of moving?[0,.31,.62,.94,1.25]:[0]){
  ink.clearRect(0,0,300,260);
  assert.ok(specimen280(ink,id,150,130,width,t,moving));
  const data=ink.getImageData(0,0,300,260).data;
  let count=0;
  for(let i=3;i<data.length;i+=4)if(data[i]){
   count++;
   const x=Math.floor(i/4)%300,y=Math.floor(i/1200);
   if(Math.abs(x-150)>=119||Math.abs(y-130)>=height/2-1)throw Error(id+' '+height+' '+x+','+y);
  }
  assert.ok(count>80,id);
 }
}
console.log(ids.length,'species within portrait and catch frames');
const out=createCanvas(720,440),ctx=out.getContext('2d'),c=createCanvas(240,110),g=c.getContext('2d');
let n=0;
for(const [i,land] of ['home','pinewatch','reedhaven','emberstone'].entries()){
 const water=await loadImage('assets/fishing-'+land+'-v61.png');
 for(const [j,{id}] of fishSpecies.entries()){
  const a={hairStyle45:j%6,beard175:(j+i)%6,skin:j%5,build175:j%3,bottom:j%3,hairColour45:2,topColour45:1};
  const frames=new Set();
  for(const [k,t] of [.28,.54,1.15].entries()){
   lift280(g,id,a,t,player29,water);
   frames.add(c.toBuffer('image/png').toString('base64'));n++;
   if(j===[0,4,8,14][i])ctx.drawImage(c,k*240,i*110);
  }
  assert.equal(frames.size,3,id+' '+land);
 }
}
if(process.argv[2])fs.writeFileSync(process.argv[2]+'/poses281.png',out.toBuffer('image/png'));
console.log(n,'catch animation frames tested');
})();
