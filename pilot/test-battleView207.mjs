import assert from 'node:assert/strict'
import fs from 'node:fs'
import * as T from 'three'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import {createSamsonPilot,SAMSON_DUR,SAMSON_CONTACT} from './samsonPilot201.js'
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
import {combatFloor207 as actualHill} from './terrain207.js'
const p=createSamsonPilot(scene,hero,model,actualHill)
const home=hero.root.position.clone()


import {battleCamera207,layoutBars207,FOE_SLOTS209} from './battleView207.js'

const sizes=[[320,568],[360,780],[390,844],[667,375],[1146,760],[1280,720]]
const cases=[[-.12,false,false],[0,false,false],[.43,true,false],[.59,true,false],[-.12,false,true],[0,false,true],[.59,true,true]]
const heads=['Head','Spine2'].map(n=>p.rig.getObjectByName('mixamorig'+n))
const foes=FOE_SLOTS209.map(([x,z])=>[x,0,z]).map((v,i)=>{const o={root:new T.Group(),row:0,castHeight:i?1.16:.85,hp:40};o.root.position.set(...v);return o})
let misses=[],clip=[],depth=[],hpcol=[],checks=0
for(const [w,h] of sizes){
 const cam=new T.PerspectiveCamera(36,w/h,.1,90)
 for(let id=0;id<2;id++)for(const kind of [1,2]){
  p.begin(kind,foes[id],foes);const guarded=kind===1?[.52,1.48]:[.32,1.12],props=kind===1?p.lastStrength.columns:[p.gazaGate.group]
  for(let t=.10;t<SAMSON_CONTACT[kind]+.06;t+=.025){p.frame(t);scene.updateMatrixWorld(true)
   for(const [input,manual,reduced] of cases){checks++;const q=t/SAMSON_DUR[kind],zoom=kind===1?p.lastStrength.zoom(w<h,q):p.gazaGate.zoom(w<h,q)
    battleCamera207(cam,{input,manual,reduced,kind,samson:true,t,dur:SAMSON_DUR[kind],zoom})
    const centres=[home,...foes.map(f=>f.root.position)].map(v=>v.clone().project(cam))
    if(centres[0].x<=Math.max(centres[1].x,centres[2].x)||centres[0].y>=Math.min(centres[1].y,centres[2].y))depth.push([w,h,id,kind,t,input,manual,reduced])
    if(t>=guarded[0]&&t<=guarded[1]){
     for(const b of heads){const pos=b.getWorldPosition(new T.Vector3()),a=pos.clone().sub(cam.position),ray=new T.Raycaster(cam.position,a.clone().normalize(),0,a.length()-.015)
      if(ray.intersectObjects(props,true).some(hit=>hit.object.isMesh))misses.push([w,h,id,kind,t,input,manual,reduced,b.name])
     }
    }
    for(const prop of props){const box=new T.Box3().setFromObject(prop);let max=0
     for(const x of [box.min.x,box.max.x])for(const y of [box.min.y,box.max.y])for(const z of [box.min.z,box.max.z]){const v=new T.Vector3(x,y,z).project(cam);max=Math.max(max,Math.abs(v.x),Math.abs(v.y))}
     if(max>1)clip.push([w,h,id,kind,t,input,manual,reduced,max])
    }
    const pts=[home,...foes.map(f=>f.root.position)].map((pos,i)=>{const r=pos.clone().add(new T.Vector3(0,[2.55,1.86,2.14][i],0)).project(cam);return {i,x:(r.x+1)*w/2,y:(1-r.y)*h/2,hidden:false}})
    const out=layoutBars207(pts,w,h);for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){const a=out[i],b=out[j],bw=w<600?68:h<470?69:82,bh=w<600?30:31;if(Math.abs(a.x-b.x)<bw&&Math.abs(a.y-b.y)<bh)hpcol.push([w,h,i,j,t,input])}
   }
  }p.finish()
 }
}
console.log(JSON.stringify({checks,occlusion:misses.length,sample_occlusion:misses.slice(0,3),clipping:clip.length,worst_clip:clip.sort((a,b)=>b[8]-a[8]).slice(0,3),wrong_side:depth.length,sample_depth:depth.slice(0,3),hp_collision:hpcol.length,sample_hp:hpcol.slice(0,3)}))
assert.equal(checks,11844)
for(const [label,failures] of Object.entries({heldOcclusion:misses,outsideViewport:clip,reversedFormation:depth,overlappingLabels:hpcol}))assert.equal(failures.length,0,label)
