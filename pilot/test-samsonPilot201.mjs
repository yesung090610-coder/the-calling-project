import assert from 'node:assert/strict'
import fs from 'node:fs'
import {execFileSync} from 'node:child_process'
import * as T from 'three'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import {createSamsonPilot,SAMSON_DUR,SAMSON_CONTACT} from './samsonPilot201.js'
import {setTrial,select} from './test-spells190.mjs'
import {PILLAR_GRASP,PILLAR_RELEASE,PILLAR_HIT,PILLAR_RADIUS,PILLAR_LENGTH} from './lastStrength203.js'
const old=execFileSync('git',['show','71ca6c27e508411f3353d116738fec9412e111ce:pilot/eden.js'],{encoding:'utf8'}),now=fs.readFileSync('pilot/eden.js','utf8')
const source=fs.readFileSync('web/samsonRig202.glb'),n=source.readUInt32LE(12),doc=JSON.parse(source.subarray(20,20+n))
assert.equal(doc.skins[0].joints.length,52)
assert.equal(doc.meshes.reduce((s,m)=>s+m.primitives.reduce((x,p)=>x+doc.accessors[p.indices].count/3,0),0),23000)
assert.equal(doc.animations.length,4)
assert(doc.nodes.find(x=>x.name==='mixamorig:RightHand').children.some(i=>doc.nodes[i].name==='SamsonJawbone'))
for(const mat of doc.materials){
 for(const key of Object.keys(mat))if(/texture/i.test(key)||key==='extensions')delete mat[key]
 for(const key of Object.keys(mat.pbrMetallicRoughness||{}))if(/texture/i.test(key))delete mat.pbrMetallicRoughness[key]
}
delete doc.images;delete doc.textures
const j=JSON.stringify(doc),data=Buffer.from(j.padEnd(Math.ceil(j.length/4)*4)),header=Buffer.from(source.subarray(0,20));header.writeUInt32LE(source.length-n+data.length,8);header.writeUInt32LE(data.length,12)
const glb=Buffer.concat([header,data,source.subarray(20+n)])
const model=await new GLTFLoader().parseAsync(glb.buffer.slice(glb.byteOffset,glb.byteOffset+glb.length),'')
const scene=new T.Scene(),hero={root:new T.Group()};scene.add(hero.root);hero.root.position.set(-2.65,0,.28);hero.root.add(model.scene)
const p=createSamsonPilot(scene,hero,model,()=>0)
const home=hero.root.position.clone()
let poses=0,maxDelta=0
let pillarFrames=0,minSeparation=Infinity,maxProjected=0
for(const [i,xyz,paired] of [[0,[1.73,0,1.06],true],[1,[3.37,0,-2.25],false],[1,[3.37,0,-2.25],true],[0,[1.73,0,1.06],false]]){
 const enemy={root:new T.Group(),castHeight:i?1.16:.85,hp:20,row:0};enemy.root.position.set(...xyz);scene.add(enemy.root)
 const other={root:new T.Group(),castHeight:i?.85:1.16,hp:paired?20:0,row:0};other.root.position.set(i?1.73:3.37,0,i?1.06:-2.25);scene.add(other.root)
 for(let kind=0;kind<3;kind++){
  p.begin(kind,enemy,[enemy,other]);const a=p.active()
  assert(kind===1?a.end.distanceTo(home)<1e-6:a.end.distanceTo(home)>0)
  for(let f=0;f<=240;f++){const t=SAMSON_DUR[kind]*f/240;p.frame(t);scene.updateMatrixWorld(true);poses++;assert(hero.root.position.toArray().every(Number.isFinite));assert(p.hand.getWorldPosition(new T.Vector3()).toArray().every(Number.isFinite));assert.equal(p.weapon.parent,p.hand)}
  p.frame(SAMSON_CONTACT[kind],true);scene.updateMatrixWorld(true)
  if(kind===0){
   const point=enemy.root.position.clone().add(new T.Vector3(0,enemy.castHeight,0)),v=new T.Vector3();let near=Infinity
   p.weapon.traverse(o=>{if(o.isMesh){const attr=o.geometry.attributes.position;for(let k=0;k<attr.count;k++){v.fromBufferAttribute(attr,k).applyMatrix4(o.matrixWorld);near=Math.min(near,v.distanceTo(point))}}})
   maxDelta=Math.max(maxDelta,near);console.log('jaw contact',i,kind,near.toFixed(3),'root distance',hero.root.position.distanceTo(enemy.root.position).toFixed(3))
   assert(near<.12,'jaw must reach selected target contact zone')
  }
  if(kind===1){
   const fx=p.lastStrength,e=fx.active()
   assert.equal(fx.columns.length,2)
   assert(PILLAR_LENGTH/2.44>1.5 && PILLAR_LENGTH/2.44<1.8)
   if(paired){assert.notEqual(e.targets[0],e.targets[1]);assert(e.targets.includes(enemy)&&e.targets.includes(other))}else assert.equal(e.targets[0],e.targets[1])
   for(const t of [PILLAR_GRASP,.71,.92,1.08,1.27,PILLAR_RELEASE]){
    p.frame(t);scene.updateMatrixWorld(true)
    assert(!p.weapon.visible)
    assert(hero.root.position.distanceTo(home)<1e-6)
    fx.columns.forEach((c,k)=>{
     assert(c.visible)
     const side=e.dir.clone().cross(new T.Vector3(0,1,0)).normalize().multiplyScalar(k?-1:1)
     const surface=c.position.clone().add(side.multiplyScalar(-PILLAR_RADIUS).add(new T.Vector3(0,e.grabs[k],0)).applyQuaternion(c.quaternion))
     assert(surface.distanceTo(fx.getPalm(k))<.003,'column must track real palm')
    })
   }
   for(let t=PILLAR_GRASP;t<=PILLAR_HIT+.00001;t+=.018){
    p.frame(t);scene.updateMatrixWorld(true);pillarFrames++
    const ends=fx.columns.map(c=>[-1,1].map(a=>new T.Vector3(0,a*PILLAR_LENGTH/2,0).applyQuaternion(c.quaternion).add(c.position)))
    let d=Infinity
    for(let a=0;a<=24;a++)for(let b=0;b<=24;b++)d=Math.min(d,ends[0][0].clone().lerp(ends[0][1],a/24).distanceTo(ends[1][0].clone().lerp(ends[1][1],b/24)))
    minSeparation=Math.min(minSeparation,d);assert(d>.79,'pillar shafts/capitals must not cross: '+d+' t '+t+' target '+i+' paired '+paired)
    if(t<=PILLAR_RELEASE)assert(ends.every(e=>e[0].y>=-.015),'columns must rise from ground, not sink')
    for(const [w,h] of [[1146,760],[390,844],[360,780]])for(const a of [0,.43]){
     const cam=new T.PerspectiveCamera(36,w/h,.1,90),q=t/SAMSON_DUR[1],distance=Math.max(10.8,15.4/cam.aspect)*(1+.17*Math.sin(Math.PI*q)),tilt=a?.37:w<h?.245:.154,ang=a+.25*Math.sin(Math.PI*q)
     cam.position.set(Math.sin(ang)*distance,1+distance*tilt,Math.cos(ang)*distance);cam.lookAt(0,w<h?.85:1.72,0);cam.updateMatrixWorld()
     for(const c of fx.columns){const box=new T.Box3().setFromObject(c);for(const x of [box.min.x,box.max.x])for(const y of [box.min.y,box.max.y])for(const z of [box.min.z,box.max.z]){const p=new T.Vector3(x,y,z).project(cam);maxProjected=Math.max(maxProjected,Math.abs(p.x),Math.abs(p.y));assert(Math.abs(p.x)<1.02&&Math.abs(p.y)<1.02,'pillar outside view: '+JSON.stringify(p)+' t '+t+' '+w)}}
    }
   }
   p.frame(PILLAR_RELEASE);const release=fx.columns.map(c=>c.position.clone())
   p.frame(PILLAR_RELEASE+.001);assert(fx.columns.every((c,k)=>c.position.distanceTo(release[k])<.04),'release must be continuous')
   p.frame(PILLAR_HIT,true)
   fx.columns.forEach((c,k)=>{const tip=new T.Vector3(0,PILLAR_LENGTH/2,0).applyQuaternion(c.quaternion).add(c.position);assert(tip.distanceTo(e.lands[k].point)<.003,'pillar leading end must strike actual target')})
   console.log('pillar dual contact',i,'two palm grips, release, distinct impacts',e.lands.map(l=>l.point.toArray()))
  }
  p.finish();assert(hero.root.position.distanceTo(home)<1e-6);assert(p.weapon.visible)
  assert(p.lastStrength.columns.every(c=>!c.visible))
 }
}
console.log('Samson posed frames',poses,'max contact gap',maxDelta.toFixed(3),'pillar frames',pillarFrames,'min separation',minSeparation.toFixed(3),'max projected',maxProjected.toFixed(3))
for(const won of [true,false])for(let i=0;i<=72;i++){p.terminal(won,i/60);scene.updateMatrixWorld(true);assert(p.hand.getWorldPosition(new T.Vector3()).toArray().every(Number.isFinite));assert(hero.root.position.distanceTo(home)<1e-6)}
for(let i=0;i<=72;i++){p.idle(i/60);p.react(i/60);assert(hero.root.position.distanceTo(home)<1e-6)}
// Held keyframes must not accumulate procedural rotations on each render.
const tracked=[];model.scene.traverse(o=>{if(o.isBone)tracked.push(o)})
const cleanRepeated=(label,fn)=>{
 fn();const initial=tracked.map(b=>b.quaternion.clone()),palm=p.hand.getWorldPosition(new T.Vector3())
 for(let j=0;j<60;j++)fn()
 let worst=0
 tracked.forEach((b,i)=>{const a=b.quaternion.clone().normalize(),z=initial[i].clone().normalize();worst=Math.max(worst,a.angleTo(z))})
 const hand=palm.distanceTo(p.hand.getWorldPosition(new T.Vector3()))
 assert(worst<1e-5&&hand<1e-5,label+' procedural drift '+worst+' / '+hand)
}
for(const [label,fn] of [['idle',()=>p.idle(.6)],['hurt',()=>p.react(.18)],['victory',()=>p.terminal(true,.7)],['defeat',()=>p.terminal(false,1.05)]])cleanRepeated(label,fn)
const dummyFoe={root:new T.Group(),castHeight:.85,hp:20,row:0};dummyFoe.root.position.set(1.73,0,1.06)
for(let kind=0;kind<3;kind++){p.begin(kind,dummyFoe,[dummyFoe]);cleanRepeated('action '+kind,()=>p.frame(SAMSON_CONTACT[kind]));p.finish()}
console.log('PASS all 52 bones, repeat x60: idle/hurt/victory/defeat and all three skills')
let ticks=0
for(const [w,h] of [[1146,760],[390,844],[360,780]]){
 const a=await setTrial(old,w,h),b=await setTrial(now,w,h)
 for(let turn=0;turn<40&&!a.run.snapshot().done;turn++){
  const aa=a.run.snapshot(),target=aa.enemy[0]>0?0:1
  select(a,target);select(b,target)
  const kind=turn%4===1&&!aa.cooldown[1]?1:turn%4===2&&!aa.cooldown[2]?2:turn%4===3&&!aa.cooldown[3]?3:0
  a.run.cast(kind);b.run.cast(kind)
  for(let n=0;n<550&&a.run.snapshot().action!==null;n++){a.run.tick(1/120);b.run.tick(1/120);assert.deepEqual(a.run.snapshot(),b.run.snapshot());ticks++}
 }
 assert(a.run.snapshot().done)
}
console.log('PASS exact v200 Moses parity',ticks,'ticks')

import {ENEMY_CONTACT194} from './enemyMotion194.js'
import {createVenomFx} from './venom193.js'
import {createHail,HAIL_TOTAL_DAMAGE} from './hail192.js'
import {createSpells,SEA_PLANT} from './spells190.js'
import {createStaffSnake,SNAKE_BITE,SNAKE_END,SNAKE_DAMAGE,VENOM_DAMAGE,VENOM_TURNS} from './staffSnake191.js'
import {monster} from './botany.js'
import {SAMSON_DAMAGE} from './samsonPilot201.js'
async function samsonTrial(w,h){
 const model=await new GLTFLoader().parseAsync(glb.buffer.slice(glb.byteOffset,glb.byteOffset+glb.length),'')
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(36,w/h,.1,90),canvas={height:h,setPointerCapture(){}}
 const elements=new Map(),$=id=>{if(!elements.has(id))elements.set(id,{});return elements.get(id)}
 const bar=()=>({span:{},em:{style:{}},b:{animate(){},classList:{toggle(){}}},'.venom':{},classList:{toggle(){}},querySelector(k){return this[k]}})
 const hero={root:new T.Group(),hp:100,max:100,name:'삼손',rig:model.scene,bar:bar()}
 scene.add(hero.root);hero.root.add(hero.rig);hero.root.position.set(-2.65,0,.28)
 const foes=[monster(scene,false,{compact:w<640}),monster(scene,true,{compact:w<640})],units=[hero,...foes]
 foes.forEach((f,i)=>{f.castHeight=i?1.16:.85;f.bar=bar()});foes[0].root.position.set(1.73,0,1.06);foes[1].root.position.set(3.37,0,w<h?-2.25:-1.65)
 const distance=Math.max(10.8,15.4/camera.aspect);camera.position.set(0,1+distance*(w<h?.245:.154),distance);camera.lookAt(0,w<h?.85:1.72,0);camera.updateMatrixWorld()
 const skills=Array.from({length:4},()=>({label:{},querySelector(){return this.label}})),hill=()=>0,vec=(...a)=>new T.Vector3(...a)
 const deps={ENEMY_CONTACT194,createVenomFx,createHail,HAIL_TOTAL_DAMAGE,T,scene,camera,canvas,skills,hero,foes,units,$,createSpells,SEA_PLANT,createStaffSnake,SNAKE_BITE,SNAKE_END,SNAKE_DAMAGE,VENOM_DAMAGE,VENOM_TURNS,hill,innerWidth:w,innerHeight:h,pi:Math.PI,location:{search:'?hero=samson'},createSamsonPilot,SAMSON_DUR,SAMSON_CONTACT,SAMSON_DAMAGE,model}
 const body=now.slice(now.indexOf('let baseY,'),now.indexOf('function resize()'))
 const run=new Function(...Object.keys(deps),body+`
  samsonCombat=createSamsonPilot(scene,hero,model,hill);baseY=hero.rig.scale.y;mixer={update(){}};
  spawn();scene.updateMatrixWorld(true);
  return {cast,setTarget(i){target=i;refresh()},weaken(){hero.hp=1},snapshot(){return {turn,wave,done,action:action?.kind??null,enemy:foes.map(f=>f.hp),hero:hero.hp,cooldown:[...cooldown],venom:foes.map(f=>f.venom),root:hero.root.position.toArray()}},tick(delta){clock+=delta;if(!done)updateFight();scene.updateMatrixWorld(true)}}
 `)(...Object.values(deps))
 return {run,skills}
}
for(const [w,h] of [[1146,760],[390,844],[360,780]]){
 const {run,skills}=await samsonTrial(w,h)
 assert.equal(skills[3].hidden,true);assert.equal(skills[1].label.textContent,'마지막 힘')
 let used=new Set(),hitEvents=0
 for(let turn=0;turn<40&&!run.snapshot().done;turn++){
  const before=run.snapshot(),target=before.enemy[0]>0?0:1
  run.setTarget(target);const kind=turn%3===1&&!before.cooldown[1]?1:turn%3===2&&!before.cooldown[2]?2:0
  run.cast(kind);used.add(kind);let damageTicks=0
  for(let step=0;step<490&&run.snapshot().action!==null&&!run.snapshot().done;step++){
   const old=run.snapshot();run.tick(1/120);const s=run.snapshot()
   if(s.wave===old.wave&&s.enemy.some((x,i)=>x<old.enemy[i])){
    damageTicks++;hitEvents++
    const expected=before.enemy.map((hp,i)=>Math.max(0,hp-((i===target||kind===1)?SAMSON_DAMAGE[kind]:0)))
    assert.deepEqual(s.enemy,expected)
   }
   assert(s.venom.every(v=>v===0))
  }
  assert.equal(damageTicks,1)
  const after=run.snapshot();assert(Math.abs(after.root[0]+2.65)<.001&&Math.abs(after.root[2]-.28)<.001)
 }
 assert(run.snapshot().done&&run.snapshot().wave===3)
 assert.equal(used.size,3)
 console.log('PASS Samson full 3-wave combat',w,h,hitEvents,'single damage commits')
}

// Stress invalid input, cooldown, defeat, and coarse frame steps (190ms cap).
for(const dt of [1/120,1/30,.19]){
 const {run}=await samsonTrial(360,780);let loops=0
 for(let j=0;j<50&&!run.snapshot().done;j++){
  const before=run.snapshot(),i=before.enemy[1]>0?1:0;run.setTarget(i)
  for(const bad of [-1,4,3,NaN,1.5])run.cast(bad);assert.equal(run.snapshot().action,null)
  if(before.cooldown[1]){run.cast(1);assert.equal(run.snapshot().action,null)}
  if(before.cooldown[2]){run.cast(2);assert.equal(run.snapshot().action,null)}
  const kind=before.cooldown[1]?0:1;run.cast(kind);let hits=0
  for(let step=0;step<700&&run.snapshot().action!==null&&!run.snapshot().done;step++){
   const old=run.snapshot();run.cast(0);run.cast(1);run.cast(2);run.tick(dt);const next=run.snapshot();loops++
   if(next.wave===old.wave&&next.enemy.some((hp,k)=>hp<old.enemy[k])){hits++;assert.deepEqual(next.enemy,before.enemy.map((hp,k)=>Math.max(0,hp-(kind===1||k===i?SAMSON_DAMAGE[kind]:0))))}
  }
  assert.equal(hits,1);if(run.snapshot().done)break
 }
 assert(run.snapshot().done);const final=run.snapshot();run.cast(0);run.tick(.19);assert.deepEqual(run.snapshot(),final)
 const d=await samsonTrial(360,780);d.run.weaken();d.run.cast(0)
 for(let j=0;j<600&&!d.run.snapshot().done;j++)d.run.tick(dt)
 assert(d.run.snapshot().done&&d.run.snapshot().hero===0);assert.equal(d.run.snapshot().action,null);const fin=d.run.snapshot();d.run.cast(1);d.run.tick(.19);assert.deepEqual(d.run.snapshot(),fin)
 console.log('PASS stress/defeat/cooldown/invalid input',dt,loops)
}
import {SAMSON_CUES,synthCue,createSamsonAudio} from './samsonAudio205.js'
for(const name of Object.keys(SAMSON_CUES)){
 const a=synthCue(name);let peak=0,energy=0
 for(const v of a){assert(Number.isFinite(v));peak=Math.max(peak,Math.abs(v));energy+=v*v}
 assert(peak>.015&&peak<.86&&energy>0);assert.equal(a[0],0);assert(Math.abs(a.at(-1))<.001)
}
let plays=0,stops=0,closes=0
globalThis.AudioContext=class {
 state='running';sampleRate=24000;destination={}
 createGain(){return {gain:{value:1},connect(){}}}
 createBuffer(c,n){return {getChannelData(){return new Float32Array(n)}}}
 createBufferSource(){return {connect(){},disconnect(){},start(){plays++},stop(){stops++;this.onended?.()}}}
 close(){closes++;return Promise.resolve()}
}
const bank=createSamsonAudio();assert.equal(bank.play('jaw'),false);bank.unlock();assert(bank.play('jaw'));assert(bank.play('pillar'));bank.setMuted(true);assert.equal(bank.play('gate'),false);assert.equal(stops,2);bank.setMuted(false);assert(bank.play('gate'));bank.close();assert.equal(bank.play('jaw'),false);assert.equal(plays,3);assert.equal(closes,1);delete globalThis.AudioContext
console.log('PASS 10 synthesized cues, gesture gate, mute and cleanup')

let contexts=0,asyncPlays=0,resumeNow=null
globalThis.AudioContext=class {
 state='suspended';sampleRate=48000;destination={}
 constructor(){contexts++}
 createGain(){return {gain:{value:1},connect(){}}}
 createBuffer(c,n,hz){assert.equal(hz,24000);return {getChannelData(){return new Float32Array(n)}}}
 createBufferSource(){return {connect(){},disconnect(){},start(){asyncPlays++},stop(){this.onended?.()}}}
 resume(){return new Promise(r=>{resumeNow=()=>{this.state='running';r()}})}
 close(){this.state='closed';return Promise.resolve()}
}
for(const scenario of ['live','mute','exit']){
 const sound=createSamsonAudio(),before=contexts;await sound.prepare();assert.equal(contexts,before)
 const count=asyncPlays;sound.gestureCue('ready');assert.equal(asyncPlays,count)
 if(scenario==='mute')sound.setMuted(true);if(scenario==='exit')sound.close()
 resumeNow();await new Promise(r=>setTimeout(r,0))
 assert.equal(asyncPlays,count+(scenario==='live'?1:0));if(scenario!=='exit')sound.close()
}
delete globalThis.AudioContext
console.log('PASS prewarm without device; async first gesture, mute+exit cancellation')
