import assert from 'node:assert/strict'
import * as T from 'three'
import {E,bar} from './hudFixture213.mjs'
import {load} from './fixture212.mjs'
import {mountTeamScene215 as mount} from './teamScene215.js'
import {monster} from './botany.js'
import {combatFloor207 as hill} from './terrainB217.js'
import {createSamsonAudio} from './samsonAudio205.js'
function events(o){const m=new Map();o.addEventListener=(k,f)=>{if(!m.has(k))m.set(k,new Set());m.get(k).add(f)};o.removeEventListener=(k,f)=>m.get(k)?.delete(f);o.emit=(k,e={})=>{for(const f of [...m.get(k)??[]])f(e)};o.listeners=k=>m.get(k)?.size||0;return o}
E.prototype.insertBefore=function(e,ref){this.kids.splice(this.kids.indexOf(ref),0,e);e.owner=this}
E.prototype.prepend=function(e){this.kids.unshift(e);e.owner=this}
E.prototype.remove=function(){if(this.owner)this.owner.kids=this.owner.kids.filter(u=>u!==this)}
for(const [w,h] of [[360,800],[390,844]]){
 const ids={},get=k=>ids[k]??(ids[k]=new E()),body=new E(),menu=get('#arenaMenu'),head=get('#modeActions210'),panel=get('#menuPanel'),cards=get('#partyCards211'),dock=get('#skills'),allBars=[];head.append(menu)
 for(const member of ['moses','samson']){const c=new E();c.className='partyCard211';c.dataset.member=member;c.append(new E('strong'),new E('i'));cards.append(c)}
 for(let i=0;i<4;i++){const b=new E('button');for(const k of ['span','sub','svg'])b.append(new E(k));dock.append(b)}
 globalThis.innerWidth=w;globalThis.innerHeight=h;globalThis.location={search:'?team=5&enemies=6&playback=216'}
 globalThis.document=events({body,hidden:false,querySelector:get,querySelectorAll:q=>q==='#partyCards211 .partyCard211'?cards.kids:q==='#bars .hp'?allBars:[],createElement:q=>new E(q)});globalThis.window=events({})
 let raf,now=100,renders=0;globalThis.requestAnimationFrame=f=>(raf=f,1);globalThis.cancelAnimationFrame=()=>{raf=null}
 const sc=new T.Scene();sc.fog=new T.Fog(0,1,100);const hero={root:new T.Group(),bar:bar()};sc.add(hero.root);const foes=Array.from({length:6},(_,i)=>{const f=monster(sc,i>=3,{ground:hill,compact:true});f.bar=bar();return f})
 const models=await Promise.all(['mosesCast143','samsonRig202','davidRig212','joshuaRig213','aaronRig214'].map(x=>load(x+'.glb')))
 const g=mount({scene:sc,hero,foes,models,hill,camera:new T.PerspectiveCamera(36,w/h,.1,90),canvas:{height:h},renderer:{render(){renders++}},breeze:{},pollen:new T.Group(),sun:{},sunStrength:2,ring:new T.Object3D(),reduceMotion:false})
 const st=g.state,group=head.kids[0],[auto,speed]=group.kids,pause=panel.kids[0];assert.equal(auto.id,'auto216');assert.equal(speed.id,'speed216');assert.equal(pause.id,'pause216')
 const tick=()=>{now+=1000/60;const cb=raf;raf=null;cb?.(now)};tick();auto.onclick();speed.onclick();assert.equal(auto.getAttribute('aria-pressed'),'true');assert.equal(speed.textContent,'2×')
 const wins=()=>window.listeners('pagehide');assert(wins()>=2);allBars.push(...g.allies.map(a=>a.bar),...foes.map(f=>f.bar));const feedback={playState:'running',pause(){this.playState='paused'},play(){this.playState='running'}};allBars[0].getAnimations=()=>[feedback]
 foes[2].bar.onclick();for(let i=0;i<3;i++)tick();dock.kids[3].onclick();assert.equal(st.action.enemy,foes[2]);assert.equal(st.action.kind,3)
 const clock=st.clock,renderN=renders;pause.onclick();assert.equal(pause.textContent,'전투 재개');assert.equal(feedback.playState,'paused');assert.equal(raf,null,'paused consumes no scheduled callbacks');for(let i=0;i<25;i++)tick();assert.equal(st.clock,clock);assert.equal(renders,renderN)
 document.hidden=true;document.emit('visibilitychange');pause.onclick();assert(g.playback216.state().frozen);document.hidden=false;document.emit('visibilitychange');assert.equal(feedback.playState,'running');assert.equal(feedback.playbackRate,2)
 const before=st.clock;window.emit('pagehide',{persisted:true});assert.equal(raf,null);tick();assert.equal(st.clock,before);window.emit('pageshow',{persisted:true});assert.equal(typeof raf,'function');now+=30000;tick();assert.equal(st.clock,before);tick();assert(st.clock>before)
 get('#reset').onclick();assert.equal(st.wave,1);assert.equal(st.active,0);assert(!st.action);assert.equal(g.playback216.state().speed,2);assert(g.playback216.state().auto);for(let i=0;i<14;i++)tick();assert.equal(st.phase,'cast')
 window.emit('pagehide',{persisted:false});assert.equal(document.listeners('visibilitychange'),0);assert.equal(window.listeners('pageshow'),0);assert(!body.classes.has('team216'));assert(!head.kids.includes(group));assert(!panel.kids.includes(pause));assert.equal(g.playback216.state().closed,true);assert.equal(raf,null)
}
let starts=0,stops=0,resumeNow
globalThis.AudioContext=class{state='suspended';destination={};createGain(){return{gain:{value:1},connect(){}}}resume(){return new Promise(r=>resumeNow=()=>{this.state='running';r()})}createBuffer(c,n){return{getChannelData:()=>new Float32Array(n)}}createBufferSource(){return{connect(){},disconnect(){},start(){starts++},stop(){stops++;this.onended?.()}}}close(){return Promise.resolve()}}
const audio=createSamsonAudio();audio.gestureCue('ready');audio.stopTransient();resumeNow();await new Promise(r=>setTimeout(r,0));assert.equal(starts,0);assert(!audio.muted());assert(audio.play('jaw'));assert(audio.play('throw'));audio.stopTransient();assert.equal(stops,2);audio.stopTransient();assert.equal(stops,2);assert(!audio.muted());audio.setMuted(true);audio.stopTransient();assert(audio.muted());audio.close();delete globalThis.AudioContext
console.log('PASS 360/390 actual 5v6 adapter controls + A11Y, manual button input, frozen RAF rendering, pause/background/bfcache/reset/exit, WAAPI speed+pause, no delayed SFX or mute/music changes')
