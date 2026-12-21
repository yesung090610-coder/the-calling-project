import fs from 'node:fs'
import assert from 'node:assert/strict'
// Use the shipping pose interpreter, skipping only the browser texture decoder.
let source=fs.readFileSync('web/mosesLite143.js','utf8').replaceAll('export ','')
source=source.slice(0,source.indexOf(' const u=URL.create'))+' const tex={}\n'+source.slice(source.indexOf(' const prim=[]'))
source=source.replace('return {get tip(){return tip},draw','return {pose,world,get tip(){return tip},draw')
const rig=Function('fetch',source+';return {load,renderer}')(async()=>new Response(fs.readFileSync('web/mosesCast143.glb')))
const data=await rig.load(''),r=rig.renderer(data,{getContext(){}})
const xyz=i=>Array.from(r.world[i].slice(12,15))
for(const [name,clip] of Object.entries(data.clips)){
 assert.equal(clip.tracks.length,23)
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
