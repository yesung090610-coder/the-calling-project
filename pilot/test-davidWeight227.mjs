// Only real imported geometry. No hypothetical phone FPS from this headless test.
import assert from 'node:assert/strict'
import{createHash}from'node:crypto'
import * as T from 'three'
import{load}from'./fixture212.mjs'
import{TEAM_ALLY_SLOTS215 as A,TEAM_FOE_SLOTS215 as F}from'./teamView215.js'
import{combatFloor207 as hill}from'./terrainB217.js'
import{createDavidPilot,DAVID_CONTACT,DAVID_RELEASE,DAVID_DUR}from'./david212.js'
import{HOLES227,pocketOffset227}from'./davidCraft227.js'
import{pcmImpact225}from'./impactScore225.js'
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),W=o=>o.getWorldPosition(V()),N=(o)=>{let n=0;o.traverse(()=>n++);return n},tri=g=>(g.index?.count??g.attributes.position.count)/3
const scene=new T.Scene(),unit=([x,z])=>{const root=new T.Group();root.position.set(x,hill(x,z),z);scene.add(root);return{root,hp:100,max:100,castHeight:1}},allies=A.map(unit),foes=F.map(unit),hero=allies[2],rig=await load('davidRig212.glb'),d=createDavidPilot(scene,hero,rig,hill,{allies})
const right=V(1,0,0),forward=V(0,0,1),samples=[],bones=rig.scene.getObjectsByProperty('isBone',true),before=N(scene),fore=bones.find(x=>x.name.endsWith('RightForeArm')),lead=bones.find(x=>x.name.endsWith('LeftFoot')),rear=bones.find(x=>x.name.endsWith('RightFoot'))
assert.equal(bones.length,53);assert(d.pouch.geometry.attributes.color&&d.stone.geometry.attributes.color);assert(d.pouch.geometry.boundingSphere.radius>=.13)
const pivot=d.pouch.geometry.boundingSphere.radius,pouchTriangles=tri(d.pouch.geometry),pebbleTriangles=tri(d.stone.geometry);assert(pouchTriangles<1700&&pebbleTriangles<=320)
let maxAnchor=0,maxKeep=0,maxSeparation=0,peakLeft=0,maxGrip=0,n=0
for(const k of [0,1]){
 const a=d.begin(k,foes[0],foes),result={k,forearm:0,leadStep:0,rearLift:0,peakFlight:0,releaseJump:0}
 let prev=null,baseFeet=null,baseFore=null,acc=0,pr=null
 for(let i=0;i<=Math.ceil(a.dur*90);i++){
  const t=Math.min(a.dur,i/90);d.frame(t);scene.updateMatrixWorld(true);n++
  const hand=d.palm(),foot=W(lead),heel=W(rear),h=W(fore)
  if(!baseFeet){baseFeet=[foot,heel];baseFore=h}
  result.forearm=Math.max(result.forearm,h.distanceTo(baseFore));result.leadStep=Math.max(result.leadStep,Math.abs(foot.y-baseFeet[0].y));result.rearLift=Math.max(result.rearLift,Math.abs(heel.y-baseFeet[1].y))
  const v=d.stone.position
  if(t<=a.release)assert(d.stone.position.distanceTo(d.pouch.position)<1e-9)
  if(t>=a.release&&t<a.contact&&prev){result.peakFlight=Math.max(result.peakFlight,v.distanceTo(prev)*90);maxSeparation=Math.max(maxSeparation,v.distanceTo(d.pouch.position))}
  // Original cylinders' local +Y endpoint is exactly the authored cup eyelet.
  for(let side=0;side<2;side++){const at=d.cords[side][2].localToWorld(V(0,.5,0)),eye=d.pouch.localToWorld(HOLES227[side].clone());maxAnchor=Math.max(maxAnchor,at.distanceTo(eye))}
  const kept=d.cords[0][0].localToWorld(V(0,-.5,0));maxKeep=Math.max(maxKeep,kept.distanceTo(W(d.loop)))
  if(t<.9*a.release)maxGrip=Math.max(maxGrip,d.grip.position.distanceTo(hand))
  prev=v.clone();const natural=pocketOffset227(forward,right,Math.min(1,t/a.release),k),yaw=Math.atan2((natural.z-.04)/(k?.43:.33),(natural.x-.09)/(k?.37:.28))
  if(pr!==null)acc+=Math.atan2(Math.sin(yaw-pr),Math.cos(yaw-pr));pr=yaw
 }
 result.orbit=acc/(Math.PI*2);d.frame(a.release-.00001);const launch=d.stone.position.clone();d.frame(a.release+.00001);result.releaseJump=launch.distanceTo(d.stone.position);assert(result.releaseJump<.001)
 d.frame(a.contact,true);assert(d.stone.position.distanceTo(a.aim)<1e-6);assert(!d.spark.visible);samples.push(result);d.finish();assert.equal(N(scene),before)
}
const sword=d.begin(2,foes[0],foes);for(let j=38;j<172;j++){const t=j/90;d.frame(t);scene.updateMatrixWorld(true);{const gap=d.leftPalm().distanceTo(W(d.leftGrip));peakLeft=Math.max(peakLeft,gap)}}d.frame(sword.contact,true);assert(d.swordContact.getWorldPosition(V()).distanceTo(sword.aim)<1e-5);d.finish()
assert(Math.abs(samples[0].orbit-1.04)<1e-5&&Math.abs(samples[1].orbit-1.64)<1e-5)
assert(samples[1].leadStep>samples[0].leadStep&&samples[1].forearm>samples[0].forearm&&maxAnchor<1e-6&&maxKeep<1e-6&&maxSeparation>1)
assert(peakLeft<.055&&maxGrip<1e-6,JSON.stringify({peakLeft,maxGrip}));assert(samples[1].peakFlight>samples[0].peakFlight*1.05,JSON.stringify(samples))
const audio=[];for(const id of ['sling','ela','goliath'])for(const part of ['release','contact']){const x=pcmImpact225('225:'+id+':'+part,24000);assert.equal(x,pcmImpact225('225:'+id+':'+part,24000));const duration=x.length/24000,peak=Math.max(...x.map(Math.abs));assert(duration<.25&&peak>.05&&peak<.86);audio.push({id,part,duration,peak,hash:createHash('sha256').update(Buffer.from(x.buffer)).digest('hex').slice(0,12)})}
assert.equal(new Set(audio.map(a=>a.hash)).size,6);assert.deepEqual(DAVID_CONTACT,[.97,1.23,1.38]);assert.deepEqual(DAVID_RELEASE,[.53,.85,.79]);assert.deepEqual(DAVID_DUR,[1.48,1.82,2.34])
const metrics={shots:samples,frames:n,sceneNodes:before,pouchTriangles,pebbleTriangles,eyeletGap:maxAnchor,retainedLoopGap:maxKeep,palmAnchorGap:maxGrip,leftSwordGripGap:peakLeft,audio}
console.log('PASS v227 contact, grip, gait, output budgets '+JSON.stringify(metrics));d.dispose()
