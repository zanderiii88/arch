const {createCanvas,loadImage}=require('@napi-rs/canvas'),assert=require('node:assert/strict'),fs=require('fs');
global.document={createElement:()=>createCanvas(192,208)};
for(const file of ['appearance-v279','player-v236','characters-v103'])require('../'+file+'.js');
(async()=>{
 const images={};for(const key of ['actions-v29','walk-v28','faces-v28','tools-v45'])images[key.split('-')[0]]=await loadImage('assets/player-'+key+'.png');
 const player=createPlayer29({images,createCanvas:()=>createCanvas(192,208)});
 const strip=createCanvas(900,612),g=strip.getContext('2d');g.fillStyle='#cadaC6';g.fillRect(0,0,900,612);g.imageSmoothingEnabled=false;
 let n=0;
 const pixels=c=>c.getContext('2d').getImageData(0,0,c.width,c.height).data;
 for(const bottom of [0,1,2])for(let phase=-1;phase<4;phase++){
  let reference;
  for(const colour of [0,1,2]){
   let light;
   for(let skin=0;skin<5;skin++){
    const a={skin,bottom,topColour45:colour,bottomColour45:colour,plain175:1,hairStyle45:5,hairColour45:1,beard175:4};
    const c=player.sprite(a,{walking:phase>=0,phase}),d=pixels(c);n++;
    if(colour===1&&(!skin&&phase<0||skin===4))g.drawImage(c,21,17,150,170,(skin?phase+2:0)*150,[1,0,2].indexOf(bottom)*204+17,150,170);
    if(!skin){light=d;continue;}
    let count=0,legs=0;
    const delta=Buffer.alloc(192*208);
    for(let i=0;i<d.length;i+=4){
     const x=(i/4)%192,y=Math.floor(i/768);
     assert.equal(d[i+3],light[i+3]);
     if(d[i]!==light[i]||d[i+1]!==light[i+1]||d[i+2]!==light[i+2]){
      delta[i/4]=1;count++;
      if(y>=148&&y<160)legs++;
      if(y>=126&&y<=131&&x>=92&&x<100)assert.fail('fabric changed '+[bottom,phase,x,y,...light.slice(i,i+3)]);
      if(bottom===2&&y>=140&&y<=151&&x>=90&&x<108)assert.fail('trousers changed');
     }
     if(skin===4&&y>105&&d[i+3]===255&&d[i]>234&&d[i]-d[i+1]>=70&&d[i+1]-d[i+2]>=30&&d[i+1]-d[i+2]<=72)assert.fail('unmapped warm pixel '+[bottom,phase,x,y,...d.slice(i,i+3)]);
    }
    assert.ok(count>1000);if(bottom!==2)assert.ok(legs>60);
    if(reference)assert.ok(delta.equals(reference),'skin selection depends on dye or tone');else reference=delta;
   }
  }
 }
 console.log(n,'idle and walk renders passed');
 let poses=0;
 for(const bottom of [0,1,2])for(const kind of ['actions','axe','hammer','saw']){
  const tool=kind!=='actions',w=tool?256:192,h=tool?224:208;
  for(let frame=0;frame<(tool?6:13);frame++){
   const row=[0,2,1][bottom]*(tool?3:1)+(tool?['axe','hammer','saw'].indexOf(kind):0);
   const c=createCanvas(w,h);c.getContext('2d').drawImage(tool?images.tools:images.actions,w*frame,h*row,w,h,0,0,w,h);
   const q={kind:tool?'tool':'actions',tool:kind,frame};
   let first,baseline;
   for(let skin=0;skin<5;skin++){
    let d=pixels(Appearance45.apply(c,{bottom,skin,topColour45:2,bottomColour45:2},q));poses++;
    if(!skin){first=d;continue;}
    const delta=Buffer.alloc(w*h);
    for(let i=0;i<d.length;i+=4){
     if(first[i]!==d[i]||first[i+1]!==d[i+1]||first[i+2]!==d[i+2]){
      const x=i/4%w,y=Math.floor(i/4/w);
      assert.ok(!(x>=88&&x<=110&&y>=134&&y<144),'fabric '+[bottom,kind,frame,x,y]);
      assert.ok(!(tool&&kind!=='saw'&&x>136),'handle '+[kind,frame,x,y]);
      delta[i/4]=1;
     }
    }
    if(baseline)assert.ok(delta.equals(baseline));else baseline=delta;
   }
  }
 }
 console.log(poses,'action renders passed');
 if(process.argv[2])fs.writeFileSync(process.argv[2],strip.toBuffer('image/png'));
})().catch(e=>{console.error(e);process.exitCode=1});
