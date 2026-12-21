import fs from 'node:fs';
import assert from 'node:assert/strict';
import {makeGuard155} from '../web/mosesGuard155.js';
let source=fs.readFileSync('web/mosesLite143.js','utf8').replaceAll('export ','');
source=source.slice(0,source.indexOf(' const u=URL.create'))+' const tex={}\n'+source.slice(source.indexOf(' const prim=[]'));
source=source.replace('return {dispose,get tip(){return tip},draw','return {pose,world,dispose,get tip(){return tip},draw');
const rig=Function('fetch',source+';return {load,renderer}')(async()=>new Response(fs.readFileSync('web/mosesCast143.glb')));
const d=await rig.load(''),guard=makeGuard155(),staff=d.clips.Moses_Staff,sea=d.clips.Moses_Sea;
d.tex={width:2,height:2,data:new Uint8Array(16).fill(170)};
assert.equal(d.assist.tracks.length,23);assert.equal(d.prim.length,6);
assert(staff.tracks.some(t=>t.node===68&&t.move)&&staff.tracks.some(t=>t.node===65&&t.move));
globalThis.devicePixelRatio=1;
const point=(r,i)=>Array.from(r.world[i].slice(12,15));
const dist=(a,b)=>Math.hypot(...a.map((v,k)=>v-b[k]));
const make=(data,w,h)=>{
 let rgba;
 const ctx={createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),putImageData:d=>rgba=d.data};
 const c={clientWidth:w,clientHeight:h,dataset:{},getContext:()=>ctx};
 return {r:rig.renderer(data,c,true),get pixels(){return rgba},c};
};
const actorOnly={...d,prim:d.prim.map((p,i)=>i?{...p,indices:p.indices.subarray(0,0)}:p)};
for(const [w,h] of [[85,87],[150,154]]){
 const blend=(c,t)=>{const e=Math.min(1,Math.max(0,Math.min(t/.31,(c.end-t)/.43)));return 1-e*e*(3-2*e)};
 const draw=(r,c,t)=>{const b=blend(c,t);return r.draw(c,t,-.64-.56*b,.115+.165*b,b,guard)};
 const real=make(d,w,h),body=make(actorOnly,w,h);
 for(const t of [.925,1.14,1.58,1.77]){
  assert(draw(real.r,staff,t)&&draw(body.r,staff,t));
  assert.equal(real.r.staffVisible,false);assert.deepEqual(real.pixels,body.pixels,'every staff material must be absent while the snake is visible');
 }
 for(const t of [.46,.64,.848,1.85,2.0,2.19]){
  assert(draw(real.r,staff,t)&&draw(body.r,staff,t));
  assert.equal(real.r.staffVisible,true);assert.notDeepEqual(real.pixels,body.pixels,'the same original staff must return');
 }
 real.r.pose(staff,0);const ankle=[point(real.r,57),point(real.r,62)];
 real.r.pose(staff,.84);assert(dist(point(real.r,68),point(real.r,24))>.80);
 real.r.pose(staff,2.12);assert(dist(point(real.r,68),point(real.r,24))<.16);
 for(const t of [1.08,1.28,1.78,2.24,2.85]){
  real.r.pose(sea,t);const m=real.r.world[68];
  const heel=m[13]-1.1905825*m[5];
  assert(heel>0&&heel<.008,'shaft butt must touch the model ground');
  assert(m[5]>.999,'vertical staff retained without detaching');
  assert(dist(ankle[0],point(real.r,57))<.002&&dist(ankle[1],point(real.r,62))<.002);
 }
 for(const clip of [staff,sea]){
  for(let i=0;i<=70;i++){
   assert(draw(real.r,clip,clip.end*i/70));const {width,height}=real.c;
   for(let p=0;p<width*height;p++)if(real.pixels[4*p+3])assert(p%width>0&&p%width<width-1&&p>=width&&p<width*(height-1),'no model or staff crop');
  }
 }
}
console.log('PASS 284 mobile frames, single rod/no residual materials, real release/catch, upright shaft contact and planted feet');
