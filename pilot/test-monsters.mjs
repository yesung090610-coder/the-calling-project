import {monster} from './botany.js'
import {ENEMY_CONTACT194,heroTorso194} from './enemyMotion194.js'
import * as T from 'three'
import assert from 'node:assert/strict'
for(const flower of [false,true]){
 const scene=new T.Scene(),hero=new T.Group()
 hero.position.set(-2.65,0,.28)
 const mob=monster(scene,flower,{compact:true})
 mob.root.position.set(2,0,flower?-1.65:1.06)
 const lash=scene.getObjectByName(flower?'thistle-quill194':'bramble-lash194')
 const marker=scene.getObjectByName(flower?'thistle-contact194':'bramble-contact194')
 const position=mob.root.position.clone(),base=mob.root.children.find(o=>o.isMesh)
 let meshes=0,prev=null,alert=0,reach=0
 scene.traverse(o=>{
  if(!o.isMesh)return
  meshes++
  for(const a of Object.values(o.geometry.attributes))assert(a.array.every(Number.isFinite))
  if(o.geometry.index)assert(o.geometry.index.array.every(i=>i<o.geometry.attributes.position.count))
 })
 for(let i=0;i<=100;i++){
  const r=i/100
  mob.animate(1+r,10,r,hero)
  scene.updateMatrixWorld(true)
  assert(mob.root.position.equals(position)&&base.position.length()===0,'planted roots never move')
  assert.equal(lash.visible,flower?i>=22&&i<58.2:i>9.8&&i<77.5)
  if(i===16)alert=mob.body.position.length()
  if(lash.visible){
   const p=marker.getWorldPosition(new T.Vector3())
   if(prev&&i<44)assert(p.distanceTo(prev)<.53,'no teleport during flight')
   prev=p
   if(i===44){
    const goal=heroTorso194(hero,position,new T.Vector3())
    reach=p.distanceTo(goal);assert(reach<.021,'tip reaches the exact torso socket at .44')
   }
  }
 }
 assert(alert>.10&&reach<.021)
 mob.animate(3,10,ENEMY_CONTACT194,hero,true,true);assert(lash.visible)
 mob.animate(3.01,.01,ENEMY_CONTACT194,hero,true,false);assert(!lash.visible)
 mob.clearCounter();assert(!lash.visible)
 mob.animate(4,0,0,hero);assert(mob.body.position.length()>.09)
 mob.animate(6,2,0,hero);assert(mob.body.position.length()<.0001)
 console.log(flower?'thistle':'bramble',meshes,'meshes, finite articulated pose, plant-anchored preparation, exact contact and KO cleanup')
}
