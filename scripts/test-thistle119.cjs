const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs')
for(const pace of [1,2])for(const down of [false,true]){
 const animations=[],petals=[]
 function node(tag){
  const n={style:{},dataset:{},setAttribute(){},removeAttribute(){},append(){},remove(){n.gone=true},cloneNode:()=>node('copy'),querySelectorAll:()=>heads,
   animate(seq,opts){const a={seq,opts};animations.push(a);n.fx=a;return a}}
  if(tag==='path')petals.push(n)
  return n
 }
 const heads=[node(),node(),node()],rig=node(),part=node(),defs=node()
 part.parentNode=rig
 rig.querySelector=k=>k==='defs'?defs:part
 const unit={dataset:{enemy:5},querySelector:()=>rig,getBoundingClientRect:()=>({left:500})}
 const ctx={document:{createElementNS:(_,tag)=>node(tag)}}
 vm.runInNewContext(fs.readFileSync(__dirname+'/../web/bramble116.js','utf8'),ctx)
 ctx.brambleHit116({},unit,pace,down)
 if(down){ctx.brambleHit116({},unit,pace,true);assert(animations.some(a=>a.seq.some(k=>k.filter)))}
 assert.equal(petals.length,down?14:4)
 for(const p of petals){assert.equal(p.fx.opts.duration,(down?410:270)/pace);p.fx.onfinish();assert(p.gone)}
}
console.log('PASS thistle damage, wilt, single KO and petal cleanup at both speeds')
