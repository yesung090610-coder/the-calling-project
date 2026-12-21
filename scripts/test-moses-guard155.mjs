import fs from 'node:fs'
import assert from 'node:assert/strict'
import {makeGuard155} from '../web/mosesGuard155.js'
// Exercise the actual matrix interpreter and software rasterizer. Only the
// browser JPEG decoder is replaced; the geometry and skin weights stay real.
let src=fs.readFileSync('web/mosesLite143.js','utf8').replaceAll('export ','')
src=src.slice(0,src.indexOf(' const u=URL.create'))+' const tex={}\n'+src.slice(src.indexOf(' const prim=[]'))
src=src.replace('return {dispose,get tip(){return tip},draw','return {pose,world,dispose,get tip(){return tip},draw')
const rig=Function('fetch',src+';return {load,renderer}')(async()=>new Response(fs.readFileSync('web/mosesCast143.glb')))
const data=await rig.load(''),clip=makeGuard155(),r=rig.renderer(data,{getContext(){}})
assert.deepEqual(Object.keys(data.clips),['Moses_Staff','Moses_Sea','Moses_Plague'])
r.pose(clip,0)
const xyz=i=>Array.from(r.world[i].slice(12,15)),dist=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]))
const legs=[55,56,57,60,61,62],initial=legs.map(xyz),hip=xyz(65),hand=xyz(68)
let slide=0,shift=0,reach=0
for(let k=0;k<=500;k++){
 r.pose(clip,clip.end*k/500)
 for(let j=0;j<legs.length;j++)slide=Math.max(slide,dist(initial[j],xyz(legs[j])))
 shift=Math.max(shift,dist(hip,xyz(65)));reach=Math.max(reach,dist(hand,xyz(68)))
}
console.log('Planted ankles/toes, hip shift, grip travel:',slide,shift,reach);assert(slide<.0025&&shift>.11&&reach>.35)
for(let i=0;i<legs.length;i++)assert(dist(initial[i],xyz(legs[i]))<.0001)
data.tex={width:2,height:2,data:new Uint8Array(16).fill(170)};globalThis.devicePixelRatio=1
for(const [cw,ch] of [[85,87],[150,154]]){
 let rgba
 const ctx={createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),putImageData:d=>rgba=d.data}
 const canvas={clientWidth:cw,clientHeight:ch,dataset:{},getContext:()=>ctx},ren=rig.renderer(data,canvas,true)
 for(let k=0;k<=32;k++){
  ren.draw(clip,clip.end*k/32,-1.20,.28,true)
  const {width:w,height:h}=canvas;let bits=0
  for(let i=0;i<w*h;i++)if(rgba[i*4+3]){
   bits++;assert(i%w>0&&i%w<w-1&&i>=w&&i<w*(h-1),'No ink may touch the canvas edge')
  }
  assert(bits>w*h*.07)
 }
}
console.log('PASS 66 real shaded, edge-checked frames at two mobile sizes')
