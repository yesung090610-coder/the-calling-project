import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {officialFixture234} from './officialFixture234.mjs'
import {queuedModels232} from './startup232.js'
// Real main stage button / same-origin boot and canonical bridge. Revoke run
// authority before calling child cleanup; no save, fake win or stale payout.
for(const method of ['exit','restart','fallback','pagehide','lock']){
 const g=officialFixture234('.',1,[13,26,5,4,28],{level:10,stubExitMap239:true}),init=g.send('init');assert(init.ok);assert(g.send('shown').ok)
 let disposals=0;const before=g.wallet(),writes=g.ctxWrites.length
 g.frame.edenDispose239=()=>{disposals++;g.boot.retire239();assert.equal(g.send('aim',{target:init.state.aim}).ok,false,'authority must already be revoked')}
 if(method==='pagehide')g.pagehide()
 else if(method==='lock'){g.lock();assert(g.wire.discard())}
 else assert(g.send(method,{confirm:true}).ok)
 assert.equal(disposals,1);assert.equal(g.boot.failed,true);assert.deepEqual(g.wallet(),before);assert.equal(g.ctxWrites.length,writes)
 g.pagehide();assert.equal(disposals,1)
}
const code=readFileSync(new URL('./eden.js',import.meta.url),'utf8'),start=code.indexOf(' function retire239(){'),finish=code.indexOf(' if(authority234){window.edenDispose239=',start)
assert(start>0&&finish>start)
const fragment=code.slice(start,finish)
for(const throwGame of [false,true]){
 const calls=[],window={removeEventListener:k=>calls.push('remove '+k)},loading239={abort:()=>calls.push('abort')},boot232={retire239:()=>calls.push('retire boot')},viewport239={close:()=>calls.push('close viewport')},game239={dispose:()=>{calls.push('dispose game');if(throwGame)throw Error('fixture disposal')}},renderer={dispose:()=>calls.push('dispose renderer'),forceContextLoss:()=>calls.push('lose context')}
 const {hide239,retire239}=new Function('window','loading239','boot232','viewport239','game239','renderer','let retired239=false;function resize(){};'+fragment+';return{retire239,hide239}')(window,loading239,boot232,viewport239,game239,renderer)
 hide239({persisted:true});assert.equal(calls.length,0)
 if(throwGame)assert.throws(()=>hide239({persisted:false}),/fixture disposal/);else hide239({persisted:false})
 assert.deepEqual(calls,['abort','retire boot','close viewport','remove resize','remove pagehide','dispose game','dispose renderer','lose context'])
 retire239();assert.equal(calls.length,8)
}
// Queued mobile loads must never start another download after iframe retire.
const started=[],jobs=[],abort=new AbortController(),loader=queuedModels232({loadAsync(n){started.push(n);return new Promise(r=>jobs.push(r))}},2,abort.signal)
const p=Array.from({length:9},(_,i)=>loader.loadAsync(i).then(x=>x,()=>null))
await Promise.resolve();assert.deepEqual(started,[0,1]);abort.abort();jobs.forEach(r=>r(true));assert.deepEqual(await Promise.all(p),[true,true,...Array(7).fill(null)]);assert.deepEqual(started,[0,1])
console.log('PASS real canonical five cleanup routes (+BFCache preserve); exact child retirement order, error cleanup, load cancellation, one call and zero writes')
