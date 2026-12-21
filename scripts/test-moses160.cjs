const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const store=new Map(),ctx=vm.createContext({isBoss:f=>f.boss,localStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)}})
for(const name of ['afflict46','mosesCues158','mosesView143'])vm.runInContext(fs.readFileSync('web/'+name+'.js','utf8').replace('const MosesRigReady143=false','const MosesRigReady143=true'),ctx)
const f={enemy:22,field:{escorts:[15,9]}}
assert(ctx.addAil46(f,1,'bite'))
assert.match(ctx.ailBadges46(f,1),/중독 3턴/)
for(let i=0;i<4;i++){
 if(i===1)ctx.addAil46(f,1,'bite')
 const ticks=ctx.tickAil46(f);assert.equal(ticks.length,1);assert.equal(ticks[0].damage,2);ctx.ageAil46(f)
}
assert.equal(ctx.tickAil46(f).length,0);assert.deepEqual(f.field.escorts,[7,9]);assert.equal(f.enemy,22)
f.boss=true;f.max=42;ctx.addAil46(f,0,'bite');assert.equal(ctx.tickAil46(f)[0].damage,1)
assert.equal(ctx.modeMoses143(),true);assert.doesNotMatch(ctx.choicesMoses143(true),/기존 2D/)
for(const value of ['off','on']){
 ctx.toggleCuts160({setAttribute(){}})
 assert.equal(store.get('calling:cuts160'),value)
 assert(ctx.cutButton160().includes(value==='on'?'컷신 켬':'컷신 끔'))
}
console.log('PASS refreshed 3-action poison, isolation, phase floor, 3D preview, cut preference')
