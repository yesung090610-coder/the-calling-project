import * as T from 'three'
import assert from 'node:assert/strict'
import {createSpells,SEA_PLANT} from './spells190.js'

for(const compact of [true,false]){
 const scene=new T.Scene(),hero={position:new T.Vector3(-2.65,0,.28)}
 const foes=[{hp:19,root:new T.Group()},{hp:24,root:new T.Group()}]
 foes[0].root.position.set(1.73,0,1.06);foes[1].root.position.set(3.37,0,-1.65)
 const spells=createSpells(scene,()=>0,{compact}),root=scene.getObjectByName('eden-spell-pool190')
 const left=scene.getObjectByName('water-wall--1'),right=scene.getObjectByName('water-wall-1')
 const sea=scene.getObjectByName('red-sea-parting')
 const frame=time=>spells.renderFrame(1,time,1.22,foes,foes[0],hero,compact?844:760,36)

 frame(SEA_PLANT-.01)
 assert(!sea.visible,'the water walls remain hidden before Moses plants the staff')
 frame(.99)
 assert(sea.visible&&left.visible&&right.visible,'both detailed walls rise before the established hit')
 assert.equal(left.geometry,right.geometry,'both sides share the same water surface')
 assert(left.geometry.attributes.position.count>=1100,'the crest uses a denser cross-section')
 assert(left.geometry.attributes.normal.array.every(Number.isFinite),'the surface normals are finite')
 assert.match(left.material.vertexShader,/waterNormal/,'the vertex shader passes surface normals')
 assert.match(left.material.fragmentShader,/caustic/,'the water shader carries moving caustic light')
 assert.match(left.material.fragmentShader,/foamLace/,'the crest shader carries broken foam detail')
 assert(left.material.uniforms.rise.value>.91,'the walls reach full height before impact')
 assert.equal(left.material.uniforms.impact.value,0,'impact foam waits for the damage beat')

 frame(1.22)
 assert(left.material.uniforms.impact.value>.99,'the bright water crest peaks on the unchanged hit')
 assert(scene.getObjectByName('sea-impact-spray').visible,'the existing water spray remains at impact')
 spells.clear()
 assert(!root.children.some(child=>child.visible),'the effect clears without stale walls or particles')
}
console.log('PASS v199 denser water crest, surface normals, caustics, foam lace and unchanged hit frame')
