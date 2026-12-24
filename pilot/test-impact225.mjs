import * as T from 'three'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {load} from './fixture212.mjs'
import {attach223,parsePlant223} from './fixturePlants223.mjs'
import {TEAM_ALLY_SLOTS215 as A,TEAM_FOE_SLOTS215 as F,teamCamera215} from './teamView215.js'
import {createTeamBattle215} from './team215.js'
import {createPlayback216} from './playback216.js'
import {encounter218} from './encounter218.js'
import {encounterBoss224} from './encounterBoss224.js'
import {installBossModel224} from './bossScene224.js'
import {createSerpentPack224} from './serpentMotion224.js'
import {monster,createPlantCache215} from './botany.js'
import {JOSHUA_STAGE221} from './joshuaStage221.js'
import {combatFloor207 as hill} from './terrainB217.js'
import {createImpactScene225} from './impactScene225.js'
import {score225,pcmImpact225,SCORE225} from './impactScore225.js'
const dims=[[390,844],[1146,760],[360,780]],ids=['mosesCast143','samsonRig202','davidRig212','joshuaRig213','aaronRig214'];let peak=0,smallest=Infinity,tests=0,sampled=0,meanPeak=0,voices=0
const pcmHashes=new Set()
for(const id of Object.keys(SCORE225))for(const part of ['release','contact']){const key='225:'+id+':'+part,b=pcmImpact225(key),a=Array.from(b),p=Math.max(...a.map(Math.abs)),rms=Math.sqrt(a.reduce((s,v)=>s+v*v,0)/b.length);assert.equal(pcmImpact225(key),b);assert(a.every(Number.isFinite)&&a[0]===0&&p<.9&&p>.008&&rms>.002);assert(Math.abs(a.at(-1))<.001);pcmHashes.add(createHash('sha256').update(Buffer.from(b.buffer)).digest('hex'));meanPeak=Math.max(meanPeak,p)}
assert.equal(pcmHashes.size,34)
for(const [layout,[w,h]] of dims.entries())for(const bossRoute of [false,true]){
 const sc=new T.Scene(),models=await Promise.all(ids.map(n=>load(n+'.glb'))),allies=A.map(([x,z])=>{const root=new T.Group();root.position.set(x,hill(x,z),z);sc.add(root);return{root}}),cache215=createPlantCache215(),foes=F.map(([x,z],i)=>{const f=monster(sc,i>=3,{ground:hill,compact:w<600,cache215,roster218:true});f.root.position.set(x,hill(x,z),z);return f})
 const pack=await attach223(foes),boss=bossRoute?installBossModel224(foes,createSerpentPack224(await parsePlant223('serpentBoss224.glb'),{ground:hill}),hill):null;foes[1].setBossAllies224?.(allies)
 const reduced=layout===2,cam=new T.PerspectiveCamera(36,w/h,.1,90);let g=null,p=null,rec=[],times=[]
 const fx=createImpactScene225(sc,{hill,compact:w<600,reduced,getGame:()=>g}),encounter=bossRoute?encounterBoss224:encounter218
 g=createTeamBattle215({scene:sc,allies,foes,models,hill,compact:w<600,encounter,joshua220:JOSHUA_STAGE221,onEvent:(e,s)=>{if(['damage','heal','protection'].includes(e.type))rec.push([e.type,e.unit]);if(e.type==='hit')times.push(s.clock);fx.event(e)}});p=createPlayback216(g);const s=g.state;const played=[];g.samson.sound.playLocal220=(key)=>{played.push([key,s.clock]);return true}
 const mat=fx.mesh.material,geo=fx.mesh.geometry,nums=[geo.attributes.position,geo.attributes.color]
 const tick=()=>{p.advance(1/60,h,36);teamCamera215(cam,{});const pre=cam.position.clone();const did=fx.cameraKick(cam,s.clock);if(reduced)assert(!did);assert(pre.distanceTo(cam.position)<.035);fx.frame(s.clock,cam);const z=fx.metrics();assert(z.saturated===0);assert.equal(fx.mesh.geometry,geo);assert.equal(fx.mesh.material,mat);assert.equal(nums[0],geo.attributes.position);assert.equal(nums[1],geo.attributes.color);assert.equal(z.vertices%3,0);if(z.vertices>0){assert(fx.mesh.visible);peak=Math.max(peak,z.vertices);smallest=Math.min(smallest,z.vertices);for(let n=0;n<z.vertices;n+=19)assert(Number.isFinite(geo.attributes.position.getX(n)+geo.attributes.position.getY(n)+geo.attributes.position.getZ(n)))}else assert(!fx.mesh.visible);sampled++}
 for(const speed of [1,2])for(const actor of [0,1,2,3,4])for(const k of actor===0?[0,1,2,3]:actor===4?[0,1,2,3]:[0,1,2]){
  p.retry();fx.clear();p.setSpeed(speed)
  if(bossRoute){for(let wave=1;wave<=2;wave++){foes.forEach((f,i)=>f.hp=i===0?1:0);s.active=0;s.acted.fill(false);allies[0].cooldown.fill(0);assert(p.manualSelect(0));assert(p.manualCast(0));for(let t=0;t<400&&s.wave===wave;t++)tick()}assert.equal(s.wave,3)}
  s.active=actor;s.phase='ready';s.acted.fill(false);allies.forEach(a=>a.cooldown.fill(0));allies[1].hp=50;
  if(k===3&&actor===4)allies.slice(0,4).forEach(a=>{a.hp=0;a.root.visible=false})
  if(actor===4&&k===1)assert(p.manualAlly(3));const slot=bossRoute?1:0;if(actor<4||k===3)assert(p.manualSelect(slot));rec=[];times=[];played.length=0
  const kind=actor===4&&k===3?0:k;assert(p.manualCast(kind));const a=s.action,cue=score225(a);assert(cue);assert.equal(fx.metrics().count,0)
  for(let i=0;i<320&&!a.hit;i++)tick();assert(a.hit&&times.length===1)
  const z=fx.metrics(),targets=(actor===4&&!a.finalStand?a.friendlyTargets:cue.id==='sun'?[allies.find((v,i)=>v.hp>0&&i!==3)??allies[3]]:rec.filter(e=>e[0]==='damage').map(e=>e[1]));assert.equal(z.count,new Set(targets).size,JSON.stringify([actor,k,slot,cue.id]));assert.equal(z.units.length,new Set(targets).size);for(const u of new Set(targets))assert(z.units.includes(u),'presentation selected an unrelated model');assert(z.vertices>0);assert.equal(z.hit,times[0]);const after=played.filter(f=>f[0]==='225:'+cue.id+':contact');assert.equal(after.length,['jaw','pillars','gate','jericho'].includes(cue.id)?0:1);if(after.length){assert.equal(after[0][1],times[0]);voices++}
  assert(played.filter(x=>x[0]==='225:'+cue.id+':release').length<=1)
  for(let t=0;t<320&&s.clock<=times[0]+cue.tail+.16;t++)tick();assert.equal(fx.metrics().vertices,0)
  if(cue.id==='gate'||cue.id==='pillars'){const ground=played.filter(x=>x[0]==='225:'+cue.id+':ground');assert.equal(ground.length,1);const delay=ground[0][1]-times[0]-(cue.id==='gate'?.145:.115);assert(delay>=-.000001&&delay<1/30+.001)}
  p.retry();fx.clear();assert(!fx.mesh.visible);tests++
 }
 p.dispose();g.dispose();fx.dispose();boss?.dispose();foes.forEach(f=>f.dispose());pack.dispose();assert.equal(sc.getObjectByName('v225 · localized party contact strokes'),undefined)
}
console.log('PASS v225 live-controller presentation',{tests,sampled,peakVertices:peak,smallestVertices:smallest,distinctPcm:pcmHashes.size,maxPcm:meanPeak,oneContactVoices:voices})
