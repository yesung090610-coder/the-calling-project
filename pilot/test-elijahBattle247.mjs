// Actual original teamScene215/team212 renderer path, controlled synthetic
// canonical Story account fixture and real source GLB geometry. The scene
// renderer is a CPU inspection sink, not an actual GPU/FPS test.
import assert from 'node:assert/strict'
import {writeFileSync} from 'node:fs'
import * as T from 'three'
import {E,bar} from './hudFixture213.mjs'
import {load} from './fixture212.mjs'
import {mountTeamScene215} from './teamScene215.js'
import {monster} from './botany.js'
import {combatFloor207 as hill} from './terrainB217.js'
import {parsePlant223,attach223} from './fixturePlants223.mjs'
import {installBossModel224,OFFICIAL_BOSS_SLOT236} from './bossScene224.js'
import {createSerpentPack224} from './serpentMotion224.js'
import {officialFixture246} from './officialFixture246.mjs'
import {STORY_WORLD_SLOTS236} from './authority234.js'
const events=o=>{const links={};return Object.assign(o,{addEventListener(k,f){(links[k]??=new Set()).add(f)},removeEventListener(k,f){links[k]?.delete(f)},emit(k,e){for(const f of [...(links[k]??[])])f(e)}})}
E.prototype.insertBefore=function(e,r){const i=this.kids.indexOf(r);this.kids.splice(i<0?this.kids.length:i,0,e);e.owner=this}
E.prototype.prepend=function(...x){this.kids.unshift(...x);x.forEach(c=>c.owner=this)}
E.prototype.append=function(...x){this.kids.push(...x);x.forEach(c=>c.owner=this)}
E.prototype.remove=function(){if(this.owner)this.owner.kids.splice(this.owner.kids.indexOf(this),1)}
const find=(o,id)=>{if(o.id===id)return o;for(const c of o.kids){const x=find(c,id);if(x)return x}return null}
const withNoah=process.env.WITH_NOAH247==="1",HERO=[13,26,5,4,28,...(withNoah?[11]:[]),18],FULL=[26,4,18,5,withNoah?11:28],root=process.env.MOBILE_SOURCE229||'.'
const [w='390',sp='2',n='1',mode='auto',heroArg='',skillArg='']=process.argv.slice(2),width=Number(w),speed=Number(sp),stage=Number(n),boss=stage===10,heroId=heroArg?Number(heroArg):null,skill=skillArg?Number(skillArg):null,height=({320:568,390:844,667:375,1146:760,1291:894,1280:894})[width]
const line235=process.env.LINE235?JSON.parse(process.env.LINE235):null,roster=line235?line235.filter(n=>n!==null):mode==='solo'?[heroId]:FULL
const official=officialFixture246(root,stage,roster,{elijahLocal247:true,line:line235,level:Number(process.env.LEVEL246||0)||(mode==='auto'?Math.max(12,stage+6):mode==='solo'?15:10)});const init=official.send('init');assert(init.ok)
const formationMap235=[1,3,0,2,4],expected=init.state.units.map(u=>{const [x,z]=STORY_WORLD_SLOTS236[formationMap235[u.slot]];return [HERO.indexOf(u.id),new T.Vector3(x,hill(x,z),z)]})
let homeChecks=0,minClearance=Infinity,firstCheck=true,activeChecks237=0,minActiveGap237=Infinity,routeCases237=0,limited237=0,priorAction237=null
function checkHomes235(){if(!process.env.FORMATION_QA235)return
 const roots=[];for(const [j,home]of expected){const a=g.allies[j];if(g.state.action?.actor===j)continue;const d=a.root.position.distanceTo(home)
  assert(d<1e-7,`formation drift ${a.name}: stage ${stage} ${g.state.phase}/${g.state.round} actual ${a.root.position.toArray()} expected ${home.toArray()}`);homeChecks++
  if(a.hp)roots.push(a.root.position)
 }
 for(let j=0;j<roots.length;j++)for(let k=j+1;k<roots.length;k++){const d=roots[j].distanceTo(roots[k]);minClearance=Math.min(minClearance,d);assert(d>1.1,'stationary characters collapsed')}
 if(firstCheck){assert.equal(new Set(g.allies.map(a=>a.root.position.toArray().join('/'))).size,HERO.length);firstCheck=false}
 const a=g.state.action
 if(a&&((a.actor===1&&a.kind===0)||(a.actor===2&&a.kind===2)||(a.actor===3&&a.kind===0))){
  const mover=g.allies[a.actor]
  if(priorAction237!==a){priorAction237=a;const controller=[null,g.samson,g.david,g.joshua][a.actor],path=controller.active()?.path237;if(path){routeCases237++;if(path.limited)limited237++}}
  for(const [i,u] of g.allies.entries())if(i!==a.actor&&!u.storyAbsent234&&(u.hp>0||u.root.visible)){const d=mover.root.position.distanceTo(u.root.position);minActiveGap237=Math.min(minActiveGap237,d);activeChecks237++;assert(d>=.85,'actual moving actor clearance regression '+JSON.stringify({stage,round:g.state.round,actor:a.actor,other:i,d}))}
 }
}

let last=init.state,commits=[],calls=[],stamps=new Set(),observed=0,maxContact=0,minAltitude=1e9
const authority={...official.wire,send(type,payload){if(type==='cast'&&payload.actor===18){const adapter=g.elijah,aa=g.state.action;assert(adapter.hasContact());const ids=aa.kind?g.foes.filter(x=>x.hp&&(!x.boss224||x.storyAim234)):[aa.enemy];assert.equal(ids.length,adapter.contactPoints.length);ids.forEach((f,i)=>{const p=f.plantImpact223(new T.Vector3());const err=p.distanceTo(adapter.contactPoints[i]);assert(err<1e-6);maxContact=Math.max(err,maxContact)});if(!aa.kind){assert(adapter.projectile.visible);assert(adapter.projectile.position.distanceTo(adapter.contactPoints[0])<1e-7);assert(adapter.launch.distanceTo(adapter.contactPoints[0])>2)}else if(aa.kind===1){assert(adapter.pools.slice(0,ids.length).every(p=>p.gr.visible&&p.outer.visible&&p.inner.visible))}else if(aa.kind===2){assert(adapter.pools.slice(0,ids.length).every(p=>p.gr.visible&&p.scar.visible))}else if(aa.kind===3){assert(adapter.chariot.cart.root.visible&&adapter.chariot.horseModels.every(h=>h.actor.root.visible));assert(adapter.chariot.primaryContact?.toArray().every(Number.isFinite));assert(adapter.chariot.contactPoints.length===ids.length);assert(adapter.chariot.plan.eligible.every(f=>f.hp&&(!f.boss224||f.storyAim234)));}observed++}
 const r=official.wire.send(type,payload);assert(r.ok,type+': '+JSON.stringify(r));if(type==='cast'){assert.equal(r.state.turn,last.turn+1);if(payload.actor===18){assert.equal(new Set(r.event.hits.filter(h=>!h.poison).map(h=>h.id)).size,r.event.hits.filter(h=>!h.poison).length);if(payload.kind===2){assert(r.event.hits.every(x=>x.poison));assert.deepEqual([...r.event.elijahStatus247.targets],[...r.event.targets]);assert.equal(r.event.elijahStatus247.actions,2)}}commits.push({logical:r.event.logical,turn:r.state.turn,event:r.event,state:r.state});last=r.state}else if(type==='aim')last=r.state;return r}}
globalThis.edenAuthority234=authority;globalThis.edenBoot232=official.boot
const roots=new Map(),body=new E(),get=q=>{if(q[0]==='#'){const e=find(body,q.slice(1));if(e)return e}if(!roots.has(q)){const e=new E();e.id=q[0]==='#'?q.slice(1):'';roots.set(q,e);body.append(e)}return roots.get(q)}
const pc=get('#partyCards211'),dock=get('#skills');get('#modeActions210').append(get('#arenaMenu'))
for(const m of ['moses','samson']){const c=new E();c.className='partyCard211';c.dataset.member=m;c.append(new E('strong'),new E('i'));pc.append(c)}
for(let i=0;i<4;i++){const b=new E('button');b.append(new E('span'),new E('sub'),new E('svg'));dock.append(b)}
const res=get('#veil .result207');res.append(new E('small'),get('#again'))
const allBars=[];globalThis.innerWidth=width;globalThis.innerHeight=height;globalThis.location={search:'?team=5&enemies=6&roster=221&stage=1-'+stage};globalThis.document=events({body,hidden:false,querySelector:get,querySelectorAll:q=>q==='#partyCards211 .partyCard211'?pc.kids:q==='#bars .hp'?allBars:[],createElement:t=>new E(t)});globalThis.window=events({})
const jobs=new Map();let jid=0,wall=100,callbacks=0,renders=0
globalThis.requestAnimationFrame=fn=>{jobs.set(++jid,fn);assert.equal(jobs.size,1);return jid};globalThis.cancelAnimationFrame=id=>jobs.delete(id)
const tick=()=>{wall+=process.env.FORMATION_QA235==='fast'?1000/15:1000/60;const e=jobs.entries().next().value;if(e){jobs.delete(e[0]);callbacks++;e[1](wall)}}
const ensure=(fn,limit=2000)=>{for(let i=0;i<limit&&!fn();i++)tick();assert(fn(),'transition '+g.state.phase+' wave '+g.state.wave+' '+JSON.stringify(g.state.story234))}
const scene=new T.Scene();scene.fog=new T.Fog(0,1,100);const hero={root:new T.Group(),bar:bar()};scene.add(hero.root)
const foes=Array.from({length:6},(_,i)=>{const f=monster(scene,i>=3,{ground:hill,compact:true,roster218:true});f.bar=bar();return f}),models=await Promise.all(['mosesCast143','samsonRig202','davidRig212','joshuaRig213','aaronRig214',...(withNoah?['noahRig246']:[]),'elijahRig247'].map(n=>load(n+'.glb')))
const plants=await attach223(foes),pack=boss?await createSerpentPack224(await parsePlant223('serpentBoss224.glb'),{ground:hill}):null,visual=boss?installBossModel224(foes,pack,hill,OFFICIAL_BOSS_SLOT236):null
const camera=new T.PerspectiveCamera(36,width/height,.1,90)
const animalModels=withNoah?Object.fromEntries(await Promise.all(['lion','bull','elephant'].map(async k=>[k,await load('noah'+k[0].toUpperCase()+k.slice(1)+'246.glb')]))):null;const arkModel=withNoah?await load('noahArk246.glb'):null,arkEnv=withNoah?{tree:await load('tree185.glb'),rockA:await load('rockA186.glb'),rockB:await load('rockB186.glb')}:null;const elijahChariot247={horse:await load('fireHorseRig247.glb'),chariot:await load('fireChariot247.glb')};const g=mountTeamScene215({elijahLocal247:true,elijahChariot247,noahPhase246:withNoah,noahArkModel246:arkModel,noahArkEnvironment246:arkEnv,noahAnimalModels246:animalModels,authority234:authority,battleSearch222:location.search,bossVisual224:visual,scene,hero,foes,models,hill,camera,canvas:{height},renderer:{render(){renders++;checkHomes235();assert(camera.matrixWorld.elements.every(Number.isFinite));if(g.state.phase==='ready'&&g.state.story234!==prior){prior=g.state.story234;scene.updateMatrixWorld(true);const frustum=new T.Frustum().setFromProjectionMatrix(new T.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));for(const u of [...g.allies,...g.foes].filter(u=>u.hp>0)){let visible=false;u.root.traverseVisible(o=>{if(o.isMesh&&o.geometry?.attributes?.position&&frustum.intersectsObject(o))visible=true});assert(visible,'canonical actor outside original lens: '+u.name)}stamps.add(g.state.wave);validate()} }},breeze:{},pollen:new T.Group(),sun:{},sunStrength:2,ring:new T.Object3D(),reduceMotion:false}),s=g.state
let prior=null
allBars.push(...g.allies.map(x=>x.bar),...foes.map(x=>x.bar))
g.samson.sound.setMuted(true);g.samson.sound.playLocal220=(key,...args)=>{calls.push(key);return true}
let testedBossHud236=false
function validate(){
 const raw=s.story234;assert.equal(raw.wave,s.wave)
 for(const [j,a]of g.allies.entries()){const u=raw.units.find(u=>u.id===HERO[j]);assert.equal(a.hp,u?.hp??0);assert.equal(a.root.visible,!!u&&(!!a.hp||s.clock-a.hit<.76),'preserve authored 0.76s knockout fade');if(!u){assert(a.storyAbsent234);assert(a.root.position.x< -80&&a.root.position.z< -80,'absent actor or detached prop home visible')};if(u)assert.equal(a.name,u.name)}
 for(const f of g.foes){const u=raw.foes.find(u=>u.id===f.storyId234);assert(u);assert.equal(f.hp,u.hp);assert.equal(f.max,u.max)
  if(u.id===0){assert(f.boss224);assert.equal(f.getPlantRig223()?.group?.name,'serpentBoss224');assert.equal(g.foes.indexOf(f),OFFICIAL_BOSS_SLOT236)}
  else{assert(!f.boss224);assert.equal(f.root.userData.plantRole223,u.kind,'canonical plant source role mismatch');assert.equal(f.row,u.row)}
 }
 if(raw.boss){assert.equal(g.foes.filter(f=>f.boss224).length,1);assert.equal(raw.foes.length,6);assert.equal(s.boss224.phase,raw.boss.phase)
  const boss=g.foes[OFFICIAL_BOSS_SLOT236],panel=get('#bossPanel224')
  assert.equal(panel.hidden,false);assert.equal(panel.querySelector('.bossHp224').textContent,boss.hp+' / '+boss.max,'boss HUD uses actual serpent')
  if(process.env.QA_BOSS_HUD236&&!testedBossHud236&&s.phase==='ready'&&!panel.disabled){testedBossHud236=true;panel.onclick();assert.equal(s.target,OFFICIAL_BOSS_SLOT236);assert.equal(s.story234.aim,0)}
 }
}
if(speed===2)get('#speed216').onclick()
assert.equal(g.playback216.state().speed,speed)
tick();validate()
const samples=[];let tried=0
while(s.phase==='ready'&&tried<90){let act=0;if(s.story234.actor===18){const u=s.story234.units.find(u=>u.id===18),done=commits.some(r=>r.logical==='elijahChariot'&&r.state.wave===3)
 if(u.skills[3].enabled&&(stage===1||s.wave===3&&!done))act=3;else if(u.skills[2].enabled&&!s.story234.elijah247&&s.wave!==3)act=2
 samples.push(act)}assert(g.playback216.manualCast(act));ensure(()=>s.phase==='ready'||s.phase==='won'||s.phase==='lost',2400);tried++;if(stage===1&&samples.includes(3))break}
console.log('actual elijah samples',JSON.stringify(samples),'wave',s.wave,'contacts',commits.filter(r=>r.logical==='elijahChariot').length)
assert(observed>=3);assert(commits.some(r=>r.logical==='elijahChariot'));if(stage===10)assert.equal(s.wave,3);assert(g.allies.filter(u=>!u.storyAbsent234).length<=5)
const result={stage,width,speed,roster,turns:commits.length,elijahContacts:observed,maxContact,homeChecks,coverage:[...new Set(commits.map(c=>c.logical))],final:s.phase,wave:s.wave,samples,trace:commits.map(c=>[c.logical,c.turn,c.state.wave,c.event.targets,c.event.hits,c.state.foes.map(x=>x.hp),c.state.elijah247??null])}
console.log(JSON.stringify({...result,trace:undefined}));if(process.env.TRACE247_OUT)writeFileSync(process.env.TRACE247_OUT,JSON.stringify(result,null,2));g.dispose();visual?.dispose();for(const f of foes)f.dispose();plants.dispose();assert.equal(jobs.size,0)
