const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert')
const ctx=vm.createContext({Image:class{}, window:{},assert})
for(const f of ['moses45','prophet71','exodus66','signs67'])vm.runInContext(fs.readFileSync('web/'+f+'.js','utf8'),ctx)
vm.runInContext(`(()=>{
let depth=0
const g=new Proxy({globalAlpha:1,save(){depth++},restore(){depth--},createLinearGradient(){return this},createRadialGradient(){return this}},{
 get(o,k){return o[k]??((...args)=>args.forEach(a=>{if(typeof a==='number')assert(Number.isFinite(a),k)}))}
})
const rig={querySelector:()=>rig,animate(frames,{duration}){
 assert(duration>0);let last=0
 for(const f of frames)if(f.offset!==undefined){assert(f.offset>=last&&f.offset<=1);last=f.offset}
}}
for(const pace of [1,2]){
 for(let i=0;i<3;i++)staff71(rig,i,mosesTiming45[i][1],pace)
 for(const low of [true,false])for(const w of [320,980]){
 const c={g,w,h:260,bx:w*.8,by:130}
 for(let ms=0;ms<3600;ms+=pace*16){
 breakers138(c,ms/1000,low)
 for(let k=0;k<=10;k++)verdict138(c,k,ms/3600,'#aaeeff',low)
 assert.equal(depth,0)
 }
 }
}
})()`,ctx)
console.log('PASS Moses cast, waves and 11 strikes')
