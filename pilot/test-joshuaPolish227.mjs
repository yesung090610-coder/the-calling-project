// Reproducible source checks: exact staged model & skin contacts, parent
// pose, projected viewport, support materials and reusable effect pools.
import assert from 'node:assert/strict'
import * as T from 'three'
import {load} from './fixture212.mjs'
import {attach223} from './fixturePlants223.mjs'
import {createTeamBattle215} from './team215.js'
import {monster,createPlantCache215} from './botany.js'
import {encounter218} from './encounter218.js'
import {combatFloor207 as hill} from './terrainB217.js'
import {TEAM_ALLY_SLOTS215 as A,TEAM_FOE_SLOTS215 as F,teamCamera215,teamBars215} from './teamView215.js'
import {JOSHUA_STAGE221,JOSHUA_STAGE227,createJoshuaStage221} from './joshuaStage221.js'
import {frameJericho221} from './jerichoWall221.js'
import {solarView221,solarView227,skyCutActive221} from './joshuaSun221.js'
const models=()=>Promise.all(['mosesCast143.glb','samsonRig202.glb','davidRig212.glb','joshuaRig213.glb','aaronRig214.glb'].map(load))
const V=(...a)=>new T.Vector3(...a),H=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)
const sc=new T.Scene(),cache=createPlantCache215(),ally=([x,z])=>{const root=new T.Group();root.position.set(x,hill(x,z),z);sc.add(root);return {root,hp:100}}
const W=[320,360,390,667,1146,1280],WH=W.map((x,i)=>[x,[568,800,844,375,760,720][i]])
const allies=A.map(ally),foes=F.map(([x,z],i)=>{const f=monster(sc,i>=3,{ground:hill,compact:true,cache215:cache,roster218:true});f.root.position.set(x,hill(x,z),z);return f})
const pack=await attach223(foes),game=createTeamBattle215({scene:sc,allies,foes,models:await models(),hill,compact:true,joshua220:JOSHUA_STAGE227,encounter:encounter218})
game.update(.08,844,36);sc.updateMatrixWorld(true);assert(game.joshua.polish227)
for(const k of Object.keys(JOSHUA_STAGE221).filter(k=>k!=='create'))assert.equal(JOSHUA_STAGE227[k],JOSHUA_STAGE221[k],k)
const j=game.joshua,stats={hits:0,maxTipGap:0,planted:[],bodyProjection:0,wallDraws:0,wallTriangles:0,wallHeight:0,fractureVertices:0,recipientChecks:0}
const pos=o=>o.getWorldPosition(V())
const Foot=n=>{let match;j.rig.traverse(o=>{if(o.isBone&&o.name.toLowerCase().endsWith(n+'foot'))match=o});assert(match,n);return match}
const left=Foot('left'),right=Foot('right')
const camSnapshots=(width,height,kind,t,dur)=>{
 const cam=new T.PerspectiveCamera(36,width/height,.1,90),st={input:0,manual:false,reduced:false,kind,samson:false,t,dur,zoom:0,active:3,allies,foes}
 frameJericho221(cam,teamCamera215(cam,st),st);cam.updateMatrixWorld()
 const worldp=[...allies,...foes].map((u,i)=>{const p=pos(u.root);p.y+=[2.55,2.55,2.16,2.57,2.52,1.86,1.86,1.86,2.14,2.14,2.14][i]*(i>=5?.82:1);p.project(cam);return {i,x:(1+p.x)*width/2,y:(1-p.y)*height/2}})
 const pad=width<600?90:height<470?58:65,bars=teamBars215(worldp,width,height,pad)
 for(const p of bars){assert(Number.isFinite(p.x)&&Number.isFinite(p.y));assert(p.x>=0&&p.x<=width&&p.y>=0&&p.y<=height);stats.bodyProjection++}
 return cam
}
function visiblePool(x){let calls=0,tris=0;x.traverseVisible(o=>{if(!o.isMesh||o.isInstancedMesh&&o.count===0)return
 const dt=o.material.side===T.DoubleSide&&o.material.transparent&&!o.material.forceSinglePass?2:1
 const total=o.geometry.index?.count??o.geometry.attributes.position.count,n=Math.min(total,o.geometry.drawRange.count)
 calls+=dt;tris+=dt*n*(o.isInstancedMesh?o.count:1)/3})
 return [calls,tris]
}
// Combat's actual live tagged surface, not unit-root/radius substitute.
for(let target=0;target<6;target++){
 const a=j.begin(0,foes[target],foes);let x0,y0,span=0,span2=0
 for(let n=1;n<=Math.ceil(a.dur*120);n++){
  const t=Math.min(a.dur,n/120);j.frame(t);sc.updateMatrixWorld(true)
  const l=pos(left),r=pos(right)
  if(t>=1.158&&t<=1.475){if(!x0){x0=l;y0=r}span=Math.max(span,H(l,x0));span2=Math.max(span2,H(r,y0));assert(l.y>hill(l.x,l.z)-.025&&r.y>hill(r.x,r.z)-.025,'feet below floor')}
  if(n%12===0)for(const [w,h] of WH)camSnapshots(w,h,0,t,a.dur)
 }
 stats.planted.push([+span.toFixed(4),+span2.toFixed(4)])
 // Re-run with exact hit entry, so the VFX contact latch is checked on the same
 // frame the actual game displays and applies damage.
 j.finish();j.begin(0,foes[target],foes);j.frame(1.29);j.frame(a.contact,true);sc.updateMatrixWorld(true)
 const point=foes[target].plantImpact223(V()),tip=pos(j.bladeContact),impact=j.impactPoint(),glint=j.edge.contact(V())
 const gap=Math.max(point.distanceTo(tip),tip.distanceTo(impact),tip.distanceTo(glint))
 assert(gap<.025,JSON.stringify({target,gap}));stats.hits++;stats.maxTipGap=Math.max(stats.maxTipGap,gap)
 assert(j.edge.mesh.visible&&j.edge.mesh.geometry.drawRange.count<196);j.finish();assert(!j.edge.mesh.visible)
}
assert(stats.planted.every(([a,b])=>a<.105&&b<.125),JSON.stringify(stats.planted))
const rite=j.rite,wall=j.begin(1,foes[0],foes)
for(let n=0;n<=Math.ceil(wall.dur*120);n++){
 const t=Math.min(wall.dur,n/120);j.frame(t);sc.updateMatrixWorld()
 const [calls,tris]=visiblePool(rite.pool);stats.wallDraws=Math.max(stats.wallDraws,calls);stats.wallTriangles=Math.max(stats.wallTriangles,tris)
 if(t>=.57&&t<2.53)assert.equal(rite.stones.count,159)
 if(rite.fort.split.visible){assert(t>.8&&t<1.78);stats.fractureVertices=Math.max(stats.fractureVertices,rite.fort.split.geometry.drawRange.count)}
 if(n%9===0)for(const [w,h] of WH)camSnapshots(w,h,1,t,wall.dur)
}
assert.equal(rite.fort.layout.length,159);assert(stats.wallDraws<=6&&stats.wallTriangles<17000)
assert(stats.fractureVertices>120)
function wcent(t){j.frame(t);const m=new T.Matrix4();return rite.fort.layout.map(p=>{rite.stones.getMatrixAt(p.i,m);return V().setFromMatrixPosition(m)})}
const a=wcent(.75),b=wcent(1.25),d=wcent(1.63),e=wcent(2.26)
stats.wallHeight=+(Math.max(...a.map((x,i)=>x.y+rite.fort.layout[i].h/2))-rite.fort.layout[0].base).toFixed(3)
assert(stats.wallHeight>5.9&&stats.wallHeight<6.15,String(stats.wallHeight));assert(a.some((p,i)=>p.y-b[i].y>.04));assert(d.some((p,i)=>H(p,a[i])>.45))
assert(e.every(p=>p.y<hill(p.x,p.z)+2.45),String(Math.max(...e.map(p=>p.y-hill(p.x,p.z)))));j.finish();assert.equal(visiblePool(rite.pool)[0],0)
// One eligible recipient, including ordinary selection, first ally KO,
// and Joshua alone. Real GLB materials retain the exact uniform for the cast.
const original=allies.map(u=>u.hp)
function uniforms(u){const f=[];u.root.traverse(o=>{if(!o.isSkinnedMesh)return;for(const m of(Array.isArray(o.material)?o.material:[o.material])){
 const shader={uniforms:{},fragmentShader:T.ShaderLib.standard.fragmentShader};m.onBeforeCompile(shader,null)
 if(shader.uniforms.joshuaRim227){assert(shader.fragmentShader.includes('outgoingLight += vec3(1., .68, .29)'));f.push(shader.uniforms.joshuaRim227.value)}
 }});return f}
for(const living of [[0,1,2,3,4],[1,2,3,4],[4,3],[3]]){
 for(const [i,u]of allies.entries())u.hp=living.includes(i)?original[i]:0
 const st=j.begin(2,foes[0],foes),sun=rite.solar.mesh.material.uniforms
 assert.equal(rite.focus.recipient(),allies[living.find(i=>i!==3)??3])
 for(const [width,height] of WH){
  rite.solar.setView(width,height);j.frame(1.19)
  assert(skyCutActive221(.56)&&!skyCutActive221(1.91));assert(rite.sky.visible)
  const n=solarView227(width,height),o=solarView221(width,height)
  assert(n.sunR>o.sunR*1.09&&n.sunX-n.sunR>0&&n.sunX+n.sunR<width&&n.sunY-n.sunR>=63.999999)
  const v=sun.sun.value.clone();j.frame(1.52);assert.equal(sun.sun.value.distanceTo(v),0)
 }
 assert(!rite.focus.beam.visible);j.frame(2.02);assert(!rite.sky.visible&&rite.focus.beam.visible)
 assert.equal(rite.blessing.count,2);assert.equal(rite.focus.beam.geometry.drawRange.count,36)
 for(const x of allies){const a=uniforms(x);assert(a.length>0);assert(a.every(y=>x===rite.focus.recipient()?y>.85:y===0));stats.recipientChecks+=a.length}
 j.finish();for(const x of allies)assert(uniforms(x).every(v=>v===0));assert.equal(visiblePool(rite.pool)[0],0)
}
allies.forEach((x,i)=>x.hp=original[i]);game.dispose();for(const f of foes)f.dispose();assert(cache.dispose());pack.dispose()
sc.traverse(o=>{if(o.name.includes('Joshua 227 /')||o.name.includes('Gibeon 227 /'))assert.fail('disposed pooled effect leaked')})
console.log('PASS actual Joshua sword at every plant, planted stride, 159 physical wall stones, one solar recipient and cleanup',JSON.stringify(stats))
