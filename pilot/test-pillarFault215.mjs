// Verify the optional third contact with the production two pillars, real
// skinned Samson, both complete ranks, partial-KO rows and the terrain function.
import * as T from 'three'
import assert from 'node:assert/strict'
import {load} from './fixture212.mjs'
import {combatFloor207 as ground} from './terrainB217.js'
import {TEAM_ALLY_SLOTS215 as A,TEAM_FOE_SLOTS215 as F} from './teamView215.js'
import {createSamsonPilot} from './samsonPilot201.js'
import {createPillarFault215} from './pillarFault215.js'
import {PILLAR_HIT as hit,PILLAR_RELEASE as release,PILLAR_LENGTH} from './lastStrength203.js'
const scene=new T.Scene(),root=new T.Group();scene.add(root);const [x,z]=A[1];root.position.set(x,ground(x,z),z)
const model=await load('samsonRig202.glb');root.add(model.scene)
const p=createSamsonPilot(scene,{root},model,ground),fault=createPillarFault215(scene,ground);p.lastStrength.setRowFault215(fault)
const foes=F.map(([x,z],i)=>{const o=new T.Group();o.position.set(x,ground(x,z),z);scene.add(o);return {root:o,row:i<3?0:1,castHeight:(i<3?.85:1.16)*.82,hp:42}})
const clamp=v=>Math.min(1,Math.max(0,v))
function segmentDistance(a,b,c,d){
 const d1=b.clone().sub(a),d2=d.clone().sub(c),r=a.clone().sub(c),A=d1.lengthSq(),E=d2.lengthSq(),f=d2.dot(r),B=d1.dot(d2),C=d1.dot(r),den=A*E-B*B
 let s=den>1e-10?clamp((B*f-C*E)/den):0,t=(B*s+f)/E
 if(t<0){t=0;s=clamp(-C/A)}else if(t>1){t=1;s=clamp((B-C)/A)}
 return r.addScaledVector(d1,s).addScaledVector(d2,-t).length()
}
let midair=0,minimum=Infinity;const pos=new T.Vector3(),m=new T.Matrix4();let cases=0,contacts=0,fractures=0
for(const row of [0,1])for(let mask=1;mask<8;mask++)for(let c=0;c<3;c++){
 if(!(mask&(1<<c)))continue;foes.forEach((f,i)=>f.hp=(f.row===row?(mask&(1<<i%3)):f.row>row)?42:0)
 const f=foes[row*3+c],s=p.begin(1,f,foes).pillars;assert(s.targets.includes(f))
 const live=foes.filter(v=>v.row===row&&v.hp),full=live.length===3
 for(let k=0;k<=180;k++){const t=release+(hit+Math.min(...s.floors.map(f=>f.delay))-.00001-release)*k/180;p.frame(t)
  const axes=p.lastStrength.columns.map(col=>{const d=new T.Vector3(0,1,0).applyQuaternion(col.quaternion);return [-1,1].map(a=>col.position.clone().addScaledVector(d,a*PILLAR_LENGTH/2))})
  const clearance=segmentDistance(...axes[0],...axes[1]);minimum=Math.min(clearance,minimum);midair++
  assert(clearance>.79,'shaft overlap '+clearance+' at '+t+' rank '+row+' mask '+mask+' target '+c)
 }
 p.frame(hit-.0001);assert(!fault.root.visible)
 p.frame(hit,true);scene.updateMatrixWorld(true);assert.equal(fault.root.visible,full)
 const event=fault.active();assert.equal(!!event,full)
 for(let n=0;n<2;n++){const col=p.lastStrength.columns[n],top=new T.Vector3(0,PILLAR_LENGTH*.5,0).applyMatrix4(col.matrixWorld)
  assert(top.distanceTo(s.lands[n].point)<1e-7);if(live.length>=2)assert(top.distanceTo(s.targets[n].root.position.clone().add(new T.Vector3(0,s.targets[n].castHeight,0)))<1e-7);contacts++}
 if(full){const third=live.find(v=>!s.targets.includes(v));assert.equal(event.unit,third);assert(event.closest.root.position.distanceToSquared(event.end)<=Math.min(...s.targets.map(t=>t.root.position.distanceToSquared(event.end)))+1e-9)
  const end=third.root.position;assert(fault.toe.getWorldPosition(pos).distanceTo(new T.Vector3(end.x,ground(end.x,end.z)+.032,end.z))<1e-7)
  assert.equal(fault.seam.count,16);assert.equal(fault.chips.count,12)
  for(let i=0;i<16;i++){fault.seam.getMatrixAt(i,m);pos.setFromMatrixPosition(m);assert(Math.abs(pos.y-ground(pos.x,pos.z)-.033)<.035)}
  assert(event.points[0].distanceTo(event.closest.root.position)<.04);assert(event.points[16].distanceTo(fault.toe.position)<.002)
  p.frame(hit+.20);assert(fault.root.visible);p.frame(hit+.47);assert(!fault.root.visible);fractures++
 }
 p.finish();assert.equal(fault.active(),null);assert(!fault.root.visible);assert.equal(fault.seam.count,0);assert.equal(fault.chips.count,0);cases++
}
const disposed=[];for(const o of [fault.seam,fault.chips,fault.seam.geometry,fault.chips.geometry,fault.seam.material,fault.chips.material])o.addEventListener('dispose',()=>disposed.push(o));fault.dispose();fault.dispose();assert.equal(disposed.length,6);assert.equal(fault.root.parent,null)
console.log('PASS v215 two physical pillar tips/third terrain strike, all 3-bit living masks by rank, visible on 2.04 contact only, interrupted/empty rows, pooled cleanup ×2',{cases,contacts,fractures,midair,minimum})
