import assert from 'node:assert/strict'
import * as T from 'three'
import {load} from './fixture212.mjs'
import {createDaniel248,DANIEL_DUR248,DANIEL_HIT248} from './daniel248.js'
const scene=new T.Scene();scene.fog=new T.Fog(0x385a57,1,100);scene.background=new T.Color(0x385a57)
const hero={root:new T.Group(),hp:45,max:50},friend={root:new T.Group(),hp:30,max:50},foe={root:new T.Group(),hp:100,castHeight:1.2};scene.add(hero.root,friend.root,foe.root);hero.root.position.set(-2,0,0);friend.root.position.set(-1,0,2);foe.root.position.set(4,0,2)
const model=await load('danielRig248.glb'),lion=await load('noahLion246.glb'),rocks=await Promise.all(['rockA186','rockB186'].map(n=>load(n+'.glb')))
const scenery=new T.Group(),land=new T.Mesh(new T.PlaneGeometry(20,20).rotateX(-Math.PI/2),new T.MeshBasicMaterial()),horizon=new T.Group();scenery.add(land);scene.add(scenery,horizon)
const g=createDaniel248(scene,hero,model,()=>0,{lionModel:lion,rockModels:rocks,environment:{scenery,land,horizon},allies:[hero,friend],foes:[foe]})
assert.equal(g.skin.skeleton.bones.length,60);assert(g.corrected>100)
const pos=new T.Vector3(),vertices=g.skin.geometry.attributes.position.count
function geometry(k,t){g.frame(t);scene.updateMatrixWorld(true);g.skin.skeleton.update();let minY=Infinity,maxY=-Infinity,bad=0;
 for(let i=0;i<vertices;i++){g.skin.getVertexPosition(i,pos);pos.applyMatrix4(g.skin.matrixWorld);if(!pos.toArray().every(Number.isFinite))bad++;minY=Math.min(minY,pos.y);maxY=Math.max(maxY,pos.y)}
 assert.equal(bad,0);return {minY,maxY}
}
for(let k=0;k<4;k++){assert(g.begin(k,foe,[foe],{patient:friend}));let minY=Infinity,maxY=-Infinity
 for(let j=0;j<=12;j++){const r=geometry(k,j*DANIEL_DUR248[k]/12);minY=Math.min(minY,r.minY);maxY=Math.max(maxY,r.maxY)}
 g.frame(DANIEL_HIT248[k],true);assert(g.hasContact());assert.equal(g.impactPoints.length,k===3?2:1)
 if(k===0){assert(g.bolt.visible);assert(g.projectilePoint.distanceTo(g.impactPoints[0])<1e-6)}
 if(k===1)assert(g.effects[0].gr.visible&&g.effects[0].beam.visible)
 if(k===2)assert(g.effects[0].gr.visible&&g.lions[0].root.visible)
 if(k===3){assert(g.angel.visible&&g.den.visible&&g.lions.every(x=>x.root.visible));assert(!scenery.visible&&!horizon.visible)
  for(const [w,h]of [[390,844],[1280,850]]){const camera=new T.PerspectiveCamera(36,w/h,.1,90);camera.position.set(-8,14,-11);camera.lookAt(0,1,0);assert(g.frameCamera(camera,DANIEL_HIT248[k]).cut);camera.updateMatrixWorld(true);let xy=0
   for(const ob of [g.angel,...g.lions.map(x=>x.root)]){const b=new T.Box3().setFromObject(ob,true);for(const x of [b.min.x,b.max.x])for(const y of [b.min.y,b.max.y])for(const z of [b.min.z,b.max.z]){const p=new T.Vector3(x,y,z).project(camera);xy=Math.max(xy,Math.abs(p.x),Math.abs(p.y));assert(p.toArray().every(Number.isFinite))}}
   console.log('ultimate framing',w,h,xy.toFixed(3));assert(xy<1.01)
  }
 }
 assert(minY>=-.015,'skinned body penetrates ground '+minY)
 console.log('skill',k,'minY',minY.toFixed(3),'maxY',maxY.toFixed(3),'contact',g.impactPoints.map(p=>p.toArray()))
 g.finish();assert(scenery.visible&&horizon.visible);assert(!g.angel.visible&&!g.den.visible&&g.lions.every(x=>!x.root.visible));assert.equal(scene.fog.color.getHex(),0x385a57)
}
g.dispose();console.log('PASS: real Daniel and lion GLBs, 60 weighted bones, four authored cast poses and exact contact, effects cleared')
