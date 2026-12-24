// Real team controller, plant/boss GLBs, fixed-step playback and real sound bank.
// The output sink is instrumented, not a physical device/audio latency benchmark.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import * as T from 'three'
import {CUTS227,RATE227} from './cueOffsets227.js'
import {load} from './fixture212.mjs'
import {attach223,parsePlant223} from './fixturePlants223.mjs'
import {TEAM_ALLY_SLOTS215 as A,TEAM_FOE_SLOTS215 as F} from './teamView215.js'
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
const wav=fs.readFileSync('web/eden-cues227.wav'),reverse=new Map()
for(const [id,c] of Object.entries(CUTS227))c.forEach(([o,n],i)=>reverse.set(o,[id,i+1,n]))
let receive=()=>{};class Sink{state='running';currentTime=0;destination={};createGain(){return{gain:{value:1},connect(){},disconnect(){}}}decodeAudioData(b){return Promise.resolve({duration:(b.byteLength-44)/(RATE227*2),numberOfChannels:1,recorded:true})}createBuffer(c,n,r){return{duration:n/r,getChannelData:()=>new Float32Array(n)}}createBufferSource(){return {playbackRate:{value:1},connect(){},disconnect(){},start(...args){receive(this.buffer,args)},stop(){this.onended?.()}}}close(){return Promise.resolve()}}
globalThis.AudioContext=Sink;let fetchCalls=0
const readBlob=globalThis.fetch;globalThis.fetch=async u=>{if(String(u?.url??u).startsWith('blob:'))return readBlob(u);assert.equal(u,'/eden-cues227.wav');fetchCalls++;return{ok:true,arrayBuffer:async()=>wav.buffer.slice(wav.byteOffset,wav.byteOffset+wav.length)}}
const ids=['mosesCast143','samsonRig202','davidRig212','joshuaRig213','aaronRig214'];const report=[]
for(const endBoss of [false,true]){
 const sc=new T.Scene(),models=await Promise.all(ids.map(n=>load(n+'.glb'))),allies=A.map(([x,z])=>{const root=new T.Group();root.position.set(x,hill(x,z),z);sc.add(root);return{root}}),cache215=createPlantCache215(),foes=F.map(([x,z],i)=>{const f=monster(sc,i>=3,{ground:hill,compact:true,cache215,roster218:true});f.root.position.set(x,hill(x,z),z);return f})
 const pack=await attach223(foes),boss=endBoss?installBossModel224(foes,createSerpentPack224(await parsePlant223('serpentBoss224.glb'),{ground:hill}),hill):null;foes[1].setBossAllies224?.(allies)
 let g,p,records=[],h=null
 const fx=createImpactScene225(sc,{hill,compact:true,getGame:()=>g}), encounter=endBoss?encounterBoss224:encounter218
 g=createTeamBattle215({scene:sc,allies,foes,models,hill,compact:true,encounter,joshua220:JOSHUA_STAGE221,onEvent:(e,s)=>{if(e.type==='hit')h=s.clock;fx.event(e)}});p=createPlayback216(g);g.playback216=p
 const s=g.state
 fx.frame(s.clock);fx.initSound();await g.samson.sound.stageRecorded227();await new Promise(r=>setTimeout(r,0))
 const tick=()=>{p.advance(1/60,844,36);fx.frame(s.clock)}
 receive=(buff,args)=>{records.push({name:buff.recorded?reverse.get(Math.round(args[1]*RATE227))[0]:'synth',speed:buff.recorded?reverse.get(Math.round(args[1]*RATE227))[1]:null,t:s.clock})}
 for(const speed of [1,2])for(const [actor,a,b,first,second] of [[0,'seaLift','seaCrest',.59,1.22],[1,'pillarSkin','pillarGround',2.04,2.155],[2,'elaRelease','elaHit',.85,1.23]]){
  p.retry();fx.clear();p.setSpeed(speed)
  if(endBoss)for(let w=1;w<3;w++){foes.forEach((f,i)=>f.hp=i===0?1:0);s.active=0;s.acted.fill(false);allies[0].cooldown.fill(0);p.manualSelect(0);assert(p.manualCast(0));for(let n=0;n<500&&s.wave===w;n++)tick();assert.equal(s.wave,w+1)}
  s.active=actor;s.phase='ready';s.acted.fill(false);allies.forEach(u=>u.cooldown.fill(0))
  p.manualSelect(endBoss?1:0);records=[];h=null;assert(p.manualCast(1));const act=s.action
  for(let i=0;i<330&&s.action===act;i++)tick()
  const shots=records.filter(o=>o.name!=='synth');assert.deepEqual(shots.map(o=>o.name),[a,b]);assert(shots.every(o=>o.speed===speed))
  const times=shots.map(o=>o.t-act.t);assert(Math.abs(times[0]-first)<.034);assert(Math.abs(times[1]-second)<.054)
  assert.equal(shots[actor===1?0:1].t,h,'hit exactly on actual damage event')
  const absent=records.filter(o=>o.name==='synth'&&shots.some(q=>Math.abs(o.t-q.t)<.000001));assert.equal(absent.length,0,'no duplicate synthesized contact')
  report.push({stage:endBoss?'1-10':'1-1',actor,speed,times:times.map(t=>+t.toFixed(4)),sameTick:true})
 }
 p.dispose();g.dispose();fx.dispose();boss?.dispose();foes.forEach(f=>f.dispose());pack.dispose()
}
assert.equal(fetchCalls,2);console.log('PASS 12 real 3D stage/state/controller casts, 24 recorded phases, mandatory one direct damage sound and zero doubled synth. Physical audio output not tested.',JSON.stringify(report))

