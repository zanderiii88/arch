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
const {lift280,specimen280,ids}=new Function('guide280','art52','motion184','fishSpecies',src.slice(src.indexOf('const roster280='),src.indexOf('const oldIcon280='))+src.slice(src.indexOf('const tiles280='),src.indexOf('const oldDraw280='))+src.slice(src.indexOf('function lift280('),src.indexOf('const caught280='))+'return {lift280,specimen280,ids:roster280.concat(Creatures52.ids)}')(guide280,art52,motion184,fishSpecies);
const c=createCanvas(240,110),g=c.getContext('2d'),out=createCanvas(960,660),ctx=out.getContext('2d');ctx.imageSmoothingEnabled=false;
const a={hairStyle45:0,hairColour45:2,bottom:1,topColour45:1,skin:0};
for(const [i,t] of [0,.27,.51,.7,.87,1.38].entries()){
 lift280(g,'mackerel',a,t,player29,fishBase);ctx.drawImage(c,i%2*480,Math.floor(i/2)*220,480,220);
}
if(process.argv[2])fs.writeFileSync(process.argv[2]+'/story280.png',out.toBuffer('image/png'));
for(const id of ids){
 const samples=[];
 for(const t of [0,.18,.45,3.52]){
  g.clearRect(0,0,240,110);assert.ok(specimen280(g,id,120,55,fishSpecies.some(f=>f.id===id)?190:99,t));
  const d=g.getImageData(0,0,240,110).data;assert.ok(d.some(v=>v>0),id);samples.push(c.toBuffer('image/png'));
 }
 assert.ok(samples.some(s=>!s.equals(samples[0])),id);
}
console.log(ids.length,'species checked');
if(process.argv[2]){
 const dir=process.argv[2];fs.mkdirSync(dir+'/frames',{recursive:true});
 for(let i=0;i<42;i++){
  g.clearRect(0,0,240,110);g.fillStyle='#fff1ce';g.fillRect(0,0,240,110);
  if(i<32)lift280(g,'mackerel',a,i/17,player29,fishBase);else specimen280(g,'mackerel',120,52,190,0,false);
  fs.writeFileSync(dir+'/frames/'+String(i).padStart(2,'0')+'.png',c.toBuffer('image/png'));
 }
}
})();
