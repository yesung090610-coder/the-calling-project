import * as T from 'three'
import assert from 'node:assert/strict'
import {createHail} from './hail192.js'
import {createSpells} from './spells190.js'

for(const compact of [true,false]){
 const scene=new T.Scene(),left={root:new T.Group()},right={root:new T.Group()}
 left.root.position.set(1.73,0,1.06);right.root.position.set(3.37,0,-1.65)
 const hail=createHail(scene,{compact}),root=scene.getObjectByName('Fire and hail')
 const storm=scene.getObjectByName('hail-storm-vortex'),rings=scene.getObjectByName('hail-storm-rings')
 const lightning=scene.getObjectByName('hail-lightning'),bolt=new T.Matrix4()
 const incoming=compact?4:6
 hail.frame(-.65,left,[left,right])
 assert(storm.visible&&rings.visible,'the storm vortex gathers above the full row')
 assert(storm.material.uniforms.fade.value>.9,'the vortex reaches its cast-stage brightness')
 assert.match(storm.material.fragmentShader,/spiral/,'the storm shader curls toward its eye')
 assert(lightning.visible&&lightning.count===incoming*5,'lightning branches connect the storm to the volley')
 let activeBolts=0
 for(let i=0;i<lightning.count;i++){
  lightning.getMatrixAt(i,bolt)
  assert(bolt.elements.every(Number.isFinite),'lightning transforms remain finite')
  if(Math.abs(bolt.elements[13])>.001)activeBolts++
 }
 assert(activeBolts>incoming,'the storm draws several jagged branches')
 hail.frame(0,left,[left,right])
 assert(!storm.visible&&!rings.visible&&!lightning.visible,'the sky vortex clears on the impact beat')
 hail.clear()
 assert(!root.visible,'the volley remains reusable')

 const seaScene=new T.Scene(),hero={position:new T.Vector3(-2.65,0,.28)}
 const foes=[{hp:19,root:new T.Group()},{hp:24,root:new T.Group()}]
 foes[0].root.position.copy(left.root.position);foes[1].root.position.copy(right.root.position)
 const seaFx=createSpells(seaScene,()=>0,{compact})
 const sea=seaScene.getObjectByName('red-sea-parting'),beam=seaScene.getObjectByName('sea-heaven-beam')
 const walls=[seaScene.getObjectByName('water-wall--1'),seaScene.getObjectByName('water-wall-1')]
 const frame=time=>seaFx.renderFrame(1,time,1.22,foes,foes[0],hero,compact?844:760,36)
 frame(.99)
 assert(sea.visible&&beam.visible,'the parting opens a luminous path between the walls')
 assert(walls.every(w=>w.material.uniforms.wallHeight.value>=6.2),'the reference pass raises both walls')
 assert(beam.scale.y>walls[0].material.uniforms.wallHeight.value,'the central beam spans the full water corridor')
 assert.match(beam.material.fragmentShader,/gold/,'the shaft shifts from water blue to heavenly gold')
 assert(walls.every(w=>w.geometry.attributes.normal.array.every(Number.isFinite)),'the shared wall normals remain finite')
 assert(Math.max(...walls[0].geometry.attributes.position.array.filter((_,i)=>i%3===1))>=1.23,'the water surface curls above its crest')
 frame(1.22)
 assert(beam.visible&&walls.every(w=>w.material.uniforms.impact.value>.99),'the bright crest and beam peak on the unchanged hit')
 seaFx.clear()
 assert(!beam.visible&&!sea.visible,'the corridor lighting clears after the cast')
}
console.log('PASS v200 storm vortex, lightning volley, towering curled sea walls, central beam and unchanged hit timing')
