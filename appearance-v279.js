/* Appearance layers share native sprite coordinates. Face and tools are excluded from dye masks. */
(function(root){'use strict';
const hair=[['#171523','#322c40','#514557','#827082'],['#673a26','#b27b39','#e3b65b','#ffe69d'],['#422b23','#68412d','#925c3c','#b97e50'],['#582d26','#8e402d','#bc6038','#e08d52']],tops=[['#422b25','#68442f','#865b3e','#a87950'],['#602b30','#94434a','#b9615b','#d58473'],['#283e58','#3e607f','#5c84a0','#81a8bd']],bottoms=[['#8d7351','#bea374','#dfc697','#f5dfb4'],['#443128','#684c37','#8c694b','#b28d62'],['#25262b','#393a40','#55545a','#727078']];
const cache=new WeakMap();
const sunset327=['#61305b','#a44269','#ed724b','#ffd571'];
function norm(a={}){return {...extra175(a),hairStyle45:[0,1,2,3,4,5].includes(a.hairStyle45)?a.hairStyle45:0,hairColour45:[0,1,2,3].includes(a.hairColour45)?a.hairColour45:2,topColour45:[0,1,2].includes(a.topColour45)?a.topColour45:0,bottomColour45:[0,1,2].includes(a.bottomColour45)?a.bottomColour45:0};}
function key(a){const n=norm(a);return (a.sunset327?'sunset:':'')+Object.values(n).join(':')+':'+(a.bottom||0);}
function polygon(g,points,fill){g.fillStyle=fill;const ys=points.map(p=>p[1]);for(let y=Math.floor(Math.min(...ys)/2)*2;y<Math.max(...ys);y+=2){const spans=[];for(let i=0,j=points.length-1;i<points.length;j=i++){const a=points[j],b=points[i];if((a[1]>y+1)!==(b[1]>y+1))spans.push(a[0]+(y+1-a[1])*(b[0]-a[0])/(b[1]-a[1]));}spans.sort((a,b)=>a-b);for(let i=0;i+1<spans.length;i+=2)g.fillRect(Math.round(spans[i]/2)*2,y,Math.max(2,Math.round((spans[i+1]-spans[i])/2)*2),2);}}
function dye(source,a={},context={}){
 const n={...norm(a),hairStyle45:0},signature=key(a)+':'+(context.kind||'actions')+':'+(context.frame||0);let entries=cache.get(source);if(!entries){entries=new Map();cache.set(source,entries)}if(entries.has(signature))return entries.get(signature);
 const c=document.createElement('canvas');c.width=source.width;c.height=source.height;const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(source,0,0);
 const tool=context.kind==='tool',walk=context.kind==='walk',dx=tool?(context.tool==="saw"?6:8):walk?2:0,dy=tool?-4:walk?-(context.frame%2)*2-4:0,face=[[96+dx,63+dy],[114+dx,48+dy],[128+dx,58+dy],[133+dx,82+dy],[121+dx,94+dy],[98+dx,99+dy],[80+dx,87+dy],[69+dx,73+dy]],inside=(x,y)=>{let v=false;for(let i=0,j=face.length-1;i<face.length;j=i++){const A=face[i],B=face[j];if((A[1]>y)!==(B[1]>y)&&x<(B[0]-A[0])*(y-A[1])/(B[1]-A[1])+A[0])v=!v}return v};
 const im=g.getImageData(0,0,c.width,c.height),data=im.data,original=new Uint8ClampedArray(im.data),limbMask=new Uint8Array(c.width*c.height),hex=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),hp=hair[n.hairColour45].map(hex),tp=(a.sunset327?sunset327:tops[n.topColour45]).map(hex),bp=bottoms[n.bottomColour45].map(hex),trousers=a.bottom===2;
 for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++){
  const i=(y*c.width+x)*4;if(!data[i+3])continue;const R=data[i],G=data[i+1],B=data[i+2],brown=R>G*1.14&&G>B*1.07,shade=Math.max(0,Math.min(3,Math.floor((R-40)/40)));let p=null;
  // Tools have their own head bounds; no face pixels or hands are in the hair mask.
  const nearHand=(x<80||x>118)&&y>110&&y<164&&(()=>{for(let yy=Math.max(0,y-2);yy<=Math.min(c.height-1,y+2);yy++)for(let xx=Math.max(0,x-2);xx<=Math.min(c.width-1,x+2);xx++){const j=(yy*c.width+xx)*4;if(original[j+3]&&original[j]>190&&original[j+1]>105&&original[j+1]<195&&original[j+2]<140&&original[j]-original[j+1]>40)return true;}return false;})();
  const headZone=y>=22+dy&&y<104+dy&&x>=40+dx&&x<148+dx&&!inside(x,y),shoulderHair=y>=94+dy&&y<108+dy&&(x<75+dx||x>121+dx)&&x>=43+dx&&x<146+dx;
  const limb51=(x<82+dx||x>124+dx)&&y>68+dy&&y<124&&(()=>{const skin=(j)=>original[j+3]&&original[j]>190&&original[j+1]>95&&original[j+1]<215&&original[j+2]<165&&original[j]-original[j+1]>75;if(skin(i))return true;if(R>80)return false;for(let yy=Math.max(0,y-2);yy<=Math.min(c.height-1,y+2);yy++)for(let xx=Math.max(0,x-2);xx<=Math.min(c.width-1,x+2);xx++)if(skin((yy*c.width+xx)*4))return true;return false;})();const metal51=tool&&y<124&&(()=>{const metal=j=>original[j+3]&&original[j]>70&&Math.abs(original[j]-original[j+1])<12&&Math.abs(original[j+1]-original[j+2])<15;if(metal(i))return true;const radius=R>110?8:3;for(let yy=Math.max(0,y-radius);yy<=Math.min(c.height-1,y+radius);yy++)for(let xx=Math.max(0,x-radius);xx<=Math.min(c.width-1,x+radius);xx++)if(metal((yy*c.width+xx)*4))return true;return false;})();if(limb51||metal51)limbMask[y*c.width+x]=1;
  const isHair=!limb51&&!metal51&&y>=24+dy&&y<103+dy&&(y<94+dy||x<65+dx||x>131+dx)&&x>=43+dx&&x<146+dx&&!inside(x,y)&&brown&&R<195;
  if(n.hairStyle45&&!limb51&&!metal51&&((headZone&&y<102+dy)||(shoulderHair&&y<106+dy))){data[i+3]=0;continue;}
  if(isHair&&R<70&&G<46){continue;}else if(isHair){if(n.hairStyle45){data[i+3]=0;continue;}p=hp;}
  else if(y>=94&&y<128&&x>59&&x<135&&!nearHand&&brown&&R>55&&R<185&&G<125)p=tp;
  else if(y>=(a.bottom===1?122:128)&&y<(trousers?174:a.bottom===1?160:148)&&x>=(a.bottom===1?48:60)&&x<(a.bottom===1?146:134)&&(a.bottom===1?!(nearHand&&R>190&&R-G>65):!nearHand)&&R>65&&((brown&&R<(trousers?205:250)&&G<(trousers?155:215)&&R-G<85)||(!trousers&&R>125&&G>100&&Math.abs(R-G)<58&&G-B<85)))p=bp;
  if(p){const s=p===bp&&!trousers?Math.max(0,Math.min(3,Math.floor((G-85)/40))):shade;[data[i],data[i+1],data[i+2]]=p[s];}
 }
 g.putImageData(im,0,0);
 if(entries.size>60)entries.clear();entries.set(signature,c);return c;
}
function hands(target,reference){if(target.finished175)return target;const g=target.getContext('2d'),r=reference.getContext('2d').getImageData(0,0,reference.width,reference.height),im=g.getImageData(0,0,target.width,target.height),a=r.data,d=im.data,w=target.width;
 for(const [x0,x1]of [[48,74],[122,146]])for(let y=112;y<151;y++)for(let x=x0;x<x1;x++){const i=(y*w+x)*4;let near=false;for(let yy=Math.max(112,y-2);yy<=Math.min(150,y+2);yy++)for(let xx=Math.max(x0,x-2);xx<=Math.min(x1-1,x+2);xx++){const j=(yy*w+xx)*4;if(a[j+3]&&a[j]>190&&a[j+1]>105&&a[j+1]<195&&a[j+2]<140&&a[j]-a[j+1]>40)near=true;}if(near&&a[i+3])for(let k=0;k<4;k++)d[i+k]=a[i+k];}g.putImageData(im,0,0);return target;}
function extra175(a){
 const pick=(k,n)=>Number.isInteger(a[k])&&a[k]>=0&&a[k]<n?a[k]:0;
 return {face175:pick('face175',3),beard175:pick('beard175',6),skin:pick('skin',5),build175:pick('build175',3),plain175:pick('plain175',2)};
}
const skins175=[['#ac5030','#e37f48','#fcb174','#ffc587'],['#8c4028','#bc6339','#df935e','#f8af76'],['#74371f','#96512f','#b9764e','#d88f59'],['#51281d','#73352a','#905137','#c57a50'],['#321b22','#51292a','#754132','#a65f42']];
const edges279=[
   [58,58,58,59,59,60,60,61,61,67,67],
   [60,60,61,61,61,61,62,62,62,67,67],
   [58,58,58,58,58,58,58,58,67,67,67],
   [59,60,60,61,62,62,62,63,67,67,67]
  ];
// Classify the undyed atlas in its native 96 x 104 coordinates. In particular,
// the lifted knee crosses the belt's old rectangular exclusion on the fourth step.
function material279(raw,w,height,a,q){
 const mask=new Uint8Array(w*height),walk=q.kind==='walk',tool=q.kind==='tool',step=walk?q.frame:0;
 const pants=a.bottom===2,skirt=!pants&&(a.bottom===1||a.bottom===3||a.garment22==='dress');
 const belt=walk?[61,58,61,58][step]:62;
 const hem=walk?(skirt?[69,71,71,63]:[68,67,69,62])[step]:74;
 const neck=walk?48-step%2:tool?48:50;
 for(let k=0;k<mask.length;k++){
  const i=k*4;if(raw[i+3]<32)continue;
  const x=(k%w)>>1,y=Math.floor(k/w)>>1,r=raw[i],g=raw[i+1],b=raw[i+2];
  const warm=r-g,peach=r>=225&&warm>=60&&g-b>=22&&g-b<=82||r>=155&&warm>=78&&g-b>=16&&g-b<=75;
  // Keep hardware and jewellery separate. The crossing forearm on step 3
  // passes over the shirt, belt and skirt.
  const stride=walk&&step===2&&y>=54&&y<=65&&x>=42+(y-54)&&x<=Math.min(62,51+(y-54)*2);
  const edge=walk&&y>=58&&y<=68?edges279[step][y-58]:58;
  const wrist=y<=(walk?68:72)&&(x<=(walk&&step===1?44:42)||x>=edge);
  const reel=!walk&&!tool&&(q.frame===9||q.frame===10||q.frame===12)&&y>=55&&y<=65&&x>=36&&x<=61;
  const arm=wrist||stride||reel;
  const leg=y>=hem&&x>=22&&x<=76&&(!pants||y>=(walk?[81,78,82,74][step]:82));
  const buckle=y>=belt-3&&y<=belt+1&&x>=46&&x<=56&&!stride&&!tool&&!reel;
  // Tool frames have a wider canvas and copper-coloured handles. Limit the
  // raised hands separately from the extended saw hand and its wooden grip.
  const saw=tool&&q.tool==='saw';
  const handZone=saw?y>=44&&y<=62&&x>=21&&x<=94:
   q.frame===1?x>=29&&x<68&&y>=32&&y<58:
   q.frame===2?x>=27&&x<65&&y>=23&&y<55:
   x>=31&&x<=64&&y>=46&&y<=66;
  const head=x>=36&&x<=71&&y>=23&&y<48;
  const bare=tool?((head||handZone)&&r>=224&&warm>48&&g-b>=18&&g-b<=79||
    y>=63&&x>=23&&x<=67&&(leg||x<=36||x>=58)&&peach):
   peach&&!buckle&&(y<neck||arm||leg);
  if(bare){
   mask[k]=1;continue;
  }
  if(y<neck)continue;
  if(y>=belt&&y>=74&&!pants){mask[k]=4;continue;}
  if(pants&&walk&&step===3&&y>=73&&x>=59){mask[k]=4;continue;}
  if(pants&&walk&&step===0&&y>=79&&x<36){mask[k]=4;continue;}
  if(buckle&&g-b>76){mask[k]=4;continue;}
  if(y>=belt&&y<(pants?(walk&&step===3?82:85):74)&&x>=(pants?26:33)&&x<=(pants?64:62)){
   if(r>61&&r>g&&g>b&&(!tool||x>=35&&x<60&&y>=64)&&!(pants&&y>=78&&r<103))mask[k]=2;
  }else if(!tool&&y<belt&&x>=35&&x<=62&&r>55&&r<185&&g<125&&r>g&&g>b)mask[k]=3;
 }
 return mask;
}
function apply(source,a={},q={}){
 const n=norm(a),c=dye(source,a,q);if(c.finished175)return c;
 const g=c.getContext('2d'),w=c.width,H=c.height,raw=source.getContext('2d').getImageData(0,0,w,H).data,im=g.getImageData(0,0,w,H),d=im.data;
 const walk=q.kind==='walk',tool=q.kind==='tool',dx=tool?(q.tool==="saw"?6:8):walk?2:0,dy=tool?-4:walk?-4-2*(q.frame%2):0;
 const h=hair[n.hairColour45],s=skins175[n.skin],ink='#291721',cut=n.hairStyle45,b=n.beard175,f=n.face175;
 const materials=material279(raw,w,H,a,q),skin=i=>materials[i>>2]===1;
 const rgb279=p=>p.map(v=>[1,3,5].map(i=>parseInt(v.slice(i,i+2),16)));
 const cloth=rgb279(bottoms[n.bottomColour45]),shirt=rgb279((a.sunset327?sunset327:tops[n.topColour45]));
 const tone=s.map(v=>[1,3,5].map(i=>parseInt(v.slice(i,i+2),16)));
 const fore=[];
 const ref=idle175;
 for(let y=0;y<188;y++)for(let x=0;x<w;x++){
  const i=4*(y*w+x);if(!raw[i+3])continue;
  const u=x-dx,v=y-dy;
  const m=materials[i>>2];
  if(m===1){
   if(n.skin)d.set(tone[raw[i+1]<112?0:raw[i+1]<153?1:raw[i+1]<185?2:3],i);
   else d.set(raw.subarray(i,i+3),i);
  }else if(m===2){
   const shade=a.bottom===2?(raw[i]-40)/40:(raw[i+1]-85)/40;
   d.set(cloth[Math.max(0,Math.min(3,Math.floor(shade)))],i);
  }else if(m===3)d.set(shirt[Math.max(0,Math.min(3,Math.floor((raw[i]-40)/40)))],i);
  else if(m===4)d.set(raw.subarray(i,i+3),i);
  if(!skin(i)&&n.plain175&&x>=90+dx&&x<114+dx&&y>=100+dy&&y<114+dy&&raw[i]>165&&raw[i+1]>110&&raw[i]-raw[i+2]>65&&(!tool||!skin(i)))d.set((a.sunset327?sunset327:tops[n.topColour45])[1].slice(1).match(/../g).map(t=>parseInt(t,16)),i);
  if(!cut||v<24||v>=100||u<44||u>146)continue;
  if(v>=96&&u>=72&&u<=122)continue;
  const k=(192*v+u)*4;
  const outside=tool ? q.tool!=='saw'&&(
    q.frame===1&&((x<72&&y<77&&x+y<132)||(x<104&&y>=66&&y>x-16&&y<x+44))||
    q.frame===2&&((x+y<135&&x<82&&y<60)||(x>=52&&x<110&&y>=48&&y>x-24&&y<x+42&&x<y+24))
   ) : u<86&&v>=64;
  if(ref&&outside&&!walk&&(tool||q.frame>=4)&&(tool||!ref[k+3]||Math.abs(raw[i]-ref[k])+Math.abs(raw[i+1]-ref[k+1])+Math.abs(raw[i+2]-ref[k+2])>38)){
   fore.push([x,y,...(tool&&!skin(i)?raw:d).slice(i,i+4)]);
  }
  d[i+3]=0;
 }
 // Remap the shoulders smoothly back to fixed wrists and belt.
 if(n.build175){
  const base=d.slice();
  for(let y=98+dy;y<136;y++){
   const magnitude=(n.build175===2?6:-4)*Math.min(1,(y-96-dy)/8,(136-y)/22);
   for(let x=44;x<150;x++){
    const distance=Math.abs(x-98),weight=Math.max(0,Math.min(distance/20,1,(48-distance)/20));
    const sx=x-Math.sign(x-98)*2*Math.round(magnitude*weight/2);
    const i=4*(y*w+x),j=4*(y*w+sx);
    if((tool||q.frame>=9)&&y>=108)continue;
    for(let k=0;k<4;k++)d[i+k]=base[j+k];
   }
  }
 }
 g.putImageData(im,0,0);
 g.save();g.translate(dx,dy);
 const P=(col,...v)=>polygon(g,Array.from({length:v.length/2},(_,i)=>v.slice(2*i,2*i+2)),col);
 const R=(col,x,y,l,m)=>{g.fillStyle=col;g.fillRect(x,y,l,m)};
 if(cut){
  if(cut===2){
   P(ink,76,44,56,38,42,48,40,64,46,82,36,104,42,120,58,116,68,102,64,80,78,62);
   P(h[1],70,48,54,44,44,54,50,82,40,104,46,114,60,104,58,82);
   P(h[2],58,46,48,54,54,78,48,96,56,86,58,64,66,56);P(h[2],44,104,54,82,54,98,48,108);R(h[3],50,54,4,10);
   R(ink,58,48,10,22);R('#d78b35',60,50,6,18);R('#ffde80',60,52,4,8);
  }
  P(ink,62,70,64,52,78,38,98,34,116,36,132,50,134,68,128,84,112,96,106,102,90,100,88,94,74,90);
  R(s[0],92,90,16,10);R(s[1],94,94,12,6);R(s[2],96,98,8,4);
  P(s[1],70,80,72,62,92,44,116,46,126,58,128,80,116,90,106,94,94,92,82,86);
  P(s[2],78,76,86,58,108,46,122,54,126,64,126,80,116,88,104,92,92,88,84,84);
  P(s[3],88,76,92,62,110,52,120,56,124,68,122,80,114,86,96,86);
  R(s[1],88,78,8,4);R(s[2],88,78,4,2);R(s[1],120,78,6,4);
  R(ink,68,72,16,14);R(s[1],70,74,12,10);R(s[2],72,74,10,8);R(s[0],74,78,6,4);R(s[3],72,74,6,2);
  P(h[0],80,68,92,58,98,60,86,74,82,82);
  if(cut===3){
   P(ink,64,76,60,58,64,44,76,36,104,32,120,36,132,46,132,58,120,54,100,52,90,58,84,74,80,74,76,70);
   P(h[1],66,68,64,52,72,42,98,36,116,38,128,48,110,46,92,50,82,60,76,68);
   P(h[2],68,54,76,44,94,38,110,38,100,42,88,44,80,50);
   P(h[2],88,48,106,40,118,42,124,48,108,44);
   R(h[3],80,44,8,2);R(h[3],96,40,6,2);R(h[0],72,60,6,4);R(h[2],68,56,4,4);
  }else if(cut===4){
   for(const [x,y,r] of [[62,72,12],[66,56,16],[78,44,14],[92,38,14],[108,38,16],[122,44,12],[132,52,10],[80,56,14],[96,50,12],[112,46,10]]){
    for(const [k,col] of [[0,ink],[4,h[1]]]){const z=r-k;P(col,x-z,y-4,x-z+6,y-z,x+4,y-z,x+z,y-4,x+z,y+6,x+4,y+z,x-6,y+z,x-z,y+4);}
    R(h[2],x-6,y-6,8,4);R(h[3],x-6,y-4,4,4);
    R(h[0],x+2,y+2,6,4);R(h[0],x+6,y-2,2,6);R(h[2],x,y-4,4,2);
   }
  }else{
   P(ink,62,78,58,60,64,48,78,38,98,30,116,34,130,44,136,58,130,68,118,52,98,60,82,72,72,70);
   P(h[1],64,70,64,56,74,46,100,34,114,38,124,44,130,58,118,48,98,56,76,68);
   P(h[2],66,62,76,48,94,40,110,38,94,50,80,58);
   P(h[3],72,54,84,44,100,40,92,46);
   P(h[2],78,66,94,54,114,40,108,50,94,58);
   if(cut===5){
    P(ink,62,72,54,58,56,48,70,40,68,34,86,36,102,26,112,32,130,32,126,40,138,52,134,66,122,54,110,56,96,66,98,56,78,70);
    P(h[1],62,64,58,54,66,46,80,42,76,38,90,40,102,30,110,36,124,36,120,42,132,50,134,58,118,48,104,54,108,46,88,58,78,64);
    P(h[2],62,58,70,48,94,42,100,36,98,44,78,52);
    P(h[2],82,58,100,46,114,38,108,44,102,46,94,52);
    R(h[3],74,48,8,2);R(h[3],88,44,4,2);R(h[2],118,44,8,4);
   }else{
    P(h[0],66,70,90,54,112,44,106,52,86,66,76,74);
    P(h[2],66,64,82,50,96,46,82,56);
    P(h[1],72,66,94,52,112,38,108,48,96,56,84,66);
    P(h[2],84,60,94,50,108,44,100,52);
    R(h[3],80,48,8,2);R(h[3],94,44,6,2);R(h[2],116,42,6,4);
   }
  }
 }
 if(cut===2){
  R(ink,56,48,6,16);R('#d78b35',56,50,4,12);R('#ffde80',56,50,4,6);
 }
 // Layered strands in head-local coordinates, above the eye strip.
 if(cut===1||cut===2||cut===5){
  P(h[0],66,64,78,60,92,50,84,60,74,66,66,68);
  P(h[2],66,58,72,48,86,42,76,52,74,58);
  P(h[1],86,52,96,40,104,38,98,44,94,50);
  R(h[3],72,52,4,2);R(h[3],90,42,4,2);
  P(h[0],112,42,124,48,128,56,122,52);
  R(h[2],116,46,4,2);
 }
 if(cut===2){
  P(h[0],50,104,58,92,56,104,46,112);
  P(h[2],52,66,56,72,56,84,52,78);
  R(h[3],48,98,4,4);
 }
 if(cut===3){
  P(h[0],64,58,72,60,82,54,76,64,68,68);
  P(h[1],68,54,76,50,72,58,68,60);
  R(h[3],76,46,6,2);R(h[3],92,40,6,2);
  R(h[2],104,48,6,2);R(h[0],116,48,6,2);
 }
 if(cut===4){
  for(const [x,y] of [[68,42],[82,32],[102,26],[114,38],[74,56]]){
   R(h[2],x,y,6,2);R(h[3],x,y+2,2,2);R(h[0],x+4,y+6,4,2);
  }
 }
 if(cut){
  // Break up the heavy ink band below the fringe without tinting facial features.
  if([1,2,5].includes(cut))P(h[0],68,64,80,63,99,50,94,56,83,65,74,68,68,68);
  if(cut===3)R(h[0],68,64,10,4);
 }
 if(f||b){
  if(f===1){P(ink,80,82,94,90,122,84,128,76,128,86,116,96,94,96,82,90);P(s[2],82,80,124,76,124,86,114,92,94,92,84,86);}
  if(f===2){P(ink,82,78,128,72,126,92,118,98,98,98,84,90);P(s[2],84,74,124,70,122,90,116,94,98,94,86,88);}
 }
 // Preserve the atlas eyes, blink and mouth, including the open talking frames.
 function expression(y0,y1,x0,x1){
  for(let y=y0;y<y1;y+=2)for(let x=x0;x<x1;x+=2){
   const i=4*((y+dy)*w+x+dx);
   if(raw[i+3]&&raw[i]<146)R('rgb('+raw[i]+','+raw[i+1]+','+raw[i+2]+')',x,y,2,2);
  }
 }
 if(cut||f||b){if(tool){R('#21100c',96,68,6,10);R('#21100c',116,68,6,10);}else expression(68,78,96,122);R(ink,114,60,10,2);if(f===2)R(ink,94,62,10,4);}
 // Only light a full-height pupil. Blinks, closed eyes and expressive poses keep their own silhouettes.
 for(const x of [96,116]){
  const pupil=y=>{const i=((y+dy)*w+x+dx+2)*4;return raw[i+3]>200&&raw[i]<75&&raw[i+1]<60;};
  if(tool||pupil(70)&&pupil(74)){
   R('#170f1b',x,68,6,10);
   R('#51313a',x+2,76,4,2);
   R('#fff2cf',x,68,2,2);
   R('#fff2cf',x+2,68,2,2);
  }
 }
 if(!b||b===1){
  R('rgba(226,94,69,0.32)',90,78,8,2);
  R('rgba(226,94,69,0.32)',120,78,4,2);
 }
 if(b===1)for(const [x,y] of [[86,82],[90,86],[94,88],[100,90],[106,90],[112,90],[118,88],[122,84],[98,82],[116,82]])R(h[1],x,y,2,2);
 if(b>=3){
  const z=b===5?15:b>=4?4:0;
  P(ink,80,74,86,76,92,84,100,86,110,88,120,84,126,76,128,88,120,96+z,106,100+z,92,96+z,82,88);
  P(h[1],84,80,94,88,108,90,120,88,124,82,124,88,116,94+z,104,96+z,92,92+z);
  R(h[2],96,92,6,2);R(h[2],112,92,6,2);
  R(h[0],88,86,4,4);R(h[0],118,90,4,2);R(h[2],94,90,4,2);
  if(z){R(h[2],100,94,4,2);R(h[0],108,96,4,2);}
  if(b===5){R(h[2],102,98,4,6);R(h[2],106,100,2,6);R(h[0],112,98,2,4);}
 }
 if(b===2||b>=4){
  P(ink,108,82,102,80,96,82,b>=4?88:94,88,102,86,108,82,114,86,b>=4?126:122,88,118,82,112,80);if(b>=4){R(h[1],96,80,24,4);R(h[1],92,84,8,6);R(h[1],116,84,8,6);}
  R(h[1],100,80,6,2);R(h[1],112,80,6,2);
 }
 if(cut||f||b){if(b>=4)R(s[2],102,84,12,4);if(tool){R(ink,102,82,10,2);R(ink,104,84,6,2);}else expression(82,88,102,114);}
 g.restore();
 for(const [x,y,r,v,t,alpha] of fore)R('rgba('+r+','+v+','+t+','+alpha/255+')',x,y,1,1);
 c.finished175=true;return c;
}
let idle175;
function register175(image){
 if(!image||idle175)return;
 const c=document.createElement('canvas');c.width=192;c.height=208;
 const g=c.getContext('2d');g.drawImage(image,0,0);idle175=g.getImageData(0,0,192,208).data;
}
root.Appearance45={register175,hands,apply,key,norm,palettes:{hair,tops,bottoms}};
})(typeof window!=='undefined'?window:globalThis);
