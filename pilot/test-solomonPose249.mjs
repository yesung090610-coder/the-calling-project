import assert from 'node:assert/strict';import * as T from 'three';import {load} from './fixture212.mjs';import {createSolomon249,SOLOMON_DUR249,SOLOMON_HIT249} from './solomon249.js'
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
const scene=new T.Scene(),hero={root:new T.Group(),hp:40,storyGauge234:2},other={root:new T.Group(),hp:40,storyGauge234:0},foe={root:new T.Group(),hp:30,castHeight:.9},foe2={root:new T.Group(),hp:20,castHeight:1.2},locked={root:new T.Group(),hp:100,boss224:true,storyAim234:false}
hero.root.position.set(-2,0,-1);other.root.position.set(-3.5,0,-1);foe.root.position.set(3,0,1);foe2.root.position.set(4,0,2);locked.root.position.set(6,0,2);for(const u of [hero,other,foe,foe2,locked])scene.add(u.root)
const propModels={temple:await load('solomonTemple249.glb'),seat:await load('solomonThrone249.glb'),lion:await load('solomonLionStatue249.glb')},actor=createSolomon249(scene,hero,await load('solomonRig249.glb'),()=>0,{allies:[hero,other],propModels})
assert.equal(actor.steps.length,6);assert.equal(actor.statues.length,12)
let measured=0,lowest=Infinity,hi=-Infinity,maxNdc=0;const skin=actor.rig.getObjectByProperty('isSkinnedMesh',true);assert(skin)
for(let k=0;k<5;k++){
 const a=actor.begin(k,foe,[foe,foe2,locked]);assert(a)
 for(let n=0;n<=24;n++){const t=SOLOMON_DUR249[k]*n/24;actor.frame(t);scene.updateMatrixWorld(true)
  for(let i=0;i<skin.geometry.attributes.position.count;i+=97){const p=V().fromBufferAttribute(skin.geometry.attributes.position,i);skin.applyBoneTransform(i,p).applyMatrix4(skin.matrixWorld);assert(p.toArray().every(Number.isFinite));lowest=Math.min(lowest,p.y);hi=Math.max(hi,p.y);measured++}
  if((k===3||k===4)&&t>1.5&&t<2.4)for(const aspect of [390/844,1280/850]){const camera=new T.PerspectiveCamera(36,aspect,.1,300);camera.position.set(-12,10,15);camera.lookAt(0,0,0);camera.updateMatrixWorld(true);const f=actor.frameCamera(camera,t);assert(f.cut);camera.updateMatrixWorld(true);const box=new T.Box3().setFromObject(k===3?actor.throne:actor.temple,true)
    // At full cut camera framing contains all prop AABB projected corners.
    for(const x of [box.min.x,box.max.x])for(const y of [box.min.y,box.max.y])for(const z of [box.min.z,box.max.z]){const p=V(x,y,z).project(camera);maxNdc=Math.max(maxNdc,Math.abs(p.x),Math.abs(p.y));assert(Math.abs(p.x)<1.02&&Math.abs(p.y)<1.02,JSON.stringify({k,t,aspect,p:p.toArray()}))}
  }
 }
 actor.frame(SOLOMON_HIT249[k],true);assert(actor.hasContact());assert.equal(actor.impactPoints.length,[1,2,1,1,4][k])
 if(k===0)assert(actor.projectilePoint.distanceTo(actor.impactPoints[0])<1e-6)
 actor.finish();assert(!actor.throne.visible&&!actor.temple.visible)
}
assert(lowest>-.06&&hi<3.4,{lowest,hi});actor.dispose()
console.log(JSON.stringify({measured,lowest,hi,maxNdc,steps:6,smallLions:12,contacts:[1,2,1,1,4]}))
