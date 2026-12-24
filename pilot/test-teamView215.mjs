import assert from 'node:assert/strict'
import fs from 'node:fs'
import * as T from 'three'
import {TEAM_ALLY_SLOTS215 as allies,TEAM_FOE_SLOTS215 as foes,teamCamera215 as cam,teamBars215 as bars,labelSize215} from './teamView215.js'
import {encounter215} from './encounter215.js'
import {TEAM_ALLY_SLOTS214,teamCamera214} from './teamView214.js'
import {combatFloor207 as floor} from './terrainB217.js'
assert.equal(allies,TEAM_ALLY_SLOTS214);const v214Lens=new T.PerspectiveCamera(36,390/844,.1,90),v215Lens=v214Lens.clone();teamCamera214(v214Lens,{});cam(v215Lens,{});assert(v214Lens.quaternion.angleTo(v215Lens.quaternion)<1e-6,'5v6 must preserve accepted angle');assert.equal(foes.length,6);assert.equal(new Set(foes.map(String)).size,6)
const stages=[[320,568],[360,780],[390,844],[667,375],[800,450],[1146,760],[1280,720]],settings=[[0,false,false],[.43,true,false],[-.12,true,false],[.59,true,false],[0,false,true],[.43,true,true]]
const phases=[[null,false,0,1,0],[0,false,.55,1.48,.033],[1,false,1.22,2.6,-.055],[2,false,1.69,2.38,.10],[3,false,1,2.5,.03],[0,true,.8,1.52,.035],[1,true,.52,2.86,0],[1,true,1.48,2.86,0],[2,true,.32,2.34,0],[2,true,1.12,2.34,-.09],[2,true,2.12,2.34,0]]
const slots=[...allies,...foes],heights=[2.55,2.55,2.16,2.55,2.50,1.86,1.86,1.86,2.14,2.14,2.14],p=new T.Vector3(),avg=vs=>vs.reduce((s,p)=>[s[0]+p[0]/vs.length,s[1]+p[1]/vs.length],[0,0])
let layouts=0,minGap=Infinity,maxShift=0,def=[]
// Each possible remaining enemy subset and six actual poison combinations; plus
// party KOs incl Aaron's final stand. No poison from a previous wave is presumed.
for(const [w,h] of stages){const c=new T.PerspectiveCamera(36,w/h,.1,90)
 for(const [input,manual,reduced] of settings)for(const [kind,samson,t,dur,zoom] of phases){
  cam(c,{input,manual,reduced,kind,samson,t,dur,zoom})
  const px=([x,z],y=0)=>{p.set(x,floor(x,z)+y,z).project(c);return[(p.x+1)*w/2,(1-p.y)*h/2]}
  const feet=slots.map(s=>px(s)),a=avg(feet.slice(0,5)),e=avg(feet.slice(5)),f=avg(feet.slice(5,8)),b=avg(feet.slice(8));assert(a[0]>e[0]&&a[1]>e[1]);assert(f[1]>b[1])
  for(const i of [5,6,8,9])assert(feet[i][0]<feet[i+1][0]&&feet[i][1]>feet[i+1][1])
  if(!kind&&!t&&!input&&!reduced&&!manual)def.push({w,h,axis:+(Math.atan2(a[1]-e[1],a[0]-e[0])*180/Math.PI).toFixed(1),rows:+Math.abs(f[1]-b[1]).toFixed(1)})
  const data=slots.map((s,i)=>{const [x,y]=px(s,heights[i]*(i>=5?encounter215.modelScale:1));return{i,x,y}})
  const masks=!kind&&!t&&!input&&!manual&&!reduced?Array.from({length:64},(_,i)=>i):[0,1,7,18,42,56,63]
  for(const mask of masks)for(const poison of [0,1,7,42,56,63]){
   const pts=data.map((p,i)=>({...p,hidden:i>=5?!!(mask>>(i-5)&1):(mask===42?i!==4:false),badges:i>=5&&!!(poison>>(i-5)&1)})),res=bars(pts,w,h)
   for(let i=0;i<res.length;i++){if(pts[i].hidden)continue;const {width,height}=labelSize215(i,w,h),x=res[i].x,y=res[i].y,hh=height+(pts[i].badges?13:0)
    assert(x-width/2>=5&&x+width/2<=w-5);assert(y-hh>=47);maxShift=Math.max(maxShift,Math.hypot(x-pts[i].x,y-pts[i].y))
    for(let j=i+1;j<res.length;j++)if(!pts[j].hidden){const r=res[j],s=labelSize215(j,w,h),g=Math.max(Math.abs(x-r.x)-(width+s.width)*.5,r.y-s.height-(pts[j].badges?13:0)-y,y-hh-r.y);minGap=Math.min(minGap,g);assert(g>2.5,'overlapping labels '+[w,h,i,j,g])}
   }
   layouts++
  }
 }
}
const html=fs.readFileSync('web/eden184.html','utf8');assert(!html.includes('href="?team=5&amp;enemies=6"'));assert(html.includes('.team215 .hp.hostile.rowLocked215'));assert(!html.includes('href="?team=5"'))
console.log(JSON.stringify({layouts,minGap,maxShift,defaultViews:def}))
