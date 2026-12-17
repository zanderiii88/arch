const {createCanvas:canvas,Image,loadImage}=require('@napi-rs/canvas'),fs=require('fs');
global.Image=Image;global.document={createElement:()=>canvas(192,208)};
for(const f of ['appearance-v239','player-v236','characters-v103'])require('../'+f+'.js');
const assert=require('node:assert/strict');
(async()=>{
const images={};for(const [k,name]of Object.entries({walk:'player-walk-v28',actions:'player-actions-v29',faces:'player-faces-v28'}))images[k]=await loadImage('assets/'+name+'.png');
const player29=createPlayer29({images,createCanvas:()=>canvas(192,208)});
const code=fs.readFileSync('game.js','utf8'),line=prefix=>code.split('\n').find(x=>x.startsWith(prefix));
const profile={appearance:{hairStyle45:5,hairColour45:2,beard175:2}},settings={ambient:true},intro={},matchMedia=()=>({matches:false}),merchantReady31=false,Dock26={boatInfo:{ferry:{row:0}}};
const boats32=await loadImage('assets/boats-v32.png');boats32.ready15=true;
let openingMirror70=false,paintJourney68;
const source=[line('const boatSeats32='),code.slice(code.indexOf('let railTile256='),code.indexOf('function hull32(')),line('function hull32('),line('const railContours33='),line('const hullBefore33='),code.slice(code.indexOf('function journeyGeometry69('),code.indexOf('\n};',code.indexOf('function journeyGeometry69('))+3),line('const journeyBefore70=')].join('\n');
const preview=canvas(512,768),g=preview.getContext('2d');
const merchants31=require('../merchants-v224.js').createMerchants31({image:await loadImage('assets/merchants-v32.png'),createCanvas:()=>canvas(96,104)});
const motion184=()=>settings.ambient;
eval(source+'\nconst hullBefore70=hull32;\n'+code.slice(code.indexOf('const seaBefore72='),code.indexOf('const finishBefore72=')));
paintJourney68(g,0);
const pixels=()=>Buffer.from(g.getImageData(188,418,47,38).data),front=pixels();
// Compare each post against the closed-door frame. The jacket must cover
// the blue cabin strip right up to the brown rail, in both directions.
const sample=(x,y,w,h)=>Buffer.from(g.getImageData(x,y,w,h).data);
const posts=()=>Buffer.concat([sample(227,414,7,1),sample(226,415,10,4),sample(155,412,6,1),sample(153,414,10,4)]);
const caps=posts(),gap=sample(244,417,10,1);
const strip=canvas(960,204),ctx=strip.getContext('2d');ctx.imageSmoothingEnabled=false;
intro.nat72=true;
for(const returning of [false,true]){
 intro.natReturn72=returning;
 for(let i=0;i<=60;i++){
  intro.natAge72=i/20;
  paintJourney68(g,0);
  assert.deepEqual(pixels(),front,'front rail changed at '+i);
  assert.deepEqual(posts(),caps,'blue cap changed at '+i);
  if(returning?i===0:i===54)assert.notDeepEqual(sample(244,417,10,1),gap,'cabin showing under jacket');
  if(!returning&&[0,31,50].includes(i))ctx.drawImage(preview,134,362,160,102,[0,31,50].indexOf(i)*320,0,320,204);
 }
}
if(process.argv[3]){
 const frame=canvas(896,444),fg=frame.getContext('2d');fg.imageSmoothingEnabled=false;
 for(let i=0;i<140;i++){
  const t=i/20;intro.natReturn72=t>=4;intro.natAge72=intro.natReturn72?t-4:Math.max(0,t-.4);
  paintJourney68(g,t);fg.drawImage(preview,56,266,448,222,0,0,896,444);
  fs.writeFileSync(process.argv[3]+'/'+i+'.png',frame.toBuffer('image/png'));
 }
}
settings.ambient=false;paintJourney68(g,2);assert.deepEqual(pixels(),front);
if(process.argv[2])fs.writeFileSync(process.argv[2],strip.toBuffer('image/png'));
assert.ok(!source.includes('emotion:1'));assert.ok(!code.includes("emotion:intro?.stage==='dialogue'?1:0"));
for(let hairStyle45=0;hairStyle45<6;hairStyle45++)for(let beard175=0;beard175<6;beard175++){
 const a={hairStyle45,beard175,hairColour45:2},eyes=(time,pose='idle')=>player29.sprite(a,{time,pose}).getContext('2d').getImageData(96,68,26,10).data;
 assert.notDeepEqual(eyes(0),eyes(3.3));assert.deepEqual(eyes(0),eyes(0,'talk'));assert.deepEqual(eyes(0),eyes(3.5));
}
console.log('Ferry, landing and 36 hair/facial hair pairs passed');
})();
