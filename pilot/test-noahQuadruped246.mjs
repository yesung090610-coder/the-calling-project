import fs from 'node:fs'
import assert from 'node:assert/strict'
import * as T from 'three'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import {createNoahQuadruped246,NOAH_QUADRUPEDS246} from './noahQuadruped246.js'
const base=process.env.NOAH_ANIMAL_ASSETS||'../chapter2-character-art/noah/animals/runtime',fit=JSON.parse(fs.readFileSync(base+'/animal-runtime-fit.json'))
export async function loadAnimal246(species,assetPath=base){
 const raw=fs.readFileSync(assetPath+'/'+fit[species].file),n=raw.readUInt32LE(12),j=JSON.parse(raw.subarray(20,20+n))
 // Keep original skin/geometry and UVs; no image browser dependency in unit QA.
 for(const m of j.materials??[]){for(const k of Object.keys(m))if(/texture/i.test(k)||k==='extensions')delete m[k];for(const k of Object.keys(m.pbrMetallicRoughness||{}))if(/texture/i.test(k))delete m.pbrMetallicRoughness[k]}
 delete j.images;delete j.textures;const str=Buffer.from(JSON.stringify(j)),data=Buffer.concat([str,Buffer.alloc((4-str.length%4)%4,32)]),h=Buffer.from(raw.subarray(0,20));h.writeUInt32LE(raw.length-n+data.length,8);h.writeUInt32LE(data.length,12);const buf=Buffer.concat([h,data,raw.subarray(20+n)])
 return await new GLTFLoader().parseAsync(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.length),'')
}
function snap(a){const arr=[];a.rig.traverse(o=>{if(o.isBone)arr.push(...o.position.toArray(),...o.quaternion.toArray())});return arr}
const pos=(x,y,z)=>new T.Vector3(x,y,z)
function slope(x,z){return Math.max(0,Math.min(1.5,(z-2)*.45))}
const speeds={lion:1.68,bull:1.28,elephant:.92}
export async function qaAnimals246(){
 const report=[]
 for(const species of Object.keys(fit)){
  const model=await loadAnimal246(species)
  for(const [path,ground,start,angle]of [['flat',()=>0,0,0],['turned',()=>0,0,Math.PI*.41],['ramp',slope,0,0]]){
   const sc=new T.Scene(),spec=NOAH_QUADRUPEDS246[species],a=createNoahQuadruped246(sc,model,species,{scale:fit[species].scale,ground}),b=createNoahQuadruped246(sc,model,species,{scale:fit[species].scale,ground})
   const speed=speeds[species],stride=spec.stride,frames=path==='ramp'?64:40;let maxPen=0,maxGap=0,meanGap=0,stance=0,air=0,minSup=5,maxSup=0,maxSlide=0,maxActualSlide=0,last=null,minTrunk=Infinity,trunkSwing=0,trunkPrev=null,worst=null,maxSwingPen=0
   const base=path==='ramp'?2.6:0
   for(let i=0;i<frames;i++){
    const t=i/24,dist=t*speed,z=base+dist*Math.cos(angle),x=dist*Math.sin(angle),center=pos(x,ground(x,z),z),crouch=species==='elephant'&&path==='ramp'?.56:0
    const result=a.frame({position:center,yaw:angle,t,speed,phase:dist/stride,crouch});const info=a.footReport({allVertices:true});let supports=0
    for(const [j,l]of info.entries()){
     if(l.stance){supports++;stance++;const pen=Math.max(0,-l.clearance),gap=Math.max(0,l.clearance)
      if(Math.max(pen,gap)>Math.max(maxPen,maxGap))worst={i,name:l.name,clearance:l.clearance,desired:l.desiredClearance,anchor:l.anchor.toArray(),toe:l.actualToe.toArray()}
      maxPen=Math.max(maxPen,pen);maxGap=Math.max(maxGap,gap);meanGap+=Math.abs(l.clearance)
      if(last?.[j]?.stance){const d=last[j].anchor.clone().sub(l.anchor);d.y=0;maxSlide=Math.max(maxSlide,d.length());const actual=last[j].actualToe.clone().sub(l.actualToe);actual.y=0;maxActualSlide=Math.max(maxActualSlide,actual.length())}
     }else{air++;maxSwingPen=Math.max(maxSwingPen,-l.clearance)}
     assert(Number.isFinite(l.clearance)&&l.patchVertices>=2)
    }
    if(species==='elephant'){minTrunk=Math.min(minTrunk,a.trunkReport().clearance);const tip=a.rig.getObjectByName('head');if(tip){const p=tip.getWorldPosition(new T.Vector3()).sub(center);if(trunkPrev)trunkSwing=Math.max(trunkSwing,p.distanceTo(trunkPrev));trunkPrev=p}}
    last=info;minSup=Math.min(minSup,supports);maxSup=Math.max(maxSup,supports)
    if(i%4===0){
     const before=snap(a)
     b.frame({position:center.clone().add(pos(2,0,0)),yaw:angle,t:t+.31,speed,phase:(dist+.31*speed)/stride,crouch})
     assert.deepEqual(snap(a),before,'independent skeletons cannot share pose')
     b.frame({position:center,yaw:angle,t,speed,phase:dist/stride,crouch});const after=snap(b)
     const err=Math.max(...after.map((v,j)=>Math.abs(v-before[j])))
     assert(err<2e-6,'same logical frame at independent speed/skip '+err)
     // Return to the same pose out of order, proving direct reconstruction.
     a.frame({position:center,yaw:angle,t:t-.19,speed,phase:(dist-.19*speed)/stride,crouch});a.frame({position:center,yaw:angle,t,speed,phase:dist/stride,crouch});assert(Math.max(...snap(a).map((v,j)=>Math.abs(v-before[j])))<2e-6)
    }
   }
   a.dispose();b.dispose()
   assert(minSup>=(species==='elephant'?3:2),'insufficient actual support phase')
   assert(maxPen<.023&&maxGap<.035&&maxSwingPen<.016,'grounded weighted skin feet '+JSON.stringify(worst))
   assert(maxSlide<1e-5,'planted world anchor slips on held course')
   if(species==='elephant')assert(minTrunk>.10&&trunkSwing<.28,'trunk contacts terrain or snaps '+minTrunk+'/'+trunkSwing)
   const out={species,path,frames,minSup,maxSup,stance,air,maxPen,maxGap,meanGap:meanGap/stance,maxSlide,maxActualSlide,maxSwingPen,worst,minTrunk:species==='elephant'?minTrunk:null,trunkSwing:species==='elephant'?trunkSwing:null};report.push(out);console.log(JSON.stringify(out))
  }
 }
 return report
}
if(process.argv[1]?.endsWith('test-noahQuadruped246.mjs'))await qaAnimals246()

function skinMesh(a){let m=null;a.rig.traverse(o=>{if(o.isSkinnedMesh&&!m)m=o});return m}
function posedPositions(a){const mesh=skinMesh(a),g=mesh.geometry,p=new T.Vector3(),out=new Float32Array(g.attributes.position.count*3)
 a.root.updateMatrixWorld(true)
 for(let i=0;i<g.attributes.position.count;i++){mesh.getVertexPosition(i,p);p.applyMatrix4(mesh.matrixWorld);p.toArray(out,i*3)}
 return out
}
function posedNormals(a){
 const mesh=skinMesh(a),attr=mesh.geometry.attributes.normal,si=mesh.geometry.attributes.skinIndex,sw=mesh.geometry.attributes.skinWeight,p=new T.Vector3(),q=new T.Vector3(),N=new T.Vector3(),out=new Float32Array(attr.count*3)
 const transforms=mesh.skeleton.bones.map((b,i)=>new T.Matrix3().setFromMatrix4(mesh.matrixWorld.clone().multiply(mesh.bindMatrixInverse).multiply(b.matrixWorld).multiply(mesh.skeleton.boneInverses[i]).multiply(mesh.bindMatrix)))
 for(let i=0;i<attr.count;i++){p.fromBufferAttribute(attr,i);N.set(0,0,0)
  for(let j=0;j<4;j++){const w=sw.getComponent(i,j);if(w>1e-8)N.addScaledVector(q.copy(p).applyMatrix3(transforms[si.getComponent(i,j)]),w)}
  N.normalize().toArray(out,i*3)
 }return out
}
function edgesFor(a,rest){
 const I=skinMesh(a).geometry.index.array,seen=new Set(),pairs=[],p=new T.Vector3()
 for(let i=0;i<I.length;i+=3)for(const [j,k]of [[0,1],[1,2],[2,0]]){
  const u=Math.min(I[i+j],I[i+k]),v=Math.max(I[i+j],I[i+k]),key=u+'_'+v
  if(seen.has(key))continue;seen.add(key)
  const dist=p.fromArray(rest,u*3).distanceTo(new T.Vector3().fromArray(rest,v*3))
  if(dist>.005)pairs.push([u,v,dist])
 }return pairs
}
function snapGLB(a,species,file){
 const raw=fs.readFileSync(base+'/'+fit[species].file),n=raw.readUInt32LE(12),d=JSON.parse(raw.subarray(20,20+n)),bin=Buffer.from(raw.subarray(28+n)),primitive=d.meshes[0].primitives[0],position=posedPositions(a),normal=posedNormals(a)
 const overwrite=(index,values)=>{
  const acc=d.accessors[index],bv=d.bufferViews[acc.bufferView],o=(bv.byteOffset||0)+(acc.byteOffset||0),stride=bv.byteStride||12
  assert.equal(acc.count*3,values.length)
  const min=[Infinity,Infinity,Infinity],max=[-Infinity,-Infinity,-Infinity]
  for(let i=0;i<acc.count;i++)for(let j=0;j<3;j++){const v=values[i*3+j];bin.writeFloatLE(v,o+i*stride+j*4);min[j]=Math.min(min[j],v);max[j]=Math.max(max[j],v)}
  acc.min=min;acc.max=max
 }
 overwrite(primitive.attributes.POSITION,position);overwrite(primitive.attributes.NORMAL,normal);delete primitive.attributes.JOINTS_0;delete primitive.attributes.WEIGHTS_0
 delete d.skins;delete d.animations;d.nodes=[{name:species+' actual posed skin',mesh:0}];d.scenes=[{nodes:[0]}];d.scene=0
 const rawJSON=Buffer.from(JSON.stringify(d)),padding=Buffer.alloc((4-rawJSON.length%4)%4,32),json=Buffer.concat([rawJSON,padding]),header=Buffer.alloc(28);header.write('glTF');header.writeUInt32LE(2,4);header.writeUInt32LE(12+8+json.length+8+bin.length,8);header.writeUInt32LE(json.length,12);header.write('JSON',16)
 // glTF BIN chunk bytes unchanged except exact authored skin positions/normals.
 const b=Buffer.alloc(8);b.writeUInt32LE(bin.length,0);b.write('BIN\0',4)
 fs.writeFileSync(file,Buffer.concat([header.subarray(0,20),json,b,bin]))
}
const sortQ=(a,q)=>a[Math.floor((a.length-1)*q)]
export async function qaDeformation246(){
 const report=[],out=process.env.NOAH_POSE_OUT;if(out)fs.mkdirSync(out,{recursive:true})
 for(const s of Object.keys(fit)){
  const model=await loadAnimal246(s),scene=new T.Scene(),ground=()=>0,a=createNoahQuadruped246(scene,model,s,{scale:fit[s].scale,ground}),h=createNoahQuadruped246(scene,model,s,{scale:fit[s].scale,ground:slope})
  a.reset();const rest=posedPositions(a),edges=edgesFor(a,rest),speed=speeds[s],stats=[]
  for(const [path,actor,ground]of [['flat',a,()=>0],['ramp',h,slope]]){
   for(const c of [0,.17,.34,.53,.71,.87]){
    const z=path==='ramp'?2.7+c*1.6:0,pos=new T.Vector3(0,ground(0,z),z),t=c*NOAH_QUADRUPEDS246[s].stride/speed
    actor.frame({position:pos,yaw:0,t,speed,phase:c,crouch:path==='ramp'&&s==='elephant'?.8:0})
    const p=posedPositions(actor),ratios=[],leg=[],pt=new T.Vector3(),q=new T.Vector3();let penetration=0,top=-Infinity,width=0
    for(let i=0;i<p.length;i+=3){penetration=Math.max(penetration,ground(p[i],p[i+2])-p[i+1]);top=Math.max(top,p[i+1]-pos.y);width=Math.max(width,Math.abs(p[i]))}
    for(const [u,v,L]of edges){const r=pt.fromArray(p,u*3).distanceTo(q.fromArray(p,v*3))/L;ratios.push(r);if((rest[u*3+1]+rest[v*3+1])*.5<fit[s].approxShoulderHeightM*.70)leg.push(r)}
    ratios.sort((a,b)=>a-b);leg.sort((a,b)=>a-b)
    stats.push({path,phase:c,edge99:sortQ(ratios,.99),leg99:sortQ(leg,.99),edgeMax:ratios.at(-1),severeEdges:ratios.filter(x=>x>2).length,edges:ratios.length,wholeBodyPenetration:penetration,height:top,width:width*2})
    if(out&&path==='flat'&&c===.17)snapGLB(actor,s,out+'/'+s+'-stride.glb')
    if(out&&path==='ramp'&&s==='elephant'&&c===.53)snapGLB(actor,s,out+'/elephant-ramp.glb')
   }
  }
  if(s==='elephant'){
   let maxHeight=0,maxWidth=0;const doors=createNoahQuadruped246(scene,model,s,{scale:fit[s].scale,ground:()=>1.5})
   for(let i=0;i<8;i++){doors.frame({position:new T.Vector3(0,1.5,0),groundHeight:1.5,yaw:0,t:i*.18,speed:.8,phase:i/8,crouch:1});const p=posedPositions(doors);let h=0,w=0
    for(let j=0;j<p.length;j+=3){h=Math.max(h,p[j+1]-1.5);w=Math.max(w,Math.abs(p[j]))}maxHeight=Math.max(maxHeight,h);maxWidth=Math.max(maxWidth,w*2)}
   assert(maxHeight<3.33&&maxWidth<4.5,'elephant enters 3.5m high 4.5m wide aligned entry')
   doors.dispose();console.log('doorway crouch clearance',JSON.stringify({maxHeight,maxWidth,ceiling:3.5,width:4.5}))
  }
  const summary={species:s,correctedVertices:a.correctedVertices,worstEdge99:Math.max(...stats.map(x=>x.edge99)),worstLeg99:Math.max(...stats.map(x=>x.leg99)),maxEdgeRatio:Math.max(...stats.map(x=>x.edgeMax)),severeEdges:Math.max(...stats.map(x=>x.severeEdges)),edges:stats[0].edges,maxWholeBodyPen:Math.max(...stats.map(x=>x.wholeBodyPenetration))}
  console.log('posed actual skin',JSON.stringify(summary));report.push({summary,stats});a.dispose();h.dispose()
 }
 if(out)fs.writeFileSync(out+'/deformation.json',JSON.stringify(report,null,2))
 return report
}
if(process.argv[1]?.endsWith('test-noahQuadruped246.mjs'))await qaDeformation246()

export async function qaAnimalContacts246(){
 const results=[]
 for(const s of Object.keys(fit)){
  const source=await loadAnimal246(s),sc=new T.Scene();let original=null;source.scene.traverse(o=>{if(o.isSkinnedMesh)original=o.geometry})
  const rawWeights=Array.from(original.attributes.skinWeight.array),rawPositions=original.attributes.position
  const a=createNoahQuadruped246(sc,source,s,{ground:()=>0}),b=createNoahQuadruped246(sc,source,s,{ground:()=>0})
  let maxSurfaceError=0,maxPen=0,uniqueHit=[],samples=0
  for(const yaw of [0,.71])for(const attackLean of [0,.6,1]){
   a.frame({position:new T.Vector3(3,0,4),yaw,t:.4,speed:1.1,phase:.83,attackLean})
   const p=a.contactPoint(),v=posedPositions(a),q=new T.Vector3();let nearest=Infinity
   for(let i=0;i<v.length;i+=3)nearest=Math.min(nearest,q.fromArray(v,i).distanceTo(p))
   maxSurfaceError=Math.max(maxSurfaceError,nearest);assert(nearest<2e-6,'contact must be on actual weighted source surface')
   for(const foot of a.footReport({allVertices:true}))maxPen=Math.max(maxPen,-foot.clearance)
   uniqueHit.push(p.toArray());samples++
  }
  assert(maxPen<.025)
  const before=snap(b),geom=skinMesh(b).geometry;assert.equal(geom.attributes.position,rawPositions,'posed source vertices shared')
  a.dispose();b.frame({position:new T.Vector3(),speed:0,t:.2});assert.equal(skinMesh(b).geometry,geom);assert(b.contactPoint().toArray().every(Number.isFinite));assert.deepEqual(Array.from(original.attributes.skinWeight.array),rawWeights,'source weights preserved')
  b.dispose()
  results.push({species:s,kind:b.contactKind,samples,maxSurfaceError,maxPen})
 }
 console.log('actual anatomy witness / independent shared source',JSON.stringify(results))
}
if(process.argv[1]?.endsWith('test-noahQuadruped246.mjs'))await qaAnimalContacts246()
