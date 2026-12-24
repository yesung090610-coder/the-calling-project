import assert from 'node:assert/strict'
import *as T from'three'
import{createJerichoWall221,frameJericho221}from'./jerichoWall221.js'
import{teamCamera215,TEAM_FOE_SLOTS215 as F,TEAM_ALLY_SLOTS215 as A}from'./teamView215.js'
import{combatFloor207 as hill}from'./terrainB217.js'
const scene=new T.Scene(),effect=createJerichoWall221(scene,hill),g=effect.stones.geometry,m=new T.Matrix4(),v=new T.Vector3(),cam=new T.PerspectiveCamera(36,1,.1,90),art=g.attributes.position
const verts=[...new Set(Array.from({length:art.count},(_,i)=>[art.getX(i),art.getY(i),art.getZ(i)].join(',')))].map(p=>p.split(',').map(Number)),screens=[[320,568],[360,780],[390,844],[667,375],[1146,760],[1280,720]]
const ray=new T.Raycaster(),p=new T.Vector3(),qp=new T.Vector3(),hp=[2.44,2.47,2.05,2.44,2.39,...F.map(()=>.91)]
let reducedVis=[],restMatches=0,frames=0,minGround=1e3,settleGround=1e4,drift=-1,minBodyGap=1e4,standingBounds,col,rmax=0,top=0,clip=0,obs=[],cmp=[],live=0
const act={contact:1.4};for(let i=0;i<=158;i++){let t=i/60;effect.frame(t,act);if(effect.stones.visible){let standing=t>=.55&&t<=1.393,settle=t>2.14&&t<2.23,bx=new T.Box3();for(let j=0;j<effect.stones.count;j++){effect.stones.getMatrixAt(j,m);let bottom=1000
 for(let j=0;j<verts.length;j++){v.fromArray(verts[j]).applyMatrix4(m);bx.expandByPoint(v);const h=hill(v.x,v.z);minGround=Math.min(minGround,h);bottom=Math.min(bottom,v.y-h);if(settle)settleGround=Math.min(settleGround,v.y-h)}
 if(standing&&t>.95&&t<.98)for(const [x,z]of[...A,...F]){p.setFromMatrixPosition(m);minBodyGap=Math.min(minBodyGap,Math.hypot(p.x-x,p.z-z))}
 }if(standing){standingBounds=bx;top=Math.max(top,bx.max.y)}frames++}
}
for(const [w,h]of screens)for(const[manual,input,reduced]of[[false,0,false],[true,-.12,false],[true,.59,false],[false,0,true]]){
 cam.aspect=w/h;cam.updateProjectionMatrix();let cover=0,vis=[];const s={active:3,kind:1,dur:2.62,t:1.18,manual,input,reduced};frameJericho221(cam,teamCamera215(cam,s),s);effect.frame(s.t,act);scene.updateMatrixWorld(true)
 const phys=[],b=new T.Box2();let on=0,all=0;for(let j=0;j<effect.stones.count;j++){effect.stones.getMatrixAt(j,m);for(const e of verts){const q=v.fromArray(e).applyMatrix4(m).project(cam),x=(1+q.x)*w/2,y=(1-q.y)*h/2;b.expandByPoint(new T.Vector2(x,y));if(x>=0&&x<=w&&y>=0&&y<=h)on++;all++}}
 for(const[j,[x,z]]of[...A,...F].entries())for(const k of[.62,.93]){p.set(x,hill(x,z)+hp[j]*k,z);qp.subVectors(p,cam.position);ray.near=.02;ray.far=qp.length()-.04;ray.set(cam.position,qp.normalize());if(ray.intersectObject(effect.stones,false).length){cover++;obs.push([w,manual,input,reduced,j,k])}}
 if(reduced)reducedVis.push([w,+((on/all)*100).toFixed(2)]);if(!manual&&!reduced)cmp.push([w,h,b.min.x|0,b.min.y|0,b.max.x|0,b.max.y|0,+((on/all)*100).toFixed(1),cover])
}
for(const [w,h]of screens)for(const reduced of[false,true]){
 cam.aspect=w/h;const q={input:0,reduced,manual:false,active:3,kind:1,dur:2.62},base=()=>{const a=teamCamera215(cam,q);return [a,cam.matrixWorld.clone()]};
 let prev;for(const t of[0,.02,.64,1.18,2.27,2.61,2.62]){const [profile,orig]=base();frameJericho221(cam,profile,{...q,t});
 if(t===0||t===2.62){assert(cam.matrixWorld.equals(orig));restMatches++}else if(reduced){if(prev)assert.equal(cam.matrixWorld.equals(prev),true);prev=cam.matrixWorld.clone()}}
 const [profile,orig]=base();frameJericho221(cam,profile,{...q,kind:null,t:1.14});assert(cam.matrixWorld.equals(orig));restMatches++
}
assert.deepEqual(obs,[]);assert(reducedVis.every(([,n])=>n>95));assert(cmp.every(v=>v[6]>=99));assert(minGround>0);assert(settleGround>=-.001&&settleGround<.004);
effect.clear();assert(!effect.stones.visible&&!effect.dust.visible&&!effect.chips.visible)
let clean=0;for(const tick of[1/60,2/60]){effect.start(act);for(let t=0;t<2.62;t+=tick){effect.frame(t,act);rmax=Math.max(rmax,effect.stones.count+effect.dust.count+effect.chips.count)}effect.frame(2.62,act);assert(!effect.stones.visible&&!effect.dust.visible&&!effect.chips.visible);effect.clear();clean++}
console.log(JSON.stringify({wallBlocks:effect.layout.length,heightRange:standingBounds?standingBounds.getSize(v).toArray():[],worldTop:top,frames60Hz:frames,minimumTerrainHeight:minGround,settledVertexVsFloor:settleGround,minStandingCenterToActors:minBodyGap,defaultViewportExtents:cmp,reducedVis,restMatches,headChestRayHits:obs,maxLiveInstances:rmax,clean},null,1))
effect.dispose();assert.equal(scene.children.length,0)
