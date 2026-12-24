// Verify the actual skinned masonry, not particle centre points. No WebGL
// needed; textures alone are suppressed when loading the original hero GLB.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import * as T from 'three'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import {createSamsonPilot} from './samsonPilot201.js'
import {PILLAR_HIT,PILLAR_END,PILLAR_LENGTH} from './lastStrength203.js'
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
async function load(){
 const source=fs.readFileSync('web/samsonRig202.glb'),n=source.readUInt32LE(12),doc=JSON.parse(source.subarray(20,20+n))
 for(const m of doc.materials){for(const k of Object.keys(m))if(/texture/i.test(k)||k==='extensions')delete m[k];for(const k of Object.keys(m.pbrMetallicRoughness||{}))if(/texture/i.test(k))delete m.pbrMetallicRoughness[k]}
 delete doc.images;delete doc.textures
 const j=JSON.stringify(doc),b=Buffer.from(j.padEnd(4*Math.ceil(j.length/4))),h=Buffer.from(source.subarray(0,20));h.writeUInt32LE(source.length-n+b.length,8);h.writeUInt32LE(b.length,12)
 const g=Buffer.concat([h,b,source.subarray(20+n)]);return new GLTFLoader().parseAsync(g.buffer.slice(g.byteOffset,g.byteOffset+g.length),'')
}
const model=await load(),scene=new T.Scene(),hero={root:new T.Group()}
const hill=process.argv.includes('--eden207')?(await import('./terrain207.js')).combatFloor207:(x,z)=>.073*x+.08*Math.sin(z*.8)+.025*Math.sin(x*z*.3)
hero.root.position.set(-2.65,hill(-2.65,.28),.28);hero.root.add(model.scene);scene.add(hero.root)
const pilot=createSamsonPilot(scene,hero,model,hill),fx=pilot.lastStrength,bank=fx.rubble
const enemies=[[1.73,1.06],[3.37,-2.25]].map(([x,z],i)=>{const root=new T.Group();root.position.set(x,hill(x,z),z);scene.add(root);return {root,hp:20,row:0,castHeight:i?1.16:.85}})
const P=bank.pieces.length
assert.equal(P,20);assert.equal(bank.pieces.filter(f=>f.kind==='spall').length,6);assert.equal(bank.pieces.filter(f=>f.kind==='cap').length,4)
const allocations=bank.sets.map(s=>[s.mesh.geometry,s.mesh.skeleton,s.cloud.geometry,s.bones])
const sceneSize=scene.children.length
let probes=0,minGround=Infinity,settled=0,transitions=0
const observed=new T.Vector3()
for(const selected of [0,1])for(const pair of [true,false]){
 enemies.forEach((f,i)=>f.hp=i===selected||pair?20:0)
 pilot.begin(1,enemies[selected],enemies)
 const act=fx.active()
 assert(pair?act.targets[0]!==act.targets[1]:act.targets[0]===act.targets[1])
 pilot.frame(PILLAR_HIT,true)
 fx.columns.forEach((c,i)=>{assert(c.visible&&!bank.sets[i].mesh.visible)
  assert(V(0,PILLAR_LENGTH/2,0).applyQuaternion(c.quaternion).add(c.position).distanceTo(act.lands[i].point)<1e-5)})
 // Separate post-hit travel with physical intersection along the sloping terrain.
 for(let i=0;i<2;i++){
  const f=act.floors[i],instant=PILLAR_HIT+f.delay
  pilot.frame(instant-.00001);const col=fx.columns[i];assert(col.visible&&!bank.sets[i].mesh.visible)
  assert(col.position.distanceTo(f.position)<.001);assert(Math.abs(f.contact.y-hill(f.contact.x,f.contact.z))<1e-8)
  pilot.frame(instant+.00001);assert(!col.visible&&bank.sets[i].mesh.visible);scene.updateMatrixWorld(true)
  const set=bank.sets[i]
  for(let j=0;j<P;j++){assert(set.bones[j].position.distanceTo(bank.pieces[j].center.clone().applyQuaternion(f.q).add(f.position))<.002);transitions++}
 }
 for(let k=0;k<=65;k++){
  const time=PILLAR_HIT+(PILLAR_END-PILLAR_HIT)*k/65
  pilot.frame(time);scene.updateMatrixWorld(true)
  for(const s of bank.sets){
   if(!s.mesh.visible)continue
   assert.equal(s.mesh.material.transparent,false);assert(s.bones.every(b=>b.scale.equals(V(1,1,1))))
   s.mesh.skeleton.update()
   const g=s.mesh.geometry,attr=g.attributes.position,ids=g.attributes.skinIndex,closest=Array(P).fill(Infinity)
   for(let n=0;n<attr.count;n++){s.mesh.getVertexPosition(n,observed);const gap=observed.y-hill(observed.x,observed.z);minGround=Math.min(minGround,gap);closest[ids.getX(n)]=Math.min(closest[ids.getX(n)],gap);probes++}
   assert(Math.min(...closest)>-.00001)
   if(time>PILLAR_END-.20){assert(closest.every(g=>Math.abs(g)<.00001),'all visible rubble must be resting on the terrain');settled++}
  }
 }
 const final=bank.sets.map(s=>s.bones.map(b=>b.matrixWorld.toArray()))
 for(const t of [PILLAR_END-.05,PILLAR_END-.12,PILLAR_END-.20,PILLAR_END]){pilot.frame(t);scene.updateMatrixWorld(true);bank.sets.forEach((s,i)=>s.bones.forEach((b,j)=>assert.deepEqual(b.matrixWorld.toArray(),final[i][j],'settled rubble must be stationary')))}
 pilot.finish();assert(bank.sets.every(s=>!s.mesh.visible&&!s.cloud.visible&&!s.plans.length));assert(fx.columns.every(c=>!c.visible));assert.equal(scene.children.length,sceneSize)
 // Abort and recast. Same pools; no stale objects between summons.
 pilot.begin(1,enemies[selected],enemies);pilot.frame(PILLAR_HIT+.3);pilot.finish()
 assert(bank.sets.every(s=>!s.mesh.visible&&!s.cloud.visible));bank.sets.forEach((s,i)=>assert.deepEqual([s.mesh.geometry,s.mesh.skeleton,s.cloud.geometry,s.bones],allocations[i]))
}
console.log('PASS v206 masonry: 4 target modes,',P*2,'rigid pieces,',bank.sets.length,'masonry draws,',transitions,'continuous fracturing origins,',probes,'terrain vertex probes; min gap',minGround.toFixed(7),'settled frames',settled)
