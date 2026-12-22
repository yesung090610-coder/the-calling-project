const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict')
let marks=0,balance=0
const ctx=vm.createContext({smooth45:x=>Math.min(1,Math.max(0,x)),rng45:()=>.6,lineM45(){marks++},ellipseM45(){marks++}})
vm.runInContext(fs.readFileSync('web/exodus66.js','utf8'),ctx)
vm.runInContext(fs.readFileSync('web/mosesLite143.js','utf8').split('function robe174(').map((x,i)=>i?'function robe174('+x:'').join(''),ctx)
for(const dt of [16,33,45,66]){
 const frame=ctx.seaBudget174()
 for(let i=0;i<18;i++)assert.equal(frame(i*dt),dt>37&&i>=4)
}
const pulse=ctx.seaBudget174()
for(const t of [0,60,76,92,108,124,400,416])assert.equal(pulse(t),false)
const base=[-.3,0,0,Math.sqrt(.91)]
for(let i=0;i<=360;i++){
 const q=base.slice(),t=i/100
 ctx.robe174(q,t)
 assert(Math.abs(Math.hypot(...q)-1)<1e-6)
 if(t<=1.08||t>=3.55)assert.deepEqual(q,base)
 if(t===2)assert.notDeepEqual(q,base)
}
const g={save(){balance++},restore(){balance--},translate(){},scale(){},beginPath(){},ellipse(){},stroke(){}}
for(const age of [0,.75])ctx.wetAfter174({g,w:390,h:220,bx:270,by:80},age,true)
assert.equal(marks,0)
ctx.wetAfter174({g,w:390,h:220,bx:270,by:80},.3,true)
assert(marks>0);assert.equal(balance,0)
console.log('PASS frame pressure, isolated stalls, normalized cloth joint and fading water')
