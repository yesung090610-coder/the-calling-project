import vm from 'node:vm'
import assert from 'node:assert/strict'
import {readFileSync as read,writeFileSync as write} from 'node:fs'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
const root=resolve(process.env.EDEN_SOURCE||'../v237-release-B')
const {planAuto216}=await import(pathToFileURL(resolve(root,'pilot/playback216.js')))
// Local-only candidate evaluation, never writes or imports modified source from production.
const fixedSource=read(resolve(root,'pilot/playback216.js'),'utf8')
 .replace('front=[1,3].filter(j=>lives.includes(j))','front=(s.story234?s.story234.units.filter(u=>u.slot<2).map(u=>[13,26,5,4,28].indexOf(u.id)):[1,3]).filter(j=>lives.includes(j))')
 .replace('}else if(id===4)order=[0] // last priest: his existing, ordinary solo staff action', "}else if(id===4&&s.story234){const missing=actor.max-actor.hp;order=unit.hp<=8?[0,2,1]:missing>=Math.max(8,actor.max*.25)&&skills[2]===0?[2,1,0]:(!s.ward||!s.ward.amount||!s.ward.hits)&&skills[1]===0?[1,2,0]:[0,2,1]}else if(id===4)order=[0] // standalone unchanged")
const {planAuto216:planAutoFixed238}=await import('data:text/javascript;base64,'+Buffer.from(fixedSource).toString('base64'))
// Compare read-only target selection prototypes; official source remains untouched.
const counterSource=read(resolve(root,'pilot/playback216.js'),'utf8')
const selectWard238="ally=lives.includes(wardPin)?wardPin:least(front.length?front:lives)"
const targetExpr="const forecast=[13,26,5,4,28].indexOf(s.story234?.counterTarget238);"
const counterVariant238=(condition)=>counterSource.replace(selectWard238,targetExpr+"ally=lives.includes(wardPin)?wardPin:("+condition+")&&lives.includes(forecast)?forecast:least(front.length?front:lives)")
const {planAuto216:planCounter238}=await import('data:text/javascript;base64,'+Buffer.from(counterVariant238("!!s.story234")).toString('base64'))
const {planAuto216:planCounterBoss238}=await import('data:text/javascript;base64,'+Buffer.from(counterVariant238("!!s.story234?.boss")).toString('base64'))
const {planAuto216:planCounterRisk238}=await import('data:text/javascript;base64,'+Buffer.from(counterVariant238("!!s.story234&&lives.includes(forecast)&&(allies[forecast].hp/allies[forecast].max<=.65||!front.length)")).toString('base64'))
const src=n=>read(resolve(root,'web',n),'utf8')
const el=()=>({style:{setProperty(){}},classList:{add(){},remove(){},toggle(){}},querySelector(){return null},dataset:{},close(){},showModal(){}})
const noIO=()=>{throw Error('No network or real storage during synthetic QA')}
const ctx=vm.createContext({assert,console,URLSearchParams,location:{search:''},HTMLDialogElement:class{},window:{scrollTo(){},addEventListener(){}},localStorage:{getItem:()=>null,setItem:noIO},sessionStorage:{getItem:()=>null,setItem:noIO},fetch:noIO,document:{getElementById:()=>null,addEventListener(){},body:el(),querySelector:()=>null,querySelectorAll:()=>[]},setInterval(){},setTimeout(){},clearTimeout(){},matchMedia:()=>({matches:true}),sky:{getContext:()=>({fillRect(){},createLinearGradient:()=>({addColorStop(){}}),createRadialGradient:()=>({addColorStop(){}})})},planAuto216,planAutoFixed238,planCounter238,planCounterBoss238,planCounterRisk238})
for(const [,f] of src('index.html').matchAll(/<script src="(\w+\.js)\?v=\d+"/g))vm.runInContext(src(f).replace('\nbootGame()','\n'),ctx,{filename:f})
const decks={full:[26,4,13,5,28],reordered:[13,5,28,26,4],duo:[13,null,28,null,null],trio:[26,null,4,null,28],solo:[null,null,5,null,null],soloHeal:[null,null,null,null,28],four:[26,4,13,5,null]}
const opts={seeds:Number(process.env.SEEDS||10),stages:(process.env.STAGES||'1,2,3,4,5,6,7,8,9,10').split(',').map(Number),offs:(process.env.OFFSETS||'-2,0,2,all1').split(','),policies:(process.env.POLICIES||'native,classic,basic,manual').split(','),decks:Object.fromEntries((process.env.DECKS||'full').split(',').map(k=>[k,decks[k]])),boost:(process.env.BOOST||'none').split(','),keepTrace:process.env.KEEP_TRACE==='1',keepRows:process.env.KEEP_ROWS==='1',seedList:process.env.SEED_LIST?.split(',').map(Number)}
ctx.options=opts
const result=vm.runInContext('('+function(options){
 const HERO=[13,26,5,4,28]
 const levels=[1,2,4,6,7,9,10,12,13,15]
 let currentTraining=[0,0,0,0,0,0],writes=0
 go=t=>{tab=t;migrate25()};routeGate21=()=>go(8)
 save=()=>{writes++};msg=()=>{};turnEffects=()=>{};lobbyMusicContext100=()=>{};sound22=()=>{};cue34=()=>{};chapterIntro=()=>{};redrawEdenTurn146=()=>true
 study24=()=>({skills:currentTraining})
 const clean=()=>({start:true,free:true,xp:0,g:0,days:{},bag:[],n:1,items:[],notes:{},fav:[],pity:0,rare:0,fx:false})
 function nativePlan(s,fix=false){
  const allies=HERO.map(id=>{const u=s.units.find(u=>u.id===id);return{id,hp:u?.hp??0,max:u?.max??1,cooldown:u?.skills.map((k,i)=>i===0?0:k.enabled?0:1)??[],storyAbsent234:!u}})
  const foes=s.foes.map(u=>({...u}))
  const active=HERO.indexOf(s.actor),ward=s.ward?{...s.ward,unit:allies[HERO.indexOf(s.ward.unit)]}:null
  const state={phase:'ready',active,acted:HERO.map(i=>!s.queue.includes(i)),target:foes.findIndex(u=>u.id===s.aim),wave:s.wave,round:s.turn+1,joshua220:true,story234:s,bonus220:s.bonus==null?null:{actor:HERO.indexOf(s.bonus)},ward,shield:s.shield}
  const p=(fix==='nativeCounter'?planCounter238:fix==='nativeCounterBoss'?planCounterBoss238:fix==='nativeCounterRisk'?planCounterRisk238:fix==='nativeFix'?planAutoFixed238:planAuto216)({state,allies,foes,targetable:i=>foes[i].canAim})
  assert(p,'native planner had no action '+JSON.stringify(s))
  return{actor:s.actor,kind:p.kind,target:p.target==null?s.aim:foes[p.target].id,ward:p.ally==null?null:HERO[p.ally]}
 }
 const view=f=>({wave:f.front44.wave,turn:f.turn,units:formation().filter(i=>i!==null).map(id=>({id,hp:f.field.hp[id],max:unitMax(id),level:level25(id),gauge:meter25(f,id),poison:f.edenVenom96?.[id]||0,tempted:!!edenGaze84(f,id)})),foes:[...f.field.escorts.map((hp,k)=>({id:k+1,hp,max:guardMax36(f,k+1),level:edenLevel93(f,k+1),canAim:canAim32(f,k+1)})),...(edenKit93(f)?[{id:0,hp:f.enemy,max:f.max,level:edenLevel93(f,0),canAim:canAim32(f,0)}]:[])],boss:edenKit93(f)?{phase:secondPhase(f)||f.phaseTurn35!=null?2:1,gauge:f.edenGauge93,pattern:intent31(f).edenPattern84,target:frontTarget(f)}:null})
 const quant=(rows,key,q=.5)=>{const a=rows.map(r=>r[key]).sort((x,y)=>x-y);return a[Math.floor((a.length-1)*q)]}
 const out=[],details=[]
 for(const [label,line] of Object.entries(options.decks))for(const stage of options.stages)for(const off of options.offs)for(const boost of options.boost)for(const policy of options.policies){
  const rows=[],ids=line.filter(i=>i!==null),level=off==='all1'?1:Math.max(1,levels[stage-1]+Number(off)),official=policy!=='classic'
  for(const seed of (options.seedList??Array.from({length:options.seeds},(_,k)=>Math.imul(k+1,2654435761)>>>0))){
   s=clean();writes=0;autoTarget=null;manualAim38=null;edenLive234=null;lockedTab=false;crossing21=false;tab=8
   let rng=seed>>>0;Math.random=()=>((rng=(Math.imul(rng,1664525)+1013904223)>>>0)/4294967296)
   const j=journey(),p=progression();j.met=ids.slice();j.party=ids.slice();j.line=line.slice();p.edenCleared106=stage-1
   for(const id of ids)ledger25().levels[id]=level
   currentTraining=boost==='gear'?[0,1,3,2,0,2]:[0,0,0,0,0,0]
   if(boost==='gear'){
    s.bag=[];s.load59={};s.extras59=[]
    for(const id of ids){
     const w=s.bag.push({n:ranks[2]+' · '+weapons[0],k:2,l:5})-1,a=s.bag.push({n:ranks[2]+' · '+weapons[4],k:2,l:5})-1
     const necklace=s.extras59.push(1)
     s.load59[id]={0:w,3:a,1:-necklace}
    }
    p.bond=Object.fromEntries(ids.map(id=>[id,5]))
   }
   formation();initHero();mission('story',0,true,stage,null,official);const f=j.fight;assert(f&&f.front44.wave===1)
   const initial=view(f),initialWallet=[s.g,s.xp,ledger25().words],waves=new Map([[1,initial.foes.map(e=>[e.id,e.level,e.hp,e.max])]])
   const boss={bite:0,coil:0,fruit:0,phase2:0,poisonActions:0,poisonTicks:0,tempted:0,maxGauge:0,fruitInterrupted:0},trace=[]
   let maxLossFrac=0,oneShot=0,prevBossPhase=0,peakKO=0
   while(f.turn<180&&f.enemy&&f.hp){
    const before=view(f),b=before.boss,v=f.cinOfficial234?snapshotStory234(f):null
    const prevHp=Object.fromEntries(before.units.map(u=>[u.id,u.hp]))
    if(v){
     let p1
     if(policy.startsWith('native'))p1=nativePlan({...v,counterTarget238:frontTarget(f)},policy)
     else if(policy==='basic')p1={actor:v.actor,kind:0,target:v.aim,ward:null}
     else {
      // Manual skill preference: focus telegraphed legal target, prioritize group
      // heal if wounded, then intended 3D AoE against live groups, single finish.
      const u=v.units.find(u=>u.id===v.actor),a=cinChoose231(f),anchor=intent31(f).edenAnchor
      p1={actor:v.actor,kind:a.skill?(a.moses??0)+1:0,target:intent31(f).special&&canAim32(f,anchor)?anchor:v.foes.filter(e=>e.canAim).sort((a,b)=>a.hp-b.hp)[0].id,ward:u.id===28&&a.moses===0?patient231(f):null}
     }
     const u=v.units.find(u=>u.id===p1.actor);assert(u.skills[p1.kind]?.enabled&&canAim32(f,p1.target))
     f.field.mark=p1.target;manualAim38={fight:f,k:p1.target};cinRequestedAlly234=p1.ward
     act(p1.actor,p1.kind>0,-1,p1.kind?p1.kind-1:null)
     cinRequestedAlly234=null;assert(f.cinCapture234&&f.turn===before.turn+1);const grab=f.cinCapture234;delete f.cinCapture234
     cinFinish231(f,{i:p1.actor},v)
     if(options.keepTrace)trace.push({command:p1,summary:grab.summary.cinematic231?.logical,after:snapshotStory234(f)})
     if(b&&grab.move.edenPattern84){const m=grab.move;if(!m.stopped&&f.enemy&&!grab.summary.wave43){const k=m.edenPattern84;if(k in boss)boss[k]++;if(k==='fruit'&&m.edenCut)boss.fruitInterrupted++}
      const ticks=Object.values(m.edenVenomTicks96??{});if(ticks.length)boss.poisonActions++;boss.poisonTicks+=ticks.reduce((a,x)=>a+x,0)
     }
    }else{
     f.field.mark=autoMark(f);const a=chooseMove(f);assert(a)
     act(a.i,a.skill,a.pair,a.moses??a.kit47);assert.equal(f.turn,before.turn+1)
     if(b&&b.pattern in boss&&f.enemy)boss[b.pattern]++
    }
    const after=view(f)
    if(after.boss){boss.maxGauge=Math.max(boss.maxGauge,after.boss.gauge??0);if(after.boss.phase===2&&prevBossPhase!==2)boss.phase2++;prevBossPhase=after.boss.phase}
    if(after.units.some(u=>u.tempted&&!before.units.find(v=>v.id===u.id).tempted))boss.tempted++
    for(const u of after.units){const d=prevHp[u.id]-u.hp;if(d>0){maxLossFrac=Math.max(maxLossFrac,d/u.max);if(prevHp[u.id]===u.max&&u.hp===0)oneShot++}}
    peakKO=Math.max(peakKO,after.units.filter(u=>!u.hp).length)
    if(after.wave!==before.wave){assert.equal(after.wave,before.wave+1);waves.set(after.wave,after.foes.map(e=>[e.id,e.level,e.hp,e.max]));assert.equal(after.foes.length,6);assert(!f.prize)}
   }
   assert(!f.enemy||!f.hp,'too many turns')
   const won=!!f.hp&&!f.enemy,delta=[s.g,s.xp,ledger25().words].map((v,i)=>v-initialWallet[i])
   assert.deepEqual(delta,won&&stage===10?[25,50,20]:[0,0,0],'existing reward amount changed')
   if(won){assert.equal(f.front44.wave,3);assert.equal(edenCleared106(p),Math.min(9,stage));assert.equal(p.chapter,stage===10?1:0)}
   else assert.equal(edenCleared106(p),stage-1)
   for(const [w,roster] of waves){assert.deepEqual(roster.map(e=>e[0]),stage===10&&w===3?[1,2,3,4,5,0]:[1,2,3,4,5,6]);assert(roster.every(e=>e[1]===levels[stage-1]))}
   const row={seed,won,survive:ids.every(i=>f.field.hp[i]>0),hp:f.hp/teamMax25(),turn:f.turn,wave:f.front44.wave,maxLossFrac,oneShot,stars:countStars37(f.stageRun112||0),peakKO,boss,initial:initial.units.map(u=>[u.id,u.hp,basic25(u.id)]),waves:[...waves],delta,progress:edenCleared106(p)}
   rows.push(row);if(options.keepTrace)details.push({label,line,stage,off,boost,policy,level,seed,trace,row})
  }
  const summary={label,line,stage,off,boost,policy,level,N:rows.length,W:rows.filter(r=>r.won).length,S:rows.filter(r=>r.survive).length,H:quant(rows,'hp'),T:quant(rows,'turn'),minWave:Math.min(...rows.map(r=>r.wave)),maxLoss:Math.max(...rows.map(r=>r.maxLossFrac)),oneShots:rows.reduce((a,r)=>a+r.oneShot,0),stars3:rows.filter(r=>r.stars===3).length,maxGauge:Math.max(...rows.map(r=>r.boss.maxGauge)),boss:{...Object.fromEntries(Object.keys(rows[0].boss).map(k=>[k,rows.reduce((sum,r)=>sum+r.boss[k],0)]))},initial:rows[0].initial,waves:rows.find(r=>r.wave===3)?.waves??rows[0].waves}
  if(options.keepRows)summary.rows=rows.map(r=>({seed:r.seed,won:r.won,hp:r.hp,turn:r.turn,stars:r.stars}));out.push(summary)
 }
 return{summaries:out,details}
}.toString()+')(options)',ctx)
if(process.env.JSON_OUT)write(process.env.JSON_OUT,JSON.stringify({root,opts,...result}))
for(const c of result.summaries)console.log([c.label,c.stage,c.off,c.boost,c.policy,c.W+'/'+c.N,c.S,c.H.toFixed(3),c.T,c.minWave,c.oneShots,c.stars3,c.boss.phase2,c.boss.tempted,c.maxGauge].join('\t'))
