import assert from 'node:assert/strict'
import fs from 'node:fs'
import {execFileSync} from 'node:child_process'
import * as T from 'three'
import {setTrial,select} from './test-spells190.mjs'
import {ENEMY_CONTACT194} from './enemyMotion194.js'
// Same immutable v193 source blob in the local and private GitHub histories.
const base=execFileSync('git',['cat-file','blob','2638ec59aa543cfecdaac84c3360fc2dc1244763'],{encoding:'utf8'})
const next=fs.readFileSync('pilot/eden.js','utf8')
const angle=(v)=>new T.Vector3().copy(v)
const plan=[[1,null],[2,1],[1,null],[0,1],[0,0],[3,1],[0,0],[0,0],[0,0],[3,1]]
let parity=0,damageBeats=0,fits=0,knockouts=0,viewTests=0,worst=0
for(const [w,h] of [[1146,760],[390,844],[360,780]])for(const pace of [1,2]){
 const a=await setTrial(next,w,h),b=await setTrial(base,w,h),dt=pace/120
 const read=x=>({turn:x.run.snapshot(),venom:x.foes.map(f=>[f.venom,f.venomTurn])})
 const attack=[a.scene.getObjectByName('bramble-lash194'),a.scene.getObjectByName('thistle-quill194')]
 const tips=[a.scene.getObjectByName('bramble-contact194'),a.scene.getObjectByName('thistle-contact194')]
 const venom=a.scene.getObjectByName('venom-particles193')
 for(const [kind,target] of plan){
  if(target!==null){select(a,target);select(b,target)}
  const baseTurn=read(a).turn
  assert(!a.skills[kind].disabled)
  a.skills[kind].onclick();b.skills[kind].onclick()
  let suffered=0
  for(let i=1;i<700;i++){
   const prev=read(a).turn
   a.run.tick(dt);b.run.tick(dt);parity++
   const state=read(a)
   assert.deepEqual(state,read(b),'v194 must preserve every v193 combat value')
   for(let j=0;j<a.foes.length;j++)if(!a.foes[j].hp){
    knockouts+=1
    assert(!attack[j].visible,'KO suppresses that unit only')
   }
   if(state.turn.hero!==prev.hero){
    damageBeats++;suffered++
    const live=a.foes.map((f,i)=>[f,i]).filter(([f])=>f.hp)
    assert.equal(prev.hero-state.turn.hero,live.length*(3+baseTurn.wave))
    assert.equal(suffered,1)
    const torso=a.hero.root.getObjectByName('mixamorigSpine1').getWorldPosition(new T.Vector3())
    for(const [f,j] of live){
     assert(attack[j].visible&&f.counterHit194===a.run.clock())
     assert(f.counter>ENEMY_CONTACT194)
     const from=f.root.getWorldPosition(new T.Vector3());from.y=torso.y
     const axis=angle(torso).sub(from).normalize(),ray=new T.Raycaster(from,axis,0,from.distanceTo(torso)+.09)
     const surface=ray.intersectObject(a.hero.rig,true).find(hit=>hit.object.isSkinnedMesh)
     assert(surface,'torso geometry must have a visible first contact')
     const tip=tips[j].getWorldPosition(new T.Vector3())
     const error=tip.distanceTo(surface.point)
     worst=Math.max(worst,error);assert(error<.105,'strike tip should contact the rendered robe, not empty ground')
     fits++
    }
   }
   if(state.turn.action===null){
    if(state.turn.wave!==baseTurn.wave||state.turn.done){
     assert(attack.every(o=>!o.visible)&&!venom.visible,'wave change/end clear every lingering attack and poison')
    }
    break
   }
   assert(i<699)
  }
 }
 assert(a.run.snapshot().done)
 viewTests++
}
const lag=await setTrial(next,390,844),hitCount=[]
lag.skills[0].onclick()
for(let t=0;t<1.81;t+=.01)lag.run.tick(.01)
const before=lag.run.snapshot().hero
lag.run.tick(.19)
assert(lag.run.snapshot().hero<before)
for(const id of ['bramble-lash194','thistle-quill194'])assert(lag.scene.getObjectByName(id).visible)
hitCount.push(lag.run.snapshot().hero)
lag.run.tick(.15)
assert.equal(lag.run.snapshot().hero,hitCount[0])
console.log('PASS',parity,'paired v193/v194 ticks across',viewTests,'viewport/cadence scenarios, same 3 waves, targets, HP, poison and cooldowns.')
console.log('PASS',damageBeats,'single combined hits;',fits,'exact contact poses against actual skinned torso (worst',worst.toFixed(3),'world units);',knockouts,'KO-hidden frames, no wave/poison carry or late extra hit.')
