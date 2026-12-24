import assert from 'node:assert/strict'
import * as T from 'three'
import {load} from './fixture212.mjs'
import {combatFloor207 as hill} from './terrainB217.js'
import {monster} from './botany.js'
import {E,bar} from './hudFixture213.mjs'
import {mountTeamScene215 as mount} from './teamScene215.js'
const n=5;{
 const doc=new E(),ids={},get=k=>ids[k]??(ids[k]=new E());const cards=get('#partyCards211'),dock=get('#skills')
 for(const key of ['moses','samson']){const card=new E();card.className='partyCard211';card.dataset.member=key;card.append(new E('strong'),new E('i'));cards.append(card)}
 for(let i=0;i<4;i++){const b=new E('button');for(const k of ['span','sub','svg'])b.append(new E(k));b.querySelector('svg').innerHTML='moses'+i;dock.append(b)}
 globalThis.innerWidth=390;globalThis.innerHeight=844;globalThis.document={body:doc,querySelector:get,querySelectorAll:q=>q==='#partyCards211 .partyCard211'?cards.kids:[],createElement:t=>new E(t)}
 let raf;globalThis.window={addEventListener(){}};globalThis.requestAnimationFrame=f=>{raf=f;return 1};globalThis.cancelAnimationFrame=()=>{}
 const scene=new T.Scene();scene.fog=new T.Fog(0,1,100)
 const camera=new T.PerspectiveCamera(36,390/844,.1,80),hero={root:new T.Group(),bar:bar()},foes=[false,false,false,true,true,true].map(b=>{const f=monster(scene,b,{ground:hill,compact:true});f.bar=bar();return f})
 scene.add(hero.root);const models=await Promise.all(['mosesCast143.glb','samsonRig202.glb','davidRig212.glb','joshuaRig213.glb',...(n===5?['aaronRig214.glb']:[])].slice(0,n).map(load))
 const game=mount({scene,hero,foes,models,hill,camera,canvas:{height:844},renderer:{render(){}},breeze:{},pollen:new T.Group(),sun:{},sunStrength:2,ring:new T.Object3D,reduceMotion:false})
 const s=game.state,bs=dock.kids;let now=1000;const frame=()=>{now+=30;raf(now)};const idle=()=>{for(let i=0;i<300&&s.phase!=='ready';i++)frame();assert.equal(s.phase,'ready')}
 const play=(k,f)=>{foes[f].bar.onclick();assert.equal(s.target,f);bs[k].onclick();assert.equal(s.phase,'cast');idle()}


frame();assert.equal(cards.kids.length,5);assert.equal(new Set([...game.allies,...foes].map(u=>u.bar)).size,11);assert.equal(game.allies.length,5);assert.equal(game.foes.length,6)
const checkLocks=(idxs)=>assert.deepEqual(foes.map((x,i)=>x.bar.disabled?i:-1).filter(i=>i>=0),idxs)
checkLocks([3,4,5]);assert(foes[4].bar.attrs['aria-label'].includes('전열 생존'));foes[4].bar.onclick();assert.equal(s.target,0)
for(const i of [1,2]){foes[i].bar.onclick();assert.equal(s.target,i);assert.equal(foes[i].bar.attrs['aria-pressed'],'true')}
assert(get('#wave').textContent.includes('적 6/6'));assert(foes.every((u,i)=>u.bar.querySelector('span').textContent.includes((i<3?'전':'후')+(i%3+1))))
game.foes.slice(0,3).forEach(u=>u.hp=1);bs[1].onclick();idle();checkLocks([0,1,2]);assert.equal(s.target,3);assert(get('#wave').textContent.includes('적 3/6'))
foes[5].bar.onclick();assert.equal(s.target,5);assert.equal(foes[5].bar.attrs['aria-pressed'],'true');assert(!foes[5].bar.classes.has('rowLocked215'))
for(const k of [0,0,1]){bs[k].onclick();idle()}assert.equal(s.active,4);checkLocks([0,1,2,3,4,5]);cards.kids[2].onclick();assert.equal(s.wardAim,2);bs[1].onclick();while(!s.action.hit)frame();assert.equal(s.ward.unit,game.allies[2]);get('#reset').onclick();frame();assert(!s.ward);checkLocks([3,4,5]);assert.equal(s.wave,1);assert.equal(s.active,0);assert.equal(s.target,0);assert.equal(get('#veil').hidden,true);game.dispose()
console.log('PASS team215 actual DOM controller on original five GLBs, six plant bars, 11 distinct bars, actual label input, rear locks/unlock/promote, healing aim and retry.')
}
