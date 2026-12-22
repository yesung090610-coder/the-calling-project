import * as T from 'three'
import assert from 'node:assert/strict'
import {createHail} from './hail192.js'

for(const compact of [true,false]){
 const scene=new T.Scene(),enemy={root:new T.Group()}
 const hail=createHail(scene,{compact})
 const fx=scene.getObjectByName('Fire and hail')
 const [core,shards,fire,shock,flash]=fx.children
 for(const x of [1.73,3.37]){
  enemy.root.position.set(x,0,x===1.73?1.06:-1.65)
  let prev=Infinity
  for(let i=-120;i<90;i++){
   const age=i/120
   hail.frame(age,enemy)
   assert.equal(fx.visible,age>=-.95&&age<.69)
   if(!fx.visible)continue
   assert(fx.position.equals(enemy.root.position))
   assert.equal(core.visible,age<0)
   assert.equal(fire.visible,age<0)
   assert.equal(flash.visible,age>=0&&age<.32)
   assert.equal(shards.count,age<0?12:compact?42:70)
   assert(shards.instanceMatrix.array.every(Number.isFinite))
   assert.equal(shock.material.uniforms.age.value,age)
   if(age<0){assert(core.position.y<=prev);prev=core.position.y}
  }
  hail.frame(0,enemy)
  hail.clear()
  assert(!fx.visible)
  assert.equal(scene.children.length,1)
 }
}
console.log('PASS both targets, fall, burst, finite instance transforms, cleanup and reuse')
