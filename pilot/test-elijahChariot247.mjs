import assert from 'node:assert/strict'
import * as T from 'three'
import {load} from './fixture212.mjs'
import {attach223} from './fixturePlants223.mjs'
import {monster} from './botany.js'
import {combatFloor207 as hill} from './terrainB217.js'
import {createFireChariot247} from './elijahChariot247.js'
import {CHARIOT_CONTACT247,CHARIOT_DUR247} from './elijahChariotContract247.js'
import {TEAM_FOE_SLOTS215} from './teamView215.js'
const V=()=>new T.Vector3(),scene=new T.Scene(),models={horse:await load('fireHorseRig247.glb'),chariot:await load('fireChariot247.glb')}
const foes=TEAM_FOE_SLOTS215.map(([x,z],i)=>{const f=monster(scene,i>=3,{ground:hill,compact:true,roster218:true});f.root.position.set(x,hill(x,z),z);f.hp=99;return f});const pack=await attach223(foes)
for(const f of foes){f.root.updateMatrixWorld(true);f.animate(0,100,0,new T.Group(),false,true)}
const ally={hp:30,root:new T.Group()};ally.root.position.set(-3.39,hill(-3.39,-.3),-.3)
const c=createFireChariot247(scene,models,hill,{compact:true,allies:[ally]});assert.equal(c.horseModels.length,2);assert.notEqual(c.horseModels[0].m.skeleton,c.horseModels[1].m.skeleton)
assert.equal(c.cart.total,18154);const a=c.begin(foes[1],foes);let feetSamples=0,minHoof=Infinity,maxPlanted=-Infinity,rollError=0,minWheel=Infinity,maxWheel=-Infinity,maxLinkGap=0,primary=null,frames=[],cameraSamples=0,maxNDC=0
const wheelY=(mesh)=>{mesh.updateMatrixWorld(true);const p=V(),g=mesh.geometry.attributes.position;let y=Infinity;for(let i=0;i<g.count;i++){p.fromBufferAttribute(g,i).applyMatrix4(mesh.matrixWorld);y=Math.min(y,p.y-hill(p.x,p.z))}return y}
for(const t of [.24,.80,1.10,1.62,1.85,2.0,2.2,2.42,2.60,2.8,3,3.2,3.40,CHARIOT_CONTACT247,4.3,4.8]){
 c.frame(t,t===CHARIOT_CONTACT247);const q=c.transform;assert(q)
 const gap=c.horseModels[0].actor.root.position.distanceTo(c.horseModels[1].actor.root.position);assert(gap>1.5&&gap<3);maxLinkGap=Math.max(maxLinkGap,Math.abs(gap-c.spacing*2))
 for(const h of c.horseModels)for(const foot of h.actor.footReport({allVertices:true})){feetSamples++;minHoof=Math.min(minHoof,foot.clearance);if(foot.stance)maxPlanted=Math.max(maxPlanted,foot.clearance)}
 for(const w of c.cart.wheels){rollError=Math.max(rollError,Math.abs(w.rotation.x-q.distance/c.cart.radius));const h=wheelY(w)-q.altitude;minWheel=Math.min(minWheel,h);maxWheel=Math.max(maxWheel,h)}
 if(t===CHARIOT_CONTACT247){
  primary=c.primaryContact.distanceTo(foes[1].plantImpact223(V()))
  assert.equal(c.contactPoints.length,6);for(let i=0;i<6;i++)assert(c.contactPoints[i].distanceTo(foes[i].plantImpact223(V()))<1e-6)
 }
 if([.80,2.42,CHARIOT_CONTACT247].includes(t))for(const aspect of [390/844,1280/850]){
  const cam=new T.PerspectiveCamera(36,aspect,.1,100);cam.position.set(-9,9,10);cam.lookAt(1,1,1);c.frameCamera(cam,t,false);
  for(const m of [...c.horseModels.map(h=>h.m),...c.cart.wheels,c.cart.root.getObjectByName('ChariotBody247')]){
   m.updateWorldMatrix(true,false);m.skeleton?.update();const p=V();for(let i=0;i<m.geometry.attributes.position.count;i+=31){m.getVertexPosition(i,p);p.applyMatrix4(m.matrixWorld).project(cam);cameraSamples++;maxNDC=Math.max(maxNDC,Math.abs(p.x),Math.abs(p.y));assert(Math.max(Math.abs(p.x),Math.abs(p.y))<.99,'actual asset outside cinematic lens')}
  }
 }
 frames.push([t,q.altitude,q.distance,q.speed])
}
assert(rollError<1e-8);assert(primary<.22,JSON.stringify({primary}));assert(minHoof>-.12&&maxPlanted<.14,JSON.stringify({minHoof,maxPlanted}));assert(minWheel>-.14&&maxWheel<.15,JSON.stringify({minWheel,maxWheel}))
c.frame(CHARIOT_DUR247);assert.equal(c.root.visible,false);c.finish();assert.equal(c.root.visible,false);assert.equal(c.contactPoints.length,0);c.dispose();pack.dispose();console.log(JSON.stringify({feetSamples,minHoof,maxPlanted,minWheel,maxWheel,rollError,maxLinkGap,primary,cameraSamples,maxNDC,rockClearance:a.rockClearance,allyClearance:a.allyClearance,eligible:6,poseFrames:frames,geometry:c.cart.total}))
