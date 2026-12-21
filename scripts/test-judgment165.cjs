const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs')
const code=fs.readFileSync('web/judgment165.js','utf8')
let createCanvas,Image
if(process.env.RENDER165)({createCanvas,Image}=require('@napi-rs/canvas'))
let cases=0
for(const k of [6,8])for(const cut of [true,false])for(const pace of [1,2])for(const low of [true,false]){
 const w=low?320:680,h=low?230:300
 let frame=null,roots=0,removed=0
 const tones=[]
 const canvas=()=>createCanvas?createCanvas(w,h):{getContext(){return new Proxy({canvas:this},{get:(obj,k)=>obj[k]||(()=>({addColorStop(){}}))})}}
 const layer=canvas(),g=layer.getContext('2d')
 layer.isConnected=true;layer.remove=()=>removed++;layer.getBoundingClientRect=()=>({width:w,height:h,left:0,top:0})
 const ctx={Image:Image&&class extends Image{set src(name){super.src=fs.readFileSync("web/"+name)}},cutEnabled160:cut,s:{fx:true},noteHz:v=>tones.push(v),localStorage:{getItem:()=>low?'low':'high'},performance:{now:()=>0},document:{createElement:t=>t==='canvas'?canvas():{style:{setProperty(){}},append(){},remove(){roots--},setAttribute(){}}},requestAnimationFrame:f=>{frame=f}}
 vm.runInNewContext(code,ctx)
 const p=ctx.judgment165(2,k,pace,false)
 assert.equal(p.effects.length,k===6?4:0);if(createCanvas)assert.ok(p.effects.every(img=>img.naturalWidth>0))
 assert.equal(ctx.judgment165(2,k,pace,true),null)
 for(const j of [0,1,2,3,4,5,7,9])assert.equal(ctx.judgment165(2,j,pace,false),null)
 assert.equal(p.clock.clipMs(p.hit/pace),2320);assert.equal(p.clock.clipMs(p.end/pace),3220)
 assert.equal(p.hit,(k===6?3300:3200)-(cut?0:900))
 ctx.drawJudgment165({append(){roots++}},{tip143:()=>({left:85,top:80})},{g,w,h,ax:90,ay:100,bx:w*.74,by:h*.59},p)
 assert.equal(roots,+cut)
 for(let t=0;t<p.end;t+=40){
  frame(t/pace)
  if(createCanvas&&k===6&&[3200,3440,3640].includes(t)&&!low&&cut&&pace===1)fs.writeFileSync("/tmp/hail"+t+".png",layer.toBuffer("image/png"))
  if(createCanvas&&t===1120&&!low&&cut&&pace===1)fs.writeFileSync("/tmp/open"+k+".png",layer.toBuffer("image/png"))
  if(createCanvas&&t===p.hit- (k===6?260:200)&&!low&&cut&&pace===1)fs.writeFileSync('/tmp/judgment'+k+'.png',layer.toBuffer('image/png'))
 }
 frame(p.end/pace)
 assert.equal(removed,1);assert.equal(roots,0);assert.equal(tones.length,k===6?6:4);cases++
}
console.log('PASS',cases,'judgment combinations, contact, sound cues, cleanup',createCanvas?'rasterized':'')
