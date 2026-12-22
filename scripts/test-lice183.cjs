const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const source=['judgment165','lice183'].map(f=>fs.readFileSync('web/'+f+'.js','utf8')).join('\n')
const render=process.env.RENDER183&&require('@napi-rs/canvas')
for(const cut of [true,false])for(const low of [true,false])for(const pace of [1,2]){
 const w=low?380:700,h=low?320:315
 let next,removed=0,sounds=0
 function canvas(){
  const c=render?render.createCanvas(w,h):{}
  if(!render)c.getContext=()=>new Proxy({canvas:c,createRadialGradient:()=>({addColorStop(){}})},{get:(o,k)=>o[k]??(()=>{})})
  c.isConnected=true;c.style={};c.cloneNode=canvas;c.remove=()=>removed++
  return c
 }
 const front=canvas(),g=front.getContext('2d')
 const ctx={cutEnabled160:cut,document:{createElement:canvas},localStorage:{getItem:()=>low?'low':null},requestAnimationFrame:f=>next=f,performance:{now:()=>0},s:{fx:true},Image:class{set src(name){assert(fs.existsSync('web/'+name));this.naturalWidth=1280}}}
 if(render)ctx.Image=class extends render.Image{set src(name){super.src=fs.readFileSync('web/'+name)}}
 vm.runInNewContext(source,ctx)
 ctx.grit183=()=>sounds++
 const p=ctx.judgment165(2,2,pace,false)
 assert.equal(p.hit,cut?3750:1930);assert.equal(p.clock.clipMs(p.hit/pace),2320)
 assert.equal(ctx.judgment165(2,2,pace,true),null)
 p.others=[2,3]
 let hits=0,rear
 const host={append:c=>{assert.equal(c.style.zIndex,"3");rear=c},getBoundingClientRect:()=>({top:0,left:0,width:w,height:h}),querySelector:()=>assert.fail('unexpected secondary target')}
 ctx.drawJudgment165(host,{},{g,w,h,target:{firstElementChild:{animate(){hits++;return {cancel(){hits--}}},getBoundingClientRect:()=>({left:w*.61,top:h*.48,width:40,height:54})}},ax:w*.24,ay:h*.55,bx:w*.65,by:h*.53},p)
 for(let d=-p.hit;d<900;d+=10){
  next((d+p.hit)/pace);assert(!removed);assert.equal(hits,Number(d>=0))
  if(render&&cut&&pace===1&&[-2600,-2140,-670,-130,60,320].includes(d)){
   const c=canvas(),cg=c.getContext('2d')
   cg.fillStyle='#81974c';cg.fillRect(0,0,w,h);if(rear)cg.drawImage(rear,0,0);cg.drawImage(front,0,0)
   fs.writeFileSync('/tmp/l'+w+'_'+d+'.png',c.toBuffer('image/png'))
  }
 }
 next(p.end/pace);assert.equal(removed,low?1:2);assert.equal(hits,0);assert.equal(sounds,cut?4:3)
}
console.log('PASS lice timing, cues, reduced motion and teardown across 8 modes')
