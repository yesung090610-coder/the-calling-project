const vm=require('node:vm'),fs=require('node:fs'),A=require('node:assert/strict');
const code=fs.readFileSync('web/exodus66.js','utf8');
function room(mode,pace,hasModel){
 let reef,newFrame,rigT=0,rectRead=0;
 const rows={software:[],gpu:[],roots:[],strokes:[],role:[]};
 function elem(name){
  const n={name,dataset:{},style:{},parentNode:null,setAttribute(){},isConnected:true,
   append(x){x.parentNode=this},remove(){this.isConnected=false},animate(){return {cancel(){}}}};
  return n;
 }
 const gpuCanvas=elem('GPU');
 const mockedGPU={canvas:gpuCanvas,draw(t,_,__,___,____,_____,plant){rows.gpu.push({...{t,plant},opacity:Number(gpuCanvas.style.opacity)})}};
 const noop=()=>{};
 const ctx=new Proxy({canvas:elem('FX'),globalAlpha:1,clearRect(){rows.strokes=[]},stroke(){rows.strokes.push(this.strokeStyle)},createLinearGradient(){return {addColorStop(){}}}},
   {get(t,k){return t[k]??noop}});
 const w=375,h=410,fx={g:ctx,w,h,bx:220,by:200,aw:false};
 const root=elem('host');root.append=x=>{reef=x;rows.roots.push(x)};
 root.closest=()=>null;
 const actor={animate:root.animate,tip143:hasModel?()=>{}:null,cue158:hasModel?()=>({t:rigT,butt:{x:132,y:214}}):null};
 const fo=elem('foe');
 const smooth45=x=>{const z=Math.max(0,Math.min(1,x));return z*z*(3-2*z)};
 const sandbox=vm.createContext({
  document:{createElement:elem},localStorage:{getItem:()=>mode==='gpu'?null:'low'},performance:{now:()=>0},
  raf:0,requestAnimationFrame:f=>{newFrame=f},s:{fx:false},window:{},mockedGPU,
  smooth45,clamp45:x=>Math.max(0,Math.min(1,x)),rng45:()=>.54,stagePoint158:(_,{x,y})=>{rectRead++;return[x,y]},
  seaDraw45:(_,t)=>rows.software.push({t,opacity:ctx.globalAlpha}),lineM45:noop,ellipseM45:noop
 });
 vm.runInContext(code,sandbox);
 if(mode==='gpu')vm.runInContext('ocean66=mockedGPU',sandbox);
 sandbox.partSea66(root,actor,fo,fx,pace);
 const tick=(t,pose=t)=>{rigT=pose;const prev=rows[mode].length;newFrame(t*1000/pace);return {marker:reef.dataset.plant158,phase:reef.dataset.parting158,opacity:reef.dataset.wallOpacity158,vis:rows[mode].length>prev,work:rows[mode].at(-1),border:rows.strokes.includes('#164e61')}}
 return {tick,rows,get reads(){return rectRead}}
}
for(const pace of [1,2])for(const mode of ['software','gpu']){
 const r=room(mode,pace,true);
 const prep=r.tick(1.05);A.equal(prep.phase,'ready');A.equal(prep.vis,false);A.equal(prep.border,false);
 const at=r.tick(1.08);A.equal(at.marker,'1.080');A.equal(at.phase,'rippling');A.equal(at.vis,false);A.equal(at.border,true);
 for(const t of [1.12,1.22,1.309]){
  const f=r.tick(t);A.equal(f.vis,false);A.equal(f.opacity,'0.000');A(f.border);
 }
 const half=r.tick(1.47);A(half.vis);A.equal(half.phase,'opening');A(half.work.opacity>0&&half.work.opacity<.65);
 const parted=r.tick(1.82);A.equal(parted.phase,'open');A(parted.vis);A.equal(parted.opacity,'1.000');
 const impact=r.tick(2.85);A(impact.vis);if(mode==='gpu')A.equal(impact.work.t,2.85);
 A.equal(r.reads,1,'ripple source anchored exactly once');
 const base=room(mode,pace,false);A(base.tick(.95).vis,'2D fallback keeps its earlier authored water timing');
}
console.log('PASS Red Sea 1×/2×: no GPU or Canvas wall before/at first floor ripple, delayed fade, opening, unchanged 2.850s and 2D fallback');
