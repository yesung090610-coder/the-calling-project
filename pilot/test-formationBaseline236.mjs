// Mounted real model/scene/turn code. Synthetic RAF, instrumented DOM and renderer
// sink. Counts JS work and output equivalence. NOT a GPU benchmark or phone FPS.
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import * as T from 'three'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
const impl=resolve(process.env.MOBILE_SOURCE229||'.'),mod=p=>import(pathToFileURL(resolve(impl,'pilot',p)).href)
const [{E,bar},{load},{mountTeamScene215},{monster},{combatFloor207:hill},{parsePlant223,attach223},{installBossModel224,OFFICIAL_BOSS_SLOT236},{createSerpentPack224}]=await Promise.all(['hudFixture213.mjs','fixture212.mjs','teamScene215.js','botany.js','terrainB217.js','fixturePlants223.mjs','bossScene224.js','serpentMotion224.js'].map(mod))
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
const [w='390',sp='1',bossArg='1-1']=process.argv.slice(2),width=Number(w),speed=Number(sp),boss=bossArg==='1-10',height=({320:568,360:800,390:844,667:375,1146:760,1291:894})[width],roots=new Map(),body=new E(),get=q=>{if(q[0]==='#'){const e=find(body,q.slice(1));if(e)return e}if(!roots.has(q)){const e=new E();e.id=q[0]==='#'?q.slice(1):'';roots.set(q,e);body.append(e)}return roots.get(q)}
const pc=get('#partyCards211'),dock=get('#skills');get('#modeActions210').append(get('#arenaMenu'))
for(const m of ['moses','samson']){const c=new E();c.className='partyCard211';c.dataset.member=m;c.append(new E('strong'),new E('i'));pc.append(c)}
for(let i=0;i<4;i++){const b=new E('button');b.append(new E('span'),new E('sub'),new E('svg'));dock.append(b)}
get('#msg').setAttribute('aria-live','polite');get('#teamTurn210').setAttribute('aria-live','polite')
const allBars=[];globalThis.innerWidth=width;globalThis.innerHeight=height;globalThis.location={search:'?team=5&enemies=6&roster=221&stage='+bossArg};globalThis.document=events({body,hidden:false,querySelector:get,querySelectorAll:q=>q==='#partyCards211 .partyCard211'?pc.kids:q==='#bars .hp'?allBars:[],createElement:t=>new E(t)});globalThis.window=events({})
const jobs=new Map();let jid=0,wall=100,callbacks=0,renders=0
globalThis.requestAnimationFrame=fn=>{jobs.set(++jid,fn);assert.equal(jobs.size,1);return jid};globalThis.cancelAnimationFrame=id=>jobs.delete(id)
const tick=()=>{wall+=1000/60;const e=jobs.entries().next().value;if(e){jobs.delete(e[0]);callbacks++;e[1](wall)}}
const scene=new T.Scene();scene.fog=new T.Fog(0,1,100);const hero={root:new T.Group(),bar:bar()};scene.add(hero.root)
const foes=Array.from({length:6},(_,i)=>{const f=monster(scene,i>=3,{ground:hill,compact:true,roster218:true});f.bar=bar();return f}),models=await Promise.all(['mosesCast143','samsonRig202','davidRig212','joshuaRig213','aaronRig214'].map(n=>load(n+'.glb')))
const plants=await attach223(foes),pack=boss?await createSerpentPack224(await parsePlant223('serpentBoss224.glb'),{ground:hill}):null,visual=boss?installBossModel224(foes,pack,hill,OFFICIAL_BOSS_SLOT236):null
const off='full',roster=process.env.PLACEMENT_ROSTER236?JSON.parse(process.env.PLACEMENT_ROSTER236):[13,5,28,26,4],official=off?(await import('./officialFixture234.mjs')).officialFixture234(impl,boss?10:1,roster,{level:Number(process.env.PLACEMENT_LEVEL236||50)}):null
let authority=null;if(official){const init=official.send('init');assert(init.ok);authority=official.wire;globalThis.edenAuthority234=authority;globalThis.edenBoot232=official.boot}
if(official){const res=get('#veil .result207');res.append(new E('small'),get('#again'))}
let capture=()=>{};const camera=new T.PerspectiveCamera(36,width/height,.1,90)
const g=mountTeamScene215({...authority?{authority234:authority}:{},battleSearch222:location.search,bossVisual224:visual,scene,hero,foes,models,hill,camera,canvas:{height},renderer:{render(){renders++;capture()}},breeze:{},pollen:new T.Group(),sun:{},sunStrength:2,ring:new T.Object3D(),reduceMotion:false}),s=g.state
allBars.push(...g.allies.map(x=>x.bar),...foes.map(x=>x.bar))

import {writeFileSync} from 'node:fs'
const {TEAM_ALLY_SLOTS215:legacySlots,TEAM_FOE_SLOTS215,teamCamera215,labelSize215}=await mod('teamView215.js');const {STORY_WORLD_SLOTS236}=await mod('authority234.js');const TEAM_ALLY_SLOTS215=STORY_WORLD_SLOTS236??legacySlots
const IDs=[13,26,5,4,28],P=new T.Vector3(),ref=authority.state.units.map(u=>({id:u.id,slot:u.slot}))
const out=[],stat={frames:0,ready:0,action:0,counter:0,passiveMisplacements:0,bodyMissing:0,roleMismatch:0,badHP:0,labelPairs:0,duplicateRoots:0,minPassiveDistance:Infinity,minActiveFriendDistance:Infinity,skillKinds:{},bossTargets:[],bossCounterSamples:{},bossCounterEvents:[],canonicalCases:0,errors:[]}
const mapping=[1,3,0,2,4],expectedBoss={0:[4.6,2.4],1:[3.14,-1.08],2:[2.55,.94],3:[2.11,4.48],4:[6.25,.70],5:[4.70,5.80]}
let nearPair=null;const V=(...p)=>new T.Vector3(...p),monitor=()=>{
 stat.frames++;if(s.phase==='ready')stat.ready++;if(s.phase==='cast')stat.action++;if(s.phase==='counter'){stat.counter++;if(s.counter?.boss224){const c=s.counter,slot=g.foes.findIndex(f=>f.boss224),kind=c.boss224.id,key=s.wave+':'+s.story234.turn+':'+kind;stat.bossCounterSamples[kind]=(stat.bossCounterSamples[kind]||0)+1;if(!stat.bossCounterEvents.includes(key))stat.bossCounterEvents.push(key);if(slot<0||c.targets[slot]==null||c.targets.some((t,i)=>i!==slot&&t!=null)){stat.roleMismatch++;if(stat.errors.length<12)stat.errors.push({bossCounter:true,slot,targets:c.targets,kind})}}}
 const active=s.action?.actor,units=[...g.allies,...g.foes],live=units.flatMap((u,i)=>u.hp?[{u,i,p:u.root.getWorldPosition(V())}]:[])
 const errors=[]
 for(const x of live){const {u,i,p}=x
  if(!u.root.visible){stat.bodyMissing++;errors.push(['missing',i])}
  if(i<5&&i!==active){const slot=ref.find(v=>v.id===IDs[i])?.slot;if(slot===undefined){stat.bodyMissing++;continue}const [a,b]=TEAM_ALLY_SLOTS215[mapping[slot]],dist=p.distanceTo(V(a,hill(a,b),b));if(dist>1e-5){stat.passiveMisplacements++;errors.push(['ally',i,dist])}}
  if(i>=5&&s.phase==='ready'){
   const v=s.story234.foes.find(z=>z.id===u.storyId234);if(!v||u.hp!==v.hp||u.row!==v.row){stat.badHP++;errors.push(['fooHP',i])}
   const role=v?.kind,group=u.getPlantRig223?.()?.group,names=[];group?.traverseVisible(o=>{if(o.isMesh)names.push(o.name)})
   if(role==='boss'?group?.name!=='serpentBoss224':!names.some(n=>n.startsWith(role+'223 '))){stat.roleMismatch++;errors.push(['role',i,role,names.slice(0,2)])}
   const [a,b]=s.wave===3&&boss?expectedBoss[u.storyId234]:TEAM_FOE_SLOTS215[i-5]
   if(p.distanceTo(V(a,hill(a,b),b))>1e-5){stat.passiveMisplacements++;errors.push(['enemy',u.storyId234,p.toArray(),[a,b]])}
   if(u.bar.hidden!==(role==='boss')){stat.badHP++;errors.push(['hidden',u.storyId234,role,u.bar.hidden])}
  }
 }
 for(let i=0;i<live.length;i++)for(let j=0;j<i;j++){const a=live[i],b=live[j],dist=a.p.distanceTo(b.p)
  if(a.i<5&&b.i<5&&(active===a.i||active===b.i)&&dist<stat.minActiveFriendDistance){
   stat.minActiveFriendDistance=dist;stat.closest={i:a.i,j:b.i,actor:active,kind:s.action.kind,t:s.clock-s.action.t,turn:s.story234.turn,wave:s.wave,roots:[a.p.toArray(),b.p.toArray()],distance:dist}
   if(process.env.PLACEMENT_NEAR236&&dist<.55){
    scene.updateMatrixWorld(true);const mesh=[a,b].map(x=>{const parts=[];x.u.rig.traverseVisible(o=>{if(!o.isMesh||!o.geometry.attributes.position)return;if(o.isSkinnedMesh)o.skeleton.update();const n=o.geometry.attributes.position.count,p0=new Float32Array(n*3);for(let k=0;k<n;k++){o.getVertexPosition(k,P).applyMatrix4(o.matrixWorld);p0.set(P.toArray(),k*3)}parts.push({positions:Array.from(p0),indices:Array.from(o.geometry.index?.array||Uint32Array.from({length:n},(_,k)=>k)),name:o.name})});return {i:x.i,id:IDs[x.i],name:x.u.name,root:x.p.toArray(),bar:[x.u.barX229,x.u.barY229],parts}})
    nearPair={w:width,h:height,stage:bossArg,turn:s.story234.turn,wave:s.wave,matrix:camera.matrixWorldInverse.toArray(),projection:camera.projectionMatrix.toArray(),closest:stat.closest,mesh}
   }
  }
  if(active!==a.i&&active!==b.i){stat.minPassiveDistance=Math.min(stat.minPassiveDistance,dist);if(dist<.03){stat.duplicateRoots++;errors.push(['dup',a.i,b.i])}}
 }
 for(let i=0;i<units.length;i++)for(let j=0;j<i;j++){const a=units[i],b=units[j];if(a.bar.hidden||b.bar.hidden)continue;const p=labelSize215(i,width,height),q=labelSize215(j,width,height),bh=p.height+(!a.bar.querySelector('.venom')?.hidden?13:0),ch=q.height+(!b.bar.querySelector('.venom')?.hidden?13:0)
 if(Math.abs(a.barX229-b.barX229)<(p.width+q.width)/2-.3&&a.barY229-bh<b.barY229-.3&&b.barY229-ch<a.barY229-.3){stat.labelPairs++;errors.push(['labels',i,j])}}
 if(s.phase==='ready'&&s.wave===3&&boss){stat.canonicalCases++;const ids=g.foes.map(f=>f.storyId234);if(ids.join(',')!=='1,2,3,4,5,0'){stat.roleMismatch++;errors.push(['bossMap',ids])};if(g.foes[5].hp&&g.foes[5].boss224&&g.targetable(5)!==!!s.story234.foes.find(f=>f.id===0)?.canAim){stat.badHP++;errors.push(['bossAim'])}}
 if(errors.length&&stat.errors.length<12)stat.errors.push({wave:s.wave,turn:s.story234.turn,phase:s.phase,errors:errors.slice(0,3)})
}
if(speed===2)get('#speed216').onclick();assert.equal(g.playback216.state().speed,speed)
capture=monitor

function snapshot(){
 scene.updateMatrixWorld(true);let mesh=[]
 for(const [i,u] of [...g.allies,...g.foes].entries()){
  if(!u.hp||!u.root.visible)continue
  let parts=[],tree=i<5?u.rig:u.getPlantRig223?.()?.group
  if(!tree)throw Error('actual model missing for '+i)
  tree.traverseVisible(o=>{
   if(!o.isMesh||!o.geometry.attributes.position||/crack|aura|effect|mist|ring/i.test(o.name))return
   const n=o.geometry.attributes.position.count,p=new Float32Array(n*3)
   if(o.isSkinnedMesh)o.skeleton.update()
   for(let j=0;j<n;j++){o.getVertexPosition(j,P).applyMatrix4(o.matrixWorld);p.set(P.toArray(),j*3)}
   parts.push({positions:Array.from(p),indices:Array.from(o.geometry.index?.array||Uint32Array.from({length:n},(_,j)=>j)),name:o.name})
  })
  const id=i<5?IDs[i]:u.storyId234,slot=i<5?ref.find(v=>v.id===id).slot:s.story234.foes.find(v=>v.id===id).row,bar=[u.barX229,u.barY229],sz=labelSize215(i,width,height)
  if(!parts.length)throw Error('empty actual pose '+i)
  mesh.push({i,id,slot,name:u.name,kind:u.roster218?.id,root:u.root.getWorldPosition(P).toArray(),parts,bar,barHidden:u.bar.hidden,size:sz,hp:u.hp,contact:i>=5&&u.plantImpact223?u.plantImpact223(P).toArray():null})
 }
 const payload={w:width,h:height,stage:bossArg,wave:s.wave,turn:s.story234.turn,src:official.src,matrix:camera.matrixWorldInverse.toArray(),projection:camera.projectionMatrix.toArray(),mesh,gauge:s.story234.boss,canonical:JSON.parse(JSON.stringify(s.story234)),ref}
 if(process.env.BASELINE236_OUT)writeFileSync(process.env.BASELINE236_OUT+'/'+bossArg+'-w'+s.wave+'.json',JSON.stringify(payload));out.push({stage:bossArg,wave:s.wave,turn:s.story234.turn,frames:renders,units:mesh.map(u=>({i:u.i,id:u.id,name:u.name,kind:u.kind,slot:u.slot,root:u.root,bar:u.bar,barHidden:u.barHidden,vertexCount:u.parts.reduce((n,v)=>n+v.positions.length/3,0)}))})
}
const ensure=(fn)=>{for(let n=0;n<700&&!fn();n++)tick();assert(fn(),'transition '+s.phase)}
ensure(()=>s.phase==='ready');for(let k=0;k<4;k++)tick();snapshot()
let wv=s.wave
for(let n=0;n<130&&s.phase==='ready'&&(process.env.PLACEMENT_FULL236||wv<3);n++){
 const a=s.story234.units.find(u=>u.id===IDs[s.active]);assert(a)
 const kind=a.skills.reduce((best,x,k)=>x.enabled?k:best,0);const key=IDs[s.active]+':'+kind;stat.skillKinds[key]=(stat.skillKinds[key]||0)+1
 assert(g.playback216.manualCast(kind));ensure(()=>['ready','won','lost'].includes(s.phase))
 if(s.phase==='ready'&&s.wave!==wv){wv=s.wave;for(let k=0;k<4;k++)tick();snapshot()}
}
assert.equal(wv,3,'synthetic actual canonical battle did not reach W3');if(process.env.PLACEMENT_FULL236&&!process.env.PLACEMENT_ALLOW_LOST236)assert.equal(s.phase,'won');if(nearPair&&process.env.PLACEMENT_NEAR236)writeFileSync(process.env.PLACEMENT_NEAR236,JSON.stringify(nearPair));const summary={w:width,h:height,speed,stage:bossArg,roster,stat,terminal:s.phase};if(process.env.PLACEMENT_REPORT236)writeFileSync(process.env.PLACEMENT_REPORT236,JSON.stringify(summary));console.log(JSON.stringify(summary));if(process.env.PLACEMENT_STRICT236)assert.equal(stat.passiveMisplacements+stat.bodyMissing+stat.roleMismatch+stat.badHP+stat.duplicateRoots+stat.labelPairs,0,'placement/HUD/role regression')
g.dispose();visual?.dispose();for(const f of foes)f.dispose();plants.dispose();assert.equal(jobs.size,0);if(process.env.PLACEMENT_VERBOSE236)console.log(JSON.stringify(out))
