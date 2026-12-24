// Two-party registration / visibility tests for fixed scene-space slots and
// projected HUD. Actual skinned contacts, missiles and combat are additionally
// tested in test-teamIndependent210 and test-teamCore210.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import * as T from 'three'
import {TEAM_ALLY_SLOTS210,TEAM_FOE_SLOTS210,teamCamera210,teamBars210} from './teamView210.js'
import {ALLY_STANCE209} from './battleView207.js'
const V=(...v)=>new T.Vector3(...v),slots=[...TEAM_ALLY_SLOTS210,...TEAM_FOE_SLOTS210].map(([x,z])=>V(x,0,z)),F=V(Math.sin(ALLY_STANCE209),0,Math.cos(ALLY_STANCE209))
const html=fs.readFileSync('web/eden184.html','utf8')
for(const s of ['id="teamTurn210"','id="currentMode222"','class="eyebrow207"','#menuPanel #teamExit210,#teamTurn210{display:none}','.hp.friendly.teamActive span:before','.team210 #heroSelect','.team210 #menuPanel #teamExit210{display:flex}'])assert(html.includes(s),s)
let calls=0,ordered=0,minAlly=Infinity,smallGap=Infinity,separation=Infinity,lo=90,hi=0
const by=[]
for(const [w,h] of [[320,568],[360,780],[390,844],[667,375],[1146,760],[1280,720]]){
 const c=new T.PerspectiveCamera(36,w/h,.1,90),bw=w<600?w<=340?61:66:h<470?68:80,bh=w<600?27:29
 for(const [input,manual,reduced] of [[0,false,false],[.43,true,false],[-.12,false,false],[.59,true,false],[0,false,true],[.43,true,true]])for(const [kind,samson,t,dur,zoom] of [[null,false,0,1,0],[0,false,.55,1.48,.033],[1,false,1.22,2.6,-.055],[2,false,1.69,2.38,.10],[3,false,1,2.5,.03],[0,true,.8,1.52,.035],[1,true,.52,2.86,0],[1,true,1.48,2.86,w<h?.055:-.16],[2,true,.32,2.34,0],[2,true,1.12,2.34,w<h?.035:-.18],[2,true,2.12,2.34,0]]){
  const desc=teamCamera210(c,{input,manual,reduced,kind,samson,t,dur,zoom});assert(Number.isFinite(desc.focus))
  const point=v=>{const q=v.clone().project(c);return {x:w*(q.x+1)/2,y:h*(1-q.y)/2}}
  const feet=slots.map(point);for(const a of feet.slice(0,2))for(const e of feet.slice(2)){assert(a.x>e.x&&a.y>e.y,'ally lower right of both enemies');ordered++}
  const compact=w<600
  const allies=Math.hypot(feet[0].x-feet[1].x,feet[0].y-feet[1].y);minAlly=Math.min(minAlly,allies)
  if(kind===null&&!input&&!manual&&!reduced){
   const mid=slots[0].clone().add(slots[1]).multiplyScalar(.5),end=point(mid.clone().add(F)),centre=point(mid),dy=centre.y-end.y,dx=centre.x-end.x
   const a=Math.atan2(dy,dx)*180/Math.PI
   assert(a>=27&&a<=37,'party should actually face diagonally upper-left, not just be located at right');lo=Math.min(lo,a);hi=Math.max(hi,a)
   assert(allies>w*.105&&allies<w*.43,'two separate but compact real allies')
   by.push({w,h,feet:feet.slice(0,2).map(p=>[Math.round(p.x),Math.round(p.y)]),forwardAngle:+a.toFixed(1)})
  }
  const pts=slots.map((v,i)=>({i,...point(v.clone().add(V(0,[2.55,2.55,1.86,2.14][i],0)))}))
  for(const mask of [0,1,2,4,8,3,12]){
   const q=pts.map(p=>({...p,hidden:!!(mask&(1<<p.i))})),out=teamBars210(q,w,h)
   for(let i=0;i<q.length;i++)if(!q[i].hidden){const p=out[i];assert(p.x-bw/2>=0&&p.x+bw/2<=w&&p.y-bh>0&&p.y<h,'HUD within view')
    if(compact)assert(p.y<=h-132,'HP/skills conflict');else if(p.y>h*.2&&p.y<h*.88)assert(p.x+bw/2<=w-(h<470?77:101),'HP under rail')
    for(let j=0;j<i;j++)if(!q[j].hidden){const b=out[j],dx=Math.abs(p.x-b.x),dy=Math.abs(p.y-b.y);assert(dx>=bw||dy>=bh,'HP labels collide');separation=Math.min(separation,Math.hypot(dx,dy));smallGap=Math.min(smallGap,Math.max(dx-bw,dy-bh))}
   }calls++
  }
 }
}
console.log('PASS v210: '+calls+' four-HP layouts, '+ordered+' ally/enemy order pairs; min team centre separation '+minAlly.toFixed(1)+'px; HUD gutter '+smallGap.toFixed(1)+'px. Actual team screen facing '+lo.toFixed(1)+'–'+hi.toFixed(1)+' degrees.');console.log(JSON.stringify(by))
