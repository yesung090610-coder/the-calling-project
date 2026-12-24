// Shipping camera and VFX adapters only. No substitute GPU or fabricated render.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import * as T from 'three'
import {JOSHUA_STAGE221,createJoshuaStage221} from './joshuaStage221.js'
import {skyCutActive221} from './joshuaSun221.js'
import {frameJericho221} from './jerichoWall221.js'
import {JOSHUA_RULES220} from './joshuaRules220.js'
import {teamCamera215,TEAM_ALLY_SLOTS215 as A,TEAM_FOE_SLOTS215 as F} from './teamView215.js'
import {combatFloor207 as hill} from './terrainB217.js'
for(const name of Object.keys(JOSHUA_RULES220).filter(k=>k!=='create'))assert.strictEqual(JOSHUA_STAGE221[name],JOSHUA_RULES220[name],name)
const scene=new T.Scene(),unit=([x,z])=>{const root=new T.Group();root.position.set(x,hill(x,z),z);scene.add(root);return{root,hp:100}},allies=A.map(unit),foes=F.map(unit),s=createJoshuaStage221(scene,hill,{allies,foes})
const budgets={1:[0,0],2:[0,0]},nVisible=o=>{let n=0;o.traverseVisible(x=>{if(x.isMesh&&(!x.isInstancedMesh||x.count))n++});return n}
assert.equal(nVisible(s.pool),0)
function budget(o,id){let draws=0,tri=0
 o.traverseVisible(x=>{if(!x.isMesh||x.isInstancedMesh&&!x.count)return;const m=x.material,pass=m.transparent&&m.side===T.DoubleSide&&!m.forceSinglePass?2:1,instances=x.isInstancedMesh?x.count:1;draws+=pass;tri+=pass*instances*(x.geometry.index?.count??x.geometry.attributes.position.count)/3})
 budgets[id][0]=Math.max(budgets[id][0],draws);budgets[id][1]=Math.max(budgets[id][1],tri)
}
// Verify the real sky-cut shader and its fixed middle, rather than a drawing mock.
const actualCam=new T.PerspectiveCamera(36,390/844,.1,90);teamCamera215(actualCam,{allies,foes})
s.solar.frame(1.14);s.solar.mesh.onBeforeRender({getSize:v=>v.set(390,844)},scene,actualCam)
const uniforms=s.solar.mesh.material.uniforms,disk=uniforms.sun.value.clone(),hold=uniforms.flow.value
assert(disk.z>=60&&disk.x>=disk.z&&disk.x+disk.z<=390)
assert(!s.solar.mesh.material.depthWrite&&s.solar.mesh.material.forceSinglePass)
s.solar.frame(1.88);assert.equal(uniforms.flow.value,hold);assert(uniforms.sun.value.equals(disk))
assert(!skyCutActive221(0,false)&&skyCutActive221(1.14,false)&&!skyCutActive221(2.46,false));assert(!skyCutActive221(0,true)&&skyCutActive221(1.14,true)&&!skyCutActive221(2.46,true))
s.solar.frame(2.46);assert(!s.solar.group.visible);s.solar.clear()
const geometry=new Set(),meshes=new Set(),count=()=>s.pool.traverse(o=>{if(o.isMesh){meshes.add(o);geometry.add(o.geometry)}})
count();const before=[meshes.size,geometry.size]
for(const id of [1,2])for(const living of [foes,foes.slice(3)])for(const scale of [1,2]){
 const a={kind:id,contact:JOSHUA_RULES220.contacts[id],dur:JOSHUA_RULES220.durations[id],allies,foes:living};s.start(a)
 for(let t=0;t<=a.dur;t+=scale/60){if(id===1)s.wall(t,a);else s.daylight(t,a);if(t>.95&&t<1.3)assert(nVisible(s.pool)>0);budget(s.pool,id);count()}
 if(id===1){s.wall(a.contact,a);const hit=s.impact(a);assert.equal(hit.length,living.length);for(const [i,v] of hit.entries()){const p=living[i].root.position;assert(Math.abs(v.x-p.x)<1e-5&&Math.abs(v.z-p.z)<1e-5);assert(Math.abs(v.y-hill(p.x,p.z)-.035)<1e-5)}}
 else {s.daylight(1.45,a);assert.equal(s.blessing.count,6)}
 s.clear();assert.equal(nVisible(s.pool),0)
}
assert.deepEqual([meshes.size,geometry.size],before,'no per-cast geometry or mesh growth')
let comparisons=0,cinema=0,maxOffset=0,reducedCount=0;const still=new Map()
for(const [w,h] of [[320,568],[360,800],[390,844],[667,375],[1146,760]])for(const input of [-.12,0,.43,.59])for(const t of [0,.56,1.39,1.4,1.63,2.62])for(const [active,kind,reduced] of [[3,1,false],[3,1,true],[3,0,false],[3,2,false],[0,1,false],[1,1,false]]){
 const st={input,manual:input!==0,reduced,kind,samson:active===1,t,dur:2.62,zoom:0,active,allies,foes}
 const a=new T.PerspectiveCamera(36,w/h,.1,90),b=a.clone(),p=teamCamera215(a,st),q=frameJericho221(b,teamCamera215(b,st),st)
 assert(Number.isFinite(q.focus)&&q.focus>0);assert(b.matrixWorld.elements.every(Number.isFinite))
 const offset=a.position.distanceTo(b.position)
 if(active!==3||kind!==1||t===0||t>=2.62){assert.deepEqual(a.matrixWorld.elements,b.matrixWorld.elements);assert.deepEqual(a.projectionMatrix.elements,b.projectionMatrix.elements);assert.equal(p.focus,q.focus);comparisons++}
 else if(reduced){assert(offset>0);const key=[w,h,input].join(':');if(still.has(key))assert.deepEqual(b.matrixWorld.elements,still.get(key),'no interpolation in reduced-motion cut');else still.set(key,b.matrixWorld.elements.slice());reducedCount++}
 else{maxOffset=Math.max(maxOffset,offset);if(offset>1e-6)cinema++}
}
assert(cinema>0);assert(budgets[1][0]<=6&&budgets[1][1]<=18000);assert(budgets[2][0]<=3&&budgets[2][1]<=800);console.log('peak VFX-only submitted passes/triangles (excludes game scene/shadows; not GPU FPS)',budgets)
s.dispose();assert(!s.pool.parent)
const html=await readFile(new URL('../web/eden184.html',import.meta.url),'utf8');assert(html.includes('id="currentMode222"'));assert(!html.includes('href="?team='));const activeVersion=html.match(/name="calling-pilot-candidate" content="(\d+)"/)[1];assert(html.includes('eden184.js?v='+activeVersion))
console.log('PASS v221 isolated VFX; real contact preserved, full/late-rank, both speeds, cleanup/reuse;',before,'pool meshes/geometries;',comparisons,'unmodified camera samples;',cinema,'animated samples;',reducedCount,'reduced-motion stationary samples; max offset',maxOffset.toFixed(3))
