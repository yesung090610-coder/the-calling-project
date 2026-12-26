// Optional authoritative Story lane inside the original pilot. This module
// maps account engine snapshots/events onto the pilot's actual actors and
// signals; it never invents damage, rewards, counters, cooldowns or turns.
import {PLANTS218} from './encounter218.js'
import {TEAM_FOE_SLOTS215} from './teamView215.js'
export const PILOT_HEROES234=Object.freeze([13,26,5,4,28])
// Six supported identities, at most five actually selected canonical slots.
export const PHASE_HEROES246=Object.freeze([...PILOT_HEROES234,11])
const ids247=s=>[...PILOT_HEROES234,...(s?.units?.some(u=>u.id===11)?[11]:[]),...(s?.units?.some(u=>u.id===18)?[18]:[]),...(s?.units?.some(u=>u.id===14)?[14]:[]),...(s?.units?.some(u=>u.id===0)?[0]:[]),...(s?.units?.some(u=>u.id===24)?[24]:[])]
const STORY_ALLY_SLOTS234=[1,3,0,2,4] // same accepted front 2 / rear 3 positions
// v236 B option: official Eden only. The independent original pilot and its
// older procedural fallback retain TEAM_ALLY_SLOTS215 byte-for-byte.
export const STORY_WORLD_SLOTS236=Object.freeze([[-3.39,-.30],[-1.67,1.46],[-2.78,-1.84],[-.85,-1.82],[-3.70,1.14]].map(Object.freeze))
// Mixed canonical final wave only: the original serpent rig and its escort
// lanes; the standalone boss keeps its exact v232 center and empty guards.
const ESCORT_SLOTS234=[[3.14,-1.08],[2.55,.94],[2.11,4.48],[6.25,.70],[4.70,5.80]]
export const officialIndex234=(id,state)=>state?ids247(state).indexOf(id):PHASE_HEROES246.indexOf(id)
// Place every root *before* motion constructors capture their persistent home,
// terrain height, bind/idle pose and skill-effect origins. Identity stays in
// the native model array; canonical formation controls world position only.
export function prepareOfficialHomes235(state,allies,hill){
 const slots=new Array(allies.length).fill(-1),taken=new Set()
 for(const u of state.units){
  const actor=officialIndex234(u.id,state),slot=STORY_ALLY_SLOTS234[u.slot]
  if(actor<0||actor>=allies.length||slot===undefined||slots[actor]!==-1||taken.has(slot))throw Error('Invalid official Eden formation')
  slots[actor]=slot;taken.add(slot)
 }
 // Hidden, unselected rigs still have to initialize without colliding with
 // another controller's home. Prefer their own original slot when unclaimed.
 const parkUnused247=state.units.some(u=>u.id===18||u.id===14||u.id===0||u.id===24)
 // Unselected classic controllers have scene-level sword/staff props. In an
 // Elijah local trial park every unselected rig before its constructor captures
 // the prop home, even when the party is solo. Never show floating legacy gear.
 for(let j=0;j<slots.length;j++)if(!parkUnused247&&slots[j]===-1&&j<STORY_WORLD_SLOTS236.length&&!taken.has(j)){slots[j]=j;taken.add(j)}
 for(let j=0;j<slots.length;j++)if(!parkUnused247&&slots[j]===-1){const slot=STORY_WORLD_SLOTS236.findIndex((_,k)=>!taken.has(k));slots[j]=slot;if(slot>=0)taken.add(slot)}
 for(let j=0;j<slots.length;j++){// A sixth controller is only initialized when Noah is actually selected; the one
  // excess non-selected rig parks outside the camera. Visible canonical slots
  // are never enlarged, reused or shifted.
  const [x,z]=slots[j]>=0?STORY_WORLD_SLOTS236[slots[j]]:parkUnused247?[-96-j*3,-96]:[-24-j,-24];allies[j].root.position.set(x,slots[j]>=0?hill(x,z):0,z);allies[j].root.updateMatrixWorld(true)}
}

export function connectOfficial234(){const auth=globalThis.edenAuthority234;if(!auth?.state)throw Error('공식 스토리 연결 없음');return auth}
export function createOfficialAdapter234({authority,st,allies,foes,hill,encounter,signal,damage,venom,samson}){
 let current=null
 const ids=ids247(authority.state),idx=id=>ids.indexOf(id),hero=id=>allies[idx(id)],foe=id=>foes.find(u=>u.storyId234===id),index=id=>foes.indexOf(foe(id))
 // This is presentation state only. Keep a surviving protection's identity
 // through snapshots/partial contact; a real new protection still gets a
 // new object in commit(). The native canopy detects actual renewal by identity.
 function syncWard244(unit,amount,hits){if(!unit||amount<=0||hits<=0){st.ward=null;return}if(st.ward?.unit===unit){st.ward.amount=amount;st.ward.hits=hits}else st.ward={unit,amount,hits}}
 function syncNoah246(status){if(!status&&!st.noah246)return;st.noah246=status?{weaken:status.weaken||0,shieldTurns:status.shieldTurns||0,shields:{...status.shields},...(status.arkUnits?.length?{arkUnits:[...status.arkUnits]}:{})}:null
  for(const [j,a] of allies.entries()){a.noahWard246=st.noah246?.shields[ids[j]]||0;a.noahWardTurns246=a.noahWard246?st.noah246.shieldTurns:0}
  for(const f of foes)f.noahWeak246=f.hp?st.noah246?.weaken||0:0
 }
 function syncDrought247(v){if(!ids.includes(18))return;st.elijah247=v;for(const foe of foes)foe.elijahDef247=foe.hp&&v?.targets.includes(foe.storyId234)?v.actions:0}
 function syncDaniel248(v){if(!ids.includes(14))return;st.daniel248=v;for(const a of allies)a.danielWard248=!!(a.hp&&v?.protected);for(const f of foes)f.danielSeal248=f.hp&&v?.seal?.turns?f.storyId234===v.seal.target?2:1:0}
 function syncSolomon249(v){if(!ids.includes(0))return;st.solomon249=v;for(const [j,a] of allies.entries())a.solomonWisdom249=a.hp?v?.wisdom?.[ids[j]]||0:0;for(const f of foes)f.solomonJudgment249=!!(f.hp&&v?.judgment===f.storyId234)}
 function syncJonah254(v){if(!ids.includes(24))return;st.jonah254=v;for(const f of foes)f.jonahWeak254=f.hp?v?.weaken||0:0}
 function request(type,payload){const r=authority.send(type,payload);if(!r?.ok){globalThis.edenBoot232?.fail('draw');throw Error('스토리 연결 중단: '+(r?.reason??'unknown'))}return r}
 function apply(s,first=false){const waveChanged=first||!current||current.wave!==s.wave
  current=s
  if(waveChanged){st.edenPhase238=null;st.edenDawn238=null}
  st.story234=s;st.wave=s.wave;st.round=s.turn+1;st.acted=allies.map((_,j)=>!s.queue.includes(ids[j]));st.target=Math.max(0,index(s.aim));st.phase=s.status==='won'?'won':s.status==='lost'?'lost':'ready'
  st.shield=s.shield;st.sun220=s.sun?{wave:s.wave,round:st.round}:null;st.bonus220=s.bonus==null?null:{actor:idx(s.bonus),wave:s.wave,round:st.round}
  for(let j=0;j<allies.length;j++){
   const a=allies[j],u=s.units.find(u=>u.id===ids[j]);a.storyAbsent234=!u;if(allies.length>5)a.storyId246=ids[j];a.storyGauge234=u?.gauge??0;a.storySlot238=u?.slot??null;a.tempted238=!!u?.tempted;a.hp=u?.hp??0;a.max=u?.max??1;a.toxin218=u?.poison??0
   if(u){a.name=u.name;a.element252=u.element;a.missionPct252=u.missionPct}
   if(first){a.hit=-1e6;a.root.rotation.z=0;a.root.scale.setScalar(1)}
   a.root.visible=!!a.hp
   a.cooldown=a.cooldown.map((_,k)=>!u||k>0&&!u.skills[k]?.enabled?1:0)
  }
  const ward=s.ward;syncWard244(ward?hero(ward.unit):null,ward?.amount??0,ward?.hits??0)
  const hasBoss=!!s.boss&&s.foes.some(f=>f.id===0),foeIds=hasBoss?[1,2,3,4,5,0]:[1,2,3,4,5,6]
  for(let j=0;j<foes.length;j++){
   const f=foes[j],v=s.foes.find(u=>u.id===foeIds[j]);if(!v)throw Error('Incomplete canonical Eden army')
   f.storyId234=v.id;f.storyAim234=v.canAim;f.element252=v.element;f.affinity252=v.affinity;f.inactive224=false;f.hp=v.hp;f.max=v.max;f.row=v.row;f.venom=v.poison||0;f.venomTurn=-1
   const boss=v.kind==='boss';if(waveChanged){f.setBoss224?.(boss);f.hit=-1e6;f.counter=0
    if(!boss){const role=PLANTS218[v.kind];if(!role)throw Error('Unrecognized canonical plant');f.roster218=role;f.setPlantRole218?.(role.id);if(f.root.userData.plantRole223!==role.id)throw Error('Canonical Eden plant mesh/role mismatch');f.castHeight=role.socket*(encounter?.modelScale??1)}
    else{if(f.getPlantRig223?.()?.group?.name!=='serpentBoss224')throw Error('Canonical Eden serpent mesh/role mismatch');f.roster218={id:'serpent224',name:'유혹의 뱀',cue:'유혹의 뱀'};f.castHeight=1.16*(encounter?.modelScale??1)}
    const p=hasBoss?(boss?[4.6,2.4]:ESCORT_SLOTS234[v.id-1]):TEAM_FOE_SLOTS215[j]
    f.root.position.set(p[0],hill(...p),p[1]);f.root.scale.setScalar(encounter?.modelScale??1)
   }
   f.name=boss?'유혹의 뱀':(v.row?'후':'전')+((v.id-1)%3+1)+' '+(f.roster218?.name||v.name)
   f.boss224=boss;f.bossPhase224=boss?s.boss.phase:0;f.root.visible=!!f.hp
  }
  st.target=Math.max(0,index(s.aim));st.active=s.actor==null?Math.max(0,st.active):idx(s.actor)
  st.wardAim=st.active===4?idx(patient(s)?.id):null
  if(allies.length>5)syncNoah246(s.noah246);syncDrought247(s.elijah247);syncDaniel248(s.daniel248);syncSolomon249(s.solomon249);syncJonah254(s.jonah254)
  st.boss224=hasBoss?bossState(s):null;if(st.boss224)foe(0).bossPlan224=st.boss224.plan
  if(waveChanged)signal('wave')
  signal('ready')
 }
 function patient(s=current){return s.units.filter(u=>u.hp>0).reduce((a,b)=>!a||b.hp/b.max<a.hp/a.max?b:a,null)}
 function bossMove(pattern){const text=String(pattern??'');return /fruit|선악과/i.test(text)?'fruit':/독|venom|poison/i.test(text)?'venom':/꼬리|tail|sweep|coil|휩/i.test(text)?'tail':'bite'}
 function bossMotion238(move){return move==='tail'?{duration:1.7,contact:.67}:move==='venom'||move==='fruit'?{duration:1.6,contact:.65}:{duration:1.5,contact:.61}}
 function bossState(s){const b=s.boss,move=bossMove(b.pattern+' '+b.intent)
  return{phase:b.phase,turn:s.turn,gauge:b.gauge,maxGauge:b.maxGauge,plan:{id:move,name:b.intent||'유혹의 뱀',phase:b.phase,turn:s.turn,targets:b.target==null?[]:[idx(b.target)].filter(j=>j>=0),damage:null,...bossMotion238(move)}}}
 function targetable(j){return !!foes[j]?.hp&&foes[j].storyAim234===true}
 function select(j){const u=foes[j];if(!targetable(j))return false;const r=request('aim',{target:u.storyId234});current=r.state;st.target=j;st.story234=current;signal('target');return true}
 function allowed(k){return current?.units.find(u=>u.id===ids[st.active])?.skills[k]?.enabled===true}
 // Keep authority's requested target unchanged. The canonical pure redirect
 // preview tells the native animation which legal socket will really be hit.
 function visualTarget238(kind,requested){
  if(!requested)return requested
  const u=current?.units.find(v=>v.id===ids[st.active])
  const actual=u?.tempted&&u.skills[kind]?.damaging238?current.redirect238?.[requested.storyId234]:null
  return actual==null?requested:foe(actual)??requested
 }
 function commit(a){
  const actor=ids[a.actor],target=a.requested238??a.enemy.storyId234,ward=a.actor===4&&a.kind===1?ids[st.wardAim]:null
  const r=request('cast',{actor,kind:a.kind,target,ward});const ev=r.event,after=r.state
  a.official234=r
  if(current?.units.find(u=>u.id===actor)?.tempted&&current.units.find(u=>u.id===actor)?.skills[a.kind]?.damaging238)hero(actor).tempted238=false
  // The original pilot calls this at its authored, exact contact frame.
  // Original hit sounds and impact signal names are not replaced.
  if(a.actor===1)samson.cue(['jaw','pillar','gate'][a.kind])
  for(const h of ev.hits){const f=foe(h.id);if(!f||!h.amount)continue
   if(a.actor===0&&a.kind===3&&!h.poison)venom.emit(f,st.clock,1)
   if(h.poison)venom.emit(f,st.clock,2)
   damage(f,h.amount,h.poison?'poison':a.actor,h.poison);if(!h.poison&&h.affinity252)signal('affinityHit252',{unit:f,elementPct:h.affinity252.elementPct,missionPct:h.affinity252.missionPct})
  }
  for(const h of ev.heals){const u=hero(h.unit);if(u?.hp&&h.amount){u.hp=Math.min(u.max,u.hp+h.amount);signal('heal',{unit:u,amount:h.amount,source:a.actor})}}
  if(ev.elijahStatus247){syncDrought247(ev.elijahStatus247);signal('drought247',{targets:ev.targets})}
  if(ev.noahCast246){syncNoah246(ev.noahCast246);signal(ev.logical==='noahArk'?'noahArk246':'noahFlood246',{actor:a.actor,status:st.noah246,targets:ev.friendlyTargets})}
  if(ev.logical==='solomonWisdom'||ev.logical==='solomonThrone'||ev.logical==='solomonJudgment'||ev.logical==='solomonTemple'){syncSolomon249(after.solomon249);for(const v of after.units){const u=hero(v.id);if(u){u.storyGauge234=v.gauge;if(ev.logical==='solomonTemple'){u.toxin218=0;u.tempted238=false}}}signal('solomon249',{logical:ev.logical,targets:ev.friendlyTargets})}
  if(ev.logical==='jonahPrayer'){for(const u of allies){u.toxin218=0;u.tempted238=false}signal('jonahCleanse254',{targets:ev.friendlyTargets})}
  if(ev.logical==='jonahFish')syncJonah254(after.jonah254)
  if(ev.logical==='danielAngel'){for(const u of allies){u.toxin218=0;u.tempted238=false}signal('danielCleanse248',{targets:ev.friendlyTargets})}
  if(ev.logical==='aaronWard'){const unit=hero(ward);if(unit?.hp){st.ward={unit,amount:24,hits:2};signal('protection',{unit,amount:24,hits:2})}}
  if(ev.logical==='joshuaSun')st.sun220={wave:st.wave,round:st.round}
  if(after.boss&&st.boss224){
   const previous=st.boss224.phase;st.boss224.phase=after.boss.phase;const b=foe(0);b.bossPhase224=after.boss.phase
   if(previous===1&&after.boss.phase===2&&ev.phaseChanged238&&b.hp>0){st.edenPhase238={at:st.clock};signal('bossPhase224',{phase:2,official238:true})}
   if(after.stage===10&&after.wave===3&&after.status==='won'){st.edenDawn238={at:st.clock};signal('edenDawn238')}
  }
  signal('hit',{action:a})
 }
 function counter(r){const ev=r.event,src=index(ev.counter?.source),actual=ev.counters.filter(c=>c.amount>0||c.kind==='block'),defenders=[...new Set([...actual.map(c=>idx(c.unit)),...ev.guards.map(c=>idx(c.unit))])].filter(j=>j>=0)
  if(src<0&&!defenders.length)return null
  const targets=foes.map(()=>null);if(src>=0)targets[src]=idx(ev.counter?.unit)>=0?idx(ev.counter.unit):defenders[0]??0
  const c={t:st.clock,hit:false,targets,groups:src>=0?[[src]]:[],index:0,official234:r}
  if(src>=0&&foes[src].boss224){
   const b=st.boss224?.plan,move=bossMove(ev.counter?.kind),primary=idx(ev.counter?.unit)
   const hitTargets=move==='tail'?[...new Set([primary,...ev.counters.filter(v=>v.kind!=='poison').map(v=>idx(v.unit)),...ev.guards.map(g=>idx(g.unit))])].filter(i=>i>=0):[primary].filter(i=>i>=0)
   c.boss224={...b,id:move,name:ev.counter?.name238??b?.name??'유혹의 뱀',targets:hitTargets,phase:r.state.boss?.phase??1,official238:true,cut238:!!ev.counter?.cut238,tempted238:!!ev.counter?.tempted238,...bossMotion238(move)}
   foes[src].bossPlan224=c.boss224
  }
  return c
 }
 function counterContact(c){const ev=c.official234.event
  const absorbed244=new Map(),contacts244=new Set(),attacker244=ev.counter?foe(ev.counter.source):null
  function contact244(u,amount,absorbed){if(!attacker244||contacts244.has(u))return;contacts244.add(u);attacker244.counterHit194=st.clock;signal('enemyHit215',{attacker:attacker244,unit:u,amount,absorbed})}
  for(const g of ev.guards){const u=hero(g.unit);if(u&&g.absorbed){u.hit=st.clock;absorbed244.set(u,(absorbed244.get(u)||0)+g.absorbed);if(g.daniel248){signal('danielGuard248',{unit:u,absorbed:g.absorbed})}else if(g.noah246){signal('noahShieldHit246',{unit:u,absorbed:g.absorbed,remaining:g.remaining,hits:g.hits})}else{syncWard244(u,g.remaining,g.hits);signal('personalGuard',{unit:u,absorbed:g.absorbed,remaining:g.remaining,hits:g.hits})}}}
  for(const v of ev.counters){const u=hero(v.unit);if(!u)continue
   if(v.amount>0){damage(u,v.amount,v.kind==='poison'?'enemy-toxin218':'counter',v.kind==='poison');if(idx(v.unit)===1)samson.cue('hurt')}
   else signal('guard',{unit:u,absorbed:0,remaining:st.shield})
   // DOT's historical source tag (0) is not a fresh serpent attack. Only
   // the actual canonical contact can turn the rig or point a ward ripple.
   if(v.kind!=='poison'&&ev.counter?.source===v.source){contact244(u,v.amount,absorbed244.get(u)||0);const r=v.unit===ev.counter?.unit?ev.affinity252?.counter:ev.affinity252?.splash?.find(h=>h.id===v.unit);if(r?.elementPct)signal('affinityHit252',{unit:u,elementPct:r.elementPct})}
  }
  // Fully absorbed members of an area strike may not appear in the HP-loss
  // rows. Their genuine impact still needs its actual attacker direction.
  for(const [u,amount]of absorbed244)contact244(u,0,amount)
  const after=c.official234.state
  // Status changes and the corruption meter become visible at the enemy's
  // authored response contact, not before the preceding hero's swing.
  for(const v of after.units){const u=hero(v.id);if(u){u.toxin218=v.poison||0;u.tempted238=!!v.tempted;u.storyGauge234=v.gauge??0}}
  if(after.boss&&st.boss224){st.boss224.gauge=after.boss.gauge;st.boss224.maxGauge=after.boss.maxGauge}
  if(allies.length>5)syncNoah246(after.noah246);syncDrought247(after.elijah247);syncDaniel248(after.daniel248);syncSolomon249(after.solomon249);syncJonah254(after.jonah254)
  signal('counterHit')
 }
 return{apply,select,targetable,allowed,visualTarget238,commit,counter,counterContact,patient,get current(){return current},initial:authority.state,restart:()=>request('restart',{confirm:true})}
}
