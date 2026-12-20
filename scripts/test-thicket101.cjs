const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs')
const code=['bramble116','thicket101'].map(f=>fs.readFileSync(__dirname+'/../web/'+f+'.js','utf8')).join('\n')
for(const [width,height] of [[360,270],[844,275],[1280,650]])for(const pace of [1,2]){
 const signatures=new Set()
 for(const [key,at] of Object.entries({vine:490,thorn:415,dart:430,rain:710})){
  let now=0,frame=null,depth=0,ops=0,removed=false,reduce=false
  const sound=[]
  const g=new Proxy({globalAlpha:1,save(){depth++},restore(){assert(--depth>=0)},createRadialGradient(){return {addColorStop(){}}}},
   {get:(o,k)=>k in o?o[k]:(...v)=>{assert(v.every(Number.isFinite),k);ops++}})
  const canvas={isConnected:true,getContext:()=>g,setAttribute(){},remove(){removed=true}}
  const unit=x=>({getBoundingClientRect:()=>({left:x,top:height*.4,width:54,height:72}),querySelector:()=>null,
   animate(seq,opt){assert(opt.duration>0);assert(seq.every((a,i)=>!i||(a.offset??1)>=(seq[i-1].offset??0)))}})
  const stage={isConnected:true,getBoundingClientRect:()=>({width,height,left:0,top:0}),append(){}}
  const ctx=vm.createContext({matchMedia:()=>({matches:reduce}),window:{devicePixelRatio:2},document:{createElement:()=>canvas},
   performance:{now:()=>now},requestAnimationFrame:fn=>{frame=fn;return 1},cancelAnimationFrame(){frame=null},edenSound95:(k,p)=>sound.push(p)})
  vm.runInContext(code,ctx)
  const args=[stage,unit(width-75),unit(20),key,pace]
  if(key==='rain'||key==='dart'){
   const bud={...unit(width-70),querySelector:k=>k===".grow122"?{getScreenCTM:()=>({a:.7,b:.1,c:-.1,d:.7,e:width-75,f:60})}:null,classList:{contains:name=>name==='type'+(width===360?12:width===844?13:14)}}
   args[1].querySelector=q=>q.includes('edenFlower84')||q==='.plant122'?bud:null
  }
  const strike=ctx.plantFx101(...args)
  for(now=0;now<at/pace;now+=16)frame(now)
  now=at/pace;strike();strike();signatures.add(ops)
  while(frame&&now<2000){now+=16;frame(now)}
  assert(removed);assert.equal(depth,0);assert.deepEqual(sound,['cast','impact'])
  reduce=true;assert.equal(ctx.plantFx101(...args),undefined)
 }
 assert.equal(signatures.size,4)
}
console.log('PASS four plant attacks across three sizes at both speeds, contact, sound, cleanup, reduced motion')
