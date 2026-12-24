import fs from 'node:fs'
import * as T from 'three'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import {createSamsonPilot} from './samsonPilot201.js'
import {PILLAR_GRASP,PILLAR_RELEASE,PILLAR_HIT} from './lastStrength203.js'
const source=fs.readFileSync('web/samsonRig202.glb'),n=source.readUInt32LE(12),orig=JSON.parse(source.subarray(20,20+n)),bin=source.subarray(28+n)
const doc=structuredClone(orig)
for(const mat of doc.materials){for(const key of Object.keys(mat))if(/texture/i.test(key)||key==='extensions')delete mat[key];for(const key of Object.keys(mat.pbrMetallicRoughness||{}))if(/texture/i.test(key))delete mat.pbrMetallicRoughness[key]}
delete doc.images;delete doc.textures
function pack(g,b){const j=Buffer.from(JSON.stringify(g)),jp=Buffer.concat([j,Buffer.alloc((4-j.length%4)%4,32)]),bp=Buffer.concat([b,Buffer.alloc((4-b.length%4)%4)]),h=Buffer.alloc(12);h.write('glTF');h.writeUInt32LE(2,4);h.writeUInt32LE(12+8+jp.length+8+bp.length,8);let a=Buffer.alloc(8);a.writeUInt32LE(jp.length);a.write('JSON',4);let c=Buffer.alloc(8);c.writeUInt32LE(bp.length);c.write('BIN\0',4);return Buffer.concat([h,a,jp,c,bp])}
const raw=pack(doc,bin)
const model=await new GLTFLoader().parseAsync(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.length),'')
const scene=new T.Scene(),hero={root:new T.Group()};scene.add(hero.root);hero.root.position.set(-2.65,0,.28);hero.root.add(model.scene)
const p=createSamsonPilot(scene,hero,model,()=>0),enemies=[[1.73,0,1.06],[3.37,0,-2.25]].map((xyz,i)=>{const f={root:new T.Group(),castHeight:i?1.16:.85,hp:25,row:0};f.root.position.set(...xyz);scene.add(f.root);return f})

const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),bone=n=>model.scene.getObjectByName('mixamorig'+n),ray=new T.Raycaster()

const samples=()=>[bone('Head').getWorldPosition(V()).add(V(0,.12,0)),bone('Spine2').getWorldPosition(V()).add(V(0,.18,0)),bone('Spine1').getWorldPosition(V())]
import {samsonViewAngle,pillarZoom} from './samsonFraming205.js'
import assert from 'node:assert/strict'
let agg={head:0,chest:0,waist:0,probes:0,maxNdc:0,minEnemySep:Infinity,heldOccluded:0,heldProbes:0}
for(const [w,h] of [[1146,760],[390,844],[360,780]])for(let target=0;target<2;target++)for(const solo of [false,true]){
 enemies[0].hp=enemies[1].hp=25;enemies[1].root.position.z=w<h?-2.25:-1.65;if(solo)enemies[1-target].hp=0
 p.finish();p.begin(1,enemies[target],enemies)
 const stance=p.lastStrength.active().yaw
 for(const [input,manual,reduced] of [[0,false,false],[.43,true,false],[-.12,false,false],[.59,false,false],[0,false,true],[.43,true,true]]){
 const camera=new T.PerspectiveCamera(36,w/h,.1,90),res=[0,0,0],ts=[]
 for(let f=0;f<=101;f++){const t=.25+f*.018;p.frame(t);scene.updateMatrixWorld(true)
 const dist=Math.max(10.8,15.4/camera.aspect)*(1-pillarZoom(w<h,t/2.86)),angle=samsonViewAngle(input,reduced,t,stance),tilt=manual?.37:w<h?.245:.154
 camera.position.set(Math.sin(angle)*dist,1+tilt*dist,Math.cos(angle)*dist);camera.lookAt(0,w<h?.85:1.72,0);camera.updateMatrixWorld()
 if(t>=.46&&t<=1.65){for(const [i,pt] of samples().entries()){
 const v=pt.clone().sub(camera.position);ray.set(camera.position,v.clone().normalize());ray.far=v.length()-.12
 const hit=ray.intersectObjects(p.lastStrength.columns,true).some(h=>h.object.isMesh)
 if(hit)res[i]++;agg.probes++;if(t<=PILLAR_RELEASE){agg.heldProbes++;if(hit)agg.heldOccluded++}
 }}
 const rects=enemies.filter(e=>e.hp).map(e=>e.root.position.clone().project(camera));if(rects.length===2)agg.minEnemySep=Math.min(agg.minEnemySep,Math.hypot((rects[0].x-rects[1].x)*w/2,(rects[0].y-rects[1].y)*h/2))
 for(const c of p.lastStrength.columns){const box=new T.Box3().setFromObject(c);for(const x of [box.min.x,box.max.x])for(const y of [box.min.y,box.max.y])for(const z of [box.min.z,box.max.z]){const q=V(x,y,z).project(camera);agg.maxNdc=Math.max(agg.maxNdc,Math.abs(q.x),Math.abs(q.y))}}
 }
 agg.head+=res[0];agg.chest+=res[1];agg.waist+=res[2];
 }}
 assert.equal(agg.heldOccluded,0,'no held pillars obstruct head, chest, or waist');assert(agg.maxNdc<1,'both capitals and feet fit in viewport');assert(agg.minEnemySep>85,'two target silhouettes must stay distinguishable');assert((agg.head+agg.chest+agg.waist)/agg.probes<.025,'brief post-release projectile crossing only');console.log('PASS actual cameras and pillar mesh occlusion',agg)
