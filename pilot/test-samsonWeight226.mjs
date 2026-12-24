// True v226 combat rig inputs: material, continuity, visible carry, prop schedule,
// output pool, audio, and clean-up. Physical target-vs-skin is separately covered
// by test-plantSamson223 and test-bossContacts224 (not by this rendering test).
import * as T from 'three'
import assert from 'node:assert/strict'
import {load} from './fixture212.mjs'
import {craftMap226,shaft226} from './samsonCraft226.js'
import {createTeamBattle215} from './team215.js'
import {TEAM_ALLY_SLOTS215 as A,TEAM_FOE_SLOTS215 as F,teamCamera215} from './teamView215.js'
import {combatFloor207 as hill} from './terrainB217.js'
import {monster} from './botany.js'
import {synthCue} from './samsonAudio205.js'
import {SAMSON_CONTACT,SAMSON_DUR,SAMSON_DAMAGE} from './samsonPilot201.js'
const tex=craftMap226('cedar'),stone=craftMap226('limestone');assert.equal(craftMap226('cedar'),tex);assert.notDeepEqual(tex.image.data,stone.image.data);assert.equal(tex.image.width*tex.image.height*4,98304)
const shaft=shaft226(.32,3.92);assert(shaft.index.count/3<=3200);shaft.computeBoundingBox();assert(Math.max(Math.abs(shaft.boundingBox.max.x),Math.abs(shaft.boundingBox.min.x))<.415)
const V=(...a)=>new T.Vector3(...a),sc=new T.Scene(),opts={ground:hill,roster218:true,compact:true},allies=A.map(([x,z])=>{const root=new T.Group();root.position.set(x,hill(x,z),z);sc.add(root);return {root}}),foes=F.map(([x,z],i)=>{const f=monster(sc,i>=3,opts);f.root.position.set(x,hill(x,z),z);return f}),models=await Promise.all(['mosesCast143','samsonRig202','davidRig212','joshuaRig213','aaronRig214'].map(n=>load(n+'.glb'))),g=createTeamBattle215({scene:sc,allies,foes,models,compact:true,hill}),a=g.samson,m=a.accents226,eq=(x,y,t)=>assert(Math.abs(x-y)<t,x+' vs '+y)
assert.deepEqual(SAMSON_CONTACT,[.8,2.04,1.53]);assert.deepEqual(SAMSON_DAMAGE,[14,20,30])
const widths={},samples=[],geometry=m.mesh.geometry,pos=geometry.attributes.position,col=geometry.attributes.color
let peak=0,checks=0,blocked=0,grip=0,groundObserved=0
for(const speed of [1,2])for(const id of [0,1,2,3,4,5])for(let k=0;k<3;k++){
 const u=a.begin(k,foes[id],foes),dt=speed/60;for(let f=0;f<=Math.ceil(SAMSON_DUR[k]/dt);f++){
 const t=Math.min(SAMSON_DUR[k],f*dt);a.frame(t);sc.updateMatrixWorld(true);const q=m.metrics();assert(Number.isFinite(q.vertices)&&q.vertices>=0&&q.vertices<=q.budget);assert.equal(q.vertices%3,0);peak=Math.max(q.vertices,peak);checks++;if(t< u.contact-.0000001)assert(!q.matched&&!q.groundCount);if(k===0&&t>=.8)assert(q.matched)
 if(k===1&&t<2.155||k===2&&t<1.675)assert.equal(q.groundCount,0);if(q.groundCount)groundObserved++
 if(k===2&&t>=.32&&t<=1.12){const gate=a.gazaGate;for(let i=0;i<2;i++)grip=Math.max(grip,gate.group.localToWorld(gate.anchors[i].clone()).distanceTo(gate.palm(i)))
 for(const [w,h] of [[390,844],[1146,760]]){const c=new T.PerspectiveCamera(36,w/h,.1,90);teamCamera215(c,{kind:2,samson:true,t,dur:2.34,zoom:gate.zoom(w<h,t/2.34)});const mid=gate.group.localToWorld(V(0,1.80,0));
 if(id===0&&Math.abs(t-.65)<.014){const l=gate.group.localToWorld(V(-1.26,1.80,0)).project(c),r=gate.group.localToWorld(V(1.26,1.80,0)).project(c);widths[w]=w/2*Math.abs(r.x-l.x)}
 for(const name of ['mixamorigHead','mixamorigSpine2']){const v=a.rig.getObjectByName(name).getWorldPosition(V()),d=v.sub(c.position),ray=new T.Raycaster(c.position,d.clone().normalize(),.001,d.length()-.07);if(ray.intersectObject(gate.group,true).some(r=>r.object.isMesh))blocked++}
 }}
 if(k===0&&id===0&&t>=.7&&t<=.91)samples.push(q.vertices)
 }a.finish();assert(!m.mesh.visible);assert.equal(geometry.drawRange.count,0);assert.equal(m.mesh.geometry,geometry);assert.equal(pos,geometry.attributes.position);assert.equal(col,geometry.attributes.color)}
assert(blocked===0);assert(grip<.001);assert(widths[390]>46&&widths[1146]>90);assert(groundObserved>90&&peak>100&&peak<2304);assert(samples.some(x=>x>=12))
const sounds=['jaw','pillar','gate'].map(n=>synthCue(n));for(const a of sounds){let peak=0,energy=0;for(const z of a){assert(Number.isFinite(z));peak=Math.max(peak,Math.abs(z));energy+=z*z}assert(peak>.15&&peak<.9&&energy>1)}assert.equal(new Set(sounds.map(a=>a.length)).size,3)
g.dispose();assert.equal(m.mesh.parent,null);console.log('PASS v226 actual Samson regression',JSON.stringify({checks,peak,groundObserved,grip,blocked,gateSpanPixels:widths,actualShaftTriangles:shaft.index.count/3,pcmSamples:sounds.map(a=>a.length)}))
