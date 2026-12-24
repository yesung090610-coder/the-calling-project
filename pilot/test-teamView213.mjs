import fs from 'node:fs';import assert from 'node:assert/strict';import *as T from 'three'
import {TEAM_ALLY_SLOTS213 as a,TEAM_FOE_SLOTS213 as e,JOSHUA_HEIGHT213 as josh,teamCamera213 as cam,teamBars213 as bars,JOSHUA_SKILL_COLORS213,JOSHUA_SKILL_ICONS213} from './teamView213.js'
import {TEAM_ALLY_SLOTS212 as old,teamCamera212,DAVID_HEIGHT212 as david}from'./teamView212.js'
assert.equal(cam,teamCamera212);assert.deepEqual(a.slice(0,3),old);assert(david/josh>=.82&&david/josh<=.85);assert.equal(JOSHUA_SKILL_ICONS213.length,3);assert.equal(new Set(JOSHUA_SKILL_COLORS213).size,3)
const htm=fs.readFileSync('web/eden184.html','utf8');assert(!htm.includes('id="teamEntry213" href="?team=4"'))
const V=(...p)=>new T.Vector3(...p),slots=[...a,...e],heights=[2.55,2.55,david+.11,josh+.13,1.86,2.14];
const phases=[[null,false,0,1,0],[0,false,.55,1.48,.033],[1,false,1.22,2.6,-.055],[2,false,1.69,2.38,.10],[3,false,1,2.5,.03],[0,true,.8,1.52,.035],[1,true,.52,2.86,0],[1,true,1.48,2.86,0],[2,true,.32,2.34,0],[2,true,1.12,2.34,-.09],[2,true,2.12,2.34,0]]
let layouts=0,minHud=1e5,minAlly=1e5,orders=0;const rest=[]
for(const [w,h] of [[320,568],[360,780],[390,844],[667,375],[1146,760],[1280,720]]){
 const c=new T.PerspectiveCamera(36,w/h,.1,90),small=w<600,bw=small?w<=340?61:66:h<470?68:80,bh=small?27:29
 for(const [input,manual,reduced]of[[0,false,false],[.43,true,false],[-.12,false,false],[.59,true,false],[0,false,true],[.43,true,true]])for(const [kind,samson,t,dur,zoom]of phases){cam(c,{input,manual,reduced,kind,samson,t,dur,zoom});const px=(i,height=0)=>{let [x,z]=slots[i];const p=V(x,height,z).project(c);return {x:w*(1+p.x)/2,y:h*(1-p.y)/2}}
  const feet=slots.map((k,i)=>px(i))
  for(let i=0;i<4;i++)for(let k=0;k<i;k++)minAlly=Math.min(minAlly,Math.hypot(feet[i].x-feet[k].x,feet[i].y-feet[k].y))
  const avg=vs=>({x:vs.reduce((s,p)=>s+p.x,0)/vs.length,y:vs.reduce((s,p)=>s+p.y,0)/vs.length}),p=avg(feet.slice(0,4)),en=avg(feet.slice(4));assert(p.x>en.x&&p.y>en.y);orders++
  if(!kind&&!input&&!manual&&!reduced&&!t){assert(feet[3].y>feet[4].y&&feet[3].y<feet[2].y&&feet[3].x<feet[1].x,'Joshua occupies left-front, clear of David and Samson');rest.push({w,h,feet:feet.slice(0,4).map(p=>[p.x,p.y].map(Math.round))})}
  const all=slots.map((a,i)=>({...px(i,heights[i]),i}))
  for(const ko of [0,1,2,4,8,12,15,16,32,48,63])for(const status of [0,16,32,48]){const pts=all.map(p=>({...p,hidden:!!(ko>>p.i&1),badges:!!(status>>p.i&1)})),pos=bars(pts,w,h);
   for(let i=0;i<6;i++){if(pts[i].hidden)continue;const p=pos[i];assert(p.x>=bw/2+7&&p.x<=w-bw/2-7);for(let j=i+1;j<6;j++)if(!pts[j].hidden){const b=pos[j],gap=Math.max(Math.abs(p.x-b.x)-bw,b.y-bh-(pts[j].badges?13:0)-p.y,p.y-bh-(pts[i].badges?13:0)-b.y);minHud=Math.min(minHud,gap);assert(gap>-.02,'two HP labels overlap')}}
   layouts++}
 }
}
console.log({layouts,orders,minHud,minAlly,david,josh,relative:david/josh,rest})
