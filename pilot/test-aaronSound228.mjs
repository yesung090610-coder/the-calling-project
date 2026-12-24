import assert from 'node:assert/strict'
import * as T from 'three'
import {createImpactScene225} from './impactScene225.js'
import {absorbTone228} from './aaronTone228.js'
for(const speed of [1,2])for(const enable of [false,true]){
 let muted=false,clock=0
 const out=[],recipient={root:new T.Group(),hp:80},g={state:{clock},allies:[recipient],aaron:enable?{presentation228:{}}:{},samson:{sound:{muted:()=>muted,playLocal220:(key,make,v)=>out.push({key,t:g.state.clock,rate:v,peak:Math.max(...make(key,24000))})}},playback216:{state:()=>({speed})}}
 const fx=createImpactScene225(new T.Scene(),{getGame:()=>g}),e={type:'personalGuard',unit:recipient,absorbed:5}
 fx.event({type:'wave'});g.state.clock=.31;fx.event({...e,absorbed:0});assert.equal(out.length,0)
 for(const t of [1.4,2.7]){g.state.clock=t;fx.event(e);fx.event(e)}
 if(enable){assert.deepEqual(out.map(o=>[o.t,o.rate]),[[1.4,speed],[2.7,speed]]);assert(out.every(o=>o.peak>.03&&o.peak<.6))}else assert.equal(out.length,0)
 muted=true;g.state.clock=4.0;fx.event(e);const prior=out.length;fx.event({type:'end'});fx.event({type:'wave'});muted=false;g.state.clock=1.4;fx.event(e);assert.equal(out.length,prior+Number(enable));fx.dispose()
}
const p=absorbTone228('228:ward-absorb',24000);assert.equal(p.length,4920);assert.equal(Math.abs(p[0]),0);assert.equal(Math.abs(p[p.length-1]),0);console.log('PASS enabled/legacy × both playback clocks: one audible transient per absorbing step, zero damage-only or muted duplicates, same-clock retry reset, bounded PCM. No physical speaker check.')
