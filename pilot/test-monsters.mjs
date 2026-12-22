import {monster} from './botany.js'
import * as T from 'three'
import assert from 'node:assert/strict'
for(const flower of [false,true]){
 const scene=new T.Scene(),hero=new T.Group()
 hero.position.set(-2.65,0,.28)
 const mob=monster(scene,flower),dart=scene.children.at(-1)
 mob.root.position.set(2,0,flower?-1.65:1.06)
 let count=0,prev=Infinity
 scene.traverse(o=>{
  if(!o.isMesh)return
  count++
  for(const a of Object.values(o.geometry.attributes))assert(a.array.every(Number.isFinite))
  assert(o.geometry.index.array.every(i=>i<o.geometry.attributes.position.count))
 })
 for(let i=0;i<=100;i++){
  const r=i/100
  mob.animate(1+r,r,r,hero)
  scene.updateMatrixWorld()
  assert.equal(dart.visible,i>20&&i<46)
  if(dart.visible){
   const dist=dart.position.distanceTo(new T.Vector3(-2.65,1.13,.28))
   assert(dist<prev);prev=dist
  }
 }
 assert(prev<.3)
 console.log(flower?'thistle':'bramble',count,'meshes, valid strike and recovery')
}
