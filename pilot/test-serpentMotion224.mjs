import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import * as T from 'three'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import {createSerpentPack224} from './serpentMotion224.js'
import {TEAM_ALLY_SLOTS214} from './teamView214.js'
import {combatFloor207 as floor} from './terrainB217.js'

globalThis.self=globalThis
// Geometry/skin regression; native texture decoding and coverage are checked
// in the corresponding browser run. The fixture loads the exact final GLBs.
globalThis.createImageBitmap=async blob=>{assert(blob.size>0);return {width:1,height:1,close(){}}}
async function parse(file){const b=await readFile(file);return new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')}
const file=process.argv[2]??'web/serpentBoss224.glb',model=await parse(file),scene=new T.Scene()
const root=new T.Group();root.position.set(4.6,floor(4.6,2.4),2.4);root.scale.setScalar(.82);scene.add(root)
const realActors=['mosesCast143.glb','samsonRig202.glb','davidRig212.glb','joshuaRig213.glb','aaronRig214.glb']
const allies=await Promise.all(realActors.map(async(f,i)=>{
 const gl=await parse('web/'+f),rig=gl.scene,o=new T.Group(),[x,z]=TEAM_ALLY_SLOTS214[i]
 o.position.set(x,floor(x,z),z);scene.add(o);o.add(rig);rig.rotation.y=Math.PI/2
 const box=new T.Box3().setFromObject(rig,true),h=box.max.y-box.min.y
 rig.scale.multiplyScalar(2.44/h);rig.position.y-=new T.Box3().setFromObject(rig,true).min.y
 return o
}))
const p=createSerpentPack224(model,{ground:floor});p.mount({root},allies)
const V=(...x)=>new T.Vector3(...x),finite=v=>Number.isFinite(v.x+v.y+v.z)
const moves=[{id:'bite',duration:1.50,contact:.61},{id:'venom',duration:1.60,contact:.65},{id:'tail',duration:1.70,contact:.67}]
scene.updateMatrixWorld(true)
const skin=[];p.group.traverse(o=>{if(o.isSkinnedMesh)skin.push(o)});assert(skin.length>0)
const points=['low','head','tail','pillarLeft','pillarRight','muzzle']
const anchor=(k)=>p.impact(V(),k)
const m0=anchor('muzzle'),l0=anchor('low'),t0=anchor('tail')
const names=p.group.children.filter(h=>h.name==='serpentBossBind224')
assert.equal(names.length,1)
const h=new T.Box3().setFromObject(model.scene,true).getSize(V()).y
assert(h>3.44&&h<3.72,[h,p.bounds])
assert(m0.y-root.position.y>1.9,[m0.y,root.position.y])
const poleL=anchor('pillarLeft'),poleR=anchor('pillarRight'),span=poleL.distanceTo(poleR)
assert(span>1.09&&span<1.88,'different physical pillar vertices: '+span)
let frames=0,peakChange=0,biteErr=0,tailErr=0,tilt=0
const center=(who,height)=>who.getWorldPosition(V()).add(V(0,height,0))
for(const pace of [1,2])for(const move of moves){
 for(const ai of [0,1,2,3,4]){
  p.clear();let prev=null,forced=false
  for(let i=0;i<=Math.ceil(move.duration*60/pace);i++){
   const real=i*pace/60,q=Math.min(1,real/move.duration),force=!forced&&q>=move.contact
   p.pose(real,100,q,allies[ai],force,true,move,move.id==='tail'?[allies[1],allies[3]]:[allies[ai]])
   if(force)forced=true
   for(const key of points)assert(finite(anchor(key)),key)
   const m=anchor('muzzle'),t=anchor('tail')
   if(prev)peakChange=Math.max(peakChange,prev.distanceTo(m))
   if(force&&move.id==='bite'){assert(m.distanceTo(p.victimSurface224(V()))<.004,'bite muzzle registers on actual victim mesh');const e=m.distanceTo(center(allies[ai],1.28));assert(e<.83,'bite near actual selected chest '+e);biteErr=Math.max(biteErr,e)}
   if(force&&move.id==='venom'){const goal=p.victimSurface224(V());assert(finite(goal)&&goal.distanceTo(center(allies[ai],1.28))<.83&&m.distanceTo(goal)>.3,'proper separate mouth and live skin endpoints')}
   if(force&&move.id==='tail'){const e=Math.min(...[1,3].map(j=>t.distanceTo(center(allies[j],.62))));assert(e<.87,'physical tip reaches one swept ally '+e);tailErr=Math.max(tailErr,e)}
   if(move.id==='tail')tilt=Math.max(tilt,m.distanceTo(m0))
   prev=m;frames++
  }
  assert(forced)
 }
}
p.clear();assert(anchor('muzzle').distanceTo(m0)<1e-6);assert(anchor('low').distanceTo(l0)<1e-6);assert(anchor('tail').distanceTo(t0)<1e-6)
assert.equal(p.victimSurface224(V()),null)
assert(p.setPhase(true)&&!p.setPhase(true));assert(p.group.getObjectByName('serpentBoss224 phase cracks').visible)
assert(p.setPhase(false)&&!p.setPhase(false));assert(!p.group.getObjectByName('serpentBoss224 phase cracks').visible)
p.pose(.2,100,0,allies[0],false,true,moves[0]);assert(anchor('muzzle').distanceTo(m0)<.15,'no premature bite while waiting')
assert(peakChange<1.45&&tilt<.28,['continuity / separate tail',peakChange,tilt])
let fallen=Infinity
for(let k=0;k<29;k++){
 const a=k/30;p.pose(2+a,a,0,null,false,false)
 const m=anchor('head');fallen=Math.min(fallen,m.y-floor(m.x,m.z))
}
assert(fallen>-.02,'visible head stays on actual terrain '+fallen)
assert(anchor('head').y-m0.y<-.85,'death still collapses')
p.clear()
p.dispose();p.dispose()
assert(!p.group.parent&&!p.pose(0,0,0))
console.log('PASS exact v224 serpent, five real actors / 1x + 2x, phases, repeat reset and tailline',{frames,height:h,pillarSpan:span,biteErr,tailErr,peakChange,tailHeadMotion:tilt,fallen})
