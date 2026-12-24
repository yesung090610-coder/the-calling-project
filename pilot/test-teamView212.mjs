import assert from 'node:assert/strict'
import fs from 'node:fs'
import * as T from 'three'
import {TEAM_ALLY_SLOTS210,TEAM_FOE_SLOTS210,teamCamera210} from './teamView210.js'
import {TEAM_ALLY_SLOTS212 as party,TEAM_FOE_SLOTS212 as enemy,DAVID_HEIGHT212,teamCamera212,teamBars212,mountParty212,DAVID_SKILL_ICONS212,DAVID_SKILL_COLORS212} from './teamView212.js'
const V=(...a)=>new T.Vector3(...a),world=[...party,...enemy].map(([x,z])=>V(x,0,z)),heights=[2.55,2.55,DAVID_HEIGHT212+.13,1.86,2.14]
assert.deepEqual(party.slice(0,2),TEAM_ALLY_SLOTS210)
assert.equal(enemy,TEAM_FOE_SLOTS210);assert.equal(teamCamera212,teamCamera210)
const html=fs.readFileSync('web/eden184.html','utf8')
assert(!html.includes('id="teamEntry212" href="?team=3"'));assert(!html.includes('id="switchDuo212" href="?team=1"'));assert.equal((html.match(/class="partyCard211" role="img"/g)||[]).length,2);assert.equal(DAVID_SKILL_ICONS212.length,3);assert.equal(new Set(DAVID_SKILL_COLORS212).size,3)
const portrait={dataset:{},classList:{remove(){}},style:{setProperty(k,v){this[k]=v}},querySelector(){return this.caption??={}},setAttribute(k,v){this[k]=v}}
const list={lastElementChild:{cloneNode:()=>portrait},querySelector:()=>list.added||null,appendChild(el){this.added=el;this.n=(this.n||0)+1}}
const doc={querySelector:()=>list};assert.equal(mountParty212(doc),portrait);assert.equal(mountParty212(doc),portrait);assert.equal(list.n,1);assert.equal(portrait.caption.textContent,'다윗');assert(portrait.style['--david-art212'].startsWith('url(data:image/webp;base64,UklGR'))
let checks=0,order=0,minBetween=Infinity,minHudGap=Infinity,minFootMargin=Infinity;const measured=[]
const phases=[[null,false,0,1,0],[0,false,.55,1.48,.033],[1,false,1.22,2.6,-.055],[2,false,1.69,2.38,.10],[3,false,1,2.5,.03],[0,true,.8,1.52,.035],[1,true,.52,2.86,0],[1,true,1.48,2.86,0],[2,true,.32,2.34,0],[2,true,1.12,2.34,-.09],[2,true,2.12,2.34,0]]
for(const [w,h] of [[320,568],[360,780],[390,844],[667,375],[1146,760],[1280,720]]){
 const c=new T.PerspectiveCamera(36,w/h,.1,90),bw=w<600?w<=340?61:66:h<470?68:80,bh=w<600?27:29
 for(const [input,manual,reduced] of [[0,false,false],[.43,true,false],[-.12,false,false],[.59,true,false],[0,false,true],[.43,true,true]])for(const [kind,samson,t,dur,zoom] of phases){
  teamCamera212(c,{input,manual,reduced,kind,samson,t,dur,zoom})
  const px=v=>{v=v.clone().project(c);return {x:(1+v.x)*w/2,y:(1-v.y)*h/2}}
  const feet=world.map(px),d=feet[2];const crest=px(world[2].clone().add(V(0,DAVID_HEIGHT212,0)))
  for(const b of feet.slice(3)){assert(d.x>b.x&&d.y>b.y,'David must stay with allies, facing the enemy line');order++}
  for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)minBetween=Math.min(minBetween,Math.hypot(feet[i].x-feet[j].x,feet[i].y-feet[j].y))
  minFootMargin=Math.min(minFootMargin,h-d.y);assert(crest.y>50,'David head under route panel');assert(d.x>=20&&d.x<=w-20&&d.y<h-5,'David outside viewport')
  if(w<600)assert(d.y<h-117,'David feet behind the command dock')
  if(!kind&&!t&&!input&&!manual&&!reduced){measured.push({w,h,davidFeet:[Math.round(d.x),Math.round(d.y)],height:Math.round(d.y-crest.y)});assert(d.x<feet[0].x&&d.y>feet[1].y,'new distinct rear echelon')}
  for(const mask of [0,1,2,4,7,8,16,21,31])for(const status of [0,8,16,24]){
   const pts=world.map((p,i)=>({...px(p.clone().add(V(0,heights[i],0))),i,hidden:!!(mask>>i&1),badges:!!(status>>i&1)})),pos=teamBars212(pts,w,h)
   for(let i=0;i<5;i++){if(pts[i].hidden)continue;const a=pos[i];assert(a.x>=bw/2+6&&a.x<=w-bw/2-6);for(let j=i+1;j<5;j++)if(!pts[j].hidden){const b=pos[j],gap=Math.max(Math.abs(a.x-b.x)-bw,Math.max((b.y-bh-(pts[j].badges?13:0))-a.y,(a.y-bh-(pts[i].badges?13:0))-b.y));minHudGap=Math.min(minHudGap,gap);assert(gap>=-.001,'health bars overlap: '+JSON.stringify([w,h,kind,input,i,j,gap]))}}
   checks++
  }
 }
}
console.log('PASS team3: '+checks+' 5-HP layouts, '+order+' David vs enemy ordering probes; min labels '+minHudGap.toFixed(1)+'px, allied foot centers '+minBetween.toFixed(1)+'px, bottom frame margin '+minFootMargin.toFixed(1)+'px; old party/camera identical; single accessible David portrait.')
console.log(measured)
