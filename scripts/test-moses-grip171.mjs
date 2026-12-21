import assert from 'node:assert/strict'
import fs from 'node:fs'
import {makeGuard155} from '../web/mosesGuard155.js'
let source=fs.readFileSync('web/mosesLite143.js','utf8').replaceAll('export ','')
source=source.slice(0,source.indexOf(' const u=URL.create'))+' const tex={}\n'+source.slice(source.indexOf(' const prim=[]'))
source=source.replace('return {dispose,get tip(){return tip},draw','return {pose,world,dispose,get tip(){return tip},draw')
const rig=Function('fetch',source+';return {load,renderer}')(async()=>new Response(fs.readFileSync('web/mosesCast143.glb')))
const d=await rig.load(''),renderer=rig.renderer(d,{getContext(){}}),guard=makeGuard155()
const get=i=>Array.from(renderer.world[i].slice(12,15))
const sub=(a,b)=>a.map((v,i)=>v-b[i]),dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0)
const length=a=>Math.hypot(...a),unit=a=>a.map(v=>v/length(a))
const angle=(a,b)=>Math.acos(Math.min(1,Math.max(-1,dot(unit(a),unit(b)))))*180/Math.PI
const distance=(a,b)=>length(sub(a,b))
const arm=(w,e,knuckle)=>angle(sub(get(w),get(e)),sub(get(knuckle),get(w)))
const thumb=()=>{
 const m=renderer.world[68],axis=unit([...m.slice(4,7)]),rad=sub(get(4),get(68))
 return length(rad.map((v,i)=>v-axis[i]*dot(axis,rad)))
}
let seaPeak=0,seaDistance=0,seaWobble=0,prev
for(let k=108;k<=285;k++){
 const t=k/100;renderer.pose(d.clips.Moses_Sea,t)
 const m=renderer.world[68],shaftTip=m[13]-m[5]*1.1905825
 assert(shaftTip>.002&&shaftTip<.006,'Butt stays on wet ground')
 seaPeak=Math.max(seaPeak,arm(24,25,23))
 seaDistance=Math.max(seaDistance,thumb())
 if(prev)seaWobble=Math.max(seaWobble,distance(prev,get(24)));prev=get(24)
 assert(arm(48,49,47)<47,'Moving right hand follows the forearm')
}
assert(seaPeak<60&&seaDistance>=.020&&seaDistance<.032,'Held Sea wrist and thumb geometry')
assert(seaWobble<.023,'No wrist slide across frame-to-frame planted pose')
for(const [clip,t] of [[guard,0],[guard,.175],[guard,.385],[d.clips.Moses_Staff,.39],[d.clips.Moses_Staff,2.13],[d.clips.Moses_Plague,2.32]]){
 renderer.pose(clip,t);assert(thumb()>=.020&&thumb()<.035,'Thumb pad stays against the shaft after catch')
 assert(arm(48,49,47)<48,'Keep a natural free hand')
}
for(const c of Object.values(d.clips)){
 assert(c.tracks.every(tr=>tr.t.every((t,i)=>!i||t>tr.t[i-1])),'glTF times strictly increase')
}
console.log('PASS thumb closure, natural free palm, stable world shaft and no Sea wrist snap;',Math.round(seaPeak)+'° peak, '+Math.round(seaDistance*1000)+'mm thumb radius')
