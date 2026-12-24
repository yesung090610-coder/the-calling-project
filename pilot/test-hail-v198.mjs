import * as T from 'three'
import assert from 'node:assert/strict'
import {createHail} from './hail192.js'

const scene=new T.Scene(),enemy={root:new T.Group()}
const hail=createHail(scene,{compact:true}),root=scene.getObjectByName('Fire and hail')
const [core,,fire]=root.children,[crystal]=core.children
const iceShader={uniforms:{},vertexShader:'#include <begin_vertex>',fragmentShader:'#include <color_fragment>'}
const fireShader={uniforms:{},vertexShader:'#include <begin_vertex>',fragmentShader:'#include <color_fragment>'}

crystal.material.onBeforeCompile(iceShader)
fire.material.onBeforeCompile(fireShader)
assert(crystal.geometry.attributes.position.count>=240,'the hail crystal has dense faceted geometry')
assert(crystal.material.isMeshPhysicalMaterial&&crystal.material.clearcoat>.6,'the ice uses a clear, glossy surface')
assert.match(iceShader.vertexShader,/icePosition=position/,'the ice shader receives local crystal coordinates')
assert.match(iceShader.fragmentShader,/float crack=/,'the ice shader adds fine internal veins')
assert(fire.geometry.parameters.radialSegments>=12,'the fire plume has smooth tapered sides')
assert.match(fireShader.vertexShader,/uFireTime/,'the fire mesh deforms with animation time')
assert.match(fireShader.fragmentShader,/float flicker=/,'the fire shader animates tongues and heat')
assert.equal(fireShader.uniforms.uFireTime,fire.material.userData.fireUniforms.time)

hail.frame(-.37,enemy)
assert.equal(fire.material.userData.fireUniforms.time.value,-.37,'the falling fire plume advances with the spell')
hail.frame(0,enemy)
assert.equal(fire.visible,false,'fire trails end at the unchanged impact frame')
hail.clear()
assert.equal(root.visible,false,'the effect still cleans up')
console.log('PASS v198 faceted ice, animated fire shader, impact timing and cleanup')
