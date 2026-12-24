// Actual shipped, weighted cloth, sampled in the poses the battle uses. The
// distance metric is the deformed edge length divided by its relaxed length;
// it is invariant to the rigid character travel, yaw and camera framing.
import assert from 'node:assert/strict'
import * as T from 'three'
import {load} from './fixture212.mjs'
import {createAaronPilot} from './aaron214.js'
import {TEAM_ALLY_SLOTS214 as A,TEAM_FOE_SLOTS214 as F} from './teamView214.js'
import {combatFloor207 as hill} from './terrain207.js'
const sc=new T.Scene(),V=(...a)=>new T.Vector3(...a),unit=([x,z])=>{const root=new T.Group();sc.add(root);root.position.set(x,hill(x,z),z);return {root,hp:100,max:100}},allies=A.map(unit),enemies=F.map((v,i)=>({...unit(v),castHeight:i?1.16:.85})),hero=allies[4],j=createAaronPilot(sc,hero,await load('aaronRig214.glb'),hill,{allies,foes:enemies}),skin=j.rig.getObjectsByProperty('isSkinnedMesh',true)[0],tmp=V()
const verts=Array.from({length:skin.geometry.attributes.position.count},()=>V()),sample=()=>{sc.updateMatrixWorld(true);for(let i=0;i<verts.length;i++)skin.localToWorld(skin.getVertexPosition(i,verts[i]));return verts}
sample();const ids=skin.geometry.index.array,map=new Map(),home=hero.root.position.clone()
for(let i=0;i<ids.length;i+=3)for(let k=0;k<3;k++){const u=ids[i+k],v=ids[i+(k+1)%3],m=(verts[u].y+verts[v].y)/2-home.y,d=verts[u].distanceTo(verts[v]);if(m<.25||m>.98||d<.009)continue;map.set(Math.min(u,v)+'-'+Math.max(u,v),[u,v,d])}
const edges=[...map.values()],results=[]
for(const k of [0,1,2,3,4]){allies.forEach((a,i)=>a.hp=k<3||i===4?100:0);const a=k<3?j.begin(k,allies[0],allies):j.beginFallback(enemies[k-3],enemies);let maxBad=0,peak=0,air=0,slide=0,travelled=0,prior=home.clone(),minSole=9,airborneDistance=0
 for(let t=0;t<=a.dur+.00001;t+=1/60){j.frame(t);sample();let n=0,ratio=1
  for(const [u,v,d] of edges){const r=verts[u].distanceTo(verts[v])/d;if(r>1.5)n++;ratio=Math.max(r,ratio)}
  maxBad=Math.max(maxBad,n);peak=Math.max(peak,ratio);const x=hero.root.position,d=prior.distanceTo(x);prior.copy(x);travelled+=d;let sole=9
  for(const v of verts)if(v.y<1)sole=Math.min(sole,v.y-hill(v.x,v.z));air=Math.max(air,sole);minSole=Math.min(minSole,sole)
  if(sole>.02)airborneDistance+=d;else if(d>.06)slide++
 }
 results.push({action:k,edges:edges.length,maxBad,peak:+peak.toFixed(3),maxSole:+air.toFixed(3),minSole:+minSole.toFixed(3),slide,travelled:+travelled.toFixed(2),airbornePercent:travelled?+(100*airborneDistance/travelled).toFixed(1):0})
 j.finish()}
console.log('Aaron original lower-robe edges, ground and distance',results)
assert(results.slice(0,3).every(r=>r.maxBad===0));assert(results.slice(3).every(r=>r.maxBad<=24&&r.slide<=2&&r.airbornePercent>93&&r.maxSole>.14&&r.minSole>-.01),JSON.stringify(results))
j.dispose()
