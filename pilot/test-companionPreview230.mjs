import assert from 'node:assert/strict'
import * as T from 'three'
import {load} from './fixture212.mjs'
import {VIEW_RIGS230,createCompanionPose230,frameCompanion230,previewBounds230} from './companionViewer230.js'
const testScene=()=>new T.Scene()
const near=(a,b)=>a.clone().normalize().angleTo(b.clone().normalize())<.001
let samples=0,range=0
for(const [key,spec] of Object.entries(VIEW_RIGS230)){
 const id=+key,src=await load(spec.file.slice(1)),scene=testScene(),pose=createCompanionPose230(id,src,scene),camera=new T.OrthographicCamera(),bones=[],meshes=[]
 src.scene.traverse(o=>{if(o.isBone)bones.push(o);if(o.isSkinnedMesh)meshes.push(o)})
 const base=()=>bones.map(o=>o.quaternion.clone());pose.idle(0);const rest=base()
 let moved=0,clipped=0,max=0,visibleProps=new Set(),tally=0
 const dur=pose.startPreview();assert(dur>1 && dur<4.2);const bo=previewBounds230(id,pose.box)
 for(let n=0;n<52;n++){
  const t=dur*n/52;assert(pose.samplePreview(t));scene.updateMatrixWorld(true)
  if(bones.some((o,j)=>!near(o.quaternion,rest[j])))moved++
  const current=new Set(meshes)
  for(const prop of pose.ownProps())if(prop.visible)prop.traverseVisible(o=>{if(o.isMesh&&!o.isInstancedMesh){current.add(o);visibleProps.add(o.name)}})
  for(const aspect of [.70,.83,1.22,2.3])for(let turn=0;turn<4;turn++){
   frameCompanion230(camera,bo,aspect,pose.yaw+turn*Math.PI/2+n*.011);camera.updateMatrixWorld(true)
   for(const o of current){const pos=o.geometry.attributes.position;const stride=o.isSkinnedMesh?139:Math.max(1,pos.count>>3)
    for(let q=0;q<pos.count;q+=stride){const v=o.getVertexPosition(q,new T.Vector3()).applyMatrix4(o.matrixWorld).project(camera);assert(Number.isFinite(v.y));max=Math.max(max,Math.abs(v.x),Math.abs(v.y));if(Math.max(Math.abs(v.x),Math.abs(v.y))>.995)clipped++;tally++}
   }
  }
 }
 assert(moved>35,'real bones animate throughout cast '+id+': '+moved)
 assert.equal(clipped,0,'demo cut off body/held prop '+id+': '+clipped+' max='+max)
 assert(!pose.samplePreview(dur));assert(!pose.isPreview());pose.idle(0)
 assert(bones.every((b,i)=>near(b.quaternion,rest[i])),'restart from neutral '+id)
 // One gallery instance cannot affect another instance of the same battle GLB.
 const controlSrc=await load(spec.file.slice(1)),other=testScene(),peer=createCompanionPose230(id,controlSrc,other);let releases=0
 controlSrc.scene.traverse(o=>{o.geometry?.addEventListener('dispose',()=>{releases++});o.material?.addEventListener?.('dispose',()=>{releases++})})
 pose.startPreview();pose.samplePreview(dur*.45);pose.dispose();pose.dispose()
 assert(!pose.isPreview());assert.equal(pose.root.parent,null);assert.equal(releases,0)
 peer.idle(.7);assert(peer.root.parent===other);peer.dispose();assert(releases>0)
 console.log('PASS isolated action',id,spec.demo,'duration',dur,'moving',moved+'/52','max extent',max.toFixed(3),'samples',tally,'closed-mid-action shared releases 0');samples+=tally;range=Math.max(range,max)
}
console.log('PASS all registered demos, actual joint and prop projection samples',samples,'max',range)
