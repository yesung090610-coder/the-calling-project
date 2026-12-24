// Real production DOM adapter/events and all three loaded rigs. Minimal DOM only;
// no GPU, browser CSS layout or physical iPhone performance claim.
import assert from 'node:assert/strict'
import * as T from 'three'
import {load} from './fixture212.mjs'
import {mountTeamScene212} from './teamScene212.js'
import {mountTeamScene210} from './teamScene210.js'
import {combatFloor207 as hill} from './terrain207.js'
import {monster} from './botany.js'
class E{
 constructor(tag='div'){this.tag=tag;this.kids=[];this.classes=new Set;this.classList={toggle:(k,b)=>b?this.classes.add(k):this.classes.delete(k),add:(...k)=>k.forEach(x=>this.classes.add(x)),remove:(...k)=>k.forEach(x=>this.classes.delete(x))};this.props={};this.attrs={};this.dataset={};this.style={setProperty:(k,v)=>this.props[k]=v,getPropertyValue:k=>this.props[k]??''};this.hidden=false;this.disabled=false;this.textContent='';this.innerHTML=''}
 cloneNode(deep){const o=new E(this.tag);o.className=this.className;o.classes=new Set(this.classes);o.attrs={...this.attrs};o.props={...this.props};o.dataset={...this.dataset};o.textContent=this.textContent;o.innerHTML=this.innerHTML;if(deep)this.kids.forEach(c=>o.append(c.cloneNode(true)));return o}
 append(...x){this.kids.push(...x)}appendChild(x){this.append(x);return x}get lastElementChild(){return this.kids.at(-1)}
 setAttribute(k,v){this.attrs[k]=v}getAttribute(k){return this.attrs[k]}getAnimations(){return []}
 querySelectorAll(q){const matches=o=>q==='.life211 i'?o.tag==='i':q==='[data-member="david"]'?o.dataset.member==='david':q[0]==='.'?(o.className??'').split(/\s+/).includes(q.slice(1)):o.tag===q
  return this.kids.flatMap(c=>[...(matches(c)?[c]:[]),...c.querySelectorAll(q)])}
 querySelector(q){return this.querySelectorAll(q)[0]??null}
}
const bar=()=>{const x=new E();for(const t of ['span','em','b','small']){const el=new E(t);if(t==='small')el.className='venom';x.append(el)}return x}
for(const n of [2,3]){
 const doc=new E(),ids={},get=k=>ids[k]??(ids[k]=new E());const cards=get('#partyCards211'),dock=get('#skills')
 for(const key of ['moses','samson']){const card=new E();card.className='partyCard211';card.dataset.member=key;card.append(new E('strong'),new E('i'));cards.append(card)}
 for(let i=0;i<4;i++){const b=new E('button');for(const k of ['span','sub','svg'])b.append(new E(k));b.querySelector('svg').innerHTML='moses'+i;dock.append(b)}
 globalThis.innerWidth=390;globalThis.innerHeight=844;globalThis.document={body:doc,querySelector:get,querySelectorAll:q=>q==='#partyCards211 .partyCard211'?cards.kids:[],createElement:t=>new E(t)}
 let raf;globalThis.window={addEventListener(){}};globalThis.requestAnimationFrame=f=>{raf=f;return 1};globalThis.cancelAnimationFrame=()=>{}
 const scene=new T.Scene();scene.fog=new T.Fog(0,1,100)
 const camera=new T.PerspectiveCamera(36,390/844,.1,80),hero={root:new T.Group(),bar:bar()},foes=[false,true].map(b=>{const f=monster(scene,b,{ground:hill,compact:true});f.bar=bar();return f})
 scene.add(hero.root);const models=await Promise.all(['mosesCast143.glb','samsonRig202.glb','davidRig212.glb'].slice(0,n).map(load))
 const game=(n===2?mountTeamScene210:mountTeamScene212)({scene,hero,foes,models,hill,camera,canvas:{height:844},renderer:{render(){}},breeze:{},pollen:new T.Group(),sun:{},sunStrength:2,ring:new T.Object3D,reduceMotion:false})
 const s=game.state,bs=dock.kids;let now=1000;const frame=()=>{now+=30;raf(now)};const idle=()=>{for(let i=0;i<300&&s.phase!=='ready';i++)frame();assert.equal(s.phase,'ready')}
 const play=(k,f)=>{foes[f].bar.onclick();assert.equal(s.target,f);bs[k].onclick();assert.equal(s.phase,'cast');idle()}
 frame();assert.equal(cards.kids.length,n);assert.equal(get('#bars').kids.length,n-1)
 const slots=()=>bs.filter(x=>!x.hidden).length
 assert.equal(slots(),4);assert.equal(get('#teamTurn210').textContent,'모세 차례')
 play(0,0);assert.equal(slots(),3);assert.equal(get('#teamTurn210').textContent,'삼손 차례')
 play(0,1)
 if(n===3){assert.equal(slots(),3);assert.equal(get('#teamTurn210').textContent,'다윗 차례');assert.equal(bs[1].querySelector('span').textContent,'엘라의 한 발');assert.equal(bs[2].querySelector('span').textContent,'골리앗의 검')
  assert(bs[2].querySelector('sub').textContent.includes('30'));assert(cards.kids[2].classes.has('acting211'));const hp=foes[1].hp;play(1,1);assert.equal(hp-foes[1].hp,24)
  assert.equal(foes[1].bar.querySelector('.mark212'),null);assert(!foes[1].bar.getAttribute('aria-label').includes('표식'));assert.equal(cards.kids[2].querySelector('strong').textContent,'다윗')
 }else assert(!doc.classes.has('team212'))
 assert.equal(slots(),4);assert.equal(s.round,2);assert.equal(get('#teamTurn210').textContent,'모세 차례');assert(cards.kids[0].attrs['aria-label'].includes('모세 체력 96 / 100'))
 if(n===3){play(0,0);play(0,1);const d=game.allies[2],home=d.root.position.clone(),pos=d.barPos;foes[1].bar.onclick();bs[2].onclick();while(!s.action.hit)frame()
  assert(d.root.position.distanceTo(home)>1.7);assert.notEqual(d.barPos,pos,'name/HP bar did not follow the moving melee hero');assert(!game.david.stone.visible&&game.david.sword.visible);idle();assert(d.root.position.distanceTo(home)<.001)
 }
 get('#reset').onclick();frame();assert.equal(s.round,1);assert.equal(get('#teamTurn210').textContent,'모세 차례')
 assert(game.allies.every(a=>a.hp===100));assert(cards.kids.every(el=>el.querySelector('.life211 i').style.transform==='scaleX(1)'))
 if(n===3)assert(foes.every(f=>!f.bar.querySelector('.mark212')));game.dispose()
}
console.log('PASS actual dual and trio HUD controllers with 3 real GLBs: 4→3→[3]→4 buttons, true target selection, third portrait/HP and sling/sword labels, no mark, no third card in duo; reset restores all units.')
