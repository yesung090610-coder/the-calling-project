import assert from 'node:assert/strict'
import * as T from 'three'
import fs from 'node:fs'
import {load} from './fixture212.mjs'
import {createCompanionPose230,frameCompanion230,companionDensity230,VIEW_RIGS230} from './companionViewer230.js'

// Structural and visual-framing test on the exact deployed GLB geometry and
// native weighted bones with real Three math/mixers. fixture212 only strips
// image buffers from materials for a Node/no-GPU test; browser textures are
// unmodified.
assert.deepEqual(Object.keys(VIEW_RIGS230).map(Number),[4,5,11,13,14,18,26,28])
assert.equal(companionDensity230(375,420,3,false,true),1.5)
assert.equal(companionDensity230(375,420,3,true,true),1.15)
assert.equal(companionDensity230(450,520,2,false,false),2)
for(const [key,spec] of Object.entries(VIEW_RIGS230)){
 const id=+key,actual=await load(spec.file.slice(1)),scene=new T.Scene(),pose=createCompanionPose230(id,actual,scene)
 const camera=new T.OrthographicCamera(),bones=[],meshes=[]
 actual.scene.traverse(o=>{if(o.isBone)bones.push(o);if(o.isSkinnedMesh)meshes.push(o)})
 assert(bones.length>=50&&meshes.length>=1,'Must use actual skinned source, '+spec.file)
 assert(Number.isFinite(pose.yaw))
 pose.idle(0)
 const rest=bones.map(b=>b.quaternion.clone())
 const actorFaces=[]
 for(const t of [.23,.61,1.1,1.7,2.1,4.8]){
  pose.idle(t);scene.updateMatrixWorld(true)
  actorFaces.push(bones.some((b,j)=>b.quaternion.angleTo(rest[j])>.0005))
 }
 assert(actorFaces.some(Boolean)||id===13,'Idle is not just a still bind pose '+key)
 let clip=0,total=0,xy=0
 for(const aspect of [320/350,390/380,515/480,760/330])for(let k=0;k<28;k++){
  pose.idle(k*.12);scene.updateMatrixWorld(true);frameCompanion230(camera,pose.box,aspect,pose.yaw+k/28*2*Math.PI);camera.updateMatrixWorld(true)
  for(const o of meshes)for(let q=0;q<o.geometry.attributes.position.count;q+=31){
   const v=o.getVertexPosition(q,new T.Vector3()).applyMatrix4(o.matrixWorld).project(camera);total++
   assert(Number.isFinite(v.x)&&Number.isFinite(v.y))
   xy=Math.max(xy,Math.abs(v.x),Math.abs(v.y));if(Math.max(Math.abs(v.x),Math.abs(v.y))>1.005)clip++
  }
 }
 assert.equal(clip,0,'visible body clips camera '+key+' max='+xy)
 const beforeDispose=scene.children.length;assert(beforeDispose>0);pose.dispose();pose.dispose();assert.equal(pose.root.parent,null)
 console.log('PASS',id,bones.length,'bones',meshes.length,'skin meshes',total,'orbit samples,' ,xy.toFixed(3),'max screen extent, idle delta',actorFaces.some(Boolean))
}
