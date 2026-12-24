// v226 successor: actual post-v217 dry battlefield coordinates; original historical v215 fixture is unchanged.
import * as T from 'three'
import assert from 'node:assert/strict'
import {load} from './fixture212.mjs'
import {createTeamBattle215} from './team215.js'
import {TEAM_ALLY_SLOTS215 as A,TEAM_FOE_SLOTS215 as F} from './teamView215.js'
import {combatFloor207 as hill} from './terrainB217.js'
import {monster} from './botany.js'
import {teamCamera215} from './teamView215.js'
import {GATE_GRASP,GATE_RELEASE,GATE_HIT,GATE_END} from './gazaGate206.js'
import {GROUND_DELAY208} from './gateDebris208.js'
const V=(...a)=>new T.Vector3(...a),sc=new T.Scene(),opts={ground:hill,compact:!process.env.WIDE},allies=A.map(([x,z])=>{const root=new T.Group();sc.add(root);root.position.set(x,hill(x,z),z);return{root}}),foes=F.map(([x,z],i)=>{const o=monster(sc,i>=3,opts);o.root.position.set(x,hill(x,z),z);return o}),mods=await Promise.all(['mosesCast143.glb','samsonRig202.glb','davidRig212.glb','joshuaRig213.glb','aaronRig214.glb'].map(load)),g=createTeamBattle215({scene:sc,allies,foes,models:mods,hill,compact:!process.env.WIDE}),h=g.samson
assert.deepEqual(F,[[4.18,.11],[3.58,2.11],[2.98,4.11],[6.87,1.08],[6.27,3.09],[5.67,5.09]]);assert(foes.every(f=>Math.abs(f.root.scale.x-.82)<1e-8));
g.update(Number(process.env.IDLE||.016),844,36);sc.updateMatrixWorld(true)

const gate=h.gazaGate,center=V(),co=V(),top=GATE_HIT+GROUND_DELAY208,tests=[],dims=[[320,568],[360,780],[390,844],[667,375],[800,450],[1146,760],[1280,720]]
for(const [w,H] of dims)for(const [input,manual,reduced] of [[0,false,false],[-.12,true,false],[.59,true,false],[0,false,true]])tests.push({w,H,opt:{input,manual,reduced},cam:new T.PerspectiveCamera(36,w/H,.1,90)})
let minEdge=Infinity,ground=9,floorHit=9,grip=0,pose=0,points=0,bad=[],contact=0,frags=0
const ends=[...Array.from({length:72},(_,i)=>i/30),GATE_GRASP,GATE_RELEASE,GATE_HIT,top,GATE_END].sort((x,y)=>x-y)
const keep=(a,v)=>{a.push(v.clone())}
for(let id=0;id<6;id++){
 const a=h.begin(2,foes[id],foes);const e=gate.event();assert(e.land.army)
 for(const t of ends){h.frame(t,Math.abs(t-GATE_HIT)<1e-8);sc.updateMatrixWorld(true);const all=[];pose++
  if(gate.group.visible){gate.group.traverse(o=>{if(!o.isMesh)return;const pos=o.geometry.attributes.position;let box=new T.Box3().setFromBufferAttribute(pos);for(const x of [box.min.x,box.max.x])for(const y of [box.min.y,box.max.y])for(const z of [box.min.z,box.max.z])keep(all,co.set(x,y,z).applyMatrix4(o.matrixWorld))
   if(t>=GATE_HIT)for(let j=0;j<pos.count;j++){co.fromBufferAttribute(pos,j).applyMatrix4(o.matrixWorld);ground=Math.min(ground,co.y-hill(co.x,co.z))}})
   if(t>=GATE_GRASP&&t<=GATE_RELEASE)for(let i=0;i<2;i++)grip=Math.max(grip,gate.group.localToWorld(gate.anchors[i].clone()).distanceTo(gate.palm(i)))
   if(t===GATE_HIT){assert(gate.group.localToWorld(gate.edge.clone()).distanceTo(e.point)<1e-7);contact++}
  }
  if(gate.fragments.visible){frags++;for(const k of gate.fracture.pieces){const b=gate.fracture.bones[k.id];const box=new T.Box3().setFromPoints(k.points);for(const x of [box.min.x,box.max.x])for(const y of [box.min.y,box.max.y])for(const z of [box.min.z,box.max.z])keep(all,co.set(x,y,z).applyMatrix4(b.matrixWorld));let closest=9;for(const v of k.points){co.copy(v).applyMatrix4(b.matrixWorld);const d=co.y-hill(co.x,co.z);ground=Math.min(ground,d);closest=Math.min(closest,d)}if(t>2.17)floorHit=Math.min(floorHit,1-Math.abs(closest))}}
  for(const s of tests){teamCamera215(s.cam,{...s.opt,kind:2,samson:true,t,dur:GATE_END,zoom:gate.zoom(s.w<s.H,t/GATE_END)});for(const p of all){co.copy(p).project(s.cam);const edge=Math.min((1-Math.abs(co.x))*s.w*.5,(1-Math.abs(co.y))*s.H*.5);points++;minEdge=Math.min(minEdge,edge);if(edge < -1&&bad.length<7)bad.push([id,s.w,s.opt,t,+edge.toFixed(2)])}}
 }
 h.finish()
}
console.log(JSON.stringify({pose,contact,frags,ground,restAbove:1-floorHit,grip,points,minEdge,bad}));assert.equal(contact,6);assert(grip<.003);assert(ground>-.00002);assert(floorHit>.9999);assert(minEdge>=0);g.dispose()
