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
const {TEAM_ALLY_SLOTS215:legacySlots,TEAM_FOE_SLOTS215,teamCamera215,labelSize215,teamBars215}=await mod('teamView215.js');const {STORY_WORLD_SLOTS236}=await mod('authority234.js');const TEAM_ALLY_SLOTS215=STORY_WORLD_SLOTS236??legacySlots
const IDs=[13,26,5,4,28],NAMES=['모세','삼손','다윗','여호수아','아론'],MAPPING=[1,3,0,2,4],HERO_RIGS=['mosesCast143','samsonRig202','davidRig212','joshuaRig213','aaronRig214']

const names=['mosesCast143','samsonRig202','davidRig212','joshuaRig213','aaronRig214'],baseModels=await Promise.all(names.map(n=>load(n+'.glb')))
const args=process.argv.slice(2),stage=Number(args[0]||1),fps=Number(args[1]||60),width=1291,height=894,paths=[],V=()=>new T.Vector3(),masks=[],holder=[]
const lines=IDs.map((_,k)=>IDs.map((v,i)=>IDs[(i+k)%5]))
for(const [caseN,line] of lines.entries()){
 const roots=new Map(),body=new E(),get=q=>{if(q[0]==='#'){const e=find(body,q.slice(1));if(e)return e}if(!roots.has(q)){const e=new E();e.id=q[0]==='#'?q.slice(1):'';roots.set(q,e);body.append(e)}return roots.get(q)}
 const pc=get('#partyCards211'),dock=get('#skills');get('#modeActions210').append(get('#arenaMenu'))
 for(const m of ['moses','samson']){const c=new E();c.className='partyCard211';c.dataset.member=m;c.append(new E('strong'),new E('i'));pc.append(c)}
 for(let i=0;i<4;i++){const b=new E('button');b.append(new E('span'),new E('sub'),new E('svg'));dock.append(b)}
 get('#msg').setAttribute('aria-live','polite');get('#teamTurn210').setAttribute('aria-live','polite');get('#veil .result207').append(new E('small'),get('#again'))
 const allBars=[];globalThis.innerWidth=width;globalThis.innerHeight=height;globalThis.location={search:'?team=5&enemies=6&roster=221&stage=1-'+stage};globalThis.document=events({body,hidden:false,querySelector:get,querySelectorAll:q=>q==='#partyCards211 .partyCard211'?pc.kids:q==='#bars .hp'?allBars:[],createElement:t=>new E(t)});globalThis.window=events({})
 const jobs=new Map();let jid=0,wall=100
 globalThis.requestAnimationFrame=fn=>{jobs.set(++jid,fn);assert.equal(jobs.size,1);return jid};globalThis.cancelAnimationFrame=id=>jobs.delete(id)
 const tick=()=>{wall+=1000/60;const e=jobs.entries().next().value;if(e){jobs.delete(e[0]);e[1](wall)}}
 const scene=new T.Scene();scene.fog=new T.Fog(0,1,100);const hero={root:new T.Group(),bar:bar()};scene.add(hero.root)
 const foes=Array.from({length:6},(_,i)=>{const f=monster(scene,i>=3,{ground:hill,compact:false,roster218:true});f.bar=bar();return f})
 const plants=await attach223(foes),models=baseModels.map(m=>({...m,scene:clone(m.scene)})),boss=stage===10,pack=boss?await createSerpentPack224(await parsePlant223('serpentBoss224.glb'),{ground:hill}):null
 const bossMod=await mod('bossScene224.js'),visual=boss?installBossModel224(foes,pack,hill,bossMod.OFFICIAL_BOSS_SLOT236):null
 const official=officialFixture234(impl,stage,line,{line,level:50});assert(official.send('init').ok)
 const auth=official.wire;globalThis.edenAuthority234=auth;globalThis.edenBoot232=official.boot
 const camera=new T.PerspectiveCamera(36,width/height,.1,90)
 const g=mountTeamScene215({authority234:auth,battleSearch222:location.search,scene,hero,foes,models,hill,camera,bossVisual224:visual,canvas:{height},renderer:{render(){}},breeze:{},pollen:new T.Group(),sun:{},sunStrength:2,ring:new T.Object3D(),reduceMotion:false}),s=g.state
 for(let i=0;i<3;i++)tick()
 if(process.env.PATH_BOSS_WAVE236){assert.equal(stage,10);for(let n=0;n<100&&s.wave<3;n++){assert.equal(s.phase,'ready');const u=s.story234.units.find(v=>v.id===IDs[s.active]);const k=u.skills.reduce((best,v,i)=>v.enabled?i:best,0);assert(g.playback216.manualCast(k));for(let j=0;j<700&&s.phase!=='ready';j++)tick();assert.equal(s.phase,'ready')}assert.equal(s.wave,3);for(let k=0;k<3;k++)tick();assert(g.allies.every(u=>u.hp)&&g.foes.every(u=>u.hp))}
 const homes=g.allies.map(u=>u.root.position.clone())
 for(const [actor,kind,who] of [[1,0,g.samson],[2,2,g.david],[3,0,g.joshua]])for(let target=0;target<6;target++){
  const startPlan=performance.now(),a=who.begin(kind,g.foes[target],g.foes),planningMs=performance.now()-startPlan;let min=Infinity,witness=null,trace=[],belowWater=0,footUnder=0
  for(let i=0;i<=Math.ceil(a.dur*fps);i++){
   let t=Math.min(a.dur,i/fps);who.frame(t);const root=g.allies[actor].root.position;trace.push([t,root.x,root.z]);if(hill(root.x,root.z)<-.13)belowWater++;if(Math.abs(hill(root.x,root.z)-root.y)>.12)footUnder++
   for(let j=0;j<5;j++){if(j===actor)continue;const d=root.distanceTo(homes[j]);if(d<min){min=d;witness={t,friend:j,friendSlot:line.indexOf(IDs[j]),actorRoot:root.toArray(),friendRoot:homes[j].toArray()}}}
  }
  who.finish();assert(g.allies[actor].root.position.distanceTo(homes[actor])<1e-8)
  paths.push({stage,wave:s.wave,actor,kind,actorSlot:line.indexOf(IDs[actor]),target,min,witness,trace,planningMs,belowWater,footUnder,route:a.path237?{method:a.path237.method,oldMin:a.path237.oldMin,newMin:a.path237.newMin,length:a.path237.length,chord:a.path237.chord,friendClearances:a.path237.friendClearances,requiredClearances:a.path237.requiredClearances,limited:a.path237.limited,endpointLimited:a.path237.endpointLimited}:null,traceSamples:Math.ceil(a.dur*fps)+1})
 }
 g.dispose();visual?.dispose();for(const f of foes)f.dispose();plants.dispose();assert.equal(jobs.size,0)
}
const o={impl,stage,fps,paths,summary:{paths:paths.length,samples:paths.reduce((n,p)=>n+p.traceSamples,0),below35:paths.filter(p=>p.min<.35).length,below5:paths.filter(p=>p.min<.5).length,min:Math.min(...paths.map(p=>p.min)),routed:paths.filter(p=>p.route).length,limited:paths.filter(p=>p.route?.limited).length,belowWater:paths.reduce((n,p)=>n+p.belowWater,0),footUnder:paths.reduce((n,p)=>n+p.footUnder,0)}}
if(process.env.PATH_OUT236)writeFileSync(process.env.PATH_OUT236,JSON.stringify(o));console.log(JSON.stringify(o.summary))

if(process.env.MOTION_STRICT237){assert.equal(o.summary.below35,0);assert.equal(o.summary.below5,0);assert.equal(o.summary.belowWater,0);assert.equal(o.summary.footUnder,0);assert(o.summary.min>=.85)}
