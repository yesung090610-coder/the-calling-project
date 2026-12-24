// Real solo GLBs and live team controller: timing, state isolation, rounds and clean retry.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import * as T from 'three'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import {createTeamBattle210} from './team210.js'
import {TEAM_ALLY_SLOTS210 as A,TEAM_FOE_SLOTS210 as F} from './teamView210.js'
import {combatFloor207 as hill} from './terrain207.js'
import {monster} from './botany.js'
async function load(file){
 const f=fs.readFileSync('web/'+file),n=f.readUInt32LE(12),j=JSON.parse(f.subarray(20,20+n))
 for(const m of j.materials){for(const k of Object.keys(m))if(/texture/i.test(k)||k==='extensions')delete m[k];for(const k of Object.keys(m.pbrMetallicRoughness||{}))if(/texture/i.test(k))delete m.pbrMetallicRoughness[k]}
 delete j.images;delete j.textures;const s=JSON.stringify(j),data=Buffer.from(s.padEnd(4*Math.ceil(s.length/4))),h=Buffer.from(f.subarray(0,20));h.writeUInt32LE(f.length-n+data.length,8);h.writeUInt32LE(data.length,12);const b=Buffer.concat([h,data,f.subarray(20+n)])
 return new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
}
const scene=new T.Scene(),allies=A.map(([x,z])=>{const root=new T.Group();root.position.set(x,0,z);scene.add(root);return {root}}),foes=F.map(([x,z],i)=>{const f=monster(scene,i===1,{ground:hill,compact:true});f.root.position.set(x,0,z);return f})
const models=await Promise.all(['mosesCast143.glb','samsonRig202.glb'].map(load)),events=[]
const g=createTeamBattle210({scene,allies,foes,models,hill,compact:true,onEvent:e=>events.push(e)}),st=g.state
const tick=(dt=.025)=>{g.update(dt,844,36);scene.updateMatrixWorld(true)}
function until(p,dt=.025){for(let i=0;i<1000;i++){if(p())return;tick(dt)}assert.fail('timeout '+st.phase)}
const idle=()=>until(()=>['ready','won','lost'].includes(st.phase))
function play(kind,tgt=0){assert(g.select(tgt));assert(g.cast(kind));assert(!g.cast(kind));assert(!g.select(1-tgt));idle()}
function ample(){foes.forEach(f=>f.hp=f.max=500)}
function clean(){assert(!g.samson.gazaGate.group.visible&&!g.samson.gazaGate.fragments.visible&&g.samson.lastStrength.columns.every(c=>!c.visible));assert(!scene.getObjectByName('staff-snake191').visible);assert(!scene.getObjectByName('wind-vortex').visible);assert(!scene.getObjectByName('Fire and hail').visible)}
assert.equal(allies[0].root.children.includes(models[0].scene),true);assert.equal(allies[1].root.children.includes(models[1].scene),true)
assert.notEqual(allies[0].rig,allies[1].rig);assert.notEqual(allies[0].cooldown,allies[1].cooldown);assert.deepEqual(foes.map(f=>f.hp),[38,48])
// Isolated owner-based cooldowns and living character order.
ample();assert.equal(st.active,0);play(2);assert.equal(st.active,1);assert.deepEqual(allies[0].cooldown,[0,0,2,0]);assert.deepEqual(allies[1].cooldown,[0,0,0]);play(2)
assert.equal(st.round,2);assert.equal(st.active,0);assert.deepEqual(allies.map(a=>a.hp),[96,96]);assert.equal(allies[0].cooldown[2],2);assert.equal(allies[1].cooldown[2],2);assert(!g.cast(2))
play(0);assert.equal(allies[0].cooldown[2],1);assert.equal(allies[1].cooldown[2],2);assert(!g.cast(2));play(0)
assert.equal(st.round,3)
// One KO: skip their turn, target the remaining real root on every enemy attack.
for(const fallen of [0,1]){
 g.reset();ample();allies[fallen].hp=4;assert(g.cast(0));idle();assert(g.cast(0));idle()
 assert.equal(allies[fallen].hp,0);assert.equal(st.active,1-fallen);const before=allies[1-fallen].hp
 assert(g.cast(0));until(()=>st.phase==='counter');assert.deepEqual(st.counter.targets,[1-fallen,1-fallen]);idle();assert.equal(allies[1-fallen].hp,before-8)
}
// A new wave cannot receive a queued hit or retaliate for dead enemies.
g.reset();foes[0].hp=1;foes[1].hp=0;assert(g.cast(0));idle();assert.equal(st.wave,2);assert.equal(st.active,1);assert.equal(st.round,1);assert.deepEqual(foes.map(f=>f.hp),[50,60])
foes[0].hp=1;foes[1].hp=0;assert(g.cast(0));idle();assert.equal(st.wave,3);assert.equal(st.active,0);assert.equal(st.round,2);assert.deepEqual(allies.map(a=>a.hp),[100,100]);assert.deepEqual(foes.map(f=>f.hp),[62,72])
// Both KO: terminal locks input; full retry revives both and clears every effect.
g.reset();ample();allies.forEach(a=>a.hp=4);play(3);play(1)
assert.equal(st.phase,'lost');assert(!g.cast(0));assert(!g.select(0));clean()
g.reset();assert.equal(st.phase,'ready');assert.equal(st.round,1);assert.equal(st.wave,1);assert.deepEqual(allies.map(a=>a.hp),[100,100]);assert(allies.every(a=>a.cooldown.every(c=>!c)));assert(foes.every(f=>!f.venom));clean()
// Leave/retry mid-animation: pooled geometry cannot leak into a new encounter.
for(const [actor,kind,t] of [[0,0,.53],[0,1,.95],[0,2,1.70],[0,3,1.35],[1,0,.8],[1,1,2.2],[1,2,1.9]]){
 g.reset();ample();if(actor)play(0);assert(g.cast(kind));until(()=>st.clock-st.action.t>=t);g.reset();clean();assert.equal(st.active,0);assert.equal(st.wave,1)
}
// Real full three waves at mobile-like irregular dt, not injected kills.
g.reset();let casts=0;while(st.phase!=='won'&&casts<45){assert.equal(st.phase,'ready');const id=st.active,c=allies[id].cooldown,kind=!c[1]?1:!c[2]?2:0
 assert(g.select(foes[1].hp?1:0));assert(g.cast(kind));until(()=>['ready','won','lost'].includes(st.phase),casts%3===0?.19:1/60);casts++}
assert.equal(st.phase,'won');assert.equal(st.wave,3);assert(!g.cast(0));clean()
let nodes=0;scene.traverse(()=>nodes++);g.reset();let n=0;scene.traverse(()=>n++);assert.equal(n,nodes)
g.dispose();assert(!g.cast(0));assert(!g.reset());console.log('PASS v210 core: actual two GLBs, seven mid-skill resets, independent cooldowns, rounds, both KO/one KO/each as survivor, no fresh-wave retaliations, 3-wave victory in',casts,'commands; no persistent effects.')
