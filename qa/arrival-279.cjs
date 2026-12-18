const {createCanvas:canvas,Image,loadImage}=require('@napi-rs/canvas'),fs=require('fs');
global.Image=Image;global.document={createElement:()=>canvas(192,208)};
for(const f of ['appearance-v279','player-v236','characters-v103'])require('../'+f+'.js');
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
eval(source);
paintJourney68(g,0);
if(process.argv[2]){const crop=canvas(1024,520),ctx=crop.getContext('2d');ctx.imageSmoothingEnabled=false;ctx.drawImage(preview,0,244,512,260,0,0,1024,520);fs.writeFileSync(process.argv[2],crop.toBuffer('image/png'));}
assert.ok(!source.includes('emotion:1'));assert.ok(!code.includes("emotion:intro?.stage==='dialogue'?1:0"));
for(let hairStyle45=0;hairStyle45<6;hairStyle45++)for(let beard175=0;beard175<6;beard175++){
 const a={hairStyle45,beard175,hairColour45:2},eyes=(time,pose='idle')=>player29.sprite(a,{time,pose}).getContext('2d').getImageData(96,68,26,10).data;
 assert.notDeepEqual(eyes(0),eyes(3.3));assert.deepEqual(eyes(0),eyes(0,'talk'));assert.deepEqual(eyes(0),eyes(3.5));
}
console.log('Ferry, landing and 36 hair/facial hair pairs passed');
})();
