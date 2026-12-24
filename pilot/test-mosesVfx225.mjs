import assert from 'node:assert/strict'
import * as T from 'three'
import {createSpells,ROD_NAME,ROD_TIP,ROD_FOOT,WIND_RELEASE,SEA_PLANT,SEA_WALL_FRONT_END} from './spells190.js'
import {createStaffSnake,SNAKE_FLOOR,SNAKE_SWAP,SNAKE_BITE,SNAKE_REFORM} from './staffSnake191.js'
import {createHail} from './hail192.js'
const vec=(...args)=>new T.Vector3(...args),m=new T.Matrix4()
const terrain=(x,z)=>.015*Math.sin(x*.8)+.018*Math.sin(z*.6)
const get=(scene,name)=>{const o=scene.getObjectByName(name);assert(o,name);return o}
const down=vec(0,-1,0),zero=new T.Matrix4()
let paint=0,hailPins=0,snakePins=0
for(const compact of [true,false])for(const speed of [1,2]){
 const scene=new T.Scene(),hero=new T.Group(),rod=new T.Group(),rig=new T.Group()
 scene.add(hero);hero.add(rig);rig.add(rod);rod.name=ROD_NAME
 hero.position.set(-3,0,0);rod.position.set(.28,1.233,.03)
 const surface=Array.from({length:3},(_,i)=>{
  const root=new T.Group();root.position.set(3.2+i*1.35,.22*i,-.8+i*.9);scene.add(root)
  const p=vec(.11+i*.027,.74+i*.17,.13);return{root,hp:99,plantImpact223(out){return root.localToWorld(out.copy(p))},getPlantRig223:()=>true}
 })
 const enemy=surface[1],windFX=createSpells(scene,terrain,{compact}),snakeFX=createStaffSnake(scene,terrain,{compact}),iceFX=createHail(scene,{compact,ground:terrain})
 windFX.attach(rig);snakeFX.attach(rig);scene.updateMatrixWorld(true)
 const wind=get(scene,'wind-vortex'),wave=get(scene,'red-sea-parting'),walls=[get(scene,'water-wall--1'),get(scene,'water-wall-1')]
 const ripple=get(scene,'spell-ripple'),particles=get(scene,'spell-particles'),spells=get(scene,'eden-spell-pool190')
 const at=enemy.plantImpact223(vec()),staff=rod.localToWorld(vec(...ROD_TIP)),H=.93,SEA=1.22
 const cast=(k,t,h)=>windFX.renderFrame(k,t,h,surface,enemy,hero,compact?844:760,36)
 const cap=compact?420:812
 assert(wind.geometry.index.count/3<=cap,'shader refit must not add triangles')
 for(const k of [0,1]){
  const end=k?2.26:1.45
  for(let t=0;t<end;t+=speed/120){
   cast(k,t,k?SEA:H);paint++
   assert(particles.geometry.drawRange.count<=(compact?36:56))
   if(k===0&&wind.visible&&t<WIND_RELEASE)assert(wind.getWorldPosition(vec()).distanceTo(staff)<1e-7)
  }
  windFX.clear()
  assert(spells.children.every(o=>!o.visible))
 }
 cast(0,.248,H);cast(0,.56,H);const spin=wind.quaternion.clone(),u=wind.material.uniforms
 assert(u.pressure.value>.60);assert(wind.scale.z>1)
 cast(0,H,H);assert(wind.getWorldPosition(vec()).distanceTo(at)<1e-7);assert(wind.visible)
 assert(wind.quaternion.angleTo(spin)>.25)
 cast(0,H+.065,H);assert(u.burst.value>.4&&u.fade.value<.55)
 cast(0,H+.15,H);assert(!wind.visible)
 windFX.clear()
 cast(1,SEA_PLANT+.001,SEA)
 const foot=rod.localToWorld(vec(...ROD_FOOT));assert(ripple.visible&&!wave.visible)
 assert(Math.hypot(ripple.position.x-foot.x,ripple.position.z-foot.z)<1e-7)
 cast(1,SEA_PLANT+.22,SEA);assert(wave.visible)
 assert(walls.every(w=>w.material.uniforms.impact.value===0))
 cast(1,SEA,SEA);assert(walls.every(w=>w.material.uniforms.impact.value===1&&w.material.uniforms.rise.value>.99))
 assert(SEA_PLANT+SEA_WALL_FRONT_END<SEA)
 cast(1,SEA+.74,SEA);assert(walls[0].material.uniforms.recede.value>.65)
 windFX.clear()
 const snake=get(scene,'staff-snake191'),head=get(scene,'snake-head'),jaw=get(scene,'snake-jaw'),flash=get(scene,'snake-contact'),tube=get(scene,'snake-spine')
 hero.position.set(-2,0,0);rod.position.set(0,.055,0);rod.rotation.x=Math.PI/2;scene.updateMatrixWorld(true)
 const a0=targetPos()
 function targetPos(){return enemy.plantImpact223(vec())}
 snakeFX.frame(SNAKE_FLOOR+.02,enemy);assert(!snake.visible&&rod.visible&&flash.visible)
 snakeFX.frame(SNAKE_SWAP+.08,enemy);assert(snake.visible&&!rod.visible)
 snakeFX.frame(1.47,enemy);assert(jaw.rotation.x>.45&&head.visible)
 for(let t=1.475;t<SNAKE_BITE;t+=speed/120)snakeFX.frame(t,enemy)
 snakeFX.frame(SNAKE_BITE,enemy);scene.updateMatrixWorld(true)
 assert(flash.visible&&snakeFX.impactPoint().distanceTo(a0)<1e-7&&head.localToWorld(vec(0,.018,.37)).distanceTo(a0)<1e-6);snakePins++
 snakeFX.frame(1.81,enemy)
 for(let i=0;i<tube.geometry.attributes.position.count;i++)assert(Number.isFinite(tube.geometry.attributes.position.getY(i)))
 snakeFX.frame(SNAKE_REFORM+.001,enemy);assert(!snake.visible&&rod.visible&&!flash.visible)
 snakeFX.clear()
 const ic=get(scene,'Fire and hail'),core=get(scene,'hail-core225'),tip=get(scene,'hail-primary-tip225'),marker=get(scene,'hail-primary-target225')
 const sh=ic.children.find(x=>x.isInstancedMesh)
 iceFX.frame(-.09,enemy,surface)
 assert(ic.visible&&core.visible)
 for(let i=-8;i<0;i+=speed)iceFX.frame(i/120,enemy,surface)
 iceFX.frame(0,enemy,surface);scene.updateMatrixWorld(true)
 const iice=core.children[0].geometry.attributes.position,lead=tip.getWorldPosition(vec())
 let min=Infinity
 for(let i=0;i<iice.count;i++)min=Math.min(min,core.localToWorld(vec().fromBufferAttribute(iice,i).applyMatrix4(zero)).distanceTo(lead))
 assert(min<1e-6&&lead.distanceTo(a0)<1e-7&&marker.getWorldPosition(vec()).distanceTo(a0)<1e-7)
 for(const t of [0,.023,.046]){
  iceFX.frame(t,enemy,surface)
  for(let i=0;i<surface.length;i++){
   sh.getMatrixAt(i,m)
   const p=ic.localToWorld(down.clone().applyMatrix4(m))
   assert(p.distanceTo(surface[i].plantImpact223(vec()))<1e-6,'visible octahedron point must touch roster surface during contact')
   hailPins++
  }
 }
 iceFX.frame(.70,enemy,surface);assert(!ic.visible)
}
console.log('PASS v225 Moses contact/cleanup/1× and 2×',JSON.stringify({paint,snakePins,hailPins,cap:'420 compact/812 wide vortex triangles'}))
