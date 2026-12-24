import * as T from 'three'
import assert from 'node:assert/strict'
import {createHail} from './hail192.js'

for(const compact of [true,false]){
 const scene=new T.Scene(),enemy={root:new T.Group()}
 const hail=createHail(scene,{compact})
 const fx=scene.getObjectByName('Fire and hail')
 const [core,shards,fire,shock,flash]=fx.children
 const incoming=compact?4:6,matrix=new T.Matrix4()
 assert.equal(fire.count,6+incoming*3)
 for(const x of [1.73,3.37]){
  enemy.root.position.set(x,0,x===1.73?1.06:-1.65)
  let prev=Infinity,peakIncoming=0
  const lastY=Array(incoming).fill(Infinity)
  for(let i=-120;i<90;i++){
   const age=i/120
   hail.frame(age,enemy)
   assert.equal(fx.visible,age>=-.95&&age<.69)
   if(!fx.visible)continue
   assert(fx.position.equals(enemy.root.position))
   assert.equal(core.visible,age<0)
   assert.equal(fire.visible,age<0)
   assert.equal(flash.visible,age>=0&&age<.32)
   assert.equal(shards.count,age<0?incoming:compact?42:70)
   assert(shards.instanceMatrix.array.every(Number.isFinite))
   assert(fire.instanceMatrix.array.every(Number.isFinite))
   assert.equal(shock.material.uniforms.age.value,age)
   if(age<0){
    assert(core.position.y<=prev);prev=core.position.y
    let active=0
    for(let n=0;n<incoming;n++){
     shards.getMatrixAt(n,matrix)
     const size=Math.hypot(matrix.elements[0],matrix.elements[1],matrix.elements[2])
     if(size>.01){
      active++
      const y=matrix.elements[13]
      assert(y<=lastY[n]+.0001,'each hailstone falls monotonically')
      lastY[n]=y
     }else lastY[n]=Infinity
    }
    peakIncoming=Math.max(peakIncoming,active)
   }
  }
  assert.equal(peakIncoming,incoming,'multiple fire-tailed hailstones fall together')
  hail.frame(0,enemy)
  hail.clear()
  assert(!fx.visible)
  assert.equal(scene.children.length,1)
 }
}
for(const compact of [true,false]){
 const scene=new T.Scene(),left={root:new T.Group()},right={root:new T.Group()}
 left.root.position.set(1.73,0,1.06);right.root.position.set(3.37,0,-1.65)
 const hail=createHail(scene,{compact}),root=scene.getObjectByName('Fire and hail'),stones=root.children.find(x=>x.isInstancedMesh)
 const incoming=compact?4:6,matrix=new T.Matrix4(),center=new T.Vector3()
 hail.frame(-.13,left,[left,right])
 center.addVectors(left.root.position,right.root.position).multiplyScalar(.5)
 assert(root.position.distanceTo(center)<.001,'hail centers over the selected row')
 const hits=[0,0]
 for(let i=0;i<incoming;i++){
  stones.getMatrixAt(i,matrix)
  const point=new T.Vector3(matrix.elements[12],matrix.elements[13],matrix.elements[14]).add(root.position)
  const expected=i%2,leftDistance=point.distanceTo(left.root.position),rightDistance=point.distanceTo(right.root.position)
  assert((expected===0?leftDistance:rightDistance)<1,'each falling stone converges on its assigned enemy')
  hits[expected]++
 }
 assert.deepEqual(hits,[incoming/2,incoming/2],'both enemies receive the meteor volley')
 hail.clear()
}
console.log('PASS both targets, fall, burst, finite instance transforms, cleanup and reuse')
console.log('PASS compact and desktop volleys distribute incoming stones across both row targets')
