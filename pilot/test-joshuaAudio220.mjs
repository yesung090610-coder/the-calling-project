import assert from 'node:assert/strict'
import {cuePcm220} from './joshuaSound220.js'
import {createSamsonAudio} from './samsonAudio205.js'
let starts=0,stops=0,ctxs=0,created=0,computed=0
for(const n of ['shofar','shout-stone']){const v=cuePcm220(n);assert(v.length>1e4&&v.length<1.5e4);assert.equal(v[0],0);assert(Math.max(...v)<.95);assert(Math.min(...v)>-.95)}
globalThis.AudioContext=class{constructor(){ctxs++;this.state='running'}createGain(){return{gain:{},connect(){}}}createBuffer(_,length){created++;const v=new Float32Array(length);return{getChannelData(){return v}}}createBufferSource(){return{start(){starts++},stop(){stops++;this.onended?.()},connect(){},disconnect(){}}}close(){return Promise.resolve()}}
const b=createSamsonAudio(),s=(...args)=>{computed++;return cuePcm220(...args)};assert(!b.playLocal220('shofar',s));assert.equal(ctxs,0);b.unlock();b.playLocal220('shofar',s);b.playLocal220('shofar',s);assert.equal(ctxs,1);assert.equal(computed,1);assert.equal(created,1);b.stopTransient();assert.equal(stops,2);b.setMuted(true);assert(!b.playLocal220('shout-stone',s));b.setMuted(false);b.playLocal220('shout-stone',s);assert.equal(starts,3);b.close();assert.equal(stops,3);assert(!b.playLocal220('shofar',s));console.log('PASS opt-in original horn/rubble cue PCM, same audio context, caching, mute/pause/exit cleanup')
