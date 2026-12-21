const vm=require('node:vm'),fs=require('node:fs'),a=require('node:assert/strict')
const code=fs.readFileSync('web/mosesBattle144.js','utf8')
const timers=new Map(),frames=[];let serial=0,current,modal=false,busy=false,oldActor,asset,fetches=0,mounts=0,disposed=0,problem=false,closeHandler
const status={},credit={},bar={dataset:{},querySelector:s=>s==='small'?status:credit}
const button={isConnected:true,attrs:{},parentElement:bar,setAttribute(k,v){this.attrs[k]=v},closest:()=>board}
const canvas={clientWidth:30,getBoundingClientRect:()=>({width:30,left:0,top:0})}
const factory=()=>({tip:{x:1,y:1},canvas,mount(){mounts++},redraw(){if(problem)throw Error('render');return true},dispose(){disposed++}})
function settled(){
 const classes=new Set()
 return {isConnected:true,classList:{add:k=>classes.add(k),remove:k=>classes.delete(k),contains:k=>classes.has(k)},
  querySelector:()=>({clientHeight:30}),append(){}}
}
let actor=settled()
const board={isConnected:true,matches:()=>busy,querySelector:q=>q.includes('data-unit')?actor:button}
const getFight=()=>({mode:'story',chapter:0,edenStage106:1,hp:20,enemy:8,field:{hp:{13:20}}})
const c=vm.createContext({
 MosesRigReady143:true,exhibition56:false,journey:()=>({party:[13]}),battleFight105:()=>current,battleCurrent105:f=>f===current,battleExitPending105:false,
 document:{querySelector:q=>q==='dialog[open]'?(modal?{}:null):board,createElement:()=>({style:{},setAttribute(){}}),addEventListener:(n,h)=>{closeHandler=h}},
 setTimeout:(fn,ms)=>{timers.set(++serial,[fn,ms]);return serial},clearTimeout:id=>timers.delete(id),requestAnimationFrame:fn=>frames.push(fn),
 ResizeObserver:class{observe(){}disconnect(){}},matchMedia:()=>({matches:false}),mockImport:()=>{fetches++;return asset}
})
const injected=code.replace(/function importMosesMode146\(\)\{[\s\S]*?\n\}/,'function importMosesMode146(){return mockImport()}')
const eq=(buttonText,mode,pressed)=>{
 a.equal(button.textContent,buttonText);a.equal(bar.dataset.mode146,mode);a.equal(button.attrs['aria-pressed'],String(pressed))
}
const src=()=>{let resolve,reject;asset=new Promise((yes,no)=>{resolve=yes;reject=no});return {resolve,reject}}
const flush=()=>new Promise(resolve=>setImmediate(resolve))
const visual=()=>{while(frames.length)frames.shift()()}
const contextEval=x=>vm.runInContext(x,c)
vm.runInContext(injected,c)
;(async()=>{
 current=getFight();const initial=c.mosesBattleToggle144(current,false);a.match(initial,/3D 모세 · 체험/);a.equal(fetches,0)
 const one=src()
 busy=true;c.toggleMosesBattle144(button);eq('3D 요청 취소','queued',false);a.match(status.textContent,/턴이 끝나면/);visual();a.equal(fetches,0)
 a.match(c.mosesBattleToggle144(current,false),/3D 요청 취소/)
 c.toggleMosesBattle144(button);eq('3D 모세 · 체험','off',false)
 c.toggleMosesBattle144(button);busy=false;c.settleMosesBattle144(current);eq('3D 요청 취소','loading',false)
 a.equal(fetches,0,'Feedback is populated before even starting the import')
 visual();a.equal(fetches,1)
 busy=true;oldActor=actor;actor=settled();oldActor.isConnected=false
 one.resolve({mosesBattleFactory144:async()=>factory});await flush()
 eq('3D 요청 취소','queued',false);a.equal(mounts,0,'Never mount in a turn even after a redraw')
 busy=false;c.settleMosesBattle144(current);eq('3D 모세 · 켜짐','active',true);a.equal(mounts,1);a.equal(credit.hidden,false)
 busy=true;c.toggleMosesBattle144(button);eq('2D 전환 취소','queued',true);a.equal(disposed,0)
 c.toggleMosesBattle144(button);eq('3D 모세 · 켜짐','active',true)
 c.toggleMosesBattle144(button);busy=false;c.settleMosesBattle144(current);eq('3D 모세 · 체험','off',false);a.equal(disposed,1)
 modal=true;c.toggleMosesBattle144(button);eq('3D 요청 취소','queued',false);modal=false;closeHandler()
 for(const [id,[fn,ms]] of timers)if(!ms){timers.delete(id);fn()}
 eq('3D 모세 · 켜짐','active',true);a.equal(mounts,2)
 c.stopMosesBattle144(current);a.equal(disposed,2)
 current=getFight();a.match(c.mosesBattleToggle144(current,false),/aria-pressed="false"/)
 // Culture-independent QA reset of the warm resource cache.
 contextEval('mosesBattleLoad144=null;mosesBattleFactory144=null')
 const unavailable=src();c.toggleMosesBattle144(button);visual();unavailable.reject(Error('unavailable'));await flush()
 eq('3D 다시 시도','failed',false);a.match(status.textContent,/기존 2D/)
 const hung=src();c.toggleMosesBattle144(button);visual();for(const [id,[fn,ms]] of timers)if(ms===16000){timers.delete(id);fn()}
 eq('3D 다시 시도','failed',false);a.match(status.textContent,/오래/)
 hung.resolve({mosesBattleFactory144:async()=>factory});await flush()
 a.equal(mounts,2,'A late asset must not re-enable a cancelled/failed preference')
 c.toggleMosesBattle144(button);eq('3D 모세 · 켜짐','active',true);a.equal(mounts,3)
 c.toggleMosesBattle144(button);problem=true;c.toggleMosesBattle144(button);eq('3D 다시 시도','failed',false)
 const count=mounts
 contextEval('mosesBattleLoad144=null;mosesBattleFactory144=null')
 const late=src();c.toggleMosesBattle144(button);visual();c.stopMosesBattle144(current);current=getFight()
 late.resolve({mosesBattleFactory144:async()=>factory});await flush();a.equal(mounts,count);a.match(c.mosesBattleToggle144(current,false),/aria-pressed="false"/)
 console.log('PASS: busy acceptance/cancel, safe boundary and detached DOM, visible loading, retry, timeout, failure and late completion/exit')
})().catch(e=>{console.error(e);process.exit(1)})
