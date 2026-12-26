import assert from 'node:assert/strict'
import * as T from 'three'
import {clone} from 'three/examples/jsm/utils/SkeletonUtils.js'
import {load} from './fixture212.mjs'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import {combatFloor207 as hill} from './terrainB217.js'
const base=resolve(process.env.BASELINE239||'../v238-release')
const {createSamsonPilot:original}=await import(pathToFileURL(resolve(base,'pilot/samsonPilot201.js')).href)
const {createSamsonPilot:current}=await import('./samsonPilot201.js')
const model=await load('samsonRig202.glb')
function rig(create){const scene=new T.Scene(),hero={root:new T.Group()};hero.root.position.set(-2.78,hill(-2.78,-1.84),-1.84);scene.add(hero.root)
 const m={...model,scene:clone(model.scene)};hero.root.add(m.scene);const ctl=create(scene,hero,m,hill,{allies:[hero],route237:true})
 return {ctl,scene,hero}}
const a=rig(original),b=rig(current),pair=[a,b],pose=o=>{const v=[];o.hero.root.traverse(x=>{v.push([x.name,x.visible,...x.position.toArray(),...x.quaternion.toArray(),...x.scale.toArray(),...x.matrixWorld.elements]);if(x.isSkinnedMesh){x.skeleton.update();v.push(...x.skeleton.boneMatrices)}});return v}
let frames=0
const check=(action,t)=>{for(const o of pair)action(o.ctl,t);assert.deepEqual(pose(a),pose(b),'authored pose differed '+t);frames++}
for(let i=0;i<240;i++)check((c,t)=>c.idle(t),i/60)
for(let i=0;i<33;i++){check((c,t)=>c.idle(t),i/60);check((c,t)=>c.react(t),i/60)}
for(const won of [true,false]){for(const o of pair)o.ctl.finish();for(let i=0;i<90;i++)check((c,t)=>c.terminal(won,t),i/60)}
function measure(o,kind,n){const c=o.ctl,fn=kind==='idle'?i=>c.idle(i/60):kind==='react'?i=>{c.idle(i/60);c.react((i%30)/60)}:i=>c.terminal(i%2===0,(i%60)/60);for(let i=0;i<300;i++)fn(i)
 const cpu=process.threadCpuUsage(),t=performance.now();for(let i=0;i<n;i++)fn(i);return {wall:performance.now()-t,cpu:(()=>{const d=process.threadCpuUsage(cpu);return (d.user+d.system)/1000})()}}
const times=[]
for(const kind of ['idle','react','terminal'])for(let k=0;k<3;k++){const results={kind};for(const key of k%2?['new','old']:['old','new'])results[key]=measure(key==='old'?a:b,kind,1800);times.push(results)}
console.log(JSON.stringify({frames,exact:true,times}))
for(const o of pair)o.ctl.sound.close()
