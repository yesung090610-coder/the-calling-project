import * as T from 'three'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import {createPlantPack223,loadPlantPack223,PLANT_FILES223,PLANT_ROLES223 as roles} from './plantRig223.js'
import {monster,createPlantCache215} from './botany.js'
import {encounter218} from './encounter218.js'
import {TEAM_FOE_SLOTS215 as F} from './teamView215.js'
import {combatFloor207 as hill} from './terrainB217.js'
const actual=process.argv.includes('--actual')
globalThis.self=globalThis;globalThis.createImageBitmap=async blob=>{assert(blob.size>0);return {width:1,height:1,close(){}}} // structural test; native image decode separately.
export async function parse223(file){const buf=await readFile('web/'+file);return new GLTFLoader().parseAsync(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.length),'')}
function mock(){const scene=new T.Group(),g=new T.SphereGeometry(.72,14,12).translate(0,.70,0),m=new T.MeshStandardMaterial({map:new T.Texture()});scene.add(new T.Mesh(g,m));return{scene}}
const loader={loadAsync:async file=>actual?parse223(file):mock()},r=await loadPlantPack223(loader);assert(r.pack,r.why);const p=r.pack
assert.deepEqual(Object.keys(p.templates),roles)
const missing=await loadPlantPack223({loadAsync:async file=>{if(file===PLANT_FILES223.venom)throw Error('deliberate offline asset');return mock()}});assert.equal(missing.pack,null);assert.match(missing.why,/venom/)
const scene=new T.Scene(),cache=createPlantCache215(),foes=F.map(([x,z],i)=>{const f=monster(scene,i>=3,{roster218:true,cache215:cache,ground:hill,compact:true});f.root.position.set(x,hill(x,z),z);f.root.scale.setScalar(.82);assert(f.setPlantPack223(p));return f})
const hero=new T.Group();hero.position.set(-2,0,-1.7);scene.add(hero);const v=new T.Vector3(),u=new T.Vector3(),vm=new T.Vector3(),sizes={},ends=new Set(),geos=new Set()
let tests=0,maxFoot=0,minFace=100,poses=0,maxSocketFromRoot=0
for(let wave=1;wave<=3;wave++){
 foes.forEach((f,i)=>{encounter218.configure(f,wave,i);assert.equal(f.root.userData.plantRole223,f.roster218.id);f.hp=100;f.root.visible=true;const l=[];f.root.traverse(o=>{if(o.isMesh)l.push(o)});assert(l.every(m=>m.isSkinnedMesh&&m.userData.plant223));assert.equal(l.length,f.getPlantRig223().template.parts.length)})
 for(let f of foes){const rig=f.getPlantRig223(),t=rig.template;let foot=null,min=1e6
  for(const [i,m]of rig.meshes.entries()){geos.add(m.geometry);const pos=m.geometry.attributes.position,wi=m.geometry.attributes.skinWeight,ids=m.geometry.attributes.skinIndex;for(let j=0;j<pos.count;j++){assert(Math.abs(wi.getX(j)+wi.getY(j)-1)<1e-5);assert(ids.getY(j)<5&&ids.getX(j)<5);if(pos.getY(j)<min){min=pos.getY(j);foot=[i,j]}}}minFace=Math.min(minFace,t.H*.82);sizes[t.role]=[t.W,t.H,t.D].map(x=>+(x*.82).toFixed(4)).concat(t.tris,t.draws)
  f.animate(.18,-10,0,hero);scene.updateMatrixWorld(true);const footBone=rig.meshes[foot[0]];footBone.getVertexPosition(foot[1],v);footBone.localToWorld(v);const start=v.clone();let largest=0;const at=f.plantImpact223(u).clone()
  for(const speed of [1,2])for(let i=0;i<=60/speed;i++){const q=i*speed/60;f.animate(.18+.86*q,-10,q,hero);scene.updateMatrixWorld(true);footBone.getVertexPosition(foot[1],v);footBone.localToWorld(v);maxFoot=Math.max(maxFoot,start.distanceTo(v));f.plantImpact223(u);assert([u.x,u.y,u.z].every(Number.isFinite));rig.drawSocket(vm);maxSocketFromRoot=Math.max(maxSocketFromRoot,vm.distanceTo(f.root.position));largest=Math.max(largest,vm.distanceTo(at));ends.add(t.role);poses++}
  assert(largest>.022);f.animate(1,.3,0,hero,false,false);f.clearCounter();assert.equal(f.root.userData.plantRole223,t.role);tests++
 }
 for(let i=0;i<6;i++)for(let j=0;j<i;j++){const a=foes[i].getPlantRig223(),b=foes[j].getPlantRig223();assert.notEqual(a.skeleton,b.skeleton);if(a.template===b.template)assert.equal(a.meshes[0].geometry,b.meshes[0].geometry)}
}
assert.equal(ends.size,4);assert(maxFoot<1e-5,maxFoot);const expected=geos.size;let disposed=0;for(const g of geos)g.addEventListener('dispose',()=>disposed++);foes.forEach(f=>f.dispose());p.dispose();p.dispose();assert.equal(expected,disposed);assert(cache.dispose())
console.log('PASS v223 '+(actual?'four REAL GLBs (structural PBR decode)':'synthetic contract')+' + 3-wave/1×/2×, fixed roots, true surface anchor, independent rigs and atomic failover',{poses,tests,sizes,maxFoot,maxSocketFromRoot})
