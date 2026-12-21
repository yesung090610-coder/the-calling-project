import fs from 'node:fs';
import assert from 'node:assert/strict';
import {makeGuard155} from '../web/mosesGuard155.js';
let source=fs.readFileSync('web/mosesLite143.js','utf8').replaceAll('export ','');
source=source.slice(0,source.indexOf(' const u=URL.create'))+' const tex={}\n'+source.slice(source.indexOf(' const prim=[]'));
source=source.replace('return {dispose,get tip(){return tip},draw','return {pose,world,dispose,get tip(){return tip},draw');
const rig=Function('fetch',source+';return {load,renderer}')(async()=>new Response(fs.readFileSync('web/mosesCast143.glb')));
const data=await rig.load(''),guard=makeGuard155(),clip=data.clips.Moses_Plague;
data.tex={width:2,height:2,data:new Uint8Array(16).fill(190)};
globalThis.devicePixelRatio=1;
const get=(r,i)=>Array.from(r.world[i].slice(12,15));
const diff=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
let total=0;
for(const [w,h] of [[85,87],[150,154]]){
 let rgba;
 const ctx={createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),putImageData:d=>rgba=d.data};
 const canvas={clientWidth:w,clientHeight:h,dataset:{},getContext:()=>ctx};
 const r=rig.renderer(data,canvas,true);
 const battleDraw=t=>{
  const a=Math.min(1,Math.max(0,Math.min(t/.31,(clip.end-t)/.43))),b=1-a*a*(3-2*a);
  return r.draw(clip,t,-.64-.56*b,.115+.165*b,b,guard);
 };
 r.pose(clip,1);
 const feet=[get(r,57),get(r,62)];
 const times=[...Array.from({length:81},(_,i)=>clip.end*i/80),2.108,2.32,2.43];
 for(const t of times){
  assert(battleDraw(t));total++;
  let alpha=0;
  for(let i=0;i<rgba.length;i+=4)if(rgba[i+3]){
   const x=(i/4)%canvas.width,y=Math.floor((i/4)/canvas.width);
   assert(x>0&&x<canvas.width-1&&y>0&&y<canvas.height-1, 'plague silhouette may not clip');
   alpha++;
  }
  assert(alpha>300);
  if(t>1&&t<2.785){assert(diff(feet[0],get(r,57))<.002);assert(diff(feet[1],get(r,62))<.002)}
 }
 battleDraw(2.108);const ready={...r.tip};const hip=get(r,65);
 battleDraw(2.32);const impact={...r.tip};const sunk=get(r,65);
 battleDraw(2.43);const held={...r.tip};
 assert(impact.y-ready.y>.32*h, 'Downstroke must travel visibly downward, not a second flat thrust');
 assert(Math.abs(held.y-impact.y)<.066*h, 'Follow-through must hold briefly');
 assert(sunk[1]<hip[1]-.055&&sunk[2]>hip[2]+.09, 'Pelvis must lower and transfer forward');
 r.pose(guard,0);const rest=[2,24,48,57,62,65,68].map(i=>get(r,i));
 for(const t of [0,clip.end]){
  battleDraw(t);
  for(const [j,i] of [2,24,48,57,62,65,68].entries())assert(diff(rest[j],get(r,i))<.0001,'exact guard transitions');
 }
 r.dispose();
}
console.log(`PASS ${total} plague silhouettes, planted knees / hips, visible lowering at 2.320s, follow-through and exact guard return`);
