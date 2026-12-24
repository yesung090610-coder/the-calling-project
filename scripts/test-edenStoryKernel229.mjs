import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {readFileSync} from 'node:fs'
import {resolve,dirname} from 'node:path'
import {fileURLToPath} from 'node:url'
import vm from 'node:vm'
import {createEdenStoryKernel229,STORY_ROSTER229} from '../web/edenStoryKernel229.js'
import {projectParty229,validatePartyProjection229} from '../web/edenPartyProjection229.js'
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..')
const ref=resolve(process.argv[2]??root,'web')
const source=(name)=>readFileSync(resolve(ref,name),'utf8')
const normalize=data=>JSON.parse(JSON.stringify(data))
const levels=[1,2,4,6,7,9,10,12,13,15]
const WAVE=[1,2,3,4,5,6]
const FINAL=[1,2,3,4,5,0]
const readScript=[...source('index.html').matchAll(/<script src="(\w+\.js)\?v=\d+/g)].map(m=>m[1]).filter(x=>x!=='edenStoryEntry229.js')
const canonicalScript=readScript.map(name=>new vm.Script(source(name).replace('\nbootGame()','\n'),{filename:name}))
// Oracle: independent main-game global classic script loading. The only disabled
// operation is real boot/DOM/audio; the public Eden entry, classic 2D aim and
// original advanceAuto() remain authoritative. There is no app/client adapter.
function nativeOracle(stage,seed,fast,fixture='default',game=null,training=null){
  const el=()=>({open:false,style:{setProperty(){}},classList:{add(){},remove(){},toggle(){}},dataset:{},
    close(){this.open=false},showModal(){this.open=true},querySelector:()=>null,getAnimations:()=>[]})
  const gallery=new Map(), nullIO=()=>{throw Error('Oracle attempted real I/O')}
  const timer=()=>0
  const context=vm.createContext({console,URLSearchParams,location:{search:''},matchMedia:()=>({matches:true}),window:{scrollTo(){},addEventListener(){}},
    localStorage:{getItem:()=>null,setItem:nullIO,removeItem:nullIO},sessionStorage:{getItem:()=>null,setItem:nullIO,removeItem:nullIO},fetch:nullIO,
    document:{getElementById:id=>id==='intro50'||id==='bgmNow102'?null:(gallery.get(id)??(gallery.set(id,el()),gallery.get(id))),
      querySelector:()=>null,querySelectorAll:()=>[],body:el(),addEventListener(){}},
    sky:{getContext:()=>({fillRect(){},createLinearGradient:()=>({addColorStop(){}}),createRadialGradient:()=>({addColorStop(){}})})},
    setTimeout:timer,setInterval:timer,clearTimeout(){},clearInterval(){}
  })
  for(const script of canonicalScript)script.runInContext(context)
  vm.runInContext(`
    const fixtureLevel=${JSON.stringify(fixture)}
    let rn229=${seed>>>0}, last229=null
    Math.random=()=>{rn229=(Math.imul(rn229,1664525)+1013904223)>>>0;return rn229/4294967296}
    s={start:true,free:true,xp:0,g:0,days:{},bag:[],n:1,items:[],notes:{},fav:[],pity:0,rare:0,fx:false}
    save=()=>{};msg=()=>{};go=t=>{tab=t;migrate25()};routeGate21=(_,cb)=>cb()
    chapterIntro=()=>{};sound22=()=>{};lobbyMusicContext100=()=>{};cue34=()=>{}
    redrawEdenTurn146=()=>true
    turnEffects=(f,m)=>{last229={v:f.summary,m}}
    const j229=journey(),p229=progression()
    j229.met=j229.party=[26,4,13,5,28];j229.line=j229.party.slice()
    p229.edenCleared106=${stage}-1
    for(const a of j229.party)ledger25().levels[a]=fixtureLevel==='low-level'?1:Math.max(1,edenLevelAt108(${stage})-2)
    if(${!!game}){
      const raw=${JSON.stringify(game)}
      Object.assign(s,raw);s.journey=j229;Object.assign(j229,raw.journey)
      s.progress=p229;Object.assign(p229,raw.progress);p229.edenCleared106=${stage}-1
      study24=()=>({skills:${JSON.stringify(training)}})
    }
    fastMode=${Boolean(fast)}
    enterEdenStage106(${stage})
    function official229(){
      const f=j229.fight,
            status=!f.enemy&&f.hp?'win':!f.hp?'defeat':'active',
            keys=[...f.field.escorts.map((_,i)=>i+1),...(edenKit93(f)?[0]:[])],active=status==='active'
      return {stage:f.edenStage106,wave:f.front44.wave,turn:f.turn,status,aim:active?targetIndex(f):null,
        actor:active?formation().indexOf(order26(f)[0]):null,
        hp:formation().map(i=>i===null?0:f.field.hp[i]),maxHp:formation().map(i=>i===null?0:unitMax(i)),
        gauge:formation().map(i=>meter25(f,i)),poison:formation().map(i=>f.edenVenom96?.[i]||0),
        opponents:keys.map(k=>[k,edenLevel93(f,k),k?f.field.escorts[k-1]:f.enemy,k?guardMax36(f,k):f.max,active&&canAim32(f,k)]),
        ward:f.fx35?.ward||0,exodus:j229.party.includes(13)?exodus45(f):null,
        finalGauge:edenKit93(f)?f.edenGauge93:null,next:nextEdenStage109(f),
        money:[s.g,s.xp,ledger25().words],chapter:p229.chapter,
        progress:edenCleared106(p229),stars:Array.from({length:10},(_,i)=>bestStage112(0,i+1))}
    }
    function refAuto229(){autoEnabled38=true;autoTarget=j229.fight;nextTurn=0;advanceAuto()}
    const refAim229=k=>pickTarget(k)
    function refCast229(slot,skill,target){
      if(target!=null)pickTarget(target)
      act(formation()[slot],!!skill,-1,skill?skill-1:null)
    }
  `,context)
  return {
    view:()=>normalize(vm.runInContext('official229()',context)),
    auto:()=>vm.runInContext('refAuto229()',context),
    aim:k=>vm.runInContext('refAim229('+k+')',context),
    cast:(slot,skill,k)=>vm.runInContext(`refCast229(${slot},${skill},${k??'null'})`,context),
    result:()=>normalize(vm.runInContext('last229',context)),
    next:()=>vm.runInContext('advanceEdenStage109(nextEdenStage109(j229.fight))',context),
    retry:()=>vm.runInContext('retryStoryDefeat113(false)',context),
    replay:()=>vm.runInContext('const replayStage=j229.fight.edenStage106;stopBattle105(j229.fight);j229.fight=null;enterEdenStage106(replayStage)',context)
  }
}
function compareState(dto,reference){
  const expect=Object.fromEntries(Object.entries(reference).filter(([k])=>!['money','progress','stars','chapter'].includes(k)))
  assert.deepEqual({
    stage:dto.stage,wave:dto.wave,turn:dto.turn,status:dto.status,aim:dto.aim,actor:dto.actor,
    hp:dto.allies.map(a=>a.hp),maxHp:dto.allies.map(a=>a.maxHp),
    gauge:dto.allies.map(a=>a.gauge),poison:dto.allies.map(a=>a.poison),
    opponents:dto.enemies.map(e=>[e.id,e.lv,e.hp,e.maxHp,e.canAim]),
    ward:dto.field.ward,exodus:dto.allies.find(a=>a.id===13)?.exodus??null,finalGauge:dto.boss?.gauge??null,next:dto.next
  },expect)
}
function compareTurn(reply,oracle,old) {
  assert.equal(reply.type,'turn',JSON.stringify(reply))
  const {event}=reply,{v,m}=oracle.result()
  assert.equal(event.actor,reply.before.allies.findIndex(a=>a.id===v.i))
  assert.equal(event.target,v.mark)
  assert.equal(event.dmg,v.damage)
  assert.equal(event.plague,v.plague45??null)
  assert.equal(event.awakened,Boolean(v.burst))
  assert.equal(event.phaseChanged,Boolean(v.entering))
  assert.equal(event.waveChanged,reply.before.wave!==reply.state.wave)
  assert.equal(event.blocked,v.absorbed)
  assert.deepEqual(event.hits.map(h=>[h.target,h.damage,h.drop,h.periodic]),v.hits.map(h=>[h.k,h.damage,!!h.down,h.ail46??null]))
  assert.deepEqual(event.heals.map(h=>[h.slot,h.amount]),v.heals.map(h=>[reply.before.allies.findIndex(a=>a.id===h.n),h.amount]))
  const damageFormula=v.edenHitRows93?.reduce((sum,h)=>sum+h.loss,0)??v.hit
  assert.equal(event.counters.reduce((sum,h)=>sum+h.damage,0),damageFormula)
  for(const c of event.counters.filter(x=>x.damage))assert.ok(reply.before.enemies.some(e=>e.id===c.source&&e.hp>0),'counter source must belong to acting wave')
  const after=oracle.view()
  compareState(reply.state,after)
  if(reply.state.status==='win'){
    const result=reply.state.syntheticOutcome
    assert.deepEqual([result.gold,result.xp,result.words],after.money.map((n,i)=>n-old.money[i]))
    assert.deepEqual(result.stars,after.stars)
    assert.equal(result.credited,false)
    assert.ok(reply.state.prize.includes('실제 저장 및 보상 없음'))
  }
  return [m.edenPattern84,v.edenVenomTicks96]
}
// Representative real slot patterns (including sparse front/rear and reordered
// squads), non-default equipment and growth, against the original Story entry.
const projections=[
 [null,null,5,null,null],
 [28,null,26,null,13],
 [5,13,28,4,26],
 [26,4,13,5,28],
 [null,4,null,null,28],
 [13,26,null,5,4]
]
let projectedActions=0,projectedRuns=0
for(const [j,line] of projections.entries())for(const stage of [1,5,10])for(const fast of [false,true]){
 const ids=line.filter(i=>i!==null),by=(fn)=>Object.fromEntries(ids.map((id,k)=>[id,fn(k,id)])),training=[0,1,3,2,0,2]
 const game={journey:{line,met:[...new Set([...ids,...Array.from({length:13},(_,k)=>k)])],party:j%2?[...ids].reverse():ids,wins:[]},bag:[{n:'고유 이름 제외',k:6,l:15},{n:'미사용 이름 제외',k:6,l:10},{n:'무기',k:4,l:6},{n:'갑옷',k:2,l:3}],equip:0,armor:1,load59:{[ids[0]]:{0:2,3:3,4:-1,1:-2},[ids.at(-1)]:{0:0,2:-3,5:-4,3:1}},progress:{pieces:[4,3],slots:{투구:0,장갑:1},bond:by(k=>k*5),relicRanks:by(k=>k%6),fellow25:{words:10,levels:by(k=>8+j+k),stars:by(k=>1+k),ascent:{floor:0,wins:by(k=>7*k),exalt:by(k=>k%4)}}},notes:['NEVER_TRANSFER_NOTE'],g:1000,xp:0}
 const copy=JSON.stringify(game),dto=projectParty229(game,training)
 assert(validatePartyProjection229(dto));assert(!JSON.stringify(dto).includes('이름')&&!JSON.stringify(dto).includes('NEVER_TRANSFER_NOTE'))
 const k=createEdenStoryKernel229(),native=nativeOracle(stage,2026,fast,'default',game,training)
 let id=1,r=k({id,type:'init',stage,seed:2026,roster:line,party:dto})
 assert.equal(r.type,'state');compareState(r.state,native.view());assert.deepEqual(r.state.allies.map(a=>a.id),line)
 for(let m=0;m<200&&r.state.status==='active';m++){
   const old=native.view();native.auto();r=k({id:++id,type:'autoStep'});compareTurn(r,native,old);projectedActions++
 }assert.notEqual(r.state.status,'active');projectedRuns++;assert.equal(JSON.stringify(game),copy)
}
let turns=0,legacyWindows=0
const summaries=[]
for(const seed of [0x4544454e,7,271828]){
  for(const stage of levels.map((_,i)=>i+1)){
    const canonicalRuns=[]
    for(const fast of [false,true]){
      const oracle=nativeOracle(stage,seed,fast), run=createEdenStoryKernel229()
      let id=1,r=run({id,type:'init',stage,seed})
      assert.equal(r.type,'state')
      compareState(r.state,oracle.view())
      assert.deepEqual(r.state.allies.map(x=>x.name),['삼손','여호수아','모세','다윗','아론'])
      assert.deepEqual(r.state.allies.map(x=>x.row),['front','front','rear','rear','rear'])
      assert.deepEqual(r.state.allies.map(x=>x.lv),Array(5).fill(Math.max(1,levels[stage-1]-2)))
      const waves=[r.state.enemies.map(e=>e.id)],batch=[r.state]
      const boss={phase:0,poison:0,fruit:0}
      while(r.state.status==='active'&&id<130){
        const old=oracle.view()
        oracle.auto()
        r=run({id:++id,type:'autoStep'})
        const [move]=compareTurn(r,oracle,old)
        if(move==='fruit')boss.fruit++
        if(r.event.phaseChanged)boss.phase++
        boss.poison+=r.event.counters.filter(x=>x.kind==='poison').length
        if(r.event.waveChanged){
          waves.push(r.state.enemies.map(e=>e.id))
          assert.equal(r.before.enemies.some(e=>e.id===0),false)
          assert.equal(r.state.enemies.every(e=>e.lv===levels[stage-1]),true)
        }
        turns++;batch.push(r)
      }
      assert.equal(r.state.status,'win')
      assert.deepEqual(waves,[WAVE,WAVE,stage===10?FINAL:WAVE])
      assert.deepEqual(r.state.allies.map(x=>x.id),STORY_ROSTER229)
      const token=createHash('sha256').update(JSON.stringify(batch)).digest('hex')
      canonicalRuns.push(token);legacyWindows++
      if(!fast&&seed===0x4544454e)summaries.push({stage,turns:r.state.turn,levels:r.state.enemies[0].lv,
        hp:r.state.allies.map(a=>a.hp),waves,fixtureGold:r.state.syntheticOutcome.gold,boss,token})
      if(stage===1){
        assert.equal(r.state.next,2)
        oracle.next()
        r=run({id:++id,type:'next'})
        compareState(r.state,oracle.view())
        assert.deepEqual([r.state.stage,r.state.wave,r.state.turn],[2,1,0])
        assert.equal(run({id,type:'next'}).reason,'stale-request')
      }else if(stage===10&&seed===0x4544454e&&!fast){
        const wallet=oracle.view().money
        oracle.replay()
        r=run({id:++id,type:'replay'})
        compareState(r.state,oracle.view())
        assert.equal(r.state.replay,true)
        while(r.state.status==='active'){
          const old=oracle.view()
          oracle.auto();r=run({id:++id,type:'autoStep'})
          compareTurn(r,oracle,old)
        }
        assert.deepEqual(oracle.view().money,wallet)
        assert.deepEqual([r.state.syntheticOutcome.gold,r.state.syntheticOutcome.xp,r.state.syntheticOutcome.words],[0,0,0])
      }
      assert.equal(run({id:++id,type:'exit'}).state,null)
      assert.equal(run({id:++id,type:'autoStep'}).reason,'no-encounter')
    }
    assert.equal(canonicalRuns[0],canonicalRuns[1],'simulation changes with presentation pace')
  }
}
for(const fixture of ['default','low-level']){
  const seed=0x4544454e
  const run=createEdenStoryKernel229(),oracle=nativeOracle(10,seed,false,fixture)
  let id=1,r=run({id,type:'init',stage:10,fixture,seed}),fruit=0
  while(r.state.status==='active'){
    const old=oracle.view()
    oracle.auto();r=run({id:++id,type:'autoStep'})
    compareTurn(r,oracle,old)
    fruit+=Number(r.event.counter?.kind==='fruit')
  }
  if(fixture==='low-level'){
    assert.equal(r.state.status,'defeat');assert.equal(oracle.view().money[0],0);assert(fruit>0)
    oracle.retry();r=run({id:++id,type:'retry'})
    compareState(r.state,oracle.view())
    assert.deepEqual([r.state.stage,r.state.wave,r.state.turn],[10,1,0])
  }
}
{
  const run=createEdenStoryKernel229(),oracle=nativeOracle(1,64,false)
  let id=1,send=(type,data={})=>run({id:id++,type,...data})
  assert.equal(send('init',{stage:1,roster:[26,4,13,5,1]}).reason,'unsupported-roster')
  assert.equal(send('init',{stage:1,roster:[4,4,13,5,28]}).type,'fallback')
  assert.equal(send('init',{stage:1,roster:[26,4,13,5]}).type,'fallback')
  assert.equal(send('init',{stage:11}).reason,'invalid-stage')
  assert.equal(send('init',{stage:1,game:{g:9e9},seed:64}).type,'state')
  assert.equal(send('aim',{target:4}).reason,'target-unavailable')
  assert.equal(send('cast',{actor:0,skill:1}).reason,'skill-unavailable')
  assert.equal(send('cast',{actor:4,skill:0}).reason,'actor-unavailable')
  assert.equal(send('cast',{actor:0,skill:0,target:0}).reason,'target-unavailable')
  oracle.aim(2)
  const aimed=send('aim',{target:2})
  compareState(aimed.state,oracle.view())
  for(const [slot,target] of [[0,2],[1,1],[2,3],[3,6],[4,5]]){
    const old=oracle.view()
    oracle.cast(slot,0,target)
    const r=send('cast',{actor:slot,skill:0,target})
    compareTurn(r,oracle,old)
  }
  assert.equal(send('exit').state,null);assert.equal(send('cast',{actor:0,skill:0}).reason,'no-encounter')
}
assert.equal(readFileSync(resolve(root,'web/edenStoryKernel229.js'),'utf8').includes("fetch('/api/save'"),false)
console.log(JSON.stringify({verdict:'PASS',projectedRuns,projectedActions,canonicalPacedRuns:legacyWindows,comparedTurns:turns,oneSession:60,
  waves:legacyWindows*3,manual:true,unsupported:true,replay:true,retry:true,canceled:true,summaries},null,2))
