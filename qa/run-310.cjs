const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const root=process.argv[2]||'.';
const noop=()=>{};
const nodes=new Map(), storage=new Map(), files=new Map(), clicks=[];
const ctx=new Proxy({
 getImageData:()=>({data:new Uint8ClampedArray(512*768*4)}),
 measureText:()=>({width:0}),
 createLinearGradient:()=>({addColorStop:noop}),
 createRadialGradient:()=>({addColorStop:noop})
},{get(target,k){return k in target?target[k]:noop}});
function makeNode(tag='div'){
 const classes=new Set();
 const children=new Set();
 let content='',id='';
 function addHTML(html){
  for(const match of html.matchAll(/<([\w-]+)([^<>]*?\bid="([^"]+)"[^<>]*)>/g)){
   const [,type,attrs,key]=match;
   const child=makeNode(type);
   child.id=key;
   child.parentElement=node;
   child.disabled=/(?:^|\s)disabled(?:\s|$|=)/.test(attrs);
   child.className=attrs.match(/\bclass="([^"]*)"/)?.[1]||'';
   children.add(key);
  }
 }
 const node={
  tagName:tag.toUpperCase(),childNodes:[],style:{setProperty:noop},dataset:{},parentElement:null,width:512,height:768,scrollTop:0,
  classList:{add:(...k)=>k.forEach(x=>classes.add(x)),remove:(...k)=>k.forEach(x=>classes.delete(x)),
   contains:k=>classes.has(k),toggle:(k,on=!classes.has(k))=>{if(on)classes.add(k);else classes.delete(k);return on;}},
  appendChild(child){child.parentElement=node;children.add(child.id);return child;},append:noop,replaceChildren:noop,
  getContext:()=>ctx,toDataURL:()=>'',getBoundingClientRect:()=>({x:0,y:0,left:0,top:0,right:400,bottom:700,width:400,height:700}),
  addEventListener(k,fn){(this.events??={})[k]=fn;},removeEventListener:noop,setAttribute(k,v){(this.attrs??={})[k]=String(v);},getAttribute(k){return this.attrs?.[k]??null;},removeAttribute(k){if(this.attrs)delete this.attrs[k];},focus:noop,remove:noop,
  querySelector:sel=>sel.startsWith('#')?nodes.get(sel.slice(1))||null:null,querySelectorAll:()=>[],closest:()=>null,
  insertAdjacentHTML(pos,html){content+=html;addHTML(html);},
  click(){if(node.disabled)return;if(tag==='a'){clicks.push([node.download,files.get(node.href)]);return;}return node.onclick?.({target:node,stopPropagation:noop,preventDefault:noop});},
  get id(){return id;},set id(key){id=key;if(key)nodes.set(key,node);},
  get className(){return [...classes].join(' ');},set className(changes){classes.clear();for(const c of changes.split(/\s+/))if(c)classes.add(c);},
  get innerHTML(){return content;},set innerHTML(html){for(const c of children)nodes.delete(c);children.clear();content=html;addHTML(html);}
 };
 return node;
}
const page=fs.readFileSync(path.join(root,'index.html'),'utf8');
makeNode().innerHTML=page;
const sandbox={
 console,Date,TextEncoder,Blob,URL:class extends URL{
  static createObjectURL(blob){const id='blob:'+files.size;files.set(id,blob);return id;}
  static revokeObjectURL(id){files.delete(id);}
 },
 document:{getElementById:id=>nodes.get(id)||null,createElement:tag=>makeNode(tag),createElementNS:(ns,tag)=>makeNode(tag),
  querySelector:s=>s.startsWith('#')?nodes.get(s.slice(1))||null:null,querySelectorAll:()=>[],addEventListener:noop,removeEventListener:noop,
  documentElement:makeNode(),body:makeNode(),hidden:false},
 navigator:{},location:{protocol:'file:',href:'file:///arch/index.html',reload:noop},innerHeight:700,innerWidth:390,
 localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)},
 setTimeout:noop,clearTimeout:noop,setInterval:noop,clearInterval:noop,requestAnimationFrame:noop,cancelAnimationFrame:noop,
 addEventListener:noop,removeEventListener:noop,matchMedia:()=>({matches:true,addEventListener:noop}),
 Image:class{constructor(){this.width=512;this.height=768;}},ResizeObserver:class{observe(){}},performance:{now:()=>0},assert,clicks
};
sandbox.window=sandbox;
Object.defineProperty(globalThis,'navigator',{value:{},configurable:true,writable:true});Object.assign(globalThis,sandbox);globalThis.window=globalThis;
for(const [,src] of page.matchAll(/<script src="([^"]+)"/g)){
 let code=fs.readFileSync(path.join(root,src.split('?')[0]),'utf8');
 if(src.split('?')[0]==='game.js'||/^game-v/.test(src))code=code.replace(/\}\)\(\);\s*$/,()=>'window.runCheck=(source)=>eval(source);\n})();');
 vm.runInThisContext(code,{filename:src});
}
globalThis.fixture=JSON.parse(fs.readFileSync(process.argv[4]||path.join(root,'qa','legacy-140.json'),'utf8'));
Promise.resolve(globalThis.runCheck(fs.readFileSync(process.argv[3]||'qa/flows.js','utf8'))).catch(error=>{console.error(error);process.exitCode=1;});
