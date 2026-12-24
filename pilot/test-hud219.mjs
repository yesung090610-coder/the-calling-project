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
const width=390,height=844,roots=new Map(),body=new E(),get=q=>{if(q[0]==='#'){const x=find(body,q.slice(1));if(x)return x}if(!roots.has(q)){const e=new E();e.id=q[0]==='#'?q.slice(1):'';roots.set(q,e);body.append(e)}return roots.get(q)}
const dock=get('#skills'),pc=get('#partyCards211'),head=get('#modeActions210'),menu=get('#arenaMenu');head.append(menu)
for(const m of ['moses','samson']){const c=new E();c.className='partyCard211';c.dataset.member=m;c.append(new E('strong'),new E('i'));pc.append(c)}
for(let i=0;i<4;i++){const b=new E('button');b.append(new E('span'),new E('sub'),new E('svg'));dock.append(b)}
get('#msg').setAttribute('aria-live','polite');get('#teamTurn210').setAttribute('aria-live','polite');const allBars=[];globalThis.innerWidth=width;globalThis.innerHeight=height;globalThis.location={search:'?team=5&enemies=6&roster=218'};globalThis.document=events({body,hidden:false,querySelector:get,querySelectorAll:q=>q==='#partyCards211 .partyCard211'?pc.kids:q==='#bars .hp'?allBars:[],createElement:t=>new E(t)})
globalThis.window=events({});let raf,now=1;globalThis.requestAnimationFrame=f=>(raf=f,1);globalThis.cancelAnimationFrame=()=>{raf=null}
const scene=new T.Scene();scene.fog=new T.Fog(0,1,100);const hero={root:new T.Group(),bar:bar()};scene.add(hero.root)
const foes=Array.from({length:6},(_,i)=>{const f=monster(scene,i>=3,{ground:hill,compact:true,roster218:true});f.bar=bar();return f}),models=await Promise.all(['mosesCast143','samsonRig202','davidRig212','joshuaRig213','aaronRig214'].map(n=>load(n+'.glb')))
const g=mountTeamScene215({scene,hero,foes,models,hill,camera:new T.PerspectiveCamera(36,width/height,.1,90),canvas:{height},renderer:{render(){}},breeze:{},pollen:new T.Group(),sun:{},sunStrength:2,ring:new T.Object3D(),reduceMotion:false}),s=g.state
allBars.push(...g.allies.map(x=>x.bar),...g.foes.map(x=>x.bar))
const tick=()=>{now+=1000/60;raf(now)},text=k=>get('#'+k).textContent,q=()=>get('#turnQueue219').querySelectorAll('li').filter(e=>!e.hidden),key=i=>q()[i]?.getAttribute('data-key'),record=new Set(),b=k=>dock.kids[k]
const until=pred=>{for(let i=0;i<2500;i++){if(pred())return;tick()}throw Error('unexpected '+s.phase)}
assert(body.classes.has('team219'));assert.equal(get('#waveSteps219').querySelectorAll('i').length,3);assert.equal(pc.kids.length,5)
assert.deepEqual(q().map(x=>x.getAttribute('data-key')),['a0','a1','a2']);assert.equal(text('actor219'),'모세');assert(foes[3].bar.disabled);assert(foes[2].bar.onclick());assert(text('focus219').includes(foes[2].name))
b(1).onclick();assert.equal(text('command219'),'홍해');assert(b(1).classes.has('casting219'));assert.equal(b(1).querySelector('.skillState219').textContent,'사용 중')
until(()=>s.phase==='ready');assert.equal(key(0),'a1');get('#speed216').onclick();assert.equal(get('#speed216').textContent,'2×');get('#auto216').onclick()
let count=0;while(s.phase!=='won'&&s.phase!=='lost'&&count++<11000){tick();const v=readHud219(g,TEAM_SKILLS214);assert.equal(text('actor219'),v.actorText);assert.equal(q()[0].getAttribute('data-key'),v.queue[0].key)
 if(s.phase==='counter'){const c=s.counter;assert.equal(q()[0].getAttribute('data-members'),c.groups[c.index].filter(i=>foes[i].hp>0).join(','));record.add(s.wave+'/'+c.index)}
 if(s.phase==='ready'&&s.active===4){assert(pc.kids.filter(c=>c.tabIndex===0).length>=1)}
}
assert.equal(s.phase,'won');assert(record.size>=3);assert.equal(q().length,1);assert.equal(text('actor219'),'승리');get('#auto216').onclick();get('#reset').onclick();assert.equal(text('actor219'),'모세');assert.equal(key(0),'a0');assert.equal(q().length,3);assert.equal(get('#speed216').textContent,'2×')
g.allies[1].hp=0;g.allies[2].toxin218=2;s.shield=14;s.ward={unit:g.allies[2],amount:17,hits:1};foes[1].bar.onclick()
assert.equal(pc.kids[1].querySelector('.partyFlag219').textContent,'KO');assert.equal(pc.kids[2].querySelector('.partyFlag219').textContent,'독2 · 방패17');assert.equal(text('guard219'),'팀 방패 14')
s.active=4;g.allies[2].hp=40;assert(g.selectAlly(3));assert(text('focus219').includes('여호수아'));b(0).onclick();assert(text('focus219').includes('회복: 다윗'));assert(!text('focus219').includes('여호수아'))
get('#reset').onclick();g.allies.slice(0,4).forEach(x=>x.hp=0);s.active=4;foes[1].bar.onclick();assert.equal(b(0).querySelector('span').textContent,'지팡이 일격');b(0).onclick();assert(s.action.finalStand);assert.equal(text('command219'),'지팡이 일격')
get('#reset').onclick();assert.equal(get('#msg').getAttribute('aria-live'),'off');g.dispose();g.dispose();window.emit('pagehide',{persisted:false});assert.equal(get('#msg').getAttribute('aria-live'),'polite');assert(!body.classes.has('team219'));assert(!find(body,'turnQueue219'));assert(!find(body,'waveSteps219'))
console.log('PASS real 5-GLB roster: 5v6 manual target, Red Sea cast/cooldowns, 2× AUTO/end/retry, 3 waves, grouped counter membership, KO/poison/personal and team shields, actual Aaron heal vs shield choice, lone staff and disposal.',count,'render callback-equivalent steps;',record.size,'wave/counter sets.')
