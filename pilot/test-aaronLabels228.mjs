import assert from 'node:assert/strict'
import * as T from 'three'
import {createAaronPilot} from './aaron214.js'
import {load} from './fixture212.mjs'
import {TEAM_ALLY_SLOTS215 as A,TEAM_FOE_SLOTS215 as F,teamCamera215,teamBars215,labelSize215} from './teamView215.js'
import {combatFloor207 as hill} from './terrainB217.js'
import {aaronCrownBox228} from './aaronLabels228.js'
const v=new T.Vector3(),m=new T.Matrix4(),scene=new T.Scene()
const actors=[...A,...F].map(([x,z])=>{const root=new T.Group();root.position.set(x,hill(x,z),z);scene.add(root);return {root,hp:100}}),party=actors.slice(0,5)
const a=createAaronPilot(scene,party[4],await load('aaronRig214.glb'),hill,{allies:party,presentation228:{compact:true}})
const b=a.presentation228.branch,report=[]
for(const [w,h] of [[320,568],[360,800],[390,844],[667,375],[1146,760]]){
 const stats={w,h,labels:0,oldCovered:0,newCovered:0,offscreen:0,total:0,offLabels:0,minBarGap:null},cam=new T.PerspectiveCamera(36,w/h,.1,90)
 a.begin(2,party[0],party)
 for(let t=.36;t<2.22;t+=.045){
  a.frame(t);scene.updateMatrixWorld(true)
  teamCamera215(cam,{kind:2,active:4,zoom:Math.sin(Math.PI*t/2.38)*.035,allies:party,foes:actors.slice(5)})
  const p=actors.map((u,i)=>{v.copy(u.root.position);v.y+=[2.55,2.55,2.16,2.55,2.5,1.86*.82,1.86*.82,1.86*.82,2.14*.82,2.14*.82,2.14*.82][i];v.project(cam);return {i,x:(v.x+1)*w*.5,y:(1-v.y)*h*.5,hidden:false,badges:false}})
  const before=teamBars215(p,w,h,w<600?90:h<470?58:65),after=teamBars215(p,w,h,w<600?90:h<470?58:65,0,aaronCrownBox228(a,cam,w,h))
  const rect=bs=>bs.map(({x,y},i)=>{const {width:ww,height:hh}=labelSize215(i,w,h);return {x1:x-ww/2,x2:x+ww/2,y1:y-hh,y2:y}})
  const pre=rect(before),post=rect(after);stats.labels+=post.length
  for(let i=0;i<post.length;i++){const r=post[i];if(r.x1<0||r.x2>w||r.y1<0||r.y2>h)stats.offLabels++;for(let j=0;j<i;j++){const k=post[j];const gap=Math.max(k.x1-r.x2,r.x1-k.x2,k.y1-r.y2,r.y1-k.y2);stats.minBarGap=stats.minBarGap===null?gap:Math.min(gap,stats.minBarGap)}}
  for(const obj of [b.fruits,b.bud,b.petals]){
   if(!obj.visible)continue
   for(let j=0;j<obj.count;j++){
    obj.getMatrixAt(j,m);v.set(0,obj===b.petals?.65:0,0).applyMatrix4(m).applyMatrix4(obj.matrixWorld).project(cam);const x=(v.x+1)*w*.5,y=(1-v.y)*h*.5;stats.total++;if(x<0||x>w||y<0||y>h)stats.offscreen++
    const clip=arr=>arr.some(r=>x>=r.x1&&x<=r.x2&&y>=r.y1&&y<=r.y2);if(clip(pre))stats.oldCovered++;if(clip(post))stats.newCovered++
   }
  }
 }
 a.finish();report.push(stats)
}
console.log(JSON.stringify(report,null,2));for(const s of report){assert(s.total>800);assert.equal(s.newCovered,0);assert.equal(s.offLabels,0);assert(s.minBarGap>=2.999)}
a.dispose()
