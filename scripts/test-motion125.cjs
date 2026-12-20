const assert=require('node:assert/strict'),vm=require('vm'),fs=require('fs')
const ctx=vm.createContext({})
for(const name of ['thicket101','eden93fx'])vm.runInContext(fs.readFileSync('web/'+name+'.js','utf8'),ctx)
let depth=0,arcs=0
const g=new Proxy({save(){depth++},restore(){assert(--depth>=0)},arc(...a){assert(a.every(Number.isFinite));arcs++},createRadialGradient(){return {addColorStop(){}}}}, {get:(o,k)=>o[k]??((...args)=>assert(args.every(Number.isFinite)))})
for(const form of [13,14])for(const rain of [true,false]){
 let shift=0
 const svg={querySelector:()=>({getScreenCTM:()=>({a:1,b:0,c:0,d:1,e:shift,f:2})})}
 const emit=ctx.volley125(form,svg,{left:1,top:2},rain)
 const first=emit(g,.23,15)
 shift=16
 const last=emit(g,.67,15)
 assert.deepEqual(first.ports[0].src,last.ports[0].src)
 assert.equal(last.ports[2].src[0]-first.ports[2].src[0],16)
 assert.equal(new Set(last.ports.map(p=>p.delay)).size,3)
 assert.equal(last.count,rain?9:3)
}
for(const p of ['bite','coil','fruit'])for(const dark of [true,false]){
 const marks=p==='coil'?[[10,25],[85,46],[136,55]]:[[40,55]]
 arcs=0;ctx.omen125(g,marks,p,.65,dark,48);assert.equal(arcs,marks.length)
}
assert.equal(depth,0)
console.log('PASS independent launches and locked origins, target markers in both phases')
