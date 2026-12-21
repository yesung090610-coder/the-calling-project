import fs from 'node:fs'
import assert from 'node:assert/strict'
// Use the shipping pose interpreter, skipping only the browser texture decoder.
let source=fs.readFileSync('web/mosesLite143.js','utf8').replaceAll('export ','')
source=source.slice(0,source.indexOf(' const u=URL.create'))+' const tex={}\n'+source.slice(source.indexOf(' const prim=[]'))
source=source.replace('return {dispose,get tip(){return tip},draw','return {pose,world,dispose,get tip(){return tip},draw')
const rig=Function('fetch',source+';return {load,renderer}')(async()=>new Response(fs.readFileSync('web/mosesCast143.glb')))
const data=await rig.load(''),r=rig.renderer(data,{getContext(){}})
const xyz=i=>Array.from(r.world[i].slice(12,15))
for(const [name,clip] of Object.entries(data.clips)){
 // v171 adds the articulated free hand to Staff/Plague and the compensated
 // prop transform to Sea/Plague. Check the identities as well as the count.
 assert.equal(clip.tracks.length,name==='Moses_Staff'?55:40)
 const has=(id,move)=>clip.tracks.some(t=>t.node===id&&!!t.move===move)
 for(const id of [29,30,31,33,34,35,37,38,39,41,42,43,45,46,47])assert.ok(has(id,false),'right finger '+id)
 assert.ok(has(68,false)&&has(68,true),'hand-held prop rotation and translation')
 r.pose(clip,0)
 const feet=[xyz(57),xyz(62)],grip=xyz(68)
 let max=0,travel=0
 for(let k=0;k<=240;k++){
  r.pose(clip,clip.end*k/240)
  for(const [j,i] of [57,62].entries())max=Math.max(max,Math.hypot(...xyz(i).map((v,d)=>v-feet[j][d])))
  travel=Math.max(travel,Math.hypot(...xyz(68).map((v,d)=>v-grip[d])))
 }
 console.log(name,max,travel)
 assert(max<.003&&travel>.1)
}
// Force the non-WebGL path and check real raster output for each impact.
globalThis.devicePixelRatio=1
data.tex={width:2,height:2,data:new Uint8Array(16).fill(190)}
let pixels
const ctx={createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),putImageData:img=>pixels=img.data}
const canvas={clientWidth:128,clientHeight:132,dataset:{},getContext:()=>ctx}
const soft=rig.renderer(data,canvas,true)
for(const [name,hit] of Object.entries({Moses_Staff:1.58,Moses_Sea:2.85,Moses_Plague:2.32})){
 assert(soft.draw(data.clips[name],hit,-.64,.115))
 assert.equal(canvas.dataset.renderer144,'skinned-glb')
 const alpha=pixels.filter((_,i)=>i%4===3)
 assert(alpha.filter(a=>a===196).length>75)
 assert(alpha.filter(a=>a===255).length>500)
 assert(soft.tip.x>0&&soft.tip.x<128&&soft.tip.y>0&&soft.tip.y<132)
}
soft.dispose()
console.log('PASS software silhouettes, filled mesh and crook projection')
