// Exact closest distance between two finite shaft axes from release through first floor collision.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import * as T from 'three'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import {createSamsonPilot} from './samsonPilot201.js'
import {PILLAR_RELEASE,PILLAR_HIT,PILLAR_END,PILLAR_LENGTH} from './lastStrength203.js'
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
async function load(){
 const source=fs.readFileSync('web/samsonRig202.glb'),n=source.readUInt32LE(12),doc=JSON.parse(source.subarray(20,20+n))
 for(const m of doc.materials){for(const k of Object.keys(m))if(/texture/i.test(k)||k==='extensions')delete m[k];for(const k of Object.keys(m.pbrMetallicRoughness||{}))if(/texture/i.test(k))delete m.pbrMetallicRoughness[k]}
 delete doc.images;delete doc.textures
 const j=JSON.stringify(doc),b=Buffer.from(j.padEnd(4*Math.ceil(j.length/4))),h=Buffer.from(source.subarray(0,20));h.writeUInt32LE(source.length-n+b.length,8);h.writeUInt32LE(b.length,12)
 const g=Buffer.concat([h,b,source.subarray(20+n)]);return new GLTFLoader().parseAsync(g.buffer.slice(g.byteOffset,g.byteOffset+g.length),'')
}
import {ALLY_SLOT209,FOE_SLOTS209} from './battleView207.js'
import {combatFloor207 as hill} from './terrain207.js'
const clamp=v=>Math.min(1,Math.max(0,v))
function segmentDistance(a,b,c,d){
 const d1=b.clone().sub(a),d2=d.clone().sub(c),r=a.clone().sub(c),A=d1.lengthSq(),E=d2.lengthSq(),f=d2.dot(r),B=d1.dot(d2),C=d1.dot(r),den=A*E-B*B
 let s=den>1e-10?clamp((B*f-C*E)/den):0,t=(B*s+f)/E
 if(t<0){t=0;s=clamp(-C/A)}else if(t>1){t=1;s=clamp((B-C)/A)}
 return r.addScaledVector(d1,s).addScaledVector(d2,-t).length()
}
const model=await load(),scene=new T.Scene(),hero={root:new T.Group()};hero.root.position.set(ALLY_SLOT209[0],0,ALLY_SLOT209[1]);hero.root.add(model.scene);scene.add(hero.root)
const pilot=createSamsonPilot(scene,hero,model,hill),fx=pilot.lastStrength,U=V(0,1,0);let pairedMin=Infinity,soloMin=Infinity,count=0,touches=0
for(const slots of [FOE_SLOTS209,[[1.73,1.06],[3.37,-2.25]]])for(const pair of [true,false])for(const id of [0,1]){
 const enemies=slots.map(([x,z],i)=>{const root=new T.Group();root.position.set(x,0,z);return {root,hp:pair||i===id?40:0,row:0,castHeight:i?1.16:.85}})
 pilot.begin(1,enemies[id],enemies)
 const ev=fx.active(),until=PILLAR_HIT+Math.min(...ev.floors.map(f=>f.delay))-.00001
 assert.equal(ev.targets[0]!==ev.targets[1],pair)
 for(let k=0;k<=240;k++){const t=PILLAR_RELEASE+(until-PILLAR_RELEASE)*k/240;pilot.frame(t)
  const axes=fx.columns.map(c=>{assert(c.visible);const axis=U.clone().applyQuaternion(c.quaternion);return [-1,1].map(s=>c.position.clone().addScaledVector(axis,s*PILLAR_LENGTH/2))})
  const dist=segmentDistance(...axes[0],...axes[1]);if(pair)pairedMin=Math.min(pairedMin,dist);else soloMin=Math.min(soloMin,dist)
  assert(dist>.79,`columns overlap: ${dist} at t=${t}, target ${id}, paired=${pair}`);count++
 }
 pilot.frame(PILLAR_HIT,true);for(const [i,c] of fx.columns.entries()){
  const tip=U.clone().multiplyScalar(PILLAR_LENGTH/2).applyQuaternion(c.quaternion).add(c.position);assert(tip.distanceTo(ev.lands[i].point)<.000001)
  if(pair){const f=ev.targets[i];assert(tip.distanceTo(f.root.position.clone().add(V(0,f.castHeight,0)))<.000001)}touches++
 }
 pilot.finish()
}
console.log('PASS v209 exact lane clearance: current+legacy formations, 8 single/paired selections,',count,'simultaneous poses,',touches,'exact end-cap contacts; pair min',pairedMin.toFixed(4),'solo min',soloMin.toFixed(4))
