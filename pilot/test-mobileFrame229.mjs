import assert from 'node:assert/strict'
import {createBattleFrame229} from './mobileFrame229.js'
// Simulate an already-dequeued rAF arriving late across pause, BFCache and teardown.
const jobs=new Map(),sent=[],frames=[];let next=0,mode=''
const pump=createBattleFrame229(now=>{frames.push(now);if(mode==='stop')pump.stop();if(mode==='restart'){pump.stop();pump.start()}},{
 request:fn=>{jobs.set(++next,fn);sent.push(fn);assert(jobs.size<=1);return next},cancel:id=>jobs.delete(id)
})
const tick=t=>{const e=jobs.entries().next().value;if(!e)return;const [id,fn]=e;jobs.delete(id);fn(t)}
pump.start();pump.start();assert.equal(jobs.size,1);tick(10);assert.deepEqual(frames,[10]);const stale=sent.at(-1);pump.suspend(true);for(let i=0;i<3600;i++)tick(i);assert.equal(jobs.size,0);pump.start();assert.equal(jobs.size,0)
pump.suspend(false);pump.suspend(false);stale(999);assert.equal(jobs.size,1);tick(12);assert.deepEqual(frames,[10,12]);mode='restart';tick(13);assert.equal(jobs.size,1);mode='stop';tick(14);assert.equal(jobs.size,0)
pump.suspend(true);pump.suspend(false);assert.equal(jobs.size,0);pump.start();pump.dispose();pump.dispose();pump.suspend(false);pump.start();sent.at(-1)(99);assert.deepEqual(frames,[10,12,13,14]);assert.equal(jobs.size,0)
console.log('PASS frame host: 0 callbacks while parked, no stale resume/disposal callbacks, no double rAF during reset, paused start or terminal.')
