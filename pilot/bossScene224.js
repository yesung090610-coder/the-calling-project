// This file never synthesizes a serpent. It mounts the one verified, authored
// skin only for the last wave, retaining the ordinary plant for a real retry.
import {createSerpentMist224} from './serpentMist224.js'
export const BOSS_SLOT224=1
// The official six-unit final wave retains its three native melee plant
// containers plus two native ranged containers; the last ranged slot is the
// serpent. The independent pilot still uses its original slot 1.
export const OFFICIAL_BOSS_SLOT236=5
export const BOSS_POS224=Object.freeze([4.6,2.4])
export function installBossModel224(foes,pack,hill,slot=BOSS_SLOT224){
 const f=foes[slot];if(!f||!pack?.group||!pack.mount||!pack.impact||!pack.pose)throw Error('Incomplete serpent rig')
 let active=false,rest=null,oldBodies=[],allies=[],disposed=false,two=false
 const mist=createSerpentMist224(pack)
 const animate=f.animate,clear=f.clearCounter,impact=f.plantImpact223,get=f.getPlantRig223
 f.setBossAllies224=a=>{allies=a}
 f.setBoss224=on=>{on=!!on;if(on===active)return;active=on;two=false;mist.clear();pack.clear();pack.setPhase(false)
  if(on){rest=f.root.position.clone();oldBodies=f.root.children.slice();for(const o of oldBodies)o.removeFromParent();f.root.position.set(BOSS_POS224[0],hill(...BOSS_POS224),BOSS_POS224[1]);pack.mount(f,allies);if(pack.group.parent!==f.root)f.root.add(pack.group);pack.group.visible=true}
  else{pack.group.removeFromParent();pack.group.visible=false;if(rest)f.root.position.copy(rest);for(const o of oldBodies)f.root.add(o);oldBodies=[]}
 }
 f.getPlantRig223=()=>active?pack:get?.()
 f.plantImpact223=(out,kind)=>active?pack.impact(out,kind):impact?.(out,kind)
 f.serpentImpact224=(out,kind,dir)=>active?pack.impact(out,kind,dir):null
 f.animate=(t,hit,p,victim,force,alive)=>{if(!active)return animate(t,hit,p,victim,force,alive)
  const move=f.bossPlan224,ph2=(f.bossPhase224===2||move?.phase===2);if(ph2!==two)pack.setPhase(two=ph2)
  // Canonical Genesis temptation is not an extra venom or bite attack.
  // Reuse the existing non-lunging head motion, without its poison cloud.
  // A canonical interrupted fruit cue does not show a false contact.
  const fruit=move?.official238&&move.id==='fruit',cut=fruit&&move.cut238,poseMove=fruit?{...move,id:'venom'}:move
  pack.pose(t,hit,cut?0:p||0,victim,cut?false:force,alive,poseMove,move?.targets?.map(i=>allies[i]?.root).filter(Boolean)??[])
  mist.frame(p||0,victim,move,force,alive)
 }
 f.clearCounter=()=>{clear();if(active){mist.clear();pack.clear()}}
 return {slot,pack,mist,ready:()=>active,dispose(){if(disposed)return;disposed=true;if(active)f.setBoss224(false);mist.dispose();pack.dispose()}}
}
export async function loadBossModel224(loader,hill){
 try{const [gltf,mod]=await Promise.all([loader.loadAsync('serpentBoss224.glb'),import('./serpentMotion224.js')]);return await mod.createSerpentPack224(gltf,{ground:hill})}
 catch(err){const e=new Error('유혹의 뱀 실모델을 불러오지 못했어요');e.name='BossAsset224';e.cause=err;throw e}
}
