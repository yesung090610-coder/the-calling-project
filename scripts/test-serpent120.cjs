const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict')
const ctx=vm.createContext({})
for(const n of ['edenCine99','eden82','eden84'])vm.runInContext(fs.readFileSync(__dirname+'/../web/'+n+'.js','utf8'),ctx)
const art=ctx.edenSerpentRig92('유혹의 뱀')
for(const joint of ['edenRigJaw92','edenRigTail92','edenRigNeck92','edenRigFace92','tongue120','iris120','breath120'])assert(art.includes(joint))
assert.equal(art.match(/class="plate120"/g).length,9)
for(const [,id] of art.matchAll(/url\(#([^)]+)\)/g))assert(art.includes('id="'+id+'"'))
for(const top of [5,500]){
 const values={}
 ctx.serpentAim120({getBoundingClientRect:()=>({left:500,top:200,width:160,height:200}),style:{setProperty:(k,v)=>values[k]=parseFloat(v)}},{getBoundingClientRect:()=>({left:100,top,width:80,height:110})})
 assert(values['--sight-x']<0)
 assert.equal(Math.sign(values['--sight-y']),top===5?-1:1)
 assert(Math.abs(Math.hypot(...Object.values(values))-4)<.001)
}
console.log('PASS serpent artwork, clip references and aim bounds')
