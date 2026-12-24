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
const route=process.argv.includes('--221')?'221':'220'
const width=390,height=844,roots=new Map(),body=new E(),get=q=>{if(q[0]==='#'){const x=find(body,q.slice(1));if(x)return x}if(!roots.has(q)){const e=new E();e.id=q[0]==='#'?q.slice(1):'';roots.set(q,e);body.append(e)}return roots.get(q)}
const dock=get('#skills'),pc=get('#partyCards211'),head=get('#modeActions210'),menu=get('#arenaMenu');head.append(menu)
for(const m of ['moses','samson']){const c=new E();c.className='partyCard211';c.dataset.member=m;c.append(new E('strong'),new E('i'));pc.append(c)}
for(let i=0;i<4;i++){const b=new E('button');b.append(new E('span'),new E('sub'),new E('svg'));dock.append(b)}
get('#msg').setAttribute('aria-live','polite');get('#teamTurn210').setAttribute('aria-live','polite');const allBars=[];globalThis.innerWidth=width;globalThis.innerHeight=height;globalThis.location={search:'?team=5&enemies=6&roster='+route};globalThis.document=events({body,hidden:false,querySelector:get,querySelectorAll:q=>q==='#partyCards211 .partyCard211'?pc.kids:q==='#bars .hp'?allBars:[],createElement:t=>new E(t)})
globalThis.window=events({});let raf,now=1;globalThis.requestAnimationFrame=f=>(raf=f,1);globalThis.cancelAnimationFrame=()=>{raf=null}
const scene=new T.Scene();scene.fog=new T.Fog(0,1,100);const hero={root:new T.Group(),bar:bar()};scene.add(hero.root)
const foes=Array.from({length:6},(_,i)=>{const f=monster(scene,i>=3,{ground:hill,compact:true,roster218:true});f.bar=bar();return f}),models=await Promise.all(['mosesCast143','samsonRig202','davidRig212','joshuaRig213','aaronRig214'].map(n=>load(n+'.glb')))
const g=mountTeamScene215({scene,hero,foes,models,hill,camera:new T.PerspectiveCamera(36,width/height,.1,90),canvas:{height},renderer:{render(){}},breeze:{},pollen:new T.Group(),sun:{},sunStrength:2,ring:new T.Object3D(),reduceMotion:false}),s=g.state
allBars.push(...g.allies.map(x=>x.bar),...g.foes.map(x=>x.bar))
const tick=()=>{now+=1000/60;raf(now)},text=k=>get('#'+k).textContent,q=()=>get('#turnQueue219').querySelectorAll('li').filter(e=>!e.hidden),key=i=>q()[i]?.getAttribute('data-key'),record=new Set(),b=k=>dock.kids[k]
const until=pred=>{for(let i=0;i<2500;i++){if(pred())return;tick()}throw Error('unexpected '+s.phase)}
assert(body.classes.has('team219')&&body.classes.has('team220'));assert.equal(s.joshua220,true);assert.equal(body.classes.has('team221'),route==='221')
get('#speed216').onclick()
function manualTo(id){for(let t=0;t<10&&s.active!==id;t++){b(0).onclick();until(()=>s.phase==='ready')}assert.equal(s.active,id)}
manualTo(3);assert.equal(b(0).querySelector('span').textContent,'지휘관의 검격');assert.equal(b(1).querySelector('span').textContent,'여리고 성벽 붕괴');assert.equal(b(2).querySelector('span').textContent,'태양이 멈춘 날')
for(const k of [0,1,2])assert(b(k).querySelector('svg').innerHTML.includes('<path'))
b(2).onclick();assert.equal(text('focus219'),'간구 · 반격 전 추가 행동')
if(route==='221'){until(()=>body.classes.has('joshuaSky221'));assert.equal(s.phase,'cast');assert.equal(key(0),'a3');assert(!get('#skills').hidden);assert(!get('#turnQueue219').hidden);until(()=>!body.classes.has('joshuaSky221'));assert(s.sun220)}
until(()=>s.phase==='ready');assert(s.sun220);assert.equal(key(0),'a4');assert(q().some(e=>e.getAttribute('data-key')==='sun220'));b(0).onclick();until(()=>s.phase==='ready')
assert.equal(s.bonus220.actor,0);assert.equal(text('command219'),'추가 행동 · 기본기');assert(!b(0).disabled)
for(const k of [1,2,3]){assert(b(k).disabled);assert.equal(b(k).querySelector('.skillState219').textContent,'기본기만');assert(b(k).getAttribute('aria-label').includes('기본기만'));b(k).onclick();assert.equal(s.phase,'ready')}
b(0).onclick();until(()=>s.phase==='counter');assert.equal(s.bonus220,null);until(()=>s.round===2);assert.equal(g.allies[3].cooldown[2],3)
manualTo(3);assert.equal(b(2).querySelector('.skillState219').textContent,'재사용 3턴');b(1).onclick();assert.equal(text('focus219'),'범위: 모든 생존 적');until(()=>s.phase==='ready')
get('#reset').onclick();assert(!s.sun220&&!s.bonus220);assert.equal(get('#speed216').textContent,'2×')
g.allies.forEach((u,i)=>{if(i<3)u.hp=0});s.active=3;g.allies[3].hp=20;s.acted=[true,true,true,false,false];g.select(1)
b(2).onclick();until(()=>s.phase==='ready');b(0).onclick();until(()=>s.phase==='ready')
assert.equal(s.bonus220.actor,4);assert.equal(text('focus219'),'회복: 여호수아');assert(!pc.kids.some(c=>c.tabIndex===0));assert(!g.selectAlly(4));assert(!foes[0].bar.onclick())
const hp=g.allies[3].hp;b(0).onclick();until(()=>s.phase==='counter');assert.equal(g.allies[3].hp,hp+8);g.dispose();assert(!body.classes.has('team220')&&!body.classes.has('team221'))
console.log('PASS mounted real roster='+route+' at 390: new SVG icons, new skill names, visible S1 AoE/S2 intent, scheduled and confirmed bonus, only basic eligible via mouse/key/aria, proper cooldown, live Aaron patient and locked shield cards, 2× retry and cleanup')
