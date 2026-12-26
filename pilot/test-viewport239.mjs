import assert from 'node:assert/strict'
import {createViewport239} from './viewport239.js'
import {createBattleFrame229} from './mobileFrame229.js'
let projected=0;const camera={updateProjectionMatrix(){projected++}},calls=[]
const v=createViewport239({setDrawingBufferSize(w,h,p){calls.push({w,h,p,bw:Math.floor(w*p),bh:Math.floor(h*p)})}},camera)
const cases=[[320,568,3],[360,800,3],[390,844,3],[667,375,2],[1291,894,1],[1291,894,2],[390,844,3]]
for(const [w,h,d] of cases){assert(v.resize(w,h,d));assert(!v.resize(w,h,d));assert.equal(camera.aspect,w/h)
 const p=Math.min(2,d,Math.sqrt(1900000/(w*h)));assert.deepEqual(calls.at(-1),{w,h,p,bw:Math.floor(w*p),bh:Math.floor(h*p)})}
assert.equal(calls.length,7);assert.equal(projected,6);assert(!v.resize(0,0,3));v.close();assert(!v.resize(320,568,3))
let seq=0,draw=0,snap=0;const jobs=new Map(),pump=createBattleFrame229(()=>draw++,{request:fn=>{jobs.set(++seq,fn);assert.equal(jobs.size,1);return seq},cancel:id=>jobs.delete(id),snapshot:()=>snap++})
const tick=()=>{const job=jobs.entries().next().value;if(job){jobs.delete(job[0]);job[1](0)}}
pump.start();tick();assert.equal(draw,1)
pump.suspend(true);pump.redraw();pump.redraw();assert.equal(jobs.size,1);tick();assert.equal(snap,1);assert.equal(draw,1);assert.equal(jobs.size,0)
pump.redraw();pump.cancelRedraw();assert.equal(jobs.size,0)
pump.redraw();pump.suspend(false);tick();assert.equal(draw,2);assert.equal(snap,1)
pump.stop();pump.redraw();tick();assert.equal(snap,2);assert.equal(jobs.size,0)
pump.redraw();pump.dispose();assert.equal(jobs.size,0);pump.redraw();assert.equal(jobs.size,0)
console.log('PASS exact DPR, 7 resize allocations for 14 calls, visible frozen snapshots coalesce, no hidden/closed loop')
