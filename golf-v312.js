/* Native-grid coastal golf. Standalone, session-only model; no storage or game globals. */
(function(root){
'use strict';
function contour(...corners){
 // Round the bends in the hand-drawn outlines, then rasterise them on the course grid.
 for(let i=0;i<2;i++){
  corners=corners.flatMap(([x,y],j)=>{
   const [nextX,nextY]=corners[(j+1)%corners.length];
   return [[.77*x+.23*nextX,.77*y+.23*nextY],[.23*x+.77*nextX,.23*y+.77*nextY]];
  });
 }
 return corners;
}
const outing=[
 {
  name:'The Landing Green',par:3,pace:.72,tee:[120,241],cup:[120,62],sand:[],rocks:[],water:[],
  coast:contour([26,187],[40,164],[36,130],[48,100],[68,84],[78,56],[108,36],[146,34],[169,46],[177,72],
   [196,93],[202,120],[194,141],[215,174],[209,199],[190,220],[175,221],[163,260],[139,274],[111,278],
   [88,263],[60,263],[45,249],[42,224],[25,213]),
  fairway:contour([101,245],[95,226],[112,195],[144,176],[154,142],[141,121],[113,110],[94,91],
   [94,68],[114,47],[141,51],[154,74],[149,97],[158,111],[181,144],[176,178],[157,196],[136,208],[131,224],[141,245],[121,254]),
  green:contour([99,74],[102,55],[117,47],[135,49],[147,61],[140,80],[120,85]),
  groves:[[68,110,27],[82,99,19],[61,125,18],[178,197,24],[188,186,19],[171,207,17]],
  scrub:[[58,132,10],[72,127,6],[84,119,8],[155,90,8],[172,111,7],[166,213,9],[155,221,6],[67,229,9],[78,238,7]],
  crab:[40,201],stone:[[185,142,12],[192,149,8],[90,45,7]]
 },
 {
  name:'The Sandspit',par:3,pace:.76,tee:[62,253],cup:[155,65],sand:[],rocks:[],water:[],
  coast:contour([20,254],[35,239],[52,225],[50,199],[65,174],[75,148],[61,124],[58,93],[72,76],[90,73],
   [110,49],[134,34],[164,31],[190,42],[206,64],[200,88],[180,106],[170,128],[166,152],[188,169],[204,193],
   [199,216],[182,225],[153,222],[131,232],[125,251],[98,270],[73,272],[38,279],[17,268]),
  fairway:contour([38,254],[53,238],[74,224],[81,203],[106,200],[135,202],[158,193],[165,174],[140,153],
   [122,135],[118,117],[131,92],[127,68],[140,49],[168,48],[179,68],[170,89],[151,105],[146,126],
   [152,146],[176,160],[193,178],[192,199],[171,218],[143,213],[121,225],[108,245],[88,261],[61,264]),
  green:contour([133,71],[135,54],[149,48],[170,50],[181,64],[169,78],[146,83]),
  bunkers:[contour([88,139],[103,129],[122,132],[136,142],[132,152],[115,153],[111,162],[125,166],[138,160],
   [150,165],[145,178],[128,186],[112,181],[91,183],[79,173],[80,153])],
  groves:[[84,96,23],[95,85,18],[68,110,15],[151,209,17]],
  scrub:[[87,109,8],[98,100,7],[75,120,6],[181,178,8],[193,192,6],[105,211,7],[79,185,6],[45,258,6]],
  crab:[42,271],stone:[[190,57,9],[192,62,6],[62,212,7]]
 },
 {
  name:'Across the Sound',par:3,pace:.76,tee:[65,255],cup:[154,61],sand:[],rocks:[],water:[],crossing:true,
  coast:contour([26,246],[37,220],[58,208],[76,187],[92,178],[115,177],[129,159],[122,146],[105,141],
   [87,151],[63,145],[41,151],[29,139],[37,121],[48,103],[68,101],[76,74],[101,62],[116,41],
   [142,33],[162,40],[182,34],[205,49],[217,74],[206,94],[190,108],[197,129],[211,142],
   [213,165],[197,186],[197,206],[176,222],[148,224],[133,246],[111,257],[101,278],[71,283],
   [55,274],[34,273]),
  fairway:contour([45,249],[58,232],[91,225],[123,218],[146,199],[150,175],[145,157],[149,141],
   [159,122],[147,104],[127,95],[120,78],[126,57],[151,46],[173,53],[179,75],[168,91],
   [170,108],[182,134],[178,155],[183,179],[176,202],[159,219],[132,229],[109,248],[92,264],[62,270]),
  green:contour([130,71],[133,53],[153,47],[173,50],[181,65],[168,83],[149,87]),
  bunkers:[contour([178,98],[190,94],[198,105],[194,118],[182,121],[180,110],[170,110])],
  groves:[[70,120,22],[57,128,18],[84,100,25],[177,207,26],[187,192,18],[159,213,20]],
  scrub:[[51,132,7],[81,120,9],[94,111,6],[111,100,7],[168,189,7],[183,216,8],[140,217,7],[72,267,8],[86,272,6]],
  ripples:[[27,166],[45,167],[62,163],[79,161],[98,157],[104,163]],
  crab:[45,221],stone:[[127,161,9],[121,169,6],[187,54,10],[192,58,7],[90,209,8]]
 }
];
// Six new holes, built on the same pixel grid used for collision and art.
const laterHoles165=[
 {
  name:'The Kelp Steps',par:4,tee:[51,253],cup:[176,64],pace:.74,crossing:true,
  hint:'Land on the middle skerry before taking on the green.',
  coast:contour([14,248],[20,228],[42,216],[64,215],[78,225],[94,225],[101,245],[93,261],[68,281],[34,282],[18,269]),
  islets:[
   contour([59,177],[57,158],[73,150],[82,130],[111,122],[138,128],[148,143],[142,168],[127,178],[118,197],[93,203],[71,195]),
   contour([134,81],[132,66],[141,46],[167,32],[194,34],[216,48],[221,68],[213,88],[192,102],[163,101],[155,92])],
  fairway:contour([31,261],[36,238],[60,231],[79,243],[78,254],[61,269],[43,271]),
  fairwayPatches:[contour([76,178],[80,157],[100,137],[121,135],[133,147],[128,161],[113,168],[104,184],[87,187])],
  green:contour([160,69],[165,56],[175,53],[187,57],[191,65],[185,74],[172,77]),
  bunkers:[contour([191,83],[213,70],[209,87],[198,96],[183,95],[178,89])],
  groves:[[40,232,20],[70,231,15],[71,168,17],[121,185,17],[192,46,20],[207,59,16]],
  scrub:[[34,268,6],[68,216,5],[132,137,7],[126,173,7],[104,195,6],[152,54,7],[198,79,7]],
  stone:[[23,250,10],[76,274,7],[65,181,8],[144,80,10]],crab:[84,239]
 },
 {
  name:'Gorse Pocket',par:3,tee:[157,214],cup:[87,104],pace:.81,theme:'gorse',
  hint:'Try a gentle iron. Leave room for the sand below the flag.',
  coast:contour([26,181],[24,152],[48,130],[44,107],[35,85],[54,63],[75,51],[84,30],[110,36],[133,47],[143,69],
   [159,83],[193,91],[215,110],[216,141],[206,155],[219,182],[209,213],[191,218],[176,242],[153,254],[123,252],
   [104,237],[100,213],[78,211],[55,224],[36,209]),
  fairway:contour([131,219],[126,195],[137,175],[140,153],[129,129],[119,113],[107,101],[89,92],[73,105],
   [88,127],[115,139],[116,158],[104,178],[121,202],[132,224],[153,234],[178,215],[182,192],[166,179],[159,192],[158,221]),
  green:contour([66,105],[71,90],[85,84],[99,89],[110,100],[106,113],[93,120],[76,116]),
  bunkers:[contour([53,124],[64,119],[81,131],[100,130],[114,118],[124,125],[118,138],[99,149],[76,149],[59,139])],
  groves:[[76,67,31],[92,59,26],[113,73,29],[172,114,30],[186,127,25],[198,147,24],[65,195,27],[56,185,22]],
  scrub:[[48,95,8],[50,153,9],[98,58,8],[131,91,10],[157,115,9],[186,158,10],[177,225,9],[109,221,8],[73,206,7]],
  stone:[[44,182,12],[204,167,9]],crab:[194,215]
 },
 {
  name:'Split Headland',par:4,tee:[167,250],cup:[157,56],pace:.77,theme:'slate',
  hint:'Play around the left spine, or carry the inlet to shorten the approach.',
  coast:contour([29,194],[36,164],[26,141],[30,112],[47,92],[54,64],[72,54],[87,36],[118,29],[141,32],[163,26],
   [184,43],[191,62],[211,77],[210,101],[187,110],[165,105],[138,108],[118,119],[100,122],[98,143],[111,159],
   [146,169],[179,161],[205,169],[216,187],[207,207],[191,219],[198,250],[182,272],[152,280],[117,268],[85,273],[52,252],[33,224]),
  fairway:contour([153,262],[143,239],[147,226],[117,212],[88,199],[67,172],[63,139],[67,115],[90,90],[110,74],
   [142,69],[154,50],[179,65],[180,86],[150,91],[123,87],[107,102],[86,120],[85,153],[100,179],[128,188],[157,199],[176,224],[180,251]),
  green:contour([106,65],[116,50],[137,46],[153,39],[174,43],[185,52],[186,65],[173,73],[155,71],[140,79],[122,81]),
  bunkers:[contour([148,160],[172,159],[188,174],[187,183],[167,190],[153,184],[139,176])],
  rocks:[[109,237,7],[101,46,6],[57,116,7]],groves:[[47,143,24],[56,163,23],[49,186,25],[170,88,19],[181,94,20],[190,235,17]],
  scrub:[[52,100,8],[47,215,8],[73,245,9],[182,193,8],[144,102,8],[82,50,8],[97,46,7]],
  ripples:[[124,146],[153,140],[178,127],[187,143],[210,130]],crab:[201,195]
 },
 {
  name:'Pine Hook',par:4,tee:[47,255],cup:[70,62],pace:.74,crossing:true,theme:'pine',
  hint:'Follow the wide bend, or cut across the bay to the far shelf.',
  coast:contour([19,249],[30,227],[63,222],[88,230],[115,213],[125,192],[121,174],[104,157],[77,148],[52,152],
   [32,135],[24,112],[38,94],[39,67],[47,44],[79,31],[104,41],[124,68],[127,85],[148,103],[181,102],
   [201,115],[220,140],[218,170],[207,194],[182,215],[158,218],[156,245],[128,261],[93,259],[73,276],[36,279]),
  fairway:contour([32,256],[48,236],[79,240],[110,232],[137,215],[148,194],[155,177],[147,159],
   [127,145],[105,133],[82,125],[65,104],[59,85],[62,58],[81,49],[98,64],[96,88],[100,105],[126,117],[153,122],
   [181,135],[192,153],[189,181],[175,202],[166,217],[142,240],[119,250],[87,251],[60,268]),
  green:contour([60,43],[73,42],[82,49],[81,62],[77,73],[81,83],[73,90],[63,83],[58,67],[55,55]),
  bunkers:[contour([114,144],[126,144],[137,158],[132,175],[121,182],[114,174],[119,165],[105,157])],
  rocks:[[183,122,7],[199,155,8],[112,75,7]],groves:[[46,103,25],[41,124,26],[62,131,24],[82,141,25],[181,192,26],
   [194,183,30],[204,142,24],[114,225,18],[39,237,17]],
  scrub:[[58,113,8],[76,106,7],[99,132,8],[119,106,8],[209,159,8],[160,212,6],[122,253,7],[79,262,6]],crab:[53,271]
 },
 {
  name:'Two Tidal Pools',par:4,tee:[115,262],cup:[121,53],pace:.75,theme:'slate',
  hint:'Use either bank. The wider left shelf leaves the simpler approach.',
  coast:contour([28,247],[33,212],[25,181],[34,155],[23,128],[33,94],[51,80],[49,58],[68,42],[93,36],[113,23],
   [142,27],[157,40],[180,37],[197,54],[203,79],[220,103],[218,131],[208,151],[221,181],[208,219],[194,227],
   [173,247],[140,266],[123,281],[89,277],[60,285],[42,270]),
  fairway:contour([96,265],[90,246],[66,229],[48,201],[47,174],[46,152],[56,127],[49,102],[66,83],[92,77],[113,52],
   [134,54],[139,73],[113,90],[91,94],[74,106],[76,127],[68,149],[70,178],[74,203],[89,222],[114,238],[135,247],[129,271]),
  fairwayPatches:[contour([124,248],[133,225],[163,212],[178,193],[180,166],[172,149],[178,127],[180,105],[167,89],
   [152,75],[149,63],[166,62],[184,78],[195,90],[201,112],[198,139],[200,167],[194,195],[180,219],[151,239],[138,252])],
  ponds:[contour([84,189],[81,164],[86,145],[103,135],[124,137],[136,157],[135,186],[124,205],[103,213]),
   contour([133,128],[126,112],[132,93],[146,88],[163,92],[170,113],[165,134],[151,142])],
  green:contour([88,58],[97,47],[111,41],[120,43],[128,37],[140,39],[155,49],[152,59],[142,65],[131,66],[123,75],[110,76],[97,72]),
  bunkers:[contour([141,203],[156,192],[170,200],[164,218],[146,225],[138,220])],
  groves:[[54,216,25],[45,190,24],[82,71,27],[89,53,24],[179,60,25],[199,180,22],[180,226,24]],
  scrub:[[54,121,7],[41,159,8],[76,142,6],[157,159,7],[147,177,8],[187,145,7],[143,240,7],[91,70,8]],
  crab:[179,242],ripples:[[111,169],[114,180],[149,113],[154,121]]
 },
 {
  name:'Homeward Turn',par:4,tee:[180,250],cup:[68,61],pace:.74,crossing:true,theme:'gorse',
  hint:'Set up on the central fairway before playing into the sheltered green.',
  coast:contour([35,234],[24,207],[31,187],[53,176],[71,173],[88,147],[83,126],[57,119],[32,103],[27,77],[34,54],
   [50,39],[76,37],[96,44],[117,33],[143,42],[162,59],[168,87],[193,93],[212,114],[211,134],[190,150],
   [185,168],[200,192],[213,204],[219,234],[208,260],[183,279],[161,277],[141,265],[119,249],[92,250],[64,260]),
  fairway:contour([164,257],[146,243],[133,219],[118,198],[115,174],[129,151],[134,129],[123,107],[101,99],[84,85],
   [66,78],[54,65],[62,49],[83,48],[97,64],[111,72],[141,77],[157,99],[160,118],[148,149],[144,175],[148,201],[171,219],[195,238],[194,255],[181,265]),
  green:contour([41,68],[47,55],[59,47],[73,46],[88,50],[99,43],[111,48],[119,61],[116,77],[101,86],[88,81],[74,77],[60,82],[48,76]),
  bunkers:[contour([45,87],[63,84],[80,88],[84,102],[68,109],[52,104],[43,95]),contour([153,128],[167,121],[188,124],[185,142],[171,153],[154,149])],
  rocks:[[95,214,7],[103,192,8]],groves:[[56,213,29],[71,224,27],[78,190,25],[103,141,24],[172,106,25],[188,111,23],[193,202,23]],
  scrub:[[48,228,8],[66,237,9],[92,174,9],[135,126,6],[173,160,8],[193,185,9],[204,238,6],[121,49,8]],
  stone:[[38,78,8],[76,244,10]],crab:[189,272]
 }
];
const holes=[...outing,...laterHoles165.map(h=>({sand:[],rocks:[],water:[],...h}))];
const ellipse=(x,y,e,pad=0)=>((x-e[0])/(e[2]+pad))**2+((y-e[1])/(e[3]+pad))**2<=1;
function shore(h,y){
 const width=99*Math.pow(Math.max(0,1-Math.pow((y-155)/137,4)),.25)+Math.sin(y*.055)*2;
 return {center:120,width};
}
function inside(points,x,y){
 let found=false;
 for(let i=0,j=points.length-1;i<points.length;j=i++){
  const [a,b]=points[i],[c,d]=points[j];
  if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)found=!found;
 }
 return found;
}
function land(x,y,h={}){
 if(h.ponds?.some(shape=>inside(shape,x,y)))return false;
 if(h.coast)return inside(h.coast,x,y)||!!h.islets?.some(shape=>inside(shape,x,y));
 if(y<19||y>290)return false;
 const edge=shore(h,y);
 return Math.abs(x-edge.center)<=edge.width;
}
const fairwayAt=(h,x,y)=>inside(h.fairway,x,y)||!!h.fairwayPatches?.some(shape=>inside(shape,x,y));
function terrain(h,x,y){
 if(!land(x,y,h)||h.water.some(e=>ellipse(x,y,e)))return 'water';
 return (h.bunkers?.some(e=>inside(e,x,y))||h.sand.some(e=>ellipse(x,y,e)))?'sand':'grass';
}
const maxPull=76, rockHeight=12;
const onGreen=(hole,x,y)=>hole.green?inside(hole.green,x,y):ellipse(x,y,[...hole.cup,24,20]);
const lengths312={iron:200,chip:90,putt:30};
function lie312(s){
 const {x,y,hole:h}=s;
 if(Math.hypot(x-h.tee[0],y-h.tee[1])<2)return 'Tee';
 if(terrain(h,x,y)==='sand')return 'Bunker';
 if([[3,0],[-3,0],[0,3],[0,-3]].some(([u,v])=>terrain(h,x+u,y+v)==='water'))return 'Beach';
 if(onGreen(h,x,y))return 'Green';
 return fairwayAt(h,x,y)?'Fairway':'Rough';
}
function limit312(s,mode=s.mode){
 return Math.floor(lengths312[mode]*({Rough:.9,Bunker:.65,Beach:.6}[lie312(s)]||1));
}
function preferredShot(s){
 const d=Math.hypot(s.hole.cup[0]-s.x,s.hole.cup[1]-s.y)*s.hole.scale312;
 return d<=limit312(s,'putt')&&onGreen(s.hole,s.x,s.y)?'putt':d<=limit312(s,'chip')?'chip':'iron';
}
function return312(s){
 const h=s.hole,[bx,by]=h.boat304;
 let best=Infinity,point;
 const sandy=(s.index+s.strokes+holes.indexOf(h))%3===1||h===holes[3]||h===holes[6];
 for(let y=35;y<266;y+=4)for(let x=12;x<235;x+=4){
  const d=Math.hypot(x-bx,y-by);
  if(d<24||d>132||Math.hypot(x-s.last[0],y-s.last[1])<20||Math.hypot(x-h.tee[0],y-h.tee[1])<32||Math.hypot(x-h.cup[0],y-h.cup[1])<36)continue;
  const cost=d+Math.abs(y-by)*.45;
  if(cost>=best||terrain(h,x,y)==='water'||h.rocks.some(([a,b,r])=>Math.hypot(x-a,y-b)<r+6))continue;
  if([[6,0],[-6,0],[0,6],[0,-6]].some(([a,b])=>terrain(h,x+a,y+b)==='water'))continue;
  const score=cost+(sandy&&terrain(h,x,y)!=='sand'?70:0);
  if(score<best){point=[x,y];best=score;}
 }
 return point||h.turn304||h.cup.map((v,i)=>v+(i?10:0));
}
const turns304=[null,null,[155,165],[107,158],null,[84,150],[158,177],[61,156],[131,148]];
const craft304=[null,[43,145,'Katie','#418973'],[89,165,'Nat','#295884'],[162,211,'Jamie','#8e5637'],null,[148,132,'Ben','#45778e'],[76,188,'Euan','#467950'],null,[211,161,'Nat','#295884']];
for(const [i,h] of holes.entries()){
 h.scale312=[.9,.88,.87,1.4,.9,1.55,1.45,1.5,1.48][i];h.turn304=turns304[i];h.boat304=craft304[i];
}
// Outlying shelves and rocky points share the same terrain mask as the ball.
for(const [i,x,y,w] of [[0,28,76,19],[1,200,235,22],[2,41,62,18],[3,42,117,15],[4,196,75,21],[5,31,59,14],[6,180,58,22],[7,212,245,17],[8,206,65,16]]){
 const h=holes[i];(h.islets||=[]).push(contour([x-w,y],[x-6,y-15],[x+5,y-11],[x+w,y-14],[x+w-3,y+2],[x,y+13],[x-12,y+8]));
 h.beacon304=[x,y];
}
function yardLabel304(g,x,y,text,color){
 const width=text.length*5+6,xx=Math.max(1,Math.min(239-width,Math.round(x-width/2)));
 g.save();g.fillStyle='#463425';g.fillRect(xx-1,y-1,width+2,14);
 g.fillStyle=color;g.fillRect(xx,y,width,12);
 g.fillStyle='#fff4cd';g.textAlign='center';g.font='bold 9px sans-serif';g.fillText(text,xx+width/2,y+9);g.restore();
}
function islandMarks304(g,s,t){
 const h=s.hole,b=h.boat304;
 if(h.beacon304){
  const [x,y]=h.beacon304;
  blob(g,x,y+1,8,3,'#64584a');
  if(holes.indexOf(h)%2===0){
   g.fillStyle='#693e32';g.fillRect(x-4,y-14,9,16);g.fillStyle='#fff0c5';g.fillRect(x-3,y-12,7,12);
   g.fillStyle='#c85539';g.fillRect(x-4,y-7,9,4);g.fillRect(x-5,y-16,11,3);
   g.fillStyle='#ffd355';g.fillRect(x-2,y-12,5,3);
  }else{scrub(g,x-4,y,6);decorStone(g,x+4,y,5);}
 }
 if(b){
  const [x,y,name,shirt]=b,up=Math.round(Math.sin(t*2));
  g.save();g.translate(x,y+up);
  const r=(x,y,w,h,f)=>{g.fillStyle=f;g.fillRect(x,y,w,h);};
  const ink='#382636',hair={Euan:'#794528',Katie:'#c25f35',Ben:'#221e31',Jamie:'#67391d',Nat:'#38253b'}[name];
  const skin=name==='Nat'?'#d88a54':'#ffbc83';
  blob(g,0,6,17,3,'#247188');r(-17,5,7,1,'#ceefe1');r(9,7,7,1,'#a7eeee');
  r(-14,-2,28,6,ink);r(-11,4,23,3,ink);r(-8,7,17,1,ink);
  r(-12,-1,24,4,'#98522e');r(-10,0,20,1,'#e7a654');
  r(-5,-9,11,10,ink);r(-4,-8,9,9,shirt);r(-4,-6,2,6,'#e4b353');r(3,-5,2,5,'#ffe3a3');
  r(-6,-17,12,10,ink);r(-4,-19,8,14,ink);r(-5,-16,10,9,hair);
  r(-4,-14,9,7,skin);r(-3,-8,7,2,skin);r(-4,-14,5,2,hair);r(-4,-12,2,2,hair);
  r(-2,-11,1,2,ink);r(3,-11,1,2,ink);r(0,-8,2,1,'#9c4e36');r(-4,-17,5,1,'#aa6945');
  if(name==='Nat'||name==='Euan'){r(-5,-19,10,5,ink);r(-4,-18,8,3,shirt);r(-2,-15,10,2,ink);r(0,-17,2,2,'#ffdb79');}
  if(name==='Katie'||name==='Nat'){r(-7,-14,3,10,hair);r(5,-13,2,8,hair);}
  if(name==='Ben'){g.strokeStyle=ink;g.strokeRect(-4,-12,4,3);g.strokeRect(1,-12,4,3);}
  r(-17,-3,34,3,ink);r(-16,-2,32,2,'#ffefc2');r(-14,0,28,2,'#297699');r(-11,2,23,3,'#b43533');r(-9,2,12,1,'#fc7351');
  for(const k of [-8,8]){r(k-2,-2,4,6,ink);r(k-1,-1,2,4,'#fff7da');}
  r(-6,-4,3,3,skin);r(4,-4,3,3,skin);g.restore();
  if(s.toss304)yardLabel304(g,x,y-36,name+' · OW!','#9a442e');
 }
 if(s.moving||s.done)return;
 const tag=(p,y,prefix,color)=>yardLabel304(g,p[0],y,prefix+Math.ceil(h.scale312*Math.hypot(s.x-p[0],s.y-p[1]))+' yd',color);
 tag(h.cup,Math.max(3,h.cup[1]-40),'','#245754');
 const turn=h.turn304;
 if(turn&&s.y>turn[1]+20){
  blob(g,...turn,4,4,'#503526');blob(g,...turn,2,2,'#ffd067');
  tag(turn,turn[1]-21,'Bend ','#895127');
 }
}
function lob304(s,d){
 const v=s.toss304;v.age+=d;
 const p=Math.max(0,Math.min(1,(v.age-.6)/.85));
 const [x,y]=v.to||(v.to=return312(s));s.x=v.x+(x-v.x)*p;s.y=v.y+(y-v.y)*p;
 s.z=9*(1-p)+Math.sin(p*Math.PI)*33;
 if(p===1){s.toss304=null;finishShot(s,lie312(s)==='Bunker'?'Right in the bunker!':'Back in play. No penalty.');}
}

function create(index=0,course=holes){
 const h=course[index],s={index,hole:h,x:h.tee[0],y:h.tee[1],z:0,vx:0,vy:0,strokes:0,done:false,moving:false,
  last:[...h.tee],flight:null,landing:null,message:'Drag back from the ball, then release.'};
 s.mode=preferredShot(s);
 return s;
}
function shoot(s,dx,dy,mode=s.mode){
 const d=Math.hypot(dx,dy);
 if(s.moving||s.done||d<4||!Number.isFinite(d)||!['iron','chip','putt'].includes(mode))return false;
 const power=Math.min(d,maxPull)/maxPull;
 const range=limit312(s,mode)*power/s.hole.scale312;
 const duration=.35+power*(mode==='iron'?.95:.7);
 const speed=mode==='putt'?Math.sqrt(2*40*range):range*.96/duration;
 s.range312=range;
 s.mode=mode;
 s.vx=dx/d*speed;
 s.vy=dy/d*speed;
 s.flight=mode!=='putt'?{age:0,duration,peak:(mode==='iron'?31:39)*power}:null;
 s.landing=null;
 s.strokes++;
 s.moving=true;
 s.last=[s.x,s.y];
 s.message='';
 return true;
}
function flightHeight(peak,progress){return 4*peak*progress*(1-progress);}
function rollDrag(h,x,y){return terrain(h,x,y)==='sand'?130:onGreen(h,x,y)?40:55;}
function finishShot(s,message){
 s.vx=s.vy=s.z=0;
 s.flight=null;
 s.moving=false;
 s.mode=preferredShot(s);
 s.message=message;
}
function touchDown(s,x,y){
 s.flight=null;
 s.z=0;
 s.landing={x,y};
 // Horizontal energy is lost on impact, then ordinary terrain drag takes over.
 const roll=Math.sqrt(2*40*.04*(s.range312||0))/Math.max(.01,Math.hypot(s.vx,s.vy));
 s.vx*=roll;s.vy*=roll;
}
function step(s,dt){
 if(!s.moving||s.done)return;
 if(s.toss304)return lob304(s,dt);
 const h=s.hole;
 for(let t=0;t<dt;){
  const flight=s.flight;
  const d=Math.min(1/240,dt-t,flight?flight.duration-flight.age:Infinity);
  t+=d;
  let x=s.x+s.vx*d,y=s.y+s.vy*d;
  const b=h.boat304;
  if(b&&s.z<=15&&Math.hypot(x-b[0],y-b[1])<13){
   s.toss304={x:b[0],y:b[1],age:0};s.x=b[0];s.y=b[1];s.flight=null;s.z=9;s.vx=s.vy=0;
   s.message=b[2]+': OW! Here, have it back!';return;
  }
  if(flight){
   flight.age+=d;
   const progress=flight.age/flight.duration;
   s.z=flightHeight(flight.peak,progress);
   if(progress>=1)touchDown(s,x,y);
   else if(s.z<=rockHeight&&h.rocks.some(r=>Math.hypot(x-r[0],y-r[1])<r[2]+3))touchDown(s,x,y);
   else{s.x=x;s.y=y;continue;}
  }

  for(const [rx,ry,radius] of h.rocks){
   let nx=x-rx,ny=y-ry,dist=Math.hypot(nx,ny);
   const rad=radius+3;
   if(dist>=rad)continue;
   if(dist<.01){nx=1;ny=0;dist=1;}
   nx/=dist;ny/=dist;
   const dot=s.vx*nx+s.vy*ny;
   if(dot<0){s.vx-=1.65*dot*nx;s.vy-=1.65*dot*ny;}
   x=rx+nx*(rad+.1);y=ry+ny*(rad+.1);
  }
  const surface=terrain(h,x,y);
  if(surface==='water'){
   [s.x,s.y]=s.last;
   s.strokes++;
   finishShot(s,'Splash! Back to your last lie. +1 stroke.');
   return;
  }
  s.x=x;s.y=y;
  const speed=Math.hypot(s.vx,s.vy);
  if(Math.hypot(x-h.cup[0],y-h.cup[1])<5&&speed<100){
   [s.x,s.y]=h.cup;
   s.done=true;
   finishShot(s,s.strokes===1?'A hole in one!':'In the cup. Nicely done.');
   return;
  }
  const drag=rollDrag(h,x,y);
  const next=Math.max(0,speed-drag*d);
  if(next<2){
   finishShot(s,surface==='sand'?'Soft sand slows the ball.':'Drag back for your next shot.');
   return;
  }
  s.vx*=next/speed;s.vy*=next/speed;
 }
}
function preview(s,dx,dy){
 const shot={...s};
 if(!shoot(shot,dx,dy))return null;
 const speed=Math.hypot(shot.vx,shot.vy);
 const distance=shot.flight
  ?speed*shot.flight.duration/2
  :speed**2/(4*rollDrag(s.hole,s.x,s.y));
 const points=[];
 for(let along=5;along<distance;along+=7){
  const fade=1-along/distance;
  const height=shot.flight?flightHeight(shot.flight.peak,along/(speed*shot.flight.duration)):0;
  points.push({
   x:s.x+shot.vx/speed*along,
   groundY:s.y+shot.vy/speed*along,
   height,
   opacity:Math.min(1,fade*1.25)**1.4
  });
 }
 return points;
}
function blob(g,x,y,rx,ry,c){g.fillStyle=c;for(let yy=-Math.floor(ry);yy<=ry;yy+=2){let w=Math.floor(rx*Math.sqrt(Math.max(0,1-(yy/ry)**2))/2)*2;g.fillRect(Math.round(x-w),Math.round(y+yy),w*2,2);}}
function sea(g,time){
 g.fillStyle='#177e9b';g.fillRect(0,0,240,304);
 for(let i=0;i<34;i++){
  const phase=time*(.65+i%3*.14)+i*.92;
  const x=(i*79+13+Math.floor(time*(3+i%3)))%263-12;
  const y=(i*47+7)%304+Math.round(Math.sin(phase));
  const length=4+Math.round((Math.sin(phase)+1)*3);
  g.fillStyle=i%4===0?'#54b4bd':'#3196ab';g.fillRect(x,y,length,1);
  if(i%3===0){g.fillStyle='#68bbc1';g.fillRect(x+2,y-1,Math.max(2,length-4),1);}
 }
}
function shoreline(g,h,time){
 const bands=[[12,'#328fa6'],[8,'#62b7b8'],[5,'#eed293'],[0,'#739b48']];
 for(let i=0;i<bands.length;i++){
  const [pad,color]=bands[i];
  g.fillStyle=color;
  for(let y=20-pad;y<291+pad;y+=2){
   const boundary=shore(h,Math.max(19,Math.min(290,y)));
   const surf=i<2?Math.round(Math.sin(y*.075+time*2.7+i*.7)*2):0;
   const edge=Math.floor((boundary.width+pad+surf)/2)*2;
   g.fillRect(Math.round(boundary.center)-edge,y,edge*2,2);
  }
 }
 for(let y=30;y<286;y+=4){
  const boundary=shore(h,y),crest=Math.sin(y*.092-time*3);
  if(crest<.1)continue;
  const offset=6+Math.round(crest*3);
  g.fillStyle=crest>.65?'#c0e5d9':'#96d4ce';
  g.fillRect(Math.round(boundary.center-boundary.width-offset),y,2,2);
  g.fillRect(Math.round(boundary.center+boundary.width+offset-1),y+2,2,2);
 }
}
function fairwayX(h,y){
 const progress=Math.max(0,Math.min(1,(y-h.tee[1])/(h.cup[1]-h.tee[1])));
 return h.tee[0]+(h.cup[0]-h.tee[0])*progress+Math.sin(progress*Math.PI)*12;
}
const courseMaps=new WeakMap();
const mapWidth=240,mapHeight=304;
function distanceFrom(mask,target){
 const distance=Float32Array.from(mask,value=>value===target?0:1000);
 for(const direction of [1,-1]){
  for(let n=0;n<distance.length;n++){
   const i=direction===1?n:distance.length-1-n,x=i%mapWidth,y=Math.floor(i/mapWidth);
   for(const [dx,dy,cost] of [[-direction,0,1],[0,-direction,1],[-1,-direction,1.414],[1,-direction,1.414]]){
    if(x+dx>=0&&x+dx<mapWidth&&y+dy>=0&&y+dy<mapHeight)
     distance[i]=Math.min(distance[i],distance[i+dy*mapWidth+dx]+cost);
   }
  }
 }
 return distance;
}
const pixelVariation=(x,y)=>((Math.imul(x+337,1013)^Math.imul(y+379,3167))>>>0)%23;
function paintMap(h){
 const size=mapWidth*mapHeight,ground=new Uint8Array(size),sand=new Uint8Array(size),trim=new Uint8Array(size);
 for(let i=0;i<size;i++){
  const x=i%mapWidth+.5,y=Math.floor(i/mapWidth)+.5;
  if(!land(x,y,h))continue;
  ground[i]=1;
  if(onGreen(h,x,y))trim[i]=2;
  else if(fairwayAt(h,x,y))trim[i]=1;
  if(h.bunkers?.some(shape=>inside(shape,x,y)))sand[i]=1;
 }
 const coastDepth=distanceFrom(ground,1),coastEdge=distanceFrom(ground,0),sandEdge=distanceFrom(sand,0);
 const runs=[];
 function color(i,x,y){
  const grain=pixelVariation(x,y),patch=Math.sin(x*.089+y*.041)*Math.cos(y*.096-x*.029);
  if(!ground[i]){
   const d=coastDepth[i];
   if(d<1.8)return '#bbd4af';
   if(d<4.6+patch)return '#70bcb3';
   if(d<8+patch*1.5)return '#459fa8';
   if(d<14+patch*2)return '#27889e';
   return patch>.37?'#1a809b':'#177993';
  }
  if(coastEdge[i]<3+patch*1.3)return grain<3?'#daba7b':'#e8cb8a';
  if(coastEdge[i]<5+patch*1.6)return grain<6?'#b5ae6a':'#a3a065';
  if(sand[i]){
   if(sandEdge[i]<1.5)return '#9d8750';
   if(sandEdge[i]<4&&sand[i-mapWidth*2]===0)return '#b49a62';
   if(sandEdge[i]<3)return '#e0bb78';
   return grain<3?'#dfb977':patch>.1?'#eed49a':'#f0d8a1';
  }
  if(trim[i]===0&&h.theme==='pine')return grain<2?'#53754a':patch>.32?'#71894d':'#5d8048';
  if(trim[i]===0&&h.theme==='slate')return grain<2?'#64794f':patch>.34?'#83945b':'#72895a';
  if(trim[i]===0&&h.theme==='gorse')return grain<2?'#837f45':patch>.35?'#9a9956':'#858e4d';
  if(trim[i]===2){
   if(h.pace)return grain<2?'#a8bf68':patch>.1?'#bad181':'#b3c976';
   return grain<2?'#a6bd69':patch>.1?'#b3ca78':'#a9c475';
  }
  if(trim[i]===1)return grain<2?'#8eaa59':patch>.35?'#a1b96a':'#98b263';
  return grain<2?'#688a4e':patch>.47?'#7c984e':patch<-.43?'#698b4e':'#73934e';
 }
 for(let y=0;y<mapHeight;y++){
  let previous='',start=0;
  for(let x=0;x<=mapWidth;x++){
   const next=x===mapWidth?'':color(y*mapWidth+x,x,y);
   if(next===previous)continue;
   if(x)runs.push([previous,start,y,x-start]);
   start=x;previous=next;
  }
 }
 const foam=[];
 for(let y=5;y<mapHeight-4;y+=3)for(let x=4;x<mapWidth-5;x+=2){
  const depth=coastDepth[y*mapWidth+x];
  if(depth>=2&&depth<=5.6)foam.push([x,y,depth]);
 }
 return {coastDepth,runs,foam};
}
function organicCourse(g,h,time){
 let map=courseMaps.get(h);
 if(!map){map=paintMap(h);courseMaps.set(h,map);}
 const drawLand=ctx=>{
  for(const [color,x,y,length] of map.runs){ctx.fillStyle=color;ctx.fillRect(x,y,length,1);}
 };
 // Paint the terrain once on devices that provide a real canvas.
 const doc=g.canvas?.ownerDocument;
 if(!map.canvas&&doc){
  map.canvas=doc.createElement('canvas');map.canvas.width=mapWidth;map.canvas.height=mapHeight;
  drawLand(map.canvas.getContext('2d'));
 }
 if(map.canvas)g.drawImage(map.canvas,0,0);
 else drawLand(g);
 const {coastDepth}=map;
 function ripple(x,y,phase){
  const crest=Math.sin(phase),length=3+Math.round((crest+1)*3);
  for(let j=0;j<length&&x+j<mapWidth;j++){
   const depth=coastDepth[y*mapWidth+x+j];
   if(depth<=1.4)continue;
   g.fillStyle=depth<12?'#76bcc0':crest>.25?'#4eaab5':'#328da3';
   g.fillRect(x+j,y,1,1);
  }
 }
 for(let i=0;i<78;i++){
  const x=(i*83+17+Math.floor(time*(3+i%3)))%mapWidth,y=(i*61+11)%mapHeight;
  ripple(x,y,time*2+i*.81);
 }
 for(const [x,y] of h.ripples||[]){
  const phase=time*1.8+x*.11;
  ripple(x+Math.round(Math.sin(phase)*4),y+Math.round(Math.sin(phase+.5)*2),phase);
 }
 for(const [x,y,depth] of map.foam){
  const phase=Math.sin((x+y)*.085-time*3);
  if(phase<.42||Math.abs(depth-(3.3+phase))>1)continue;
  g.fillStyle=phase>.79?'#a6d8ce':'#86c8c1';g.fillRect(x,y,2,1);
 }
}
function inRough(h,x,y){
 return terrain(h,x,y)==='grass'&&(h.fairway?!fairwayAt(h,x,y)&&!onGreen(h,x,y):Math.abs(x-fairwayX(h,y))>=32);
}
function scrub(g,x,y,size){
 blob(g,x+2,y+2,size,Math.max(3,size*.53),'#526c42');
 blob(g,x,y,size*.85,size*.62,'#466c48');
 blob(g,x-size*.36,y-2,size*.52,size*.56,'#64874d');
 blob(g,x+size*.29,y-2,size*.59,size*.55,'#5c844a');
 blob(g,x-2,y-4,size*.43,size*.29,'#87a557');
}
function rough(g,h,time){
 for(let i=0;i<43;i++){
  const x=21+(i*73)%197,y=37+(i*43)%233;
  if(!inRough(h,x,y)||!land(x-4,y,h)||!land(x+4,y,h))continue;
  const bend=Math.round(Math.sin(time*2.9+x*.09+y*.03)*2),height=4+i%3;
  g.fillStyle='#577e46';g.fillRect(x-3,y,8,1);
  for(const [base,tip,length,color] of [[x-2,-2,height-1,'#436948'],[x,0,height,'#4d7647'],[x+2,2,height-2,'#90ac5a']]){
   g.fillStyle=color;
   for(let row=0;row<length;row++)g.fillRect(base+Math.round((bend+tip)*row/length),y-row,1,1);
  }
 }
}
function decorStone(g,x,y,size){
 blob(g,x+2,y+3,size*.54,size*.29,'#526944');
 blob(g,x,y,size*.53,size*.36,'#716f5d');
 blob(g,x-1,y-1,size*.38,size*.23,'#a19a7c');
}
function courseLife(g,h,time,scenery){
 const trees=h.groves||[[51,111,22],[185,205,21]];
 for(const [x,y,size] of h.scrub||[])if(inRough(h,x,y)){
  scrub(g,x,y,size);
  if(h.theme==='gorse'){
   g.fillStyle='#c9a954';
   g.fillRect(x-3,y-6,2,2);g.fillRect(x+2,y-4,2,1);g.fillRect(x+5,y-2,2,1);
  }
 }
 for(const [x,y,size] of h.stone||[])if(inRough(h,x,y))decorStone(g,x,y,size);
 for(const [x,y,w] of trees){
  if(!inRough(h,x,y))continue;
  blob(g,x+4,y+1,11,5,'#4c704761');
  scenery?.tree(g,x,y,w);
 }
 // The crab follows the sandy side of the shore and the gulls fly over the sea.
 const cy=203+Math.round(Math.sin(time*.8)*12),edge=shore(h,cy);
 if(h.crab){
  const [x,y]=h.crab;
  const xx=x+Math.round(Math.sin(time*.8)*7),yy=y+Math.round(Math.cos(time*.8)*2);
  if(h.pace){
   if(land(xx,yy,h))scenery?.crab(g,xx,yy,time);
   else if(land(x,y,h))scenery?.crab(g,x,y,time);
  }else scenery?.crab(g,xx,yy,time);
 }else scenery?.crab(g,Math.round(edge.center-edge.width-3),cy,time);
 for(let i=0;i<2;i++){
  const seed=h.pace?(h.tee[0]+h.cup[0])*3:0;
  const y=54+(seed+i*128+Math.floor(time*(9+i*3)))%169;
  const x=i===0?16+Math.round(Math.sin(time*.7)*7):224+Math.round(Math.sin(time*.9+1)*7);
  scenery?.gull(g,x,y,time*7+i);
 }
}
function draw(g,s,guide,decor,scenery,time=0){const h=s.hole;
 g.imageSmoothingEnabled=false;
 if(h.coast){
  organicCourse(g,h,time);
  for(const r of h.rocks){
   if(decor)decor(g,r);
   else decorStone(g,r[0],r[1],r[2]*2);
  }
 }
 else{
 sea(g,time);
 shoreline(g,h,time);
 // Restrained native clusters rather than noise textures.
 for(let i=0;i<70;i++){let x=26+(i*61)%188,y=28+(i*43)%251;if(!land(x,y,h))continue;g.fillStyle=i%3?'#83aa54':'#628b42';g.fillRect(x,y,4,2);if(i%3===0)g.fillRect(x+2,y-2,2,2);}
 // A broad, gently curving mown lane ties tee and green together.
 for(let t=0;t<=1;t+=.025){blob(g,h.tee[0]+(h.cup[0]-h.tee[0])*t+Math.sin(t*Math.PI)*12,h.tee[1]+(h.cup[1]-h.tee[1])*t,24,16,'#91b65c');}
 blob(g,h.cup[0],h.cup[1],24,20,'#a8c876');blob(g,h.cup[0]-2,h.cup[1]-2,19,16,'#b0cf7c');
 for(const e of h.sand){blob(g,e[0],e[1]+2,e[2]+2,e[3]+2,'#647e3f');blob(g,...e,'#c9a66a');blob(g,e[0],e[1]-2,e[2]-2,e[3]-2,'#efcf8d');g.fillStyle='#d9b779';g.fillRect(e[0]-7,e[1]+3,10,2);g.fillRect(e[0]+3,e[1]-4,6,2);}
 for(const e of h.water){
  blob(g,e[0],e[1],e[2]+3,e[3]+3,'#537d48');blob(g,...e,'#72b7b0');
  blob(g,e[0],e[1],e[2]-3,e[3]-3,'#287f95');
  const drift=Math.round(Math.sin(time*2+e[0]) * Math.min(4,e[2]/6));
  g.fillStyle='#8bcac0';g.fillRect(e[0]-9+drift,e[1]+3,10,1);g.fillRect(e[0]+4+drift,e[1]-5,8,1);
 }
 for(const r of h.rocks){blob(g,r[0]+2,r[1]+5,r[2]+2,r[2]*.7,'#597941');if(decor)decor(g,r);else{blob(g,r[0],r[1],r[2],r[2]*.8,'#746c63');blob(g,r[0]-3,r[1]-4,r[2]*.7,r[2]*.5,'#aaa18b');}}
 // The original practice nine still uses its own simpler scenery.
 for(const [x,y] of [[17,56],[222,86],[18,231],[219,259]])scrub(g,x,y,10);
 }
 rough(g,h,time);
 courseLife(g,h,time,scenery);islandMarks304(g,s,time);
 g.fillStyle='#526941';g.fillRect(h.tee[0]-8,h.tee[1]+4,16,2);g.fillStyle='#f2dfaa';g.fillRect(h.tee[0]-9,h.tee[1]+2,3,3);g.fillRect(h.tee[0]+7,h.tee[1]+2,3,3);
 blob(g,h.cup[0],h.cup[1]+1,5,3,'#4f633c');blob(g,h.cup[0],h.cup[1],3,2,'#273c36');g.fillStyle='#eee0b6';g.fillRect(h.cup[0]+1,h.cup[1]-21,2,21);g.fillStyle='#aa6244';g.fillRect(h.cup[0]+3,h.cup[1]-21,11,4);g.fillRect(h.cup[0]+3,h.cup[1]-17,7,3);
 if(guide){
  g.save();
  for(const {x,groundY,height,opacity} of guide){
   const px=Math.round(x),py=Math.round(groundY-height);
   if(height>=3){
    g.globalAlpha=opacity*.45;
    g.fillStyle='#203e38';
    g.fillRect(px,Math.round(groundY),2,2);
   }
   g.globalAlpha=opacity;
   g.fillStyle='#405843';
   g.fillRect(px-1,py-1,4,4);
   g.fillStyle='#fff0bd';
   g.fillRect(px,py,2,2);
  }
  g.restore();
 }
 if(!s.done){
  const x=Math.round(s.x),y=Math.round(s.y-s.z);
  blob(g,s.x+1,s.y+3,3,2,'#25413a99');
  g.fillStyle='#755c3f';g.fillRect(x-3,y-2,7,6);
  g.fillStyle='#e4d9b1';g.fillRect(x-2,y-2,5,4);
  g.fillStyle='#fff9e1';g.fillRect(x-2,y-2,3,2);
 }
}
function drawCrossing(g,progress,boat,scenery,time=0){
 g.imageSmoothingEnabled=false;
 sea(g,time);
 for(const [x,y,side] of [[-24,238,-1],[259,70,1]]){
  blob(g,x,y,82,64,'#409eae');blob(g,x,y,76,59,'#b9e3d6');
  blob(g,x,y,72,55,'#e7c886');blob(g,x,y,67,50,'#739b48');
  g.fillStyle='#8b623f';g.fillRect(side<0?25:181,y+12,35,8);
  g.fillStyle='#caa272';g.fillRect(side<0?25:181,y+12,35,3);
 }
 scenery?.tree(g,30,225,21);
 scenery?.tree(g,220,65,24);
 scenery?.gull(g,117+Math.round(Math.sin(time)*18),47+Math.round(time*3)%65,time*7);
 const x=Math.round(54+132*progress),y=Math.round(246-160*progress);
 g.fillStyle='#b9e3d6';g.fillRect(x-23,y+5,18,2);g.fillRect(x-16,y+11,15,2);
 boat?.(g,x,y);
}
function mount({canvas,status,stats,holeName,power,next,score,chip,putt,iron,decor,course=holes,boat,scenery,
 ambient=true,animateCrossing=true,sound=()=>{},checkpoint}){
 const scores=checkpoint?.scores.slice()||[];
 let s=create(checkpoint?.index||0,course);
 if(s.hole.hint)s.message=s.hole.hint;
 let crossing=null,aim=null,origin=null,id=null,alive=true,previous=0,elapsed=0,pending=null,guide=null,angle=-Math.PI/2,keyPower=35;
 if(checkpoint?.done){
  [s.x,s.y]=s.hole.cup;
  s.strokes=scores[s.index];
  s.done=true;
  s.message='Hole complete.';
 }else if(checkpoint?.ball){
  const b=checkpoint.ball;
  Object.assign(s,b,{last:b.last.slice(),flight:b.flight&&{...b.flight},landing:b.landing&&{...b.landing}});
  if(!s.moving)s.message='Back on the course. Drag back to aim.';
 }else if(checkpoint)s.message='Back at the tee. Drag back to aim.';
const g=canvas.getContext('2d');
function text(){
 if(holeName)holeName.textContent=crossing!==null?course[s.index+1].name:s.hole.name;
 stats.textContent=crossing!==null?'Boat crossing':`Hole ${s.index+1}/${course.length} · Par ${s.hole.par} · Shots ${s.strokes}`;
 status.textContent=crossing!==null?'A short crossing to the next islet.':s.message||(s.flight?'In the air…':'Rolling…');
 next.hidden=!s.done;
 if(crossing!==null)next.textContent=animateCrossing?'Skip crossing':'Walk to the tee';
 else if(s.index===course.length-1)next.textContent='View scorecard';
 else next.textContent='Next hole';
 canvas.setAttribute('aria-label',crossing!==null?'Boat crossing to the next islet.':
  s.hole.name+'. Drag back from the ball to aim. Keyboard: arrows aim, plus or minus power, Enter hits.');
 for(const [key,b] of Object.entries({putt,chip,iron})){
  if(!b)continue;
  b.disabled=s.moving||s.done;
  b.textContent=key[0].toUpperCase()+key.slice(1)+' · '+limit312(s,key)+' yd';
  b.setAttribute('aria-pressed',s.mode===key);
 }
 if(!s.moving&&!s.done&&crossing===null)status.textContent=lie312(s)+' · '+(s.strokes===0?'Drag back to shoot.':s.message);
 chip.setAttribute('aria-pressed',s.mode==='chip');
 putt.setAttribute('aria-pressed',s.mode==='putt');
}
function setAim(dx,dy){
 aim={dx,dy};
 guide=preview(s,dx,dy);
 status.textContent=lie312(s)+' · '+Math.round(limit312(s)*Math.min(1,Math.hypot(dx,dy)/maxPull))+' yd of '+limit312(s)+' yd';
 power.value=Math.round(Math.min(1,Math.hypot(dx,dy)/maxPull)*100);
}
function cancel(){
 const pointer=id;
 id=origin=aim=guide=pending=null;
 power.value=0;
 if(pointer!==null&&canvas.hasPointerCapture(pointer))canvas.releasePointerCapture(pointer);
}
function select(mode){
 if(s.moving||s.done)return;
 cancel();
 s.mode=mode;
 s.message='Max '+limit312(s,mode)+' yd';
 text();
}
if(iron)iron.onclick=()=>select('iron');chip.onclick=()=>select('chip');
putt.onclick=()=>select('putt');
function pos(e){const b=canvas.getBoundingClientRect();const scale=Math.min(b.width/240,b.height/304);return{x:(e.clientX-b.left-(b.width-240*scale)/2)/scale,y:(e.clientY-b.top-(b.height-304*scale)/2)/scale};}
function down(e){if(!alive||s.moving||s.done||pending||id!==null||e.isPrimary===false||e.button>0)return;const p=pos(e);if(Math.hypot(p.x-s.x,p.y-s.y)>24){s.message='Start your drag on the ball.';text();return;}e.preventDefault();id=e.pointerId;origin=p;setAim(0,0);canvas.setPointerCapture(id);}
function move(e){
 if(e.pointerId!==id||!origin)return;
 e.preventDefault();
 const point=pos(e);
 setAim(origin.x-point.x,origin.y-point.y);
}
function up(e){
 if(e.pointerId!==id||!origin)return;
 move(e);
 pending=aim;
 id=origin=aim=guide=null;
 power.value=0;
}
function key(e){
 if(!alive||s.moving||s.done||pending||id!==null)return;
 if(e.key==='ArrowLeft')angle-=.12;
 else if(e.key==='ArrowRight')angle+=.12;
 else if(['ArrowUp','+','='].includes(e.key))keyPower=Math.min(maxPull,keyPower+4);
 else if(['ArrowDown','-'].includes(e.key))keyPower=Math.max(4,keyPower-4);
 else if(!['Enter',' '].includes(e.key))return;
 e.preventDefault();
 const dx=Math.cos(angle)*keyPower,dy=Math.sin(angle)*keyPower;
 if(['Enter',' '].includes(e.key)){
  pending={dx,dy};aim=guide=null;power.value=0;
 }else setAim(dx,dy);
}
function nextHole(){
 crossing=null;
 s=create(s.index+1,course);
 if(s.hole.hint)s.message=s.hole.hint;
 cancel();text();draw(g,s,guide,decor,scenery,elapsed);canvas.focus();
}
function advance(){
 if(!alive||!s.done)return;
 if(crossing!==null){nextHole();return;}
 if(s.index===course.length-1){score(scores.slice(),course);return;}
 if(animateCrossing&&course[s.index+1].crossing){
  crossing=0;cancel();text();drawCrossing(g,animateCrossing?0:.5,boat,scenery,elapsed);
 }else nextHole();
}
function tick(now){
 if(!alive)return;
 const dt=previous?Math.min((now-previous)/1000,.05):0;
 previous=now;
 if(document.hidden){cancel();previous=0;}
 else if(crossing!==null){
  if(animateCrossing){
   if(ambient)elapsed+=dt;
   crossing+=dt;
   if(crossing>=1.8)nextHole();
   else drawCrossing(g,crossing/1.8,boat,scenery,elapsed);
  }
 }else{
  if(ambient)elapsed+=dt;
  if(pending){
   if(shoot(s,pending.dx,pending.dy))sound('hit');
   pending=null;text();
  }
  const was=s.done,moving=s.moving,airborne=!!s.flight;
  step(s,dt);
  if(!was&&s.done){scores[s.index]=s.strokes;sound('cup');}
  if((moving&&!s.moving)||(airborne&&!s.flight)||s.toss304?.age===0)text();
  draw(g,s,guide,decor,scenery,elapsed);
 }
 requestAnimationFrame(tick);
}
const handlers={pointerdown:down,pointermove:move,pointerup:up,pointercancel:e=>{if(e.pointerId===id)cancel();},lostpointercapture:e=>{if(e.pointerId===id)cancel();},keydown:key};for(const [k,f]of Object.entries(handlers))canvas.addEventListener(k,f);next.onclick=advance;const visibility=()=>{cancel();previous=0;};document.addEventListener('visibilitychange',visibility);text();draw(g,s,guide,decor,scenery,elapsed);requestAnimationFrame(tick);
return {
 stop(){
  alive=false;cancel();
  for(const[k,f]of Object.entries(handlers))canvas.removeEventListener(k,f);
  document.removeEventListener('visibilitychange',visibility);
 },
 state:()=>s,
 checkpoint:()=>{
   const {hole,...rest}=s;
   const ball=s.done?null:{...rest,last:s.last.slice(),flight:s.flight&&{...s.flight},landing:s.landing&&{...s.landing}};
   return {index:s.index,done:s.done,scores:[...scores],ball};
  }
};
}
root.Golf86={limit312,lie312,return312,holes,outing,create,shoot,step,terrain,land,draw,mount,preview,drawCrossing};
})(typeof window!=='undefined'?window:globalThis);
