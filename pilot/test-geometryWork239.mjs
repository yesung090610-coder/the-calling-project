import assert from 'node:assert/strict'
import * as T from 'three'
import {load} from './fixture212.mjs'
import {parsePlant223} from './fixturePlants223.mjs'
import {vertexReader239,minGap239} from './geometryWork239.js'
let seed=239
const rand=()=>((seed=seed*16807%2147483647)/2147483647),V=()=>new T.Vector3()
let distances=0,vertices=0,poses=0,models=0
for(let k=0;k<100000;k++){
 const x=(rand()-.5)*20,z=(rand()-.5)*20,best=rand()*8,points=Array.from({length:k%8},()=>({x:x+(rand()-.5)*20,z:z+(rand()-.5)*20}))
 if(k%5===0)points.push({x:x+best,z},{x,z:z-best})
 let expected=best;for(const p of points)expected=Math.min(expected,Math.hypot(x-p.x,z-p.z))
 assert.equal(minGap239(x,z,points,best),expected);distances++
}
for(const name of ['mosesCast143','samsonRig202','davidRig212','joshuaRig213','aaronRig214','bramble223','vine223','thistle223','venom223','serpentBoss224']){
 const model=name.endsWith('223')||name==='serpentBoss224'?await parsePlant223(name+'.glb'):await load(name+'.glb')
 const rig=model.scene??model;assert(rig.isObject3D,name)
 const mixer=new T.AnimationMixer(rig),clip=model.animations?.[0],action=clip?mixer.clipAction(clip).play():null
 const list=[];rig.traverse(m=>{if(m.isSkinnedMesh)list.push(m)})
 for(let pose=0;pose<5;pose++){
  rig.position.set(pose*.14,pose*.01,-pose*.11);rig.rotation.y=pose*.17
  if(action){action.time=Math.min(clip.duration-.0001,clip.duration*pose/5);mixer.update(0)}
  else if(pose){for(const m of list){const b=m.skeleton.bones.find(b=>b.parent?.isBone);b?.rotateY(.013)}}
  rig.updateMatrixWorld(true);poses++
  for(const m of list){m.skeleton.update();for(const step of [Math.max(1,Math.floor(m.geometry.attributes.position.count/260)),Math.max(1,Math.floor(m.geometry.attributes.position.count/700))]){
   const reader=vertexReader239(m,step),a=V(),b=V()
   for(let i=0;i<m.geometry.attributes.position.count;i+=step){reader(i,a);m.getVertexPosition(i,b);assert.deepEqual(a.toArray(),b.toArray(),name+' pose '+pose+' vertex '+i);vertices++}
  }}
 }
 models++
}
// Verify that bind/attribute revisions invalidate static pre-bind snapshots.
const geo=new T.BufferGeometry()
geo.setAttribute('position',new T.Float32BufferAttribute([0,0,0,1,2,3,2,1,0],3))
geo.setAttribute('skinIndex',new T.Uint16BufferAttribute([0,0,0,0,0,0,0,0,0,0,0,0],4))
geo.setAttribute('skinWeight',new T.Float32BufferAttribute([1,0,0,0,1,0,0,0,1,0,0,0],4))
const mesh=new T.SkinnedMesh(geo,new T.MeshBasicMaterial()),bone=new T.Bone()
mesh.add(bone);mesh.bind(new T.Skeleton([bone]));mesh.updateMatrixWorld(true)
const compare=()=>{const read=vertexReader239(mesh,2);for(const i of [0,2])assert.deepEqual(read(i,V()).toArray(),mesh.getVertexPosition(i,V()).toArray())}
compare();geo.attributes.position.setXYZ(2,2.5,1,0);geo.attributes.position.needsUpdate=true;compare()
mesh.bindMatrix.makeTranslation(.1,.2,.3);compare()
geo.morphAttributes.position=[new T.Float32BufferAttribute([0,0,0,0,0,0,0,0,0],3)];mesh.updateMorphTargets();compare()
console.log(JSON.stringify({models,poses,vertices,distances,exact:true}))
