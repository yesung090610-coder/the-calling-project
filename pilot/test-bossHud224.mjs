import {createSerpentPack224} from './serpentMotion224.js'
import {installBossModel224} from './bossScene224.js'
import {parsePlant223,attach223} from './fixturePlants223.mjs'
// Real game route and five source GLBs, event-driven HUD; fixture DOM does not
// replace the independent viewport/browser checks and is not a GPU FPS test.
import assert from 'node:assert/strict'
import * as T from 'three'
import {E,bar} from './hudFixture213.mjs'
import {load} from './fixture212.mjs'
import {mountTeamScene215} from './teamScene215.js'
import {TEAM_SKILLS214} from './team214.js'
import {readHud219} from './hud219.js'
import {monster} from './botany.js'
import {combatFloor207 as hill} from './terrainB217.js'
const events=o=>{const links={};return Object.assign(o,{addEventListener(k,f){(links[k]??=new Set()).add(f)},removeEventListener(k,f){links[k]?.delete(f)},emit(k,e){for(const f of [...(links[k]??[])])f(e)}})}
E.prototype.insertBefore=function(e,r){this.kids.splice(this.kids.indexOf(r),0,e);e.owner=this}
E.prototype.prepend=function(...x){this.kids.unshift(...x);x.forEach(c=>c.owner=this)}
E.prototype.append=function(...x){this.kids.push(...x);x.forEach(c=>c.owner=this)}
E.prototype.remove=function(){if(this.owner)this.owner.kids.splice(this.owner.kids.indexOf(this),1)}
const find=(o,id)=>{if(o.id===id)return o;for(const c of o.kids){const x=find(c,id);if(x)return x}return null}
const route='221'
const width=390,height=844,roots=new Map(),body=new E(),get=q=>{if(q[0]==='#'){const x=find(body,q.slice(1));if(x)return x}if(!roots.has(q)){const e=new E();e.id=q[0]==='#'?q.slice(1):'';roots.set(q,e);body.append(e)}return roots.get(q)}
const dock=get('#skills'),pc=get('#partyCards211'),head=get('#modeActions210'),menu=get('#arenaMenu');head.append(menu)
for(const m of ['moses','samson']){const c=new E();c.className='partyCard211';c.dataset.member=m;c.append(new E('strong'),new E('i'));pc.append(c)}
for(let i=0;i<4;i++){const b=new E('button');b.append(new E('span'),new E('sub'),new E('svg'));dock.append(b)}
get('#msg').setAttribute('aria-live','polite');get('#teamTurn210').setAttribute('aria-live','polite');const allBars=[];globalThis.innerWidth=width;globalThis.innerHeight=height;globalThis.location={search:'?team=5&enemies=6&stage=1-10&roster=221'};globalThis.document=events({body,hidden:false,querySelector:get,querySelectorAll:q=>q==='#partyCards211 .partyCard211'?pc.kids:q==='#bars .hp'?allBars:[],createElement:t=>new E(t)})
globalThis.window=events({});let raf,now=1;globalThis.requestAnimationFrame=f=>(raf=f,1);globalThis.cancelAnimationFrame=()=>{raf=null}
const scene=new T.Scene();scene.fog=new T.Fog(0,1,100);const hero={root:new T.Group(),bar:bar()};scene.add(hero.root)
const foes=Array.from({length:6},(_,i)=>{const f=monster(scene,i>=3,{ground:hill,compact:true,roster218:true});f.bar=bar();return f}),models=await Promise.all(['mosesCast143','samsonRig202','davidRig212','joshuaRig213','aaronRig214'].map(n=>load(n+'.glb')))
const plants=await attach223(foes),pack=await createSerpentPack224(await parsePlant223('serpentBoss224.glb'),{ground:hill}),visual=installBossModel224(foes,pack,hill);
const g=mountTeamScene215({battleSearch222:'?stage=1-10&team=5&enemies=6&roster=221',bossVisual224:visual,scene,hero,foes,models,hill,camera:new T.PerspectiveCamera(36,width/height,.1,90),canvas:{height},renderer:{render(){}},breeze:{},pollen:new T.Group(),sun:{},sunStrength:2,ring:new T.Object3D(),reduceMotion:false}),s=g.state
allBars.push(...g.allies.map(x=>x.bar),...g.foes.map(x=>x.bar))
const tick=()=>{now+=1000/60;raf(now)},text=k=>get('#'+k).textContent,q=()=>get('#turnQueue219').querySelectorAll('li').filter(e=>!e.hidden),key=i=>q()[i]?.getAttribute('data-key'),record=new Set(),b=k=>dock.kids[k]
const until=pred=>{for(let i=0;i<2500;i++){if(pred())return;tick()}throw Error('unexpected '+s.phase)}

assert(body.classes.has('team219')&&body.classes.has('team221'));const panel=get('#bossPanel224');assert(panel.hidden);assert.equal(foes.filter(f=>f.hp>0).length,6)
get('#speed216').onclick();get('#auto216').onclick();until(()=>s.wave===2);assert(panel.hidden);until(()=>s.wave===3&&s.phase==='ready');assert.equal(foes.filter(f=>f.hp>0).length,1);assert.equal(foes.filter(f=>f.boss224).length,1);assert.equal(foes.filter(f=>f.root.visible).length,1);assert(!panel.hidden&&visual.ready());assert.equal(foes[1].root.position.x,4.6)
assert(panel.getAttribute('aria-label').includes('유혹의 뱀'));const ph=panel.querySelector('.bossPhase224'),cue=panel.querySelector('.bossIntent224');assert.equal(ph.textContent,'1단계');assert.match(cue.textContent,/물기/);unsignedCheck()
function unsignedCheck(){assert.equal(foes.filter(f=>!f.bar.hidden).length,0,'no overhead duplicate/empty target bar');assert.equal(get('#wave').textContent.match(/적 (\d+)\/(\d+)/)?.[2],'1');assert(feetOnstage());function feetOnstage(){return g.allies.every(u=>u.root.visible)}}
const intents=new Set();for(let i=0;i<15000&&s.phase!=='won'&&s.phase!=='lost';i++){intents.add(cue.textContent);tick()}
assert.equal(s.phase,'won');assert.equal(ph.textContent,'2단계');assert.equal(get('#title').textContent,'에덴 보스 정화 완료');assert(cue.textContent.includes('정화'));for(const id of ['물기','독 2R','휩쓸기'])assert([...intents].some(t=>t.includes(id)),id)
get('#again').onclick();assert.equal(s.wave,1);assert(!visual.ready());assert(panel.hidden);assert(!body.classes.has('bossWave224'));assert(foes.every(f=>f.hp>0&&f.root.visible));assert.equal(foes[1].root.position.x,3.58)
g.dispose();visual.dispose();for(const f of foes)f.dispose();plants.dispose();console.log('PASS v224 real boss + five heroes, actual HUD controller/2× AUTO/phase/telegraphs/exact sole actor + panel/win/retry plant waves and cleanup. Offline DOM/3D engine, not live pixels.')
