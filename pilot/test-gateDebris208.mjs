// Gate/terrain contacts use the real posed vertices, including metal rings and hinges.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import * as T from 'three'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import {createSamsonPilot} from './samsonPilot201.js'
import {GATE_HIT,GATE_END} from './gazaGate206.js'
import {GROUND_DELAY208} from './gateDebris208.js'
import {combatFloor207} from './terrain207.js'
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
async function load(){
 const source=fs.readFileSync('web/samsonRig202.glb'),n=source.readUInt32LE(12),doc=JSON.parse(source.subarray(20,20+n))
 for(const m of doc.materials){for(const k of Object.keys(m))if(/texture/i.test(k)||k==='extensions')delete m[k];for(const k of Object.keys(m.pbrMetallicRoughness||{}))if(/texture/i.test(k))delete m.pbrMetallicRoughness[k]}
 delete doc.images;delete doc.textures
 const j=JSON.stringify(doc),b=Buffer.from(j.padEnd(4*Math.ceil(j.length/4))),h=Buffer.from(source.subarray(0,20));h.writeUInt32LE(source.length-n+b.length,8);h.writeUInt32LE(b.length,12)
 const g=Buffer.concat([h,b,source.subarray(20+n)]);return new GLTFLoader().parseAsync(g.buffer.slice(g.byteOffset,g.byteOffset+g.length),'')
}
const GROUND=GATE_HIT+GROUND_DELAY208,v=V();let probes=0,pre=0,origins=0,worst=9,maxJump=0,settledFrames=0,counts
for(const hill of [combatFloor207,(x,z)=>.095*x+.12*Math.sin(z*.79)+.025*Math.sin(x*z*.27)]){
 const model=await load(),scene=new T.Scene(),hero={root:new T.Group()};hero.root.position.set(-2.65,0,.28);hero.root.add(model.scene);scene.add(hero.root)
 const pilot=createSamsonPilot(scene,hero,model,hill),fx=pilot.gazaGate,bank=fx.fracture
 const count=()=>{let t=0;scene.traverse(()=>t++);return t},nodes=count(),pools=bank.meshes.map(x=>[x.geometry,x.skeleton]),state=()=>bank.bones.map(b=>b.matrixWorld.toArray())
 counts=Object.fromEntries([...new Set(bank.pieces.map(p=>p.kind))].map(kind=>[kind,bank.pieces.filter(p=>p.kind===kind).length]))
 for(const k of ['plank','brace','post','crossbar','lintel','ring','strap','splinter'])assert(counts[k]>=2,k)
 assert(bank.pieces.length<=48);assert.equal(bank.meshes.length,2);assert(bank.meshes[0].material.map);assert(bank.meshes[1].material.metalness>0)
 for(const [x,z,height] of [[1.73,1.06,.85],[3.37,-2.25,1.16],[3.37,-1.65,1.16]]){
  const foe={root:new T.Group(),hp:40,row:0,castHeight:height};foe.root.position.set(x,hill(x,z),z)
  pilot.begin(2,foe,[foe]);const event=fx.event(),f=event.floor;pilot.frame(GATE_HIT,true)
  assert(fx.group.visible&&!fx.fragments.visible);assert(fx.group.localToWorld(fx.edge.clone()).distanceTo(event.point)<1e-6)
  for(let i=0;i<20;i++){pilot.frame(GATE_HIT+GROUND_DELAY208*i/20);assert(!fx.fragments.visible&&fx.group.visible);fx.group.traverse(o=>{if(!o.isMesh)return;const m=o.geometry.attributes.position;for(let j=0;j<m.count;j++){v.fromBufferAttribute(m,j).applyMatrix4(o.matrixWorld);assert(v.y-hill(v.x,v.z)>-1e-5,'intact gate went through floor');pre++}})}
  pilot.frame(GROUND-.000001);assert(fx.group.visible&&!fx.fragments.visible);assert(fx.group.position.distanceTo(f.p)<.0001)
  pilot.frame(GROUND);scene.updateMatrixWorld(true);assert(fx.fragments.visible&&!fx.group.visible);assert(Math.abs(f.contact.y-hill(f.contact.x,f.contact.z))<1e-7)
  for(const k of bank.pieces){const b=bank.bones[k.id],jump=b.position.distanceTo(k.center.clone().applyQuaternion(f.q).add(f.p));maxJump=Math.max(maxJump,jump);assert(jump<1e-6);origins++}
  let rest=null
  for(let i=0;i<=44;i++){const t=GROUND+.65*i/44;pilot.frame(t);scene.updateMatrixWorld(true);const closest=bank.pieces.map(()=>Infinity)
   for(const m of bank.meshes){m.skeleton.update();for(let j=0;j<m.geometry.attributes.position.count;j++){const id=m.geometry.attributes.skinIndex.getX(j);m.getVertexPosition(j,v);const d=v.y-hill(v.x,v.z);worst=Math.min(worst,d);closest[id]=Math.min(closest[id],d);assert(d>-.00002,'shard went through terrain');probes++}}
   if(t>2.17){assert(closest.every(g=>Math.abs(g)<.00002),'all pieces should rest');if(!rest)rest=state();else assert.deepEqual(state(),rest);settledFrames++}
  }
  pilot.frame(GATE_END);assert(!fx.fragments.visible&&!fx.group.visible);pilot.finish()
  for(const t of [.61,1.54,1.70,1.83,2.26]){pilot.begin(2,foe,[foe]);pilot.frame(t);pilot.finish();assert(!fx.fragments.visible&&!fx.group.visible)}
  assert.equal(count(),nodes);assert.deepEqual(bank.meshes.map(x=>[x.geometry,x.skeleton]),pools)
 }
}
console.log('PASS v208: actual Eden and sloping terrain, 6 landings,',counts,'in 2 material draws;',pre,'pre-impact and',probes,'fractured vertex probes; worst floor gap',worst.toFixed(8),'world units;',origins,'continuous origins; max jump',maxJump.toExponential(2),';',settledFrames,'stationary frames; 30 aborts/recasts.')
