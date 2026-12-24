// v215: every moving prop triangle against actual posed, solid ally and plant surfaces.
// Enemy thrusts into the rear are legal only after the whole front is defeated.
// Reports time intervals in seconds for unrelated contacts; excludes invisible rubble,
// particles, dead units and intended row targets. WIDE=1 BODY=1 FPS=60 KIND=... SLOT=... for diagnosis.
import * as T from 'three'
import assert from 'node:assert/strict'
import {load} from './fixture212.mjs'
import {attach223} from './fixturePlants223.mjs'
import {createTeamBattle215} from './team215.js'
import {TEAM_ALLY_SLOTS215 as A,TEAM_FOE_SLOTS215 as F} from './teamView215.js'
import {combatFloor207 as hill} from './terrainB217.js'
import {encounter218} from './encounter218.js'
import {monster} from './botany.js'
import {PILLAR_LENGTH} from './lastStrength203.js'
const wave=Number(process.env.WAVE218||1)
const V=(...a)=>new T.Vector3(...a),sc=new T.Scene(),opts={ground:hill,compact:!process.env.WIDE,roster218:true},allies=A.map(([x,z])=>{const root=new T.Group();sc.add(root);root.position.set(x,hill(x,z),z);return{root}}),foes=F.map(([x,z],i)=>{const o=monster(sc,i>=3,opts);o.root.position.set(x,hill(x,z),z);return o}),mods=await Promise.all(['mosesCast143.glb','samsonRig202.glb','davidRig212.glb','joshuaRig213.glb','aaronRig214.glb'].map(load)),pk223=process.env.BASE218==='1'?null:await attach223(foes),g=createTeamBattle215({scene:sc,allies,foes,models:mods,hill,compact:!process.env.WIDE,encounter:encounter218}),h=g.samson
assert.deepEqual(F,[[4.18,.11],[3.58,2.11],[2.98,4.11],[6.87,1.08],[6.27,3.09],[5.67,5.09]]);foes.forEach((f,i)=>encounter218.configure(f,wave,i));assert(foes.every(f=>Math.abs(f.root.scale.x-.82)<1e-8));
g.update(Number(process.env.IDLE||.016),844,36);sc.updateMatrixWorld(true)
function meshes(root){const a=[];root.traverseVisible(o=>{if(o.isMesh&&!o.isInstancedMesh&&!o.userData.nonSolid)a.push(o)});return a}
function snapshot(o){const n=o.geometry.attributes.position.count,p=Array.from({length:n},(_,i)=>o.getVertexPosition(i,V()).applyMatrix4(o.matrixWorld)),idx=o.geometry.index?.array||Array.from({length:n},(_,i)=>i);return {p,idx,bb:new T.Box3().setFromPoints(p)}}
const tris=(p,idx)=>{let a=[];for(let i=0;i<idx.length;i+=3){let p0=p[idx[i]],p1=p[idx[i+1]],p2=p[idx[i+2]],b=new T.Box3().setFromPoints([p0,p1,p2]);a.push({p:[p0,p1,p2],b,c:b.getCenter(V())})}return a}
function tree(tr,lo=0,hi=tr.length){let bb=new T.Box3();for(let i=lo;i<hi;i++)bb.union(tr[i].b);if(hi-lo<10)return {bb,tr:tr.slice(lo,hi)};const v=bb.getSize(V()),ax=v.x>v.y&&v.x>v.z?'x':v.y>v.z?'y':'z',cut=(hi+lo)>>1;const work=tr.slice(lo,hi).sort((a,b)=>a.c[ax]-b.c[ax]);return {bb,a:tree(work,0,cut-lo),b:tree(work,cut-lo,hi-lo)}}
function obstacle(root,label){const shapes=meshes(root).map(o=>{const {p,idx}=snapshot(o);return tree(tris(p,idx))});return{label,shapes,bb:shapes.reduce((b,n)=>b.union(n.bb),new T.Box3())}}
const targets=foes.map((u,i)=>obstacle(u.root,'F'+i)),bodies=allies.flatMap((u,i)=>i!==1?[obstacle(u.root,'A'+i)]:[]),extras=[obstacle(g.joshua.blade,'JoshuaSword'),obstacle(g.aaron.staff,'AaronStaff')]
const d=V(),ray=new T.Ray(),hit=V();let narrow=0
function edge(a,b,p,q,r){d.subVectors(b,a);const len=d.length();if(len<1e-8)return false;ray.set(a,d.divideScalar(len));return !!ray.intersectTriangle(p,q,r,false,hit)&&hit.distanceToSquared(a)<=len*len+1e-12}
function meet(p,q,r,node,bb){if(!node.bb.intersectsBox(bb))return false;if(!node.tr)return meet(p,q,r,node.a,bb)||meet(p,q,r,node.b,bb);for(const {p:[a,b,c],b:box} of node.tr){if(!box.intersectsBox(bb))continue;narrow++;if(edge(p,q,a,b,c)||edge(q,r,a,b,c)||edge(r,p,a,b,c)||edge(a,b,p,q,r)||edge(b,c,p,q,r)||edge(c,a,p,q,r))return true}return false}
const triBB=new T.Box3()
function intersects(shape,ob){if(!shape.bb.intersectsBox(ob.bb))return false;const {p,idx}=shape,nodes=ob.shapes.filter(n=>n.bb.intersectsBox(shape.bb));for(let i=0;i<idx.length;i+=3){const a=p[idx[i]],b=p[idx[i+1]],c=p[idx[i+2]];triBB.min.copy(a).min(b).min(c);triBB.max.copy(a).max(b).max(c);for(const n of nodes)if(meet(a,b,c,n,triBB))return true}return false}
function solid(root,obs){if(!root.visible)return [];const candidates=obs.filter(o=>o.bb.intersectsBox(new T.Box3().setFromObject(root)));if(!candidates.length)return [];const boxes=meshes(root).map(snapshot);return candidates.filter(o=>boxes.some(s=>intersects(s,o))).map(o=>o.label)}
const fps=Number(process.env.FPS||60),stats={poses:0,wrong:0,bodyWrong:0,selectedMissing:0,columns:0,third:0},ranges={},bad=[],contactGaps=[],slots=process.env.SLOT?process.env.SLOT.split(',').map(Number):[0,1,2,3,4,5],kinds=process.env.KIND?process.env.KIND.split(',').map(Number):[0,1,2],names=['jaw','pillars','gate']
for(const id of slots)for(const k of kinds){for(let i=0;i<6;i++){foes[i].hp=id>=3&&i<3?0:120;foes[i].root.visible=!!foes[i].hp}
 const a=h.begin(k,foes[id],foes),intended=k===1?a.pillars.targets.map(f=>foes.indexOf(f)):[id],obs=[...bodies,...extras,...targets.filter((o,i)=>foes[i].hp)],correct=new Set(intended.map(x=>'F'+x)),counter={},sampled=new Set();
 const times=[...Array.from({length:Math.ceil(a.dur*fps)+1},(_,i)=>Math.min(a.dur,i/fps)),a.contact].sort((p,q)=>p-q)
 for(const time of times){const t=+time.toFixed(7);if(sampled.has(t))continue;sampled.add(t);stats.poses++;const at=Math.abs(time-a.contact)<1e-7;h.frame(time,at);sc.updateMatrixWorld(true)
  const props=k===0?[h.weapon]:k===1?h.lastStrength.columns:[h.gazaGate.group];for(const [ci,prop] of props.entries()){const touches=solid(prop,obs);if(at){const select=intended[ci]??id;if(!touches.includes('F'+select)){bad.push({id,k,ci,reason:'selected surface not touched at contact',select});stats.selectedMissing++}
   if(k===2){const edge=prop.localToWorld(h.gazaGate.edge.clone()),f=foes[id];{const gap=edge.distanceTo((pk223?f.plantImpact223(V()):f.root.position.clone().add(V(0,f.castHeight,0))));contactGaps.push({slot:id,k,ci,t,gap});if(gap>=1e-6)bad.push({slot:id,k,ci,t,gap,reason:'exact intended surface endpoint gap'})}}
   if(k===1){const p=prop.localToWorld(V(0,PILLAR_LENGTH/2,0)),f=foes[intended[ci]];{const gap=p.distanceTo((pk223?f.plantImpact223(V()):f.root.position.clone().add(V(0,f.castHeight,0))));contactGaps.push({slot:id,k,ci,t,gap});if(gap>=1e-6)bad.push({slot:id,k,ci,t,gap,reason:'exact intended surface endpoint gap'})};stats.columns++}
  }
  for(const name of touches){if(name==='F'+intended[ci])continue;const key=[names[k],id,ci,name].join('/');const r=counter[key]??={first:t,last:t,frames:0};r.last=t;r.frames++;stats.wrong++}
  }
  if(process.env.BODY==='1'){const body=snapshot(h.rig.getObjectByName('SamsonBody'));for(const ob of obs){if(correct.has(ob.label)||!intersects(body,ob))continue;const key=[names[k],id,'body',ob.label].join('/'),r=counter[key]??={first:t,last:t,frames:0};r.last=t;r.frames++;stats.bodyWrong++}}
  if(k===1&&at){const event=g.rowFault215.active();assert(event);const third=foes.indexOf(event.unit),f=foes[third];assert(f.row===foes[id].row&&!intended.includes(third));assert(g.rowFault215.root.visible&&g.rowFault215.chips.count===12&&g.rowFault215.seam.count===16);assert(g.rowFault215.toe.getWorldPosition(V()).distanceTo(V(f.root.position.x,hill(f.root.position.x,f.root.position.z)+.032,f.root.position.z))<1e-7);stats.third++}
 }
 Object.assign(ranges,counter);h.finish();assert(!g.rowFault215.root.visible);console.log('slot',id,names[k],counter)
}
console.log((pk223?'v223':'v218')+' real posed mesh report wave '+wave,JSON.stringify({fps,stats,narrow,ranges,bad,contactGaps,roles:foes.map(f=>f.root.userData.plantRole223||f.roster218?.id)}));g.dispose();pk223?.dispose();if(stats.wrong||stats.bodyWrong||stats.selectedMissing||bad.length)process.exitCode=2
