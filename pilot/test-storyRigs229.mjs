import assert from 'node:assert/strict'
import * as T from 'three'
import {load} from './fixture212.mjs'
import {parsePlant223} from './fixturePlants223.mjs'
import {loadPlantPack223} from './plantRig223.js'
import {createStoryCast229,STORY_MODELS229} from './storyCast229.js'
import {validSnapshot229} from './storyProtocol229.js'
import * as canonical from '../web/edenStoryKernel229.js'
const scene=new T.Scene(),models=await Promise.all(STORY_MODELS229.map(x=>load(x))),{pack}=await loadPlantPack223({loadAsync:parsePlant223}),serpent=await parsePlant223('serpentBoss224.glb')
const cast=createStoryCast229(scene,models,pack,serpent),results=[],tracks=new Set();let count=0,n=0,mixed=false,frames=0
for(const stage of (process.env.STORY_STAGE?[+process.env.STORY_STAGE]:[1,2,3,4,5,6,7,8,9,10])){
 const dispatch=canonical.createEdenStoryKernel229(),ask=(type,data={})=>dispatch({id:++n,type,...data});let r=ask('init',{stage}),s=r.state;assert(validSnapshot229(s),'initial '+JSON.stringify(r).slice(0,70))
 let actions=0;const waves=new Set()
 while(s.status==='active'&&actions++<160){cast.apply(s);waves.add(s.wave);assert.equal(cast.foes.filter(f=>f.root.visible).length,s.enemies.filter(e=>e.hp>0).length)
  r=ask('autoStep');assert.equal(r.type,'turn',JSON.stringify(r).slice(0,200));assert(validSnapshot229(r.state),'final');const a=cast.start(r.event);tracks.add(a.v);assert(Number.isFinite(a.dur)&&Number.isFinite(a.contact),a.v)
  for(const t of [0,a.contact*.36,a.contact,a.dur*.90,a.dur+.41,a.dur+.67]){cast.sample(.05,t);scene.updateMatrixWorld(true);const p=cast.anchor('enemy',r.event.target);if(p)assert(p.toArray().every(Number.isFinite),'anchor '+a.v);frames++}
  if(stage===10&&s.wave===3){assert(cast.bossMounted());assert.equal(cast.foes.filter(f=>f.boss224).length,1);assert.equal(cast.foes.filter(f=>!f.boss224).length,5);mixed=true}
  s=r.state;++count
 }cast.apply(s);assert.notEqual(s.status,'active');results.push([stage,s.status,actions,[...waves]])
}
// Additional pose-only coverage for rarely selected skill variants. These
// are authored action fixtures using the real canonical skill catalogue,
// not claimed to be additional playthroughs or damage/parity observations.
const init=canonical.createEdenStoryKernel229()({id:1,type:'init',stage:1}).state,requested=new Set();let variantSamples=0
for(const unit of init.allies){
 for(const [i,ability] of [null,...unit.skills].entries()){
  cast.apply(init)
  const e={actor:unit.slot,skill:i,logical:ability?.logical??'basic',target:1,hits:[{target:1,damage:1,drop:false}],heals:[],counters:[],plague:1}
  if(e.logical==='aaronBudding'){e.hits=[];e.heals=init.allies.map(a=>({slot:a.slot,amount:1}))}
  if(['aaronSupport','joshuaJordan'].includes(e.logical))e.hits=[]
  const a=cast.start(e);requested.add(a.v)
  if(e.logical==='aaronSupport'){
   const whole=cast.allies.filter(u=>u.hp>0)
   assert.deepEqual(a.action.beneficiaries.map(u=>u.id),whole.map(u=>u.id),'Story ward covers the party, not one arbitrarily healed ally')
   cast.sample(.01,a.contact)
   const kit=cast.who[e.actor].presentation228;assert.equal(kit.gold.recipient(),null,'no invented single protected ally')
   assert.deepEqual(kit.light.arrivals().map(u=>u.id),whole.map(u=>u.id))
  }
  for(const t of [0,a.contact*.33,a.contact,a.dur*.85,a.dur+.67]){cast.sample(.06,t);scene.updateMatrixWorld(true);let finite=true;scene.traverse(o=>{if(o.visible&&!o.matrixWorld.elements.every(Number.isFinite))finite=false});assert(finite,'non-finite model pose: '+a.v);variantSamples++}
 }
}
assert.deepEqual([...requested].sort(),['jaw','sweep','gate','blade','jordan','jericho','wind','snake','sea','plague','sling','mark','ela','staff','support','budding'].sort())
cast.dispose();console.log(JSON.stringify({results,count,frames,tracks:[...tracks],mixed,poseOnlyVariants:[...requested],variantSamples}))
