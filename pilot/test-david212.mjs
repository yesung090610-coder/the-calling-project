import assert from 'node:assert/strict'
import fs from 'node:fs'
import * as T from 'three'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import {createTeamBattle210} from './team210.js'
import {TEAM_ALLY_SLOTS212,TEAM_FOE_SLOTS212} from './teamView212.js'
import {createDavidPilot,DAVID_DUR,DAVID_CONTACT,DAVID_RELEASE,DAVID_HEIGHT} from './david212.js'
import {monster} from './botany.js'
import {combatFloor207 as hill} from './terrain207.js'
const V=(...v)=>new T.Vector3(...v),Q=()=>new T.Quaternion(),skinFile=process.env.DAVID_TEST_GLB||'web/davidRig212.glb'
async function load(file){
 const b=fs.readFileSync(file),n=b.readUInt32LE(12),g=JSON.parse(b.subarray(20,20+n))
 for(const m of g.materials||[]){for(const k of Object.keys(m))if(/texture/i.test(k)||k==='extensions')delete m[k];for(const k of Object.keys(m.pbrMetallicRoughness||{}))if(/texture/i.test(k))delete m.pbrMetallicRoughness[k]}
 delete g.textures;delete g.images;const s=JSON.stringify(g),j=Buffer.from(s.padEnd(Math.ceil(Buffer.byteLength(s)/4)*4)),h=Buffer.from(b.subarray(0,20));h.writeUInt32LE(b.length-n+j.length,8);h.writeUInt32LE(j.length,12);const raw=Buffer.concat([h,j,b.subarray(20+n)]);return new GLTFLoader().parseAsync(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.length),'')
}
const scene=new T.Scene(),models=await Promise.all(['web/mosesCast143.glb','web/samsonRig202.glb',skinFile].map(load)),allies=TEAM_ALLY_SLOTS212.map(([x,z])=>{const root=new T.Group();root.position.set(x,0,z);scene.add(root);return {root,hp:100,max:100}}),foes=TEAM_FOE_SLOTS212.map(([x,z],i)=>{const o=monster(scene,!!i,{compact:true,ground:hill});o.root.position.set(x,0,z);return o})
const old=createTeamBattle210({scene,allies:allies.slice(0,2),models:models.slice(0,2),foes,hill,compact:true})
old.update(.016);let slot=process.env.DAVID_TEST_SLOT?.split(',').map(Number);if(slot)allies[2].root.position.set(slot[0],0,slot[1])
const hero=allies[2],d=createDavidPilot(scene,hero,models[2],hill,{allies}),skeleton=[]
d.rig.traverse(o=>{if(o.isBone)skeleton.push(o)});assert(skeleton.length>=45);assert.equal(d.rig.parent,d.mount);assert.equal(d.mount.parent,hero.root)
const bone=(i,k)=>models[i].scene.getObjectByName('mixamorig'+k),head=bone(2,'Head'),rfoot=bone(2,'RightFoot'),lfoot=bone(2,'LeftFoot')
assert(head&&rfoot&&lfoot);scene.updateMatrixWorld(true)
const skin=hero.root.getObjectsByProperty('isSkinnedMesh',true),coords=(o,i)=>o.localToWorld(o.getVertexPosition(i,V()))
const readSkin=(i)=>{const set=[];models[i].scene.traverseVisible(o=>{if(!o.isSkinnedMesh)return;const n=o.geometry.attributes.position.count,verts=Array.from({length:n},(_,i)=>coords(o,i));set.push([verts,o.geometry.index.array,new T.Box3().setFromPoints(verts)])});return set}
const friends=readSkin(0).concat(readSkin(1)),tri=new T.Triangle(),pt=V()
function skinGap(point,range=.6){let best=Infinity
 for(const [verts,ids,box] of friends){if(box.distanceToPoint(point)>range)continue;for(let j=0;j<ids.length;j+=3){tri.set(verts[ids[j]],verts[ids[j+1]],verts[ids[j+2]]);if(tri.a.distanceToSquared(point)>2&&tri.b.distanceToSquared(point)>2&&tri.c.distanceToSquared(point)>2)continue;best=Math.min(best,tri.closestPointToPoint(point,pt).distanceTo(point))}}
 return best}
const metrics={swordContacts:0,maxLeftGap:0,minSwordOtherGap:Infinity,travelMax:0,poses:0,contacts:0,near:0,groundMin:Infinity,shoeMin:Infinity,shoeMax:-Infinity,launchJump:0,contactError:0,maxPalm:0,minSkinGap:Infinity,rigNodes:skeleton.length}
const count=()=>{let n=0;scene.traverse(()=>n++);return n},capacity=count(),home=hero.root.position.clone()
const idleBefore=performance.now();for(let i=0;i<3600;i++)d.idle(i/60);const idleMs=(performance.now()-idleBefore)/3600
d.idle(0);scene.updateMatrixWorld(true);const neutralBox=new T.Box3().setFromObject(d.rig,true),neutralHeight=neutralBox.max.y-neutralBox.min.y
console.log('GLB + posed height',skinFile,neutralHeight.toFixed(4),neutralBox.min.toArray(),neutralBox.max.toArray())
assert(neutralHeight>1.98&&neutralHeight<2.31,'David height/body identity not plausible')
for(const k of [0,1,2])for(const id of [0,1]){const a=d.begin(k,foes[id],foes),z=foes[id].root.position.clone().add(V(0,foes[id].castHeight,0));assert.equal(a.aim.distanceTo(z),0)
 for(let n=0;n<=Math.ceil(a.dur*60);n++){const t=Math.min(a.dur,n/60);d.frame(t);scene.updateMatrixWorld(true);metrics.poses++
  if(k===2){
   assert(!d.stone.visible&&!d.sling.visible&&!d.trail.visible,'sword skill must not fire a sling stone');metrics.travelMax=Math.max(metrics.travelMax,hero.root.position.distanceTo(home))
   if(t>.41&&t<1.94){const g=d.leftPalm().distanceTo(d.leftGrip.getWorldPosition(V()));metrics.maxLeftGap=Math.max(metrics.maxLeftGap,g)}
   if(d.sword.visible){const a=d.swordMesh.geometry.attributes.position;for(let j=0;j<a.count;j+=8){const p=d.swordMesh.localToWorld(V().fromBufferAttribute(a,j)),gap=skinGap(p,.26);metrics.minSwordOtherGap=Math.min(metrics.minSwordOtherGap,gap);assert(gap>.035,'sword clips other ally '+[t,gap]);assert(p.y>hill(p.x,p.z)-.02,'sword penetrates ground')}}
   assert(t<=.301||t>2.2||hero.root.position.distanceTo(home)>.00001)
   continue
  }
  assert(hero.root.position.equals(home));assert.equal(d.stone.visible,t<a.contact+.042)
  const palm=d.palm();metrics.maxPalm=Math.max(metrics.maxPalm,d.grip.position.distanceTo(palm));assert(d.grip.position.distanceTo(palm)<.00001)
  if(t<a.release)assert(d.stone.position.distanceTo(d.pouch.position)<.00001)
  if(t>=a.release&&t<=a.contact){const g=skinGap(d.stone.position);metrics.minSkinGap=Math.min(metrics.minSkinGap,g);if(g!==Infinity)metrics.near++;assert(g>.096,'stone intersects real ally skin '+[k,id,t,g])}
  for(const o of [d.pouch,d.grip,d.stone])if(o.visible){const pos=o.position;metrics.groundMin=Math.min(metrics.groundMin,pos.y-hill(pos.x,pos.z));assert(pos.y-hill(pos.x,pos.z)>.025,'prop below ground')}
  if(n%12===0){let low=1e5;for(const o of skin){for(let j=0;j<o.geometry.attributes.position.count;j+=7){const pos=coords(o,j);low=Math.min(low,pos.y-hill(pos.x,pos.z))}}metrics.shoeMin=Math.min(metrics.shoeMin,low);metrics.shoeMax=Math.max(metrics.shoeMax,low)}
 }
 if(k!==2){d.frame(a.release-.00001);const l=d.stone.position.clone();d.frame(a.release+.00001);const jump=l.distanceTo(d.stone.position);metrics.launchJump=Math.max(metrics.launchJump,jump);assert(jump<.004,'release skipped visible socket')}
 // Force the exact contact even if a slow frame crosses the damage beat.
 for(const delta of [0,.016,.15]){d.frame(a.contact+delta,true);const point=k===2?d.swordContact.getWorldPosition(V()):d.stone.position;const err=point.distanceTo(z);if(k===2){metrics.swordContacts++;assert(d.sword.visible&&!d.stone.visible);assert(d.swordMesh.geometry.attributes.position.count>30)}metrics.contactError=Math.max(metrics.contactError,err);assert(err<1e-5);assert(d.impactPoint().distanceTo(z)<1e-5);metrics.contacts++}
 const stable=t=>{d.frame(t);const qs=skeleton.map(b=>b.quaternion.clone().normalize()),stone=d.stone.position.clone();for(let i=0;i<8;i++)d.frame(t);for(let i=0;i<qs.length;i++)assert(qs[i].angleTo(skeleton[i].quaternion.clone().normalize())<.00001,'IK drift');assert(stone.distanceTo(d.stone.position)<1e-8)}
 stable(a.release*.6);stable(a.contact);d.finish();assert(!d.stone.visible&&!d.spark.visible&&!d.trail.visible&&!d.sword.visible&&d.sling.visible&&hero.root.position.distanceTo(home)<1e-6);assert.equal(count(),capacity)
 for(const t of [0,.3,.58]){d.react(t);d.idle(t)}d.terminal(false,1);assert(!d.sling.visible);d.finish()
}
assert(metrics.swordContacts===6);assert(metrics.maxLeftGap<.040,'left support hand misses hilt: '+metrics.maxLeftGap);assert(metrics.travelMax>2.2);assert(metrics.shoeMin>-.02&&metrics.shoeMax<.03,'flattened/floating/penetrating sole, min/max: '+[metrics.shoeMin,metrics.shoeMax])
d.dispose();old.dispose();assert(!d.sling.parent&&!d.stone.parent&&!d.mount.parent)
console.log('PASS David: two sling moves and one real approach-sword move; exact targets and cleanup',metrics,'cached idle CPU ms/pose',idleMs.toFixed(4))

