const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs')
const code=fs.readFileSync('web/judgment165.js','utf8')
let createCanvas,Image
if(process.env.RENDER165)({createCanvas,Image}=require('@napi-rs/canvas'))
let cases=0
for(const k of [6,8,9])for(const cut of [true,false])for(const pace of [1,2])for(const low of [true,false]){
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
 for(const j of [0,1,2,3,4,5,7])assert.equal(ctx.judgment165(2,j,pace,false),null)
 assert.equal(p.clock.clipMs(p.hit/pace),2320);assert.equal(p.clock.clipMs(p.end/pace),3220)
 assert.equal(p.hit,(k===6?3300:k===9?3400:3200)-(cut?0:900))
 const casts=[],cancelled=[]
 const units=Array.from({length:6},(_,i)=>({
  getBoundingClientRect:()=>({left:i*25}),
  firstElementChild:{animate(frames,opts){
   casts.push(i)
   assert.ok(frames.every((f,j)=>f.offset<=1&&(!j||f.offset>=frames[j-1].offset)))
   assert.ok(Math.abs((opts.delay+opts.duration*frames[2].offset)*pace-p.hit)<.001)
   return {cancel:()=>cancelled.push(i)}
  }}
 }))
 if(k===8&&createCanvas)assert.ok(p.mist.naturalWidth>0)
 ctx.drawJudgment165({querySelectorAll:()=>units,append(){roots++}},{tip143:()=>({left:85,top:80})},{g,w,h,ax:90,ay:100,bx:w*.74,by:h*.59},p)
 assert.equal(roots,+cut)
 for(let t=0;t<p.end;t+=40){
  frame(t/pace)
  if(createCanvas&&k===9&&!low&&cut&&pace===1&&[1120,2200,3200,3560,3880].includes(t))fs.writeFileSync('/tmp/last168-'+t+'.png',layer.toBuffer('image/png'))
  if(createCanvas&&k===8&&!low&&cut&&pace===1&&[1120,2400,3000,3320,3600].includes(t)){
   fs.writeFileSync('/tmp/dark167-'+t+'.png',layer.toBuffer('image/png'))
   if(t===3000)assert.deepEqual([...g.getImageData(20,20,1,1).data],[1,1,7,255])
  }
  if(createCanvas&&k===6&&[3200,3440,3640].includes(t)&&!low&&cut&&pace===1)fs.writeFileSync("/tmp/hail"+t+".png",layer.toBuffer("image/png"))
  if(createCanvas&&t===1120&&!low&&cut&&pace===1)fs.writeFileSync("/tmp/open"+k+".png",layer.toBuffer("image/png"))
  if(createCanvas&&t===p.hit- (k===6?260:200)&&!low&&cut&&pace===1)fs.writeFileSync('/tmp/judgment'+k+'.png',layer.toBuffer('image/png'))
 }
 frame(p.end/pace)
 assert.deepEqual(casts,k===8?[5,4,3,2,1,0]:[])
 assert.deepEqual(cancelled,casts)
 assert.equal(removed,1);assert.equal(roots,0);assert.equal(tones.length,k===6?6:k===9?5:4);cases++
}
console.log('PASS',cases,'judgment combinations, contact, sound cues, cleanup',createCanvas?'rasterized':'')
