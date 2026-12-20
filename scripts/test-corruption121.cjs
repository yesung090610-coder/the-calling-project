const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const ctx=vm.createContext({document:{createElement:()=>({style:{setProperty(k,v){this[k]=v}}})}})
for(const name of ['eden95scene','eden96'])vm.runInContext(fs.readFileSync(__dirname+'/../web/'+name+'.js','utf8'),ctx)
for(const pace of [1,2])for(const [width,height] of [[360,290],[1190,580]]){
 const stage={getBoundingClientRect:()=>({width,height,left:36,top:102})}
 const rect={left:36+width*.68,top:102+height*.2,width:width*.2,height:height*.45}
 const boss={querySelector:()=>({getBoundingClientRect:()=>rect})}
 let seed
 ctx.corruption121({append(n){seed=n}},stage,boss,pace)
 assert.equal(seed.style['--beat121'],1500/pace+'ms')
 assert.equal(seed.innerHTML.match(/<span/g).length,16)
 const x=parseFloat(seed.style.left),y=parseFloat(seed.style.top)
 assert(x>width*.68&&x<width*.88&&y>height*.2&&y<height*.65)
 for(const u of [0,width])for(const v of [0,height])assert(Math.hypot(x-u,y-v)<=parseFloat(seed.style['--reach121'])+.01)
}
console.log('PASS apple anchor and wave coverage at both speeds and screen sizes')
