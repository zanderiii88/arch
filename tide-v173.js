// Retain the island artwork; paint the surrounding sea on a single native pixel grid.
(()=>{
 const c=document.getElementById('splashSea173');if(!c)return;
 const im=new Image();im.onload=()=>{
 const n=128,g=c.getContext('2d');c.width=c.height=n;g.imageSmoothingEnabled=false;g.drawImage(im,0,0,n,n);
 const src=g.getImageData(0,0,n,n),px=src.data,dist=new Int16Array(n*n).fill(999);
 for(let i=0;i<dist.length;i++){const [r,bg,b]=px.subarray(i*4,i*4+3);if(!(b>r+29&&bg>r+18))dist[i]=0;}
 for(let i=0;i<dist.length;i++){if(i%n)dist[i]=Math.min(dist[i],dist[i-1]+1);if(i>=n)dist[i]=Math.min(dist[i],dist[i-n]+1);}
 for(let i=dist.length-1;i>=0;i--){if(i%n<n-1)dist[i]=Math.min(dist[i],dist[i+1]+1);if(i<n*(n-1))dist[i]=Math.min(dist[i],dist[i+n]+1);}
 const out=g.createImageData(n,n),motion=!matchMedia('(prefers-reduced-motion: reduce)').matches;
 function paint(t){const phase=Math.floor(t/250)%32;
 for(let i=0;i<dist.length;i++){const x=i%n,y=Math.floor(i/n),d=dist[i],shift=Math.sin(x*.1+y*.07+phase*Math.PI/16);
 const rgb=!d?px.subarray(4*i,4*i+3):d<=2&&shift>.25?[218,242,217]:d<4?[90,194,182]:d<8?[44,157,161]:d<12?[31,133,149]:[24,111,135];out.data.set(rgb,4*i);out.data[4*i+3]=255;}
 g.putImageData(out,0,0);if(motion&&!document.getElementById('loading').classList.contains('hidden'))setTimeout(()=>paint(t+250),250);}
 paint(0);};im.src='assets/island-a-icon-192-v169.png';
})();
