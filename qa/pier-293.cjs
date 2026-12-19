// Conservative type and space budget, independent of the browser.
const {GlobalFonts,createCanvas}=require('@napi-rs/canvas'),assert=require('node:assert/strict'),fs=require('fs');
GlobalFonts.registerFromPath('assets/LetterHand.ttf','IslandRound');
const g=createCanvas(1,1).getContext('2d');
function lines(s,px,w){
 g.font='bold '+px+'px IslandRound';
 let row='',n=1;
 for(const word of s.split(' ')){
  if(g.measureText(row+' '+word).width>w&&row){row='';n++;}
  row=(row?row+' ':'')+word;
  assert.ok(g.measureText(row).width<=w,row);
 }
 return n;
}
for(const [w,h] of [[320,568],[360,740],[375,667],[390,844],[412,915],[430,932]]){
 const title=w-(w<=360?22:42)-176,panel=.9*w-34;
 assert.equal(lines('The fishing pier',w<=360?18:Math.min(24,.058*w),title),1);
 for(const rod of ['Driftwood','Coastal','Tidekeeper'])for(const bait of ['Bare hook','Follow the patch','Coastal bait','Bread']){
  const px=w<=360?13:Math.min(16,.039*w);
  const n=lines(rod+' · '+bait,px,title);
  assert.ok((w<=360?18:Math.min(24,.058*w))*1.05+px*n*1.03<=50,rod+w);
 }
 assert.equal(lines('A twitch. A run is coming…',18,panel-58),1);
 assert.equal(lines('Hold and follow the patch',18,panel-32),1);
 const advice=lines('Keep your finger in the bright patch. Let go during strong pulls.',15,panel);
 const height=24+40+3*39+92+9+Math.max(35,18*advice);
 assert.ok(height+26+64+45+60<h);
 console.log(w,h,'text and panel budget passed');
}
for(const k of ['deck','float'])assert.ok(fs.readFileSync('sw.js','utf8').includes('assets/pier-'+k+'293.svg'));
