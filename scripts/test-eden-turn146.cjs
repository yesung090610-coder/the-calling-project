const fs=require('fs'),vm=require('vm'),assert=require('assert/strict')
const {resolve}=require('path')
process.chdir(resolve(__dirname,'../web'))
const el=()=>({style:{setProperty(){}},classList:{add(){},remove(){},toggle(){},contains(){return false}},dataset:{},querySelector(){return null},scrollIntoView(){},showModal(){this.open=true},close(){this.open=false}})
const prompt={...el(),open:false,showModal(){this.open=true},close(){this.open=false},querySelector:()=>copy}
const copy={}
const mapNodes=Array.from({length:10},()=>({...el(),offsetWidth:48,setAttribute(){},getBoundingClientRect:()=>({left:200})}))
const nodePanel={contains:()=>false},outLabel={},steps=[{},{}];
const mapPan={clientWidth:430,getBoundingClientRect:()=>({left:0})};
const mapNav={querySelector:x=>x==='output'?outLabel:steps[x.includes('-1')?0:1]};
const mapDialog={...el(),querySelectorAll:()=>mapNodes,querySelector:x=>x==='.edenMapNav107'?mapNav:x==='#edenStagePanel107'?nodePanel:mapPan};
const arenaEl={matches:sel=>sel==='.arena'}
const dom={app:el(),panel:{...el(),firstElementChild:arenaEl},moment:el(),studyClock:el(),loot:el(),outcome39:el(),battleExit105:prompt,edenStages106:mapDialog,bgmNow102:null}
let railHtml='',railWrites=0,panelHtml='',panelWrites=0,focus=0,scroll=0
dom.sides18={get firstChild(){return railHtml?{}:null},get innerHTML(){return railHtml},set innerHTML(v){railHtml=v;railWrites++},replaceChildren(){railHtml=''}}
dom.wings18={...el(),setAttribute(){}}
Object.defineProperty(dom.panel,'innerHTML',{get:()=>panelHtml,set(v){panelHtml=v;panelWrites++}})
const memory=new Map(),timers=new Map(),animated={cancelled:0,cancel(){this.cancelled++}},board={busy:false,getAnimations:()=>[animated]}
let serial=0
const ctx=vm.createContext({
 assert,console,prompt,copy,nodePanel,memory,timers,animated,board,URLSearchParams,location:{search:''},matchMedia:()=>({matches:true}),
 window:{scrollY:0,scrollTo(x,y){assert(y===0||y===190);this.scrollY=y;if(y===190)scroll++},addEventListener(){}},localStorage:{getItem:k=>memory.get(k),setItem:(k,v)=>memory.set(k,v)},
 document:{getElementById:id=>dom[id],addEventListener(){},body:el(),
 activeElement:{matches:()=>true,closest:()=>true},querySelector:sel=>
 sel.startsWith('.aim32 [data-aim32=')?{focus(o){assert.equal(o.preventScroll,true);focus++}}:sel==='.arena'?board:sel.includes('dialog[open]')&&prompt.open?prompt:sel.includes('aria-busy')&&board.busy?board:null},
 setInterval(){},setTimeout(f){const id=++serial;timers.set(id,f);return id;},clearTimeout:id=>timers.delete(id),
})
const html=fs.readFileSync('index.html','utf8')
for(const [,file] of html.matchAll(/<script src="(\w+\.js)\?v=\d+"/g)){
 if(file==='art.js')ctx.sky={getContext:()=>({fillRect(){},createLinearGradient:()=>({addColorStop(){}}),createRadialGradient:()=>({addColorStop(){}})})}
 vm.runInContext(fs.readFileSync(file,'utf8').replace('\nbootGame()','\ngo(9)'),ctx,{filename:file})
}
vm.runInContext(`(()=>{
 const j=journey(),p=progression()
 j.met=[10,5,13,0,24];j.party=j.met.slice();formation()
 for(const id of j.party)ledger25().levels[id]=23
 turnEffects=()=>{}
 let writes=0,cloud=0,full=0,sync=0
 const saved=save,dirty=dirtyCloud,render=go,ms=syncMosesBattle144
 save=()=>{writes++;saved()};dirtyCloud=()=>{cloud++;dirty()};go=t=>{full++;render(t)};syncMosesBattle144=f=>{sync++;ms(f)}
 enterEdenStage106(1)
 const f=j.fight,shell=app.innerHTML,base=[writes,cloud,full],disk=localStorage.getItem(gameKey)
 assert(edenV84(f));assert.match(arena(),/garden122/);assert.match(arena(),/data-unit="13"/)
 assert.doesNotMatch(arena(),/stagePlate52|ground52|air56/)
 assert.equal(document.getElementById('sides18').innerHTML,'')
 const stage={querySelector:sel=>sel==='.garden122'?{visible:true}:assert.fail(sel)}
 const camera={closest:()=>({getAttribute:()=>null,classList:{toggle(){}},querySelector:()=>stage}),setAttribute(){},querySelector:()=>({textContent:''})}
 const prior=perspective52;toggleStage52(camera);assert.equal(perspective52,!prior);toggleStage52(camera);assert.equal(perspective52,prior)
 // The study timer remains independently persisted and dirty once even
 // though aiming and later turns do not run the full game save.
 const cloudBefore=cloud
 changeTimer('start')
 assert(readTimer().since>0);assert.equal(cloud,cloudBefore+1)
 base[1]=cloud
 window.scrollY=190
 const aim=Object.keys(f.field.escorts).map(k=>+k+1).find(k=>canAim32(f,k)&&k!==targetIndex(f))
 pickTarget(aim)
 assert.equal(f.field.mark,aim);assert.equal(app.innerHTML,shell);assert.equal(localStorage.getItem(gameKey),disk)
 assert.equal(JSON.stringify([writes,cloud,full]),JSON.stringify(base))
 toggleSides18();assert(document.getElementById('sides18').innerHTML.includes('COMBAT LOG'))
 const tick=()=>{const m=chooseMove(f);act(m.i,m.skill,m.pair,m.moses??m.kit47)}
 tick()
 assert(document.getElementById('sides18').innerHTML.includes('1T · '))
 assert.equal(app.innerHTML,shell);assert.equal(localStorage.getItem(gameKey),disk)
 assert.equal(JSON.stringify([writes,cloud,full]),JSON.stringify(base))
 toggleSides18();assert.equal(document.getElementById('sides18').innerHTML,'')
 let safety=0;while(f.hp&&f.enemy&&++safety<50)tick()
 assert.equal(f.enemy,0);assert.equal(edenCleared106(p),1)
 assert.equal(full,base[2]+1,'victory executes the full path exactly once')
 assert.equal(writes,base[0]+1,'one durable victory save')
 assert.equal(cloud,base[1]+1,'cloud notified at victory only');assert(sync>10)
 const settled=JSON.parse(localStorage.getItem(gameKey));assert.equal(settled.journey.fight,null)
 assert.equal(settled.progress.edenCleared106,1);assert(readTimer().since>0)
 assert(!redrawEdenTurn146(f),'finished fight uses the full path')
 assert(!redrawEdenTurn146({...f,enemy:1}),'foreign fight cannot use the narrow path')
})()`,ctx)
assert.equal(focus,1)
assert.equal(scroll,0,'unchanged viewport avoids forcing layout/scroll')
assert(railWrites>=2)
assert(panelWrites>=15)
console.log('PASS: Eden keeps app shell, clock/preferences and only current stage contents; aims and ordinary turns cause no writes; selected target focus, cold rail/expanded log, no hidden legacy scene, 2.5D camera and durable first clear.')
