import assert from 'node:assert/strict'
import fs from 'node:fs'
import * as T from 'three'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import {createSamsonPilot,SAMSON_DUR,SAMSON_CONTACT} from './samsonPilot201.js'
import {GATE_GRASP,GATE_RELEASE,GATE_HIT,GATE_H,GATE_W,GATE_END} from './gazaGate206.js'
import {samsonViewAngle} from './samsonFraming205.js'
const source=fs.readFileSync('web/samsonRig202.glb'),n=source.readUInt32LE(12),doc=JSON.parse(source.subarray(20,20+n))
assert.equal(doc.skins[0].joints.length,52)
assert.equal(doc.meshes.reduce((s,m)=>s+m.primitives.reduce((x,p)=>x+doc.accessors[p.indices].count/3,0),0),23000)
assert.equal(doc.animations.length,4)
assert(doc.nodes.find(x=>x.name==='mixamorig:RightHand').children.some(i=>doc.nodes[i].name==='SamsonJawbone'))
for(const mat of doc.materials){
 for(const key of Object.keys(mat))if(/texture/i.test(key)||key==='extensions')delete mat[key]
 for(const key of Object.keys(mat.pbrMetallicRoughness||{}))if(/texture/i.test(key))delete mat.pbrMetallicRoughness[key]
}
delete doc.images;delete doc.textures
const j=JSON.stringify(doc),data=Buffer.from(j.padEnd(Math.ceil(j.length/4)*4)),header=Buffer.from(source.subarray(0,20));header.writeUInt32LE(source.length-n+data.length,8);header.writeUInt32LE(data.length,12)
const glb=Buffer.concat([header,data,source.subarray(20+n)])
const model=await new GLTFLoader().parseAsync(glb.buffer.slice(glb.byteOffset,glb.byteOffset+glb.length),'')
const scene=new T.Scene(),hero={root:new T.Group()};scene.add(hero.root);hero.root.position.set(-2.65,0,.28);hero.root.add(model.scene)
const p=createSamsonPilot(scene,hero,model,()=>0)
const home=hero.root.position.clone()

const prop=p.gazaGate,heads=['Head','Spine2','Hips'].map(n=>model.scene.getObjectByName('mixamorig'+n))
let maxGrip=0,top=0,ys=Infinity,maxShown=0,checks=0,faceHidden={},maxMeshes=0,triangles=0
function range(group){
 const points=[];group.traverse(c=>{if(!c.isMesh)return;if(!c.geometry.boundingBox)c.geometry.computeBoundingBox()
  const b=c.geometry.boundingBox;for(const x of [b.min.x,b.max.x])for(const y of [b.min.y,b.max.y])for(const z of [b.min.z,b.max.z])points.push(c.localToWorld(new T.Vector3(x,y,z)))})
 return points
}
for(const [id,xyz] of [[0,[1.73,0,1.06]],[1,[3.37,0,-2.25]]]){
 const foe={root:new T.Group(),hp:30,row:0,castHeight:id?1.16:.85};foe.root.position.set(...xyz);scene.add(foe.root)
 const nodeCount=()=>{let n=0;scene.traverse(()=>n++);return n},before=nodeCount()
 let g;p.begin(2,foe,[foe]);g=prop.event()
 assert.equal(SAMSON_DUR[2],GATE_END);assert.equal(SAMSON_CONTACT[2],GATE_HIT)
 assert(GATE_H/2.44>1.5&&GATE_H/2.44<1.8);assert(GATE_W>2.5)
 let meshes=0,tris=0;prop.group.traverse(m=>{if(m.isMesh){meshes++;tris+=(m.geometry.index?.count??m.geometry.attributes.position.count)/3}})
 maxMeshes=Math.max(maxMeshes,meshes);triangles=Math.max(triangles,tris)
 assert(meshes<=8&&tris<6000);assert.equal(prop.fracture.meshes.length,2);assert(prop.fracture.pieces.length>=36&&prop.fracture.pieces.length<=52)
 for(let k=0;k<=234;k++){
  const t=k/100;p.frame(t);scene.updateMatrixWorld(true)
  assert(p.hand.getWorldPosition(new T.Vector3()).toArray().every(Number.isFinite));assert(hero.root.position.distanceTo(home)<1e-6)
  if(t>=GATE_GRASP&&t<=GATE_RELEASE){for(let i=0;i<2;i++){const gap=prop.group.localToWorld(prop.anchors[i].clone()).distanceTo(prop.palm(i));maxGrip=Math.max(maxGrip,gap)}}
  if(t<GATE_HIT&&prop.group.visible){
   const points=range(prop.group);for(const v of points){top=Math.max(top,v.y);ys=Math.min(ys,v.y)}
   for(const [w,h] of [[360,780],[390,844],[1146,760]])for(const [a,manual,reduced] of [[0,false,false],[-.12,false,false],[.59,true,false],[.43,true,false],[0,false,true],[.59,true,true]]){
    const camera=new T.PerspectiveCamera(36,w/h,.1,90),q=t/GATE_END,zoom=prop.zoom(w<h,q),d=Math.max(10.8,15.4/camera.aspect)*(1-zoom),tilt=manual?.37:w<h?.245:.154
    const angle=samsonViewAngle(a,reduced,null)
    camera.position.set(Math.sin(angle)*d,1+d*tilt,Math.cos(angle)*d);camera.lookAt(0,w<h?.85:1.72,0);camera.updateMatrixWorld()
    for(const v of points){const pp=v.clone().project(camera);maxShown=Math.max(maxShown,Math.abs(pp.x),Math.abs(pp.y))}
    if(t>=GATE_GRASP&&t<=GATE_RELEASE){let hidden=0
     for(const head of heads.slice(0,2)){const pos=head.getWorldPosition(new T.Vector3()),delta=pos.clone().sub(camera.position),ray=new T.Raycaster(camera.position,delta.clone().normalize(),0,delta.length()-.02);if(ray.intersectObject(prop.group,true).some(r=>r.object.isMesh))hidden++}
     const key=[w,a,reduced,id].join('/');faceHidden[key]=(faceHidden[key]||0)+(hidden>0?1:0);checks++
    }
   }
  }
 }
 p.frame(GATE_RELEASE);const pos=prop.group.position.clone(),q=prop.group.quaternion.clone();p.frame(GATE_RELEASE+.00001);assert(pos.distanceTo(prop.group.position)<.003&&q.angleTo(prop.group.quaternion)<.003)
 p.frame(GATE_HIT,true);const actual=prop.group.localToWorld(prop.edge.clone());assert(actual.distanceTo(g.point)<.001);assert(!prop.fragments.visible,'v208: the door remains intact on enemy contact; only its later terrain collision fractures it')
 p.finish();assert(!prop.group.visible&&!prop.fragments.visible)
 for(let j=0;j<12;j++){p.begin(2,foe,[foe]);p.frame(.3+j*.14);p.finish();assert(!prop.group.visible&&!prop.fragments.visible)}
 assert.equal(nodeCount(),before);scene.remove(foe.root)
}
const blocked=Object.values(faceHidden).reduce((a,b)=>a+b,0)
assert(maxGrip<.003,'both hands must grip the same two fixed sockets');assert(ys>-.025);assert(maxShown<.98)
assert.equal(blocked,0,'head and chest must remain visible through grasp and release from every tested angle')
console.log('PASS Gaza gate: 2 targets, 470 poses, 24 aborts/restarts,',checks,'camera/pose cases,',blocked,'blocked. Palm gap',maxGrip.toExponential(2),'max abs NDC',maxShown.toFixed(3),'min ground',ys.toFixed(3),'top',top.toFixed(3),'gate draws/triangles',maxMeshes,triangles)
