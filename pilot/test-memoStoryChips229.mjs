import assert from 'node:assert/strict'
import {memoStoryChips229} from './memoStoryChips229.js'
// The solver's only inputs: dimensions, logical slot, projected x/y and visibility.
let calls=0
const solver=(a,w,h)=>a.filter(p=>!p.hidden).map(p=>[p.i,p.x+w,p.y+h])
const f=memoStoryChips229((...a)=>{calls++;return solver(...a)})
const q=[{i:1,x:0,y:-10,hidden:true},{i:4,x:50,y:25,hidden:false},{i:6,x:-3,y:9,hidden:false}]
let n=0;for(let k=0;k<600;k++){q[0].x=k;const out=f(q,320,568);assert.deepEqual(out,solver(q,320,568));n++}
assert.equal(calls,1);let before=f(q,320,568);q[1].y+=.0000001;const after=f(q,320,568);assert.notEqual(after,before);q[0].hidden=false;assert.deepEqual(f(q,320,568),solver(q,320,568));q.pop();assert.deepEqual(f(q,390,844),solver(q,390,844));q.reverse();assert.deepEqual(f(q,390,844),solver(q,390,844));q[0].i=3;assert.deepEqual(f(q,390,844),solver(q,390,844));console.log('PASS exact story label cache: 600 unchanged visible sets/1 solve, sub-pixel movement, rotate, roster reorder, hide, show and remove.')
