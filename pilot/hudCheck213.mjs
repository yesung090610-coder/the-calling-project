import assert from 'node:assert/strict'
import * as T from 'three'
import {load} from './fixture212.mjs'
import {combatFloor207 as hill} from './terrain207.js'
import {monster} from './botany.js'
import {E,bar} from './hudFixture213.mjs'
export async function checkHud213(n,mount){
 const doc=new E(),ids={},get=k=>ids[k]??(ids[k]=new E());const cards=get('#partyCards211'),dock=get('#skills')
 for(const key of ['moses','samson']){const card=new E();card.className='partyCard211';card.dataset.member=key;card.append(new E('strong'),new E('i'));cards.append(card)}
 for(let i=0;i<4;i++){const b=new E('button');for(const k of ['span','sub','svg'])b.append(new E(k));b.querySelector('svg').innerHTML='moses'+i;dock.append(b)}
 globalThis.innerWidth=390;globalThis.innerHeight=844;globalThis.document={body:doc,querySelector:get,querySelectorAll:q=>q==='#partyCards211 .partyCard211'?cards.kids:[],createElement:t=>new E(t)}
 let raf;globalThis.window={addEventListener(){}};globalThis.requestAnimationFrame=f=>{raf=f;return 1};globalThis.cancelAnimationFrame=()=>{}
 const scene=new T.Scene();scene.fog=new T.Fog(0,1,100)
 const camera=new T.PerspectiveCamera(36,390/844,.1,80),hero={root:new T.Group(),bar:bar()},foes=[false,true].map(b=>{const f=monster(scene,b,{ground:hill,compact:true});f.bar=bar();return f})
 scene.add(hero.root);const models=await Promise.all(['mosesCast143.glb','samsonRig202.glb','davidRig212.glb','joshuaRig213.glb',...(n===5?['aaronRig214.glb']:[])].slice(0,n).map(load))
 const game=mount({scene,hero,foes,models,hill,camera,canvas:{height:844},renderer:{render(){}},breeze:{},pollen:new T.Group(),sun:{},sunStrength:2,ring:new T.Object3D,reduceMotion:false})
 const s=game.state,bs=dock.kids;let now=1000;const frame=()=>{now+=30;raf(now)};const idle=()=>{for(let i=0;i<300&&s.phase!=='ready';i++)frame();assert.equal(s.phase,'ready')}
 const play=(k,f)=>{foes[f].bar.onclick();assert.equal(s.target,f);bs[k].onclick();assert.equal(s.phase,'cast');idle()}

 frame();assert.equal(cards.kids.length,n);assert.equal(get('#bars').kids.length,n-1)
 const text=()=>get('#teamTurn210').textContent;const labels=()=>bs.filter(x=>!x.hidden).map(x=>x.querySelector('span').textContent)
 assert.equal(text(),'모세 차례');play(0,0);assert.equal(text(),'삼손 차례');play(0,0);assert.equal(text(),'다윗 차례');play(0,1);assert.equal(text(),'여호수아 차례')
 assert.deepEqual(labels(),['지휘관의 일격','요단의 열두 돌','여리고의 함성']);assert.equal(cards.kids[3].querySelector('strong').textContent,'여호수아');assert(cards.kids[3].classes.has('acting211'))
 assert(dock.classes.has('joshua213'));bs[1].onclick();while(!s.action.hit)frame();assert.equal(s.shield,12);assert(text().includes('보호막 12'));idle()
 if(n===5){assert(text().startsWith('아론 차례'));assert(dock.classes.has('aaron214'));assert.equal(cards.kids[4].querySelector('strong').textContent,'아론');assert.deepEqual(labels(),['대언의 격려','산꼭대기의 버팀목','싹 난 지팡이의 결계']);assert(foes.every(f=>f.bar.disabled));assert(cards.kids.every(c=>c.classes.has('canAim214')&&c.attrs.role==='button'))
  cards.kids[4].onclick();assert.equal(s.wardAim,4);let prevented=false;cards.kids[2].onkeydown({key:' ',preventDefault(){prevented=true}});assert(prevented);assert.equal(s.wardAim,2);assert(cards.kids[2].classes.has('wardAim214'))
  bs[1].onclick();while(!s.action.hit)frame();assert.equal(s.ward.unit,game.allies[2]);assert(cards.kids[2].classes.has('warded214'));assert(cards.kids[2].attrs['aria-label'].includes('보호막 24'));idle();assert.equal(s.ward.hits,2)}
 assert.equal(s.round,2);assert.equal(s.active,0);assert.equal(s.shield,0);assert.equal(game.allies[0].hp,100)
 get('#reset').onclick();frame();assert.equal(s.round,1);assert.equal(text(),'모세 차례');assert.equal(s.shield,0);assert(game.allies.every(a=>a.hp===100));game.dispose()
 console.log('PASS actual team'+n+' HUD '+n+' real rigs: correct own portraits, skill names/icons, independent HP, actual shield activation/expiry, reset.')
}
