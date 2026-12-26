import {validatePartyProjection229,partyShape229} from './edenPartyProjection229.js'
export const STORY_ROSTER229 = Object.freeze([26,4,13,5,28])
const INT = (x,min,max) => Number.isSafeInteger(x) && x>=min && x<=max
export function supportsEdenRoster229(roster) {
  return partyShape229(roster)
}
export function createEdenStoryKernel229() {
  // No account script, actual document/window, timers, or persistent storage.
  // Each invocation is an independent synthetic session, even on this origin.
  const noop = ()=>{}
  const notAvailable=()=>{throw Error('Fixture storage and network are disabled')}
  const el=()=>({open:false,style:{setProperty:noop},classList:{add:noop,remove:noop,toggle:noop,contains:()=>false},dataset:{},
    close(){this.open=false},showModal(){this.open=true},querySelector:()=>null,querySelectorAll:()=>[],getAnimations:()=>[]})
  const dialogs=new Map()
  const document={querySelector:()=>null,querySelectorAll:()=>[],getElementById:id=>{
    if(!dialogs.has(id))dialogs.set(id,el())
    return id==='intro50'||id==='bgmNow102'?null:dialogs.get(id)
  },addEventListener:noop,body:el()}
  const window={scrollTo:noop,scrollY:0,addEventListener:noop,removeEventListener:noop}
  const location={search:'',pathname:'/edenStoryFixture229.html'}
  const localStorage=Object.freeze({getItem:()=>null,setItem:notAvailable,removeItem:notAvailable})
  const sessionStorage=localStorage
  const setTimeout=noop,clearTimeout=noop,setInterval=noop,clearInterval=noop
  const requestAnimationFrame=noop,cancelAnimationFrame=noop
  const matchMedia=()=>({matches:true})
  const Image=undefined,MutationObserver=undefined
  const lockedTab=false,gameKey='callingLabV1'
  const dirtyCloud=notAvailable
  let fixtureSeed=0x4544454e, __capture, __rng=fixtureSeed
  const Math=Object.create(globalThis.Math)
  Object.defineProperty(Math,'random',{value:()=>{
    __rng=(globalThis.Math.imul(__rng,1664525)+1013904223)>>>0
    return __rng/4294967296
  }})
  /* @CANONICAL@ */
  // Disable visual/browser hooks only. The canonical functions retain every
  // target, damage, healing, action, counter, status, settlement and unlock rule.
  save=noop
  go=page=>{tab=page;migrate25()}
  msg=noop
  routeGate21=(_,enter)=>enter()
  chapterIntro=noop
  sound22=noop
  lobbyMusicContext100=noop
  cue34=noop
  redrawEdenTurn146=()=>true
  turnEffects=(f,move)=>{__capture={summary:f.summary,move}}
  let request=0, started=false, ended=false, cinematic231=false
  const rowForAlly=slot=>slot<2?'front':'rear'
  const statusOf=f=>!f.enemy&&f.hp?'win':!f.hp?'defeat':'active'
  const slotOf=id=>formation().indexOf(id)
  const ability=(f,id,variant)=>{
    if(cinematic231){
      const [name,logical]=kit231[id][variant+1]
      return {name,logical,canUse:full25(f,id)&&!sealed(f)&&f.cinBonus231==null&&(logical!=='joshuaSun'||!f.cinSun231)}
    }
    if(id===moses45)return {
      name:mosesName45(variant,charged25(f,id)),canUse:variant===2?exodusReady45(f)&&!sealed(f):full25(f,id)&&!sealed(f),
      logical:variant===0?'staffSnake':variant===1?'redSea':'mosesPlague'
    }
    if(stories47[id])return {name:artName47(id,variant,charged25(f,id)),canUse:full25(f,id)&&!sealed(f),
      logical:id===5?(variant?'davidMarkedStone':'davidStone'):(variant?'joshuaJericho':'joshuaJordan')}
    if(rosterKits51[id])return {name:rosterKits51[id][variant][0],canUse:full25(f,id)&&canRoster51(f,id,variant),
      logical:id===26?(variant?'samsonGate':'samsonJawSweep'):(variant?'aaronBudding':'aaronSupport')}
    return null
  }
  function alliesDTO(f,active) {
    return formation().map((id,slot)=>id===null?{id:null,slot,row:rowForAlly(slot),name:'빈 자리',empty:true,hp:0,maxHp:0,gauge:0,poison:0,canAct:false,skills:[]}:({id,slot,row:rowForAlly(slot),name:allies[id][0],lv:level25(id),
      hp:f.field.hp[id],...unitClass252(f,id),maxHp:unitMax(id),basic:basic25(id),...(cinematic231?{basicName:cinAction231(f,id,false,-1).name,ward:f.cinWard231?.unit===id?f.cinWard231.amount:0,wardHits:f.cinWard231?.unit===id?f.cinWard231.hits:0}:{}),gauge:meter25(f,id),awakening:charged25(f,id),
      exodus:id===moses45&&!cinematic231?exodus45(f):null,canAct:active&&slotOf(order26(f)[0])===slot,
      poison:f.edenVenom96?.[id]||0,tempted:!!edenGaze84(f,id),skills:Array.from({length:id===moses45?3:2},(_,variant)=>{
        const a=ability(f,id,variant)
        return {variant,...a,canUse:active&&slotOf(order26(f)[0])===slot&&a.canUse}
      })
    }))
  }
  const kindFor=(f,id)=>{
    if(id===0)return 'boss'
    const species=species122(f,id)
    return id>=4?(species>=13?'venom':'thistle'):species===9?'bramble':'vine'
  }
  function enemiesDTO(f,active) {
    const dto=(id,hp)=>({id,slot:id===0?5:id-1,row:id===0?'boss':id<=3?'front':'rear',
      kind:kindFor(f,id),name:id===0?fightName(f):rank36(f,id),lv:edenLevel93(f,id),hp,
      maxHp:id===0?f.max:guardMax36(f,id),canAim:active&&canAim32(f,id),marked:active&&edenMarked82(f,id),
      species:id===0?null:species122(f,id),element:foeElement252(f,id),affinity:active?attackAffinity252(f,order26(f)[0],id):null,status:{...(f.fx35?.en?.[id]||{}),...(f.ail46?.[id]||{})}})
    const enemies=f.field.escorts.map((hp,index)=>dto(index+1,hp))
    // The ordinary formation sentinel f.enemy=1 is never a seventh opponent.
    if(edenKit93(f))enemies.push(dto(0,f.enemy))
    return enemies
  }
  const ledgerDTO=()=>({gold:s.g,xp:s.xp,words:ledger25().words,chapter:progression().chapter,
    cleared:edenCleared106(progression()),stars:Array.from({length:10},(_,i)=>bestStage112(0,i+1))})
  function state() {
    const f=journey().fight
    if(!f)return null
    const status=statusOf(f),active=status==='active',intent=active?intent31(f):null
    return {fixture:true,...(cinematic231?{skillSet:'cinematic231',bonus:active&&f.cinBonus231!=null?slotOf(f.cinBonus231):null,sunArmed:!!f.cinSun231}:{}),runStars:status==='win'?(f.stageRun112??f.runStars37??null):null,stage:f.edenStage106,wave:f.front44.wave,turn:f.turn,status,next:nextEdenStage109(f),
      aim:active?targetIndex(f):null,actor:active?slotOf(order26(f)[0]):null,
      allies:alliesDTO(f,active),enemies:enemiesDTO(f,active),
      boss:edenKit93(f)?{phase:secondPhase(f)||f.phaseTurn35!=null?2:1,gauge:f.edenGauge93,maxGauge:edenGaugeMax93}:null,
      field:{ward:f.fx35?.ward||0,wardTurns:f.fx35?.wardTurns||0,tier:f.edenTier85},
      planned:intent?{name:intent.name,pattern:intent.edenPattern84,mark:edenAnchor82(f),special:intent.special,allySlot:slotOf(frontTarget(f))}:null,
      prize:status==='win'?'테스트 클리어 · 실제 저장 및 보상 없음':null,
      replay:!!f.replay37,log:f.log?.split(' · '+f.prize)[0]||'',
      combos:active&&!(cinematic231&&f.cinBonus231!=null)?duos27.flatMap((duo,index)=>{
        const id=duoActor27(f,index)
        return id==null?[]:[{index,name:duo[2],actor:slotOf(id),partner:slotOf(duo[0]===id?duo[1]:duo[0])}]
      }):[]
    }
  }
  function createFixture(stage,profile,roster,party,route) {
    // Named fixture, never caller-supplied stats/progress/gear.
    // Starting at 1-1 uses the standard Level-1 five allies. Higher stages are
    // sandbox checkpoints with canonical per-stage display level minus 2.
    __rng=fixtureSeed
    fixtureGearBonus256=null;fixtureExclusiveBonus257=null
    s={start:true,free:true,xp:0,g:0,days:{},bag:[],n:1,items:[],notes:{},fav:[],pity:0,rare:0,fx:false}
    const j=journey(),p=progression()
    j.line=[...roster];j.met=roster.filter(i=>i!==null);j.party=[...j.met]
    for(const id of j.party)ledger25().levels[id]=profile==='low-level'?1:Math.max(1,edenLevelAt108(stage)-2)
    if(party){
      // Reconstruct *numeric combat inputs* only. No real progress, currency,
      // inventory identity or history can enter this sandbox.
      j.party=[...party.order]
      const l=ledger25(),a=ascent27()
      for(let id=0;j.met.length<party.metCount&&id<32;id++)if(!j.met.includes(id))j.met.push(id)
      const put=item=>{if(item===null)return undefined;const id=s.bag.length;s.bag.push({n:'훈련 · 점검',k:item[0],l:item[1]});return id}
      s.equip=put(party.hand);s.armor=put(party.armor);s.load59={}
      for(const u of party.units){if(!u)continue
        if(u.bonus256){fixtureGearBonus256??={};fixtureGearBonus256[u.id]=u.bonus256.slice()}
        if(Object.hasOwn(u,'exclusiveBonus257')){fixtureExclusiveBonus257??={};fixtureExclusiveBonus257[u.id]=u.exclusiveBonus257}
        l.levels[u.id]=u.lv;(l.stars??={})[u.id]=u.star;p.bond[u.id]=u.bond
        ;(p.relicRanks??={})[u.id]=u.rank;a.wins[u.id]=u.wins;a.exalt[u.id]=u.exalt
        const kit=s.load59[u.id]={};for(let i=0;i<6;i++){if(u.kit[i]==null)continue;kit[i]=i===0||i===3?put(u.kit[i]):-1-i}
      }
      for(const [id,rank] of party.sacred){p.slots[sacred[id][0]]=id;p.pieces[id]=rank}
      study24=()=>({skills:[...party.training]})
    }
    p.edenCleared106=route?.cleared??stage-1
    if(route){p.chapter=route.ch; p.edenLegacy106=route.legacy; p.stageStars112=Object.fromEntries(route.stars.map((v,k)=>['0:'+(k+1),v]));p.chapterStars37={0:route.stars[9]}}
    enterEdenStage106(stage)
    if(j.fight&&cinematic231)j.fight.cinMode234=true
    return !!j.fight
  }
  function toTurn(id,before,action,details,startingLedger) {
    const f=journey().fight,value=state(),v=details.summary,m=details.move,waveChanged=before.wave!==value.wave
    const swarmed=before.enemies.every(e=>e.id!==0)
    const counters=[]
    const caster=swarmed&&!m.stopped&&!waveChanged?plantCaster126(f,m):null
    const source=caster?.k??(swarmed?null:0)
    if(v.edenHitRows93?.length){
      for(const {id:target,loss} of v.edenHitRows93){
        const tick=m.edenVenomTicks96?.[target]||0
        if(loss>tick)counters.push({source,slot:slotOf(target),damage:loss-tick,kind:'attack'})
        if(tick)counters.push({source:0,slot:slotOf(target),damage:tick,kind:'poison'})
      }
    }else if(v.hit)counters.push({source,slot:slotOf(v.exposed),damage:v.hit,kind:'attack'})
    if(!m.stopped&&!waveChanged&&!counters.some(c=>c.kind==='attack')&&source!==null&&f.enemy)
      counters.push({source,slot:slotOf(v.exposed),damage:0,kind:'block'})
    const variant=v.moses45??action.moses??null
    const logical=v.cinematic231?.logical??(v.pair>=0?'duo':!v.skill?'basic':ability(f,v.i,variant)?.logical??'skill')
    const event={actor:slotOf(v.i),skill:action.skillIndex,variant,target:v.mark,
      hits:v.hits.map(x=>({target:x.k,damage:x.damage,...(x.affinity252?{affinity252:x.affinity252}:{}),critical:!v.skill&&!x.ail46&&v.name.includes(' · CRIT'),
        drop:!!x.down,periodic:x.ail46||null})),
      heals:v.heals.map(x=>({slot:slotOf(x.n),amount:x.amount})),counters,
      affinity252:v.affinity252,tag:v.name,dmg:v.damage,blocked:v.absorbed,awakened:!!v.burst,logical,art:v.trio47??null,
      pair:v.pair,plague:v.plague45??null,counter:source!==null&&!m.stopped&&!waveChanged&&f.enemy?
      {source,slot:slotOf(v.exposed),kind:caster?.key??m.edenPattern84,special:!!m.special,cut:!!m.edenCut}:null,
      phaseChanged:!!v.entering,waveChanged,...(cinematic231?{
        bonus:!!v.cinematic231?.bonus,allyTarget:v.cinematic231?.ally==null?null:slotOf(v.cinematic231.ally),
        enemyTargets:v.cinematic231?.enemyTargets??v.hits.filter(h=>!h.ail46).map(h=>h.k),friendlyTargets:v.cinematic231?.friendlyTargets??v.heals.map(h=>slotOf(h.n)),
        wardGuards:v.cinGuards231??[]}: {})}
    if(value.status==='win'){
      const end=ledgerDTO()
      value.syntheticOutcome={gold:end.gold-startingLedger.gold,xp:end.xp-startingLedger.xp,
        words:end.words-startingLedger.words,cleared:end.cleared,stars:end.stars,replay:value.replay,
        credited:false}
    }
    return {id,type:'turn',before,state:value,event}
  }
  return function dispatch(message) {
    // Only this interface is reachable from the app; no open invoke/eval/state injection.
    const id=message?.id,type=message?.type
    const reject=reason=>({id:INT(id,1,Number.MAX_SAFE_INTEGER)?id:0,type:'rejected',reason})
    const fallback=reason=>({id,type:'fallback',reason})
    if(!INT(id,1,Number.MAX_SAFE_INTEGER)||id<=request)return reject('stale-request')
    request=id
    const f=journey().fight
    if(type==='init'){
      if(started||ended)return reject('already-started')
      if(!INT(message.stage,1,10))return reject('invalid-stage')
      if(!supportsEdenRoster229(message.roster??STORY_ROSTER229))return fallback('unsupported-roster')
      if(message.skillSet!==undefined&&message.skillSet!=='cinematic231')return reject('unknown-skill-set')
      if(message.seed!==undefined&&!INT(message.seed,0,0xffffffff))return reject('invalid-seed')
      if(message.fixture!==undefined&&message.fixture!=='default'&&message.fixture!=='low-level')return reject('unknown-fixture')
      fixtureSeed=message.seed??fixtureSeed
      if(message.party!==undefined&&(!validatePartyProjection229(message.party)||!message.roster||message.party.line.some((a,i)=>a!==message.roster[i])))return fallback('unsupported-party')
      const route=message.eden
      if(route!==undefined&&(!route||!INT(route.cleared,0,9)||!INT(route.ch,0,1)||typeof route.legacy!=='boolean'||!Array.isArray(route.stars)||route.stars.length!==10||route.stars.some(x=>![0,1,3,5,7].includes(x))||Object.keys(route).length!==4))return reject('invalid-eden-checkpoint')
      cinematic231=message.skillSet==='cinematic231'
      if(!createFixture(message.stage,message.fixture,message.roster??STORY_ROSTER229,message.party,route))return fallback('entry-unavailable')
      started=true
      return {id,type:'state',state:state()}
    }
    if(type==='exit'){
      if(f)stopBattle105(f)
      journey().fight=null
      ended=true;__capture=null
      return {id,type:'state',state:null}
    }
    if(!started||ended||!f)return reject('no-encounter')
    if(type==='next'||type==='retry'||type==='replay'){
      if(type==='next'){
        const n=nextEdenStage109(f)
        if(!n)return reject('next-unavailable')
        advanceEdenStage109(n)
        if(journey().fight===f||!journey().fight)return reject('next-unavailable')
      }else if(type==='retry'){
        if(!storyDefeatTarget113(f))return reject('retry-unavailable')
        retryStoryDefeat113(false)
        if(journey().fight===f||!journey().fight)return reject('retry-unavailable')
      }else{
        if(statusOf(f)!=='win')return reject('replay-unavailable')
        stopBattle105(f);journey().fight=null
        enterEdenStage106(f.edenStage106)
        if(!journey().fight)return reject('replay-unavailable')
      }
      if(journey().fight&&cinematic231)journey().fight.cinMode234=true
      return {id,type:'state',state:state()}
    }
    if(statusOf(f)!=='active')return reject('not-active')
    if(type==='aim'){
      if(!INT(message.target,0,6)||!canAim32(f,message.target))return reject('target-unavailable')
      pickTarget(message.target)
      return {id,type:'state',state:state()}
    }
    const savedAim=f.field.mark,heldAim=manualAim38
    let a
    if(type==='autoStep'){
      if(manualAim38?.fight===f&&canAim32(f,manualAim38.k))f.field.mark=manualAim38.k
      else{manualAim38=null;f.field.mark=autoMark(f)}
      const move=cinematic231?cinChoose231(f):chooseMove(f)
      if(!move)return reject('auto-unavailable')
      const moses=move.moses??move.kit47
      a={i:move.i,skill:move.skill,pair:move.pair??-1,moses,skillIndex:move.skill?moses===2?3:(moses??0)+1:0}
    }else if(type==='cast'){
      const {actor,skill,target,pair=-1,variant}=message
      if(!INT(actor,0,4)||!INT(skill,0,3)||pair!==-1&&!INT(pair,0,duos27.length-1))return reject('invalid-action')
      const i=formation()[actor],moses=pair>=0||skill===0?undefined:variant??skill-1
      if(order26(f)[0]!==i||!standing(i))return reject('actor-unavailable')
      if(skill===0&&(pair!==-1||variant!==undefined)||pair!==-1&&(variant!==undefined||skill!==1)||
         moses!==undefined&&(!INT(moses,0,i===moses45?2:1)||moses!==skill-1))return reject('invalid-skill')
      if(target!==undefined&&(!INT(target,0,6)||!canAim32(f,target)))return reject('target-unavailable')
      if(cinematic231&&f.cinBonus231!=null&&skill!==0)return reject('bonus-basic-only')
      if(pair>=0&&duoActor27(f,pair)!==i||moses!==undefined&&!ability(f,i,moses).canUse)return reject('skill-unavailable')
      const allyTarget=message.allyTarget
      if(allyTarget!==undefined&&(!cinematic231||i!==28||skill!==1||pair!==-1||!INT(allyTarget,0,4)||!living231(f).includes(formation()[allyTarget])))return reject('ally-unavailable')
      if(target!==undefined)pickTarget(target)
      a={i,skill:!!skill,pair,moses,skillIndex:skill,allyTarget:message.allyTarget}
    }else return reject('unknown-command')
    const before=state(),wallet=ledgerDTO()
    __capture=null
    cinRequestedAlly234=a.allyTarget===undefined?null:formation()[a.allyTarget]
    act(a.i,a.skill,a.pair,a.moses)
    cinRequestedAlly234=null
    if(!__capture||f.turn!==before.turn+1){
      f.field.mark=savedAim;manualAim38=heldAim
      return reject('action-unavailable')
    }
    cinFinish231(f,a,before)
    return toTurn(id,before,a,__capture,wallet)
  }
}
