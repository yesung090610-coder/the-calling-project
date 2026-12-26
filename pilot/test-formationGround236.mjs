// Position-only independent check. No rendering, network or persistence.
import assert from 'node:assert/strict'
import * as T from 'three'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
const impl=resolve(process.env.MOBILE_SOURCE229||'.'),mod=p=>import(pathToFileURL(resolve(impl,'pilot',p)).href)
const {TEAM_ALLY_SLOTS215:A,TEAM_FOE_SLOTS215:F}=await mod('teamView215.js'),{STORY_WORLD_SLOTS236:B}=await mod('authority234.js'),{combatFloor207:hill}=await mod('terrainB217.js')
assert(B,'requires official-only B world table')
const M=[1,3,0,2,4],C=M.map(i=>B[i]),E=[[3.14,-1.08],[2.55,.94],[2.11,4.48],[6.25,.7],[4.7,5.8],[4.6,2.4]]
const avg=a=>a.reduce((s,[x,z])=>[s[0]+x/a.length,s[1]+z/a.length],[0,0]),a=avg(C),f=avg(F),d=new T.Vector2(f[0]-a[0],f[1]-a[1]).normalize(),row=([x,z])=>d.x*x+d.y*z,span=a=>Math.max(...a)-Math.min(...a)
const footprint=[],paths=[]
for(const [x,z] of [...C,...F,...E])for(let k=0;k<64;k++)footprint.push(hill(x+Math.sin(k*Math.PI/32)*.75,z+Math.cos(k*Math.PI/32)*.75))
for(const [x,z] of C)for(const [u,v] of [...F,...E])for(let t=0;t<=100;t++)paths.push(hill(x+(u-x)*t/100,z+(v-z)*t/100))
const minGap=arr=>Math.min(...arr.flatMap((p,i)=>arr.slice(i+1).map(q=>Math.hypot(p[0]-q[0],p[1]-q[1]))))
const report={a:A,b:B,allyDepthGap:Math.min(...C.slice(0,2).map(row))-Math.max(...C.slice(2).map(row)),frontSpread:span(C.slice(0,2).map(row)),rearSpread:span(C.slice(2).map(row)),sampleFeet:footprint.length,minFootprint:Math.min(...footprint),straightPathPoints:paths.length,minPath:Math.min(...paths),water:-.17,rootGapAllies:minGap(C),bossMinGap:minGap(E)}
assert.equal(JSON.stringify(A),JSON.stringify([[-3.65,-.4],[-1.3,1.6],[-2.61,-1.78],[-1.25,-1.77],[-3.7,1.14]]),'standalone formation changed')
assert(report.allyDepthGap>1.5&&report.frontSpread<.5&&report.rearSpread<.25)
assert(report.minFootprint>-.13&&report.minPath>-.13)
assert(report.rootGapAllies>1.45&&report.bossMinGap>2)
console.log(JSON.stringify(report))
