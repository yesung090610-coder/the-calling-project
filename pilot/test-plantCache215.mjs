import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import * as T from 'three'
import {monster,createPlantCache215} from './botany.js'

const digest=['a9a9971f0ec5c765e0a86d6c4b15c8351b28a2c4acc843f17b874a356949f659','47fcb7a9f28b7f261129e4083c7bd314e49ba3c1920f021dce7e682e207a572f']
function meshes(root){const a=[];root.traverse(o=>{if(o.isMesh)a.push(o)});return a}
function hash(root){const h=createHash('sha256');for(const m of meshes(root))for(const a of [m.geometry.index,...Object.values(m.geometry.attributes)])h.update(new Uint8Array(a.array.buffer,a.array.byteOffset,a.array.byteLength));return h.digest('hex')}
function parts(scene){return new Set(meshes(scene).map(o=>o.geometry))}
function bytes(gs){let n=0;for(const g of gs)for(const a of [g.index,...Object.values(g.attributes)])n+=a.array.byteLength;return n}
for(const compact of [false,true]){
 const scene=new T.Scene(),cache215=createPlantCache215(),gs=new Set(),oldScene=new T.Scene()
 const plants=Array.from({length:6},(_,i)=>monster(scene,i>=3,{compact,cache215})),old=plants.map((_,i)=>monster(oldScene,i>=3,{compact}))
 for(let i=0;i<6;i++){
  assert.equal(hash(plants[i].root),digest[+(i>=3)]);assert.equal(hash(old[i].root),digest[+(i>=3)])
  for(const m of meshes(plants[i].root))gs.add(m.geometry)
  for(let j=0;j<i;j++){
   const a=meshes(plants[i].root),b=meshes(plants[j].root);assert.equal(a.length,5)
   a.forEach((m,k)=>{assert.notEqual(m,b[k]);assert.equal(m.geometry===b[k].geometry,Math.floor(i/3)===Math.floor(j/3));assert.notEqual(m.matrix,b[k].matrix)})
  }
 }
 assert.equal(parts(scene).size,16);assert.equal(parts(oldScene).size,36);assert.equal(gs.size,10)
 const lashes=scene.children.filter(x=>x.name==='bramble-lash194'),darts=scene.children.filter(x=>x.name==='thistle-quill194')
 assert.equal(new Set(lashes.map(o=>o.geometry.attributes.position.array)).size,3);assert.equal(new Set(darts.map(o=>o.children[0].geometry)).size,3)
 const hero=new T.Group();hero.position.set(2,0,3);scene.add(hero)
 for(let i=0;i<6;i++){const roots=[...lashes,...darts];plants[i].animate(1,20,.38,hero,false,true);assert.equal(roots.filter(o=>o.visible).length,1);plants[i].clearCounter();assert(!roots.some(o=>o.visible))}
 assert.throws(()=>monster(new T.Scene(),true,{cache215}),/one live arena/)
 const baselineSize=bytes(parts(scene));let disposeCount=0;gs.forEach(g=>g.addEventListener('dispose',()=>disposeCount++));assert.equal(cache215.dispose(),false);assert.equal(disposeCount,0)
 const privateGeo=[...lashes.map(o=>o.geometry),...darts.map(o=>o.children[0].geometry)],sharedMat=meshes(plants[0].root).map(o=>o.material),retired=new Map(),releasedMats=new Set()
 for(const g of privateGeo)g.addEventListener('dispose',()=>retired.set(g,(retired.get(g)||0)+1))
 for(const m of new Set([...sharedMat,...lashes.map(o=>o.material)]))m.addEventListener('dispose',()=>releasedMats.add(m))
 plants[0].dispose();plants[0].dispose();assert.equal(cache215.dispose(),false);assert.equal(disposeCount,0);assert(lashes[0].parent===null);assert(lashes[1].parent===scene)
 console.log('cache215 '+(compact?'compact':'desktop'),{uniqueGeos:16,uncachedBytes:bytes(parts(oldScene)),sharedBytes:baselineSize,identicalV214Shapes:true})
 plants.forEach(p=>p.dispose());assert.equal(retired.size,6);assert([...retired.values()].every(n=>n===1));assert.equal(releasedMats.size,3);assert(sharedMat.every(m=>!releasedMats.has(m)));assert(lashes.concat(darts).every(o=>o.parent===null));assert.equal(cache215.dispose(),true);assert.equal(disposeCount,10);assert.equal(cache215.dispose(),true);assert.equal(disposeCount,10)
}
