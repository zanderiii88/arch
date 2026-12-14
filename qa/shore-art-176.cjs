// Native 32px grocery tiles and 64px fish. Regenerate with node qa/shore-art-176.cjs.
const {PNG}=require('pngjs'),fs=require('fs'),im=new PNG({width:256,height:224});
let X=0,Y=0;const ink='422d32',white='fff5ce',gold='ffbc41',red='ce4d35',green='579846',dark='32614b',lime='a6cf56',tan='d3863e',cream='ffe7a4',blue='43879a',aqua='a5e6d5';
const colors={};function r(c,x,y,w=1,h=1){const rgb=colors[c]??=Buffer.from(c+'ff','hex');for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)rgb.copy(im.data,4*((Y+j)*im.width+X+i))}
function e(c,x,y,w,h){for(let j=-h;j<=h;j++){const a=Math.floor(w*Math.sqrt(1-j*j/h/h)+.35);r(c,x-a,y+j,2*a+1)}}
function dot(c,x,y,w,h){e(ink,x,y,w,h);e(c,x,y,w-1,h-1)}
function line(c,x,y,u,v,t=1){const n=Math.max(Math.abs(x-u),Math.abs(y-v));for(let k=0;k<=n;k++)r(c,Math.round(x+(u-x)*k/n),Math.round(y+(v-y)*k/n),t,t)}
const ids='oil water carrot bait egg bread potato cabbage beetroot fruit salt pepper smokedPaprika food meal toast boiled hash soup fish sandwich salad scramble mash mess broth stew friedEgg borscht rolls chips greens'.split(' ');
for(const [i,id] of ids.entries()){X=i%8*32;Y=Math.floor(i/8)*32;
if([0,1,10,11,12].includes(i)){
 const [a,b,c]=[[gold,'bd691d','ffdf58'],[aqua,blue,'73caca'],,,,,,,,,[white,'859ca0','dfe8dc'],['956442','604134','b9854c'],[red,'843526','f77a33']][i];
 const jar=i>9,y=jar?10:4;r(ink,11,y,10,10);r(b,12,y+1,8,8);r(a,13,y+1,5,8);
 r(ink,8,y+7,16,28-y-7);r(ink,10,y+5,12,24-y);r(b,9,y+8,14,19-y);r(b,11,y+6,10,22-y);r(c,10,y+8,11,18-y);r(a,11,y+6,8,18-y);r(white,11,y+8,2,5);r(ink,10,y-2,12,5);r(jar?'9c9fa0':i?blue:tan,11,y-1,10,3);r(white,12,y-1,5);
 if(!jar){r(cream,9,17,14,7);e(i?blue:green,16,20,3,2);r(white,15,19,2);}
 else for(let j=0;j<3;j++)r(ink,12+3*j,y,1);
}else if(i===2){
 for(let j=0;j<3;j++){line(dark,19,11,15+j*5,3+j,4);line(lime,20,10,16+j*5,3+j,2)}
 for(let j=0;j<17;j++){let w=6-Math.floor(j/3);r(ink,18-j-w+2,10+j,2*w+2,2);r('db5925',21-j-w,10+j,w*2-1);r('ff992f',21-j-w,10+j,w);if(j%5===2)r(cream,20-j,10+j,2)}
}else if(i===3){r(ink,5,11,22,15);dot('90a7a2',16,25,11,4);r(blue,6,12,20,13);r(aqua,7,14,3,11);r(cream,6,16,20,7);dot('86604c',16,11,11,5);e(ink,16,11,9,3);for(const [x,y]of [[9,9],[15,6],[18,10]]){e('d96154',x+2,y,3,3);e(ink,x+2,y+1,1,2);r('ffac82',x,y-2,4)}line(red,11,18,15,21,2);line(red,15,21,19,18,2);
}else if(i===4){dot('dfa670',16,18,9,11);e(white,15,16,7,9);r('ffffff',12,11,3,5);r('ffffff',14,9,3,2)}
else if(i===5||i===13){dot('ab552d',16,18,14,9);e(tan,15,16,12,7);e(gold,14,14,10,5);for(let j=0;j<3;j++)line(cream,10+5*j,10,7+5*j,15,2);if(i===13){r(green,5,19,22,3);r(red,6,22,20,2)}}
else if(i===6){dot('9d582e',15,18,12,9);e('da9142',14,16,10,7);e('f9c464',11,14,6,4);for(const [x,y] of [[9,16],[16,12],[19,21],[13,23],[21,15]])r('93522c',x,y,2)}
else if(i===7){dot(dark,16,16,12,12);for(const [x,y]of [[16,12],[11,17],[21,17],[16,21]]){e(green,x,y,6,6);e(lime,x-1,y-2,4,3);line('ddee84',x-2,y-2,x+1,y+4)}}
else if(i===8||i===9){line(ink,16,14,18,4,2);e(dark,22,6,5,3);e(lime,21,5,4,1);if(i===8){e(green,12,6,4,5);line('883051',16,21,13,29,2)}dot(i===8?'852248':'b53231',16,18,11,9);e(i===8?'c44569':'ed5936',14,16,8,6);e('ffc180',11,14,2,2)}
else{
 const bowl=[18,24,25,26,28,21,23].includes(i);
 if(bowl){dot(blue,16,21,12,7);r(blue,4,16,24,6);r(aqua,6,18,16,5);r(white,8,22,5,2)}
 dot('60949a',16,bowl?15:21,15,7);e(white,16,bowl?15:20,13,5);
 if(bowl){e([28,26].includes(i)?'a33936':i===25?'a87b45':i===24?'796043':i===21?green:'e49537',16,15,11,4);for(let j=0;j<6;j++)r([24,25].includes(i)?'62523c':[lime,cream,red][j%3],8+j*3,13+j%3*2,3,2);if(i!==21)for(let j=0;j<2;j++){line('b69d7a',12+j*7,8,10+j*7,5);line('b69d7a',10+j*7,5,12+j*7,2)}}
 else if(i===19){e(green,14,17,10,4);dot(tan,17,16,10,5);e(gold,16,15,8,3);for(let j=0;j<3;j++)line('9b4e29',13+j*4,13,11+j*4,17);e('f5cf49',7,20,3,3);r(white,6,18,2)}
 else if(i===27||i===16){e('e1ba86',16,16,10,7);e(white,15,15,9,6);e(gold,16,14,5,4);r('fff495',14,12,3,2)}
 else if([15,20,29].includes(i)){dot(tan,16,15,11,7);r(tan,7,15,18,7);r(cream,9,13,14,7);if(i!==15){r(green,6,16,20,3);r(red,9,15,15,2)}r(gold,12,12,7,4)}
 else for(let j=0;j<9;j++){const x=8+j%3*6+(j*7%5)-2,y=20-Math.floor(j/3)*4+(j*3%5)-2;const a=i===31?green:i===30?'e99d39':i===22?gold:[tan,green,gold][j%3];e(ink,x,y,4,3);e(a,x,y,3,2);r(i===31?lime:cream,x-1,y-1,3)}
}
}
const fish=['haddock','trout','smelt','redMullet'];
for(let i=0;i<4;i++){X=i*64;Y=128;
 const [back,mid,light,fin]=[['3a536b','849eaf','dde8dd','65768b'],['584537','c39859','f6d488','b45831'],['226679','63b5b8','caefdb','548a9d'],['a43235','ec6843','ffca8c','db4a30']][i];
 const l=[10,11,6,12][i];for(let j=0;j<13;j++){let h=10-Math.floor(j*.6);r(ink,2+j,38-h,1,h*2+1);r(fin,2+j,39-h,1,h*2-1);if(j%3===0)r(mid,2+j,40-h,1,h-2);if(j<6){let q=6-j;r(ink,2+j,38-q,1,q*2+1);for(let k=-q+1;k<q;k++)im.data[4*((Y+38+k)*im.width+X+2+j)+3]=0}}
 for(const [x,h] of [[26,i===2?6:10],[39,i===0?14:7]])for(let j=0;j<h;j++){r(ink,x+j,38-l-h+j+2,2,h+4);r(fin,x+j,38-l-h+j+4,1,h+1)}
 for(let j=0;j<10;j++){r(ink,29+j,42,2,l+4-Math.floor(j*.6));r(fin,30+j,43,1,l+1-Math.floor(j*.6))}
 for(let x=12;x<=60;x++){const h=Math.round(l*Math.sqrt(Math.max(0,1-((x-36)/25)**2)));r(ink,x,38-h,1,h*2+1);r(back,x,39-h,1,2*h-1);r(mid,x,41-h,1,Math.max(1,h+Math.floor(h*.5)-2));r(light,x,39+Math.floor(h*.35),1,Math.max(1,h-Math.floor(h*.35)-1))}
 for(let x=16;x<46;x++){r(light,x,37+Math.floor(Math.sin(x/7)*1.4));if(i===1){if(x%3===0)r(ink,x,32+x*7%5,2,2);if(x%4===1)r(red,x,39+x%3,2,2)}if(i===3){r(gold,x,40);r(cream,x,43)}}
 if(!i)e(ink,40,34,3,3);if(i===3){line(ink,55,44,50,52);line(ink,58,43,56,51)}
 line(back,46,35,44,40);line(back,44,40,48,44);line(fin,41,40,34,44,2);dot(white,52,35,4,4);e(ink,53,35,2,2);r('ffffff',52,34);r(ink,56,40,5);
}
fs.writeFileSync('assets/shore-table-v176.png',PNG.sync.write(im));
