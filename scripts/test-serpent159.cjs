const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict')
for(const enabled of [true,false])for(const pace of [1,2])for(const width of [375,844,1197]){
 let next,t=0,hits=0,removed=false,paused=false
 const part=()=>({style:{},dataset:{},setAttribute(k,v){this[k]=String(v)},getAttribute(k){return this[k]}})
 const parts={'.links':{children:Array.from({length:28},part)}}
 const svg={...part(),querySelector:s=>parts[s]??=part(),remove(){removed=true}}
 const context=vm.createContext({document:{createElementNS:()=>svg},requestAnimationFrame:fn=>next=fn,cancelAnimationFrame(){}})
 vm.runInContext(fs.readFileSync('web/mosesCues158.js','utf8'),context)
 const stage={clientWidth:width,clientHeight:300,isConnected:true,closest:()=>null,append(){},getBoundingClientRect:()=>({left:0,top:0,width,height:300})}
 const actor={cue158:()=>({t,rod:t<.90||t>=1.84,tip:{x:120,y:160},butt:{x:56,y:164}})}
 const target={querySelector:()=>null,getBoundingClientRect:()=>({left:width-90,top:60,width:40,height:100})}
 if(!enabled)context.toggleCuts160({setAttribute(){}})
 const clock=context.snakeClock161(pace),delay=clock.intro-360/pace
 for(const [key,offset] of [[360,0],[430,0],[840,0],[1580,1120],[1840,1220],[2240,1220]])assert.equal(clock.clipMs((key+offset)/pace+delay),key)
 if(enabled){
  assert.equal(clock.intro,pace===1?900:650)
  assert.equal(3460/pace+delay,pace===1?4000:2200)
 }
 context.snakeFloor158(stage,actor,target,{paused:()=>paused,arrive(){
  assert(t>=1.58);hits++
  assert(parts['.face'].transform.startsWith('translate('+(width-70)+' 149)'))
  assert.equal(parts['.jaw'].transform,'rotate(0 -5 0)')
  return {stage,actor}
 }})
 const phases=new Set();let readable=0
 for(let i=0;i<=Math.ceil((3460/pace+delay)*.03);i++){
  const ms=i*1000/30;t=(clock?clock.clipMs(ms):ms*pace)/1000
  if(t>=1.58&&!hits){paused=true;next();assert.equal(hits,0);paused=false}
  next();phases.add(svg.dataset.phase158)
  const opacity=+parts['.biteCut160'].opacity
  if(!enabled||t>=.36)assert.equal(opacity,0)
  if(opacity===1)readable+=1000/30
  if(t>=.9&&t<1.84){
   assert.equal(parts['.snakeSkin158'].style.opacity,'1')
   for(const name of ['contour162','belly162','ridge162','scutes162','glint']){
    const d=parts['.'+name].d
    assert(!/NaN|Infinity/.test(d))
    if(name!=='scutes162'||t>=1.16&&t<=1.58)assert(d.startsWith('M'))
   }
   for(const link of parts['.links'].children)assert(!/NaN|Infinity/.test(link.d))
  }else assert.equal(parts['.snakeSkin158'].style.opacity,'0')
 }
 if(enabled)assert(readable>=(pace===1?590:420))
 assert.equal(hits,1);assert(removed)
 for(const phase of ['uncoil','slither','strike','contact','recall','rod-return'])assert(phases.has(phase))
}
console.log('PASS cut on/off, intro timing, 28 segments, bite coordinates, pause, one hit, recall and cleanup at 1x/2x')
