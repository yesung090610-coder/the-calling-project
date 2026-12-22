const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const source=['judgment165','frog180'].map(f=>fs.readFileSync('web/'+f+'.js','utf8')).join('\n')
const render=process.env.RENDER180&&require('@napi-rs/canvas')
for(const cut of [true,false])for(const low of [true,false])for(const pace of [1,2]){
 const w=low?380:700,h=low?320:315
 let next,removed=0,sounds=0
 function canvas(){
  const c=render?render.createCanvas(w,h):{}
  if(!render)c.getContext=()=>new Proxy({canvas:c,getImageData:()=>({data:[]})},{get:(o,k)=>o[k]??(()=>{})})
  c.isConnected=true;c.style={};c.cloneNode=canvas;c.remove=()=>removed++
  return c
 }
 const front=canvas(),g=front.getContext('2d')
 const ctx={cutEnabled160:cut,document:{createElement:canvas},localStorage:{getItem:()=>low?'low':null},requestAnimationFrame:f=>next=f,performance:{now:()=>0},s:{fx:true},Image:class{set src(name){assert(fs.existsSync('web/'+name));this.naturalWidth=1280}}}
 if(render)ctx.Image=class extends render.Image{set src(name){super.src=fs.readFileSync('web/'+name)}}
 vm.runInNewContext(source,ctx)
 ctx.frogVoice180=()=>sounds++
 const p=ctx.judgment165(2,1,pace,false)
 assert.equal(p.hit,cut?4100:2080);assert.equal(p.clock.clipMs(p.hit/pace),2320)
 assert.equal(ctx.judgment165(2,1,pace,true),null)
 p.others=[2,3]
 let rear
 const host={append:c=>rear=c,getBoundingClientRect:()=>({top:0,left:0,width:w,height:h}),querySelector:k=>({getBoundingClientRect:()=>({left:w*.8,top:h*(k.includes('2')?.24:.61),width:40,height:48})})}
 ctx.drawJudgment165(host,{},{g,w,h,target:{getBoundingClientRect:()=>({left:w*.61,top:h*.48,width:40,height:54})},ax:w*.24,ay:h*.55,bx:w*.65,by:h*.53},p)
 for(let d=-p.hit;d<900;d+=20){
  next((d+p.hit)/pace);assert(!removed)
  if(render&&cut&&pace===1&&[-2600,-670,-420,-130,0,140,320].includes(d)){
   const c=canvas(),cg=c.getContext('2d')
   cg.fillStyle='#81974c';cg.fillRect(0,0,w,h);cg.drawImage(rear,0,0);cg.drawImage(front,0,0)
   fs.writeFileSync('/tmp/f'+w+'_'+d+'.png',c.toBuffer('image/png'))
  }
 }
 next(p.end/pace);assert.equal(removed,2);assert.equal(sounds,cut?4:3)
}
console.log('PASS frog timing, cues, reduced motion and teardown across 8 modes')
