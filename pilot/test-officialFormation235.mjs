// Mounted real model/scene/turn code. Synthetic RAF, instrumented DOM and renderer
// sink. Counts JS work and output equivalence. NOT a GPU benchmark or phone FPS.
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import * as T from 'three'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
const impl=resolve(process.env.MOBILE_SOURCE229||'.'),mod=p=>import(pathToFileURL(resolve(impl,'pilot',p)).href)
const [{E,bar},{load},{mountTeamScene215},{monster},{combatFloor207:hill},{parsePlant223,attach223},{installBossModel224},{createSerpentPack224}]=await Promise.all(['hudFixture213.mjs','fixture212.mjs','teamScene215.js','botany.js','terrainB217.js','fixturePlants223.mjs','bossScene224.js','serpentMotion224.js'].map(mod))
let queries=0,writes=0,changes=0,hiddenWrites=0
const q=E.prototype.querySelector
E.prototype.querySelector=function(...a){queries++;return q.apply(this,a)}
for(const k of ['hidden','disabled','textContent','title']){const mem=new WeakMap();Object.defineProperty(E.prototype,k,{get(){return mem.get(this)},set(v){writes++;if(k==='hidden')hiddenWrites++;if(mem.get(this)!==v)changes++;mem.set(this,v)},configurable:true})}
const assign=E.prototype.setAttribute
E.prototype.setAttribute=function(k,v){writes++;if(this.attrs[k]!==v)changes++;return assign.call(this,k,v)}
const events=o=>{const links={};return Object.assign(o,{addEventListener(k,f){(links[k]??=new Set()).add(f)},removeEventListener(k,f){links[k]?.delete(f)},emit(k,e){for(const f of [...(links[k]??[])])f(e)}})}
E.prototype.insertBefore=function(e,r){this.kids.splice(this.kids.indexOf(r),0,e);e.owner=this}
E.prototype.prepend=function(...x){this.kids.unshift(...x);x.forEach(c=>c.owner=this)}
E.prototype.append=function(...x){this.kids.push(...x);x.forEach(c=>c.owner=this)}
E.prototype.remove=function(){if(this.owner)this.owner.kids.splice(this.owner.kids.indexOf(this),1)}
const find=(o,id)=>{if(o.id===id)return o;for(const c of o.kids){const x=find(c,id);if(x)return x}return null}

import {clone} from 'three/examples/jsm/utils/SkeletonUtils.js'
import {officialFixture234} from './officialFixture235.mjs'
import {writeFileSync} from 'node:fs'
const {TEAM_ALLY_SLOTS215,TEAM_FOE_SLOTS215,teamCamera215,labelSize215,teamBars215}=await mod('teamView215.js')
const {STORY_WORLD_SLOTS236=TEAM_ALLY_SLOTS215}=await mod('authority234.js')
const IDs=[13,26,5,4,28],NAMES=['모세','삼손','다윗','여호수아','아론'],MAPPING=[1,3,0,2,4],HERO_RIGS=['mosesCast143','samsonRig202','davidRig212','joshuaRig213','aaronRig214']
const [width=1291,height=894,speed=1]=process.argv.slice(2).map(Number)
const casesArg=process.env.FORMATION_CASES235||'representative',baseModels=await Promise.all(HERO_RIGS.map(n=>load(n+'.glb')))
const makeModels=()=>baseModels.map(m=>({...m,scene:clone(m.scene)}))
const perms=a=>a.length?a.flatMap((v,i)=>perms(a.filter((_,j)=>i!==j)).map(r=>[v,...r])):[[]]
const allLines=[...perms(IDs),...Array.from({length:5},(_,i)=>i+1).flatMap(i=>IDs.map(id=>Array.from({length:5},(_,j)=>j===i-1?id:null))),[13,null,4,null,28],[null,26,null,5,null],[28,4,13,null,5],[4,null,null,13,26],[null,null,5,26,28]]
const sampleLines=[[13,5,28,26,4],[13,26,5,4,28],[26,4,13,5,28],[4,13,26,28,5],[5,28,4,13,26],[28,5,26,4,13],[null,null,4,null,null],[28,null,13,null,5],[null,26,null,4,null]]
const vars=casesArg==='all'?allLines:casesArg==='representative'?sampleLines:JSON.parse(casesArg)
const silhouettes=process.env.FORMATION_SILHOUETTE235==='1',detailed=process.env.FORMATION_ACTION235==='1',clip=process.env.FORMATION_DUMP235,strict=process.env.FORMATION_EXPECT235==='pass'
let reports=[],framesTotal=0,readyTotal=0,mismatchFrames=0,duplicateFrames=0,labelsFrames=0,absentFrames=0,minReadyGap=Infinity,worst=null,allCasts=0
function world(v){return v.root.getWorldPosition(new T.Vector3())}
const pt=new T.Vector3()
function snapshot(g,scene,camera){scene.updateMatrixWorld(true);let mesh=[]
 for(const [i,u] of g.allies.entries())if(u.hp&&u.root.visible){let parts=[];u.rig.traverseVisible(o=>{if(!o.isMesh||!o.geometry.attributes.position)return;const n=o.geometry.attributes.position.count,p=new Float32Array(n*3);if(o.isSkinnedMesh)o.skeleton.update();for(let j=0;j<n;j++){o.getVertexPosition(j,pt).applyMatrix4(o.matrixWorld);p.set(pt.toArray(),j*3)}parts.push({positions:Array.from(p),indices:Array.from(o.geometry.index?.array||Uint32Array.from({length:n},(_,j)=>j))})});mesh.push({i,id:IDs[i],name:NAMES[i],root:world(u).toArray(),parts,bar:[u.barX229,u.barY229],hp:u.hp})}
 return {w:width,h:height,scene:'actual native skin geometry; no WebGL',matrix:camera.matrixWorldInverse.toArray(),projection:camera.projectionMatrix.toArray(),mesh}}

const W=Math.round(width*.48),H=Math.round(height*.48),maskCache=new Map(),bodyProof=[],ZV=new T.Vector3(),SIL={minVisible:1,minClippedVertices:0,vertices:0,worst:null,anyOverlapCases:0,below95:0,below90:0,minWorldGap:null}
function maskFor(u,i,camera,scene){
 const key=[i,...world(u).toArray().map(x=>x.toFixed(5)),...camera.matrixWorld.elements.map(x=>x.toFixed(6))].join('|')
 if(maskCache.has(key))return maskCache.get(key)
 const zbuf=new Float32Array(W*H).fill(Infinity),pix=[],p=pt,rig=u.rig;let clipped=0,vertices=0
 rig.traverseVisible(o=>{if(!o.isMesh||!o.geometry.attributes.position)return
  const n=o.geometry.attributes.position.count,xy=new Float32Array(n*3),idx=o.geometry.index?.array||Uint32Array.from({length:n},(_,j)=>j)
  if(o.isSkinnedMesh)o.skeleton.update()
  for(let j=0;j<n;j++){o.getVertexPosition(j,p).applyMatrix4(o.matrixWorld).project(camera);const x=(1+p.x)*W/2,y=(1-p.y)*H/2;vertices++;if(x<0||x>=W||y<0||y>=H)clipped++;xy[j*3]=x;xy[j*3+1]=y;xy[j*3+2]=p.z}
  for(let f=0;f<idx.length;f+=3){const a=3*idx[f],b=3*idx[f+1],d=3*idx[f+2],ax=xy[a],ay=xy[a+1],az=xy[a+2],bx=xy[b],by=xy[b+1],bz=xy[b+2],dx=xy[d],dy=xy[d+1],dz=xy[d+2],den=(by-dy)*(ax-dx)+(dx-bx)*(ay-dy)
   if(Math.abs(den)<1e-10)continue
   for(let y=Math.max(0,Math.ceil(Math.min(ay,by,dy)-.5));y<=Math.min(H-1,Math.floor(Math.max(ay,by,dy)-.5));y++)for(let x=Math.max(0,Math.ceil(Math.min(ax,bx,dx)-.5));x<=Math.min(W-1,Math.floor(Math.max(ax,bx,dx)-.5));x++){let u=((by-dy)*(x+.5-dx)+(dx-bx)*(y+.5-dy))/den,v=((dy-ay)*(x+.5-dx)+(ax-dx)*(y+.5-dy))/den,k=1-u-v;if(u<0||v<0||k<0)continue;const at=x+y*W,z=u*az+v*bz+k*dz;if(z<zbuf[at])zbuf[at]=z}
  }
 })
 for(let j=0;j<zbuf.length;j++)if(zbuf[j]!==Infinity)pix.push(j)
 const out={zbuf,pix,vertices,clipped};maskCache.set(key,out);return out
}
function raster(g,scene,camera,line){
 scene.updateMatrixWorld(true)
 const actors=g.allies.flatMap((u,i)=>u.hp&&u.root.visible?[{i,mask:maskFor(u,i,camera,scene)}]:[]),zbuf=new Float32Array(W*H).fill(Infinity),owners=new Int8Array(W*H).fill(-1),covered=new Uint8Array(W*H)
 let overlap=0,vert=0,clips=0
 for(const {i,mask:m} of actors){vert+=m.vertices;clips+=m.clipped;for(const p of m.pix){if(covered[p]++===1)overlap++;const d=m.zbuf[p];if(d<zbuf[p]){zbuf[p]=d;owners[p]=i}}}
 const vis=IDs.map(()=>0);for(const {i,mask:m} of actors)for(const p of m.pix)if(owners[p]===i)vis[i]++
 const result={line,overlapPixels:overlap,w:W,h:H,ratios:actors.map(({i,mask:m})=>({id:IDs[i],visible:vis[i]/m.pix.length,total:m.pix.length,clipped:m.clipped})),vertices:vert,clipped:clips}
 const min=Math.min(...result.ratios.map(r=>r.visible));if(min<SIL.minVisible){SIL.minVisible=min;SIL.worst=result}
 if(overlap)SIL.anyOverlapCases++;if(min<.95)SIL.below95++;if(min<.90)SIL.below90++;SIL.vertices+=vert;SIL.minClippedVertices+=clips;bodyProof.push(result)
}
for(const [caseN,line] of vars.entries()){
 const roots=new Map(),body=new E(),get=q=>{if(q[0]==='#'){const e=find(body,q.slice(1));if(e)return e}if(!roots.has(q)){const e=new E();e.id=q[0]==='#'?q.slice(1):'';roots.set(q,e);body.append(e)}return roots.get(q)}
 const pc=get('#partyCards211'),dock=get('#skills');get('#modeActions210').append(get('#arenaMenu'))
 for(const m of ['moses','samson']){const c=new E();c.className='partyCard211';c.dataset.member=m;c.append(new E('strong'),new E('i'));pc.append(c)}
 for(let i=0;i<4;i++){const b=new E('button');b.append(new E('span'),new E('sub'),new E('svg'));dock.append(b)}
 get('#msg').setAttribute('aria-live','polite');get('#teamTurn210').setAttribute('aria-live','polite');get('#veil .result207').append(new E('small'),get('#again'))
 const allBars=[];globalThis.innerWidth=width;globalThis.innerHeight=height;globalThis.location={search:'?team=5&enemies=6&roster=221&stage=1-1'};globalThis.document=events({body,hidden:false,querySelector:get,querySelectorAll:q=>q==='#partyCards211 .partyCard211'?pc.kids:q==='#bars .hp'?allBars:[],createElement:t=>new E(t)});globalThis.window=events({})
 const jobs=new Map();let jid=0,wall=100
 globalThis.requestAnimationFrame=fn=>{jobs.set(++jid,fn);assert.equal(jobs.size,1);return jid};globalThis.cancelAnimationFrame=id=>jobs.delete(id)
 const tick=()=>{wall+=1000/60;const e=jobs.entries().next().value;if(e){jobs.delete(e[0]);e[1](wall)}}
 const scene=new T.Scene();scene.fog=new T.Fog(0,1,100);const hero={root:new T.Group(),bar:bar()};scene.add(hero.root)
 const foes=Array.from({length:6},(_,i)=>{const f=monster(scene,i>=3,{ground:hill,compact:true,roster218:true});f.bar=bar();return f}),models=makeModels(),plants=await attach223(foes)
 const official=officialFixture234(impl,1,line.filter(Number.isInteger),{line,level:8});assert(official.send('init').ok)
 const auth=official.wire;globalThis.edenAuthority234=auth;globalThis.edenBoot232=official.boot
 const ref=auth.state.units.map(u=>({id:u.id,slot:u.slot,expected:STORY_WORLD_SLOTS236[MAPPING[u.slot]]}))
 assert.deepEqual(ref.map(x=>x.id),line.filter(Number.isInteger),'main canonical formation changed')
 assert.deepEqual(ref.map(x=>x.slot),line.flatMap((id,i)=>id==null?[]:[i]),'formation holes lost')
 let capture=()=>{};const camera=new T.PerspectiveCamera(36,width/height,.1,90)
 const g=mountTeamScene215({authority234:auth,battleSearch222:location.search,scene,hero,foes,models,hill,camera,canvas:{height},renderer:{render(){capture()}},breeze:{},pollen:new T.Group(),sun:{},sunStrength:2,ring:new T.Object3D(),reduceMotion:false}),s=g.state
 allBars.push(...g.allies.map(x=>x.bar),...foes.map(x=>x.bar));if(speed===2)get('#speed216').onclick();assert.equal(g.playback216.state().speed,speed)
 const report={line,ready:0,frames:0,misplaced:0,duplicate:0,missingLabels:0,absent:0,casts:0,detail:[]}
 const errors=[];let firstDump=false,firstSil=false
 function monitor(){
  framesTotal++;report.frames++;const live=g.allies.flatMap((u,i)=>u.hp?[{u,i,id:IDs[i],p:world(u)}]:[])
  const inactive=live.filter(x=>s.action?.actor!==x.i),moved=inactive.filter(x=>{const [a,b]=ref.find(y=>y.id===x.id).expected;return Math.hypot(a-x.p.x,b-x.p.z)>1e-5||Math.abs(hill(a,b)-x.p.y)>1e-5})
  if(moved.length){report.misplaced++;mismatchFrames++}
  let duplicate=[],badLabels=[];for(let a=0;a<live.length;a++){let x=live[a];if(!x.u.root.visible||x.u.bar.hidden||!x.u.bar.querySelector('span').textContent?.startsWith(NAMES[x.i]))badLabels.push(x.id)
   for(let b=0;b<a;b++){let y=live[b],d=x.p.distanceTo(y.p);if(s.phase==='ready')minReadyGap=Math.min(minReadyGap,d);if(d<.03&&(!s.action||!(s.action.actor===x.i||s.action.actor===y.i)))duplicate.push([x.id,y.id])
    const {width:wa,height:ha}=labelSize215(x.i,width,height),{width:wb,height:hb}=labelSize215(y.i,width,height)
    if(!x.u.bar.hidden&&!y.u.bar.hidden&&Math.abs(x.u.barX229-y.u.barX229)<(wa+wb)/2-.2&&x.u.barY229-ha<y.u.barY229-.2&&y.u.barY229-hb<x.u.barY229-.2)badLabels.push([x.id,y.id])
   }}
  let absent=g.allies.flatMap((u,i)=>line.includes(IDs[i])||(!u.root.visible&&u.bar.hidden)?[]:[IDs[i]])
  if(duplicate.length){report.duplicate++;duplicateFrames++}if(badLabels.length){report.missingLabels++;labelsFrames++}if(absent.length){report.absent++;absentFrames++}
  if(s.phase==='ready'){readyTotal++;report.ready++;if(silhouettes&&!firstSil&&report.ready>=3){firstSil=true;raster(g,scene,camera,line)}if(!firstDump&&clip&&caseN===0&&report.ready>=3&&s.story234.turn>=Number(process.env.FORMATION_DUMP_TURN235||0)){firstDump=true;writeFileSync(clip,JSON.stringify({...snapshot(g,scene,camera),line,ref,duplicate,misplaced:moved.map(x=>x.id)}))}}
  if((moved.length||duplicate.length||badLabels.length||absent.length)&&errors.length<3)errors.push({phase:s.phase,turn:s.story234.turn,actor:s.action?.actor,moved:moved.map(x=>({id:x.id,actual:x.p.toArray(),expected:ref.find(y=>y.id===x.id).expected})),duplicate,badLabels,absent})
 }
 capture=monitor;for(let k=0;k<5;k++)tick()
 if(detailed){for(let turn=0;turn<35&&s.phase==='ready';turn++){
  const u=s.story234.units.find(u=>u.id===IDs[s.active]);const k=(s.active===3&&u.skills[1].enabled)?1:u.skills.reduce((best,skill,i)=>skill.enabled?i:best,0);assert(g.playback216.manualCast(k),'allowed skill rejected '+line+' turn '+turn+' '+s.active+' '+k);report.casts++;allCasts++
  for(let n=0;n<700&&s.phase!=='ready'&&s.phase!=='won'&&s.phase!=='lost';n++)tick();assert(['ready','won','lost'].includes(s.phase),'stuck cast');if(s.phase==='ready')tick()
 }}
 report.detail=errors;reports.push(report);if(!worst||report.duplicate>worst.duplicate)worst=report
 g.dispose();for(const f of foes)f.dispose();plants.dispose();assert.equal(jobs.size,0)
}
const out={impl,width,height,speed,cases:reports.length,silhouettes:silhouettes?{...SIL,meshActorSlotCases:maskCache.size,results:bodyProof}:null,framesTotal,readyTotal,mismatchFrames,duplicateFrames,labelsFrames,absentFrames,minReadyGap,allCasts,worst,reports}
if(process.env.FORMATION_OUT235)writeFileSync(process.env.FORMATION_OUT235,JSON.stringify(out));const terse={...out,reports:undefined,silhouettes:out.silhouettes?{...out.silhouettes,results:undefined}:null};console.log(JSON.stringify(terse))
if(strict)assert.equal(mismatchFrames+duplicateFrames+labelsFrames+absentFrames,0,'native formation regression')
