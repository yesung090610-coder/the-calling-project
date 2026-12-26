import {createOfficialAdapter234,officialIndex234,prepareOfficialHomes235} from './authority234.js'
// Opt-in, volatile three-companion pilot; the deployed two-companion controller is frozen.
// Actor adapters draw genuine poses. Only this state machine can damage or end a turn.
import * as T from 'three'
import {ALLY_STANCE209,mosesYaw209} from './battleView207.js'
import {createSamsonPilot,SAMSON_DUR,SAMSON_CONTACT,SAMSON_DAMAGE} from './samsonPilot201.js'
import {createDavidPilot,DAVID_DUR,DAVID_CONTACT} from './david212.js'
import {createSpells,SEA_PLANT} from './spells190.js'
import {createHail,HAIL_TOTAL_DAMAGE} from './hail192.js'
import {createStaffSnake,SNAKE_BITE,SNAKE_END,SNAKE_DAMAGE,VENOM_DAMAGE,VENOM_TURNS} from './staffSnake191.js'
import {createVenomFx} from './venom193.js'
import {ENEMY_CONTACT194} from './enemyMotion194.js'
import {createEnemyToxin218} from './toxin218.js'
import {BOSS_SLOT224,planBoss224} from './encounterBoss224.js'

export const TEAM_SKILLS212=[['돌풍','홍해','우박','뱀'],['턱뼈 평타','마지막 힘','가사 성문'],['물맷돌','엘라의 한 발','골리앗의 검']]
// Three-person pilot only: two distinct single-target sling casts and one melee sword hit.
// The older main-game mark/consume kit and account progress are intentionally untouched.
export const DAVID_DAMAGE212=Object.freeze([14,24,30])
const times=[[1.48,2.6,2.38,SNAKE_END],SAMSON_DUR,DAVID_DUR],contacts=[[.93,1.22,1.69,SNAKE_BITE],SAMSON_CONTACT,DAVID_CONTACT]
const clamp=x=>Math.max(0,Math.min(1,x))
function mosesMotion(unit,model,fx,viewport,foes){
 const {spells,snake,hail}=fx,rig=unit.rig,mixer=new T.AnimationMixer(rig),clips=model.animations.map(c=>mixer.clipAction(c).play())
 for(const c of clips)c.enabled=false
 clips[2].enabled=true;mixer.update(0)
 const bounds=new T.Box3().setFromObject(rig,true)
 rig.scale.multiplyScalar(2.44/(bounds.max.y-bounds.min.y));rig.position.y-=new T.Box3().setFromObject(rig,true).min.y
 const baseY=rig.scale.y;clips[2].enabled=false;spells.attach(rig);snake.attach(rig)
 function finish(){for(const c of clips)c.enabled=false;clips[2].enabled=true;clips[2].time=0;mixer.update(0);clips[2].enabled=false;rig.rotation.y=ALLY_STANCE209;rig.scale.y=baseY}
 function frame(a,t,exact){
  const k=a.kind,q=clamp(t/a.dur),age=t-a.contact,clip=clips[k===3?0:k===1?1:2],plant=t<SEA_PLANT?1.08*t/SEA_PLANT:1.08
  const at=k===3?t:age<0?(k===1?plant:2.32*t/a.contact):(k===1?1.08:2.32)+(clip.getClip().duration-(k===1?1.08:2.32))*clamp(age/(a.dur-a.contact))
  rig.rotation.y=mosesYaw209(t,a.dur);clip.time=Math.min(at,clip.getClip().duration-.0001);clip.enabled=true;mixer.update(0)
  if(k===3)snake.frame(exact?a.contact:t,a.enemy)
  else if(k===2)hail.frame(exact?0:age,a.enemy,a.rowTargets)
  else spells.renderFrame(k,exact?a.contact:t,a.contact,foes,a.enemy,unit.root,viewport.height,viewport.fov)
  return Math.sin(Math.PI*q)*(k===1?-.055:k===2?.12:.035)
 }
 return {begin:finish,finish,frame,idle(clock){rig.rotation.y=ALLY_STANCE209;rig.scale.y=baseY*(1+.006*Math.sin(clock*2.7))},dispose(){mixer.stopAllAction();mixer.uncacheRoot(rig)}}
}
export function createTeamBattle212({scene,allies,foes,models,hill,compact=false,fx={},onEvent=()=>{},extra=null,support=null,noahPhase246=null,elijah247=null,daniel248=null,solomon249=null,jonah254=null,encounter=null,joshua220=null,authority234=null}){
 if(noahPhase246&&(!extra||!support||!authority234||!authority234.state.units.some(u=>u.id===11)))throw Error('Noah246 requires the actual authoritative roster')
 if(elijah247&&(!authority234?.state.units.some(u=>u.id===18)||!extra||!support))throw Error('Elijah requires canonical Story authority')
 if(daniel248&&(!authority234?.state.units.some(u=>u.id===14)||!extra||!support))throw Error('Daniel requires canonical Story authority')
 if(solomon249&&(!authority234?.state.units.some(u=>u.id===0)||!extra||!support))throw Error('Solomon requires canonical Story authority')
 if(jonah254&&(!authority234?.state.units.some(u=>u.id===24)||!extra||!support))throw Error('Jonah requires canonical Story authority')
 const optional=[extra,support,noahPhase246,elijah247,daniel248,solomon249,jonah254].filter(Boolean),nActors=3+optional.length,actionNames=TEAM_SKILLS212.concat(optional.map(c=>c.skills)),actionTimes=times.concat(optional.map(c=>c.durations)),hitTimes=contacts.concat(optional.map(c=>c.contacts))
 if(support&&!extra)throw Error('The five-person pilot requires both additional heroes')
 if(allies.length!==nActors||models.length!==nActors||foes.length!==(encounter?.count??2)||new Set(allies.map(a=>a.root)).size!==nActors||new Set(models.map(o=>o.scene)).size!==nActors)throw Error(nActors+' independent ally rigs required')
 if(authority234)prepareOfficialHomes235(authority234.state,allies,hill)
 const names=['모세','삼손','다윗',...optional.map(c=>c.name)],fresh=()=>allies.map(()=>false)
 allies.forEach((a,i)=>{a.name=names[i];a.rig=models[i].scene;a.root.add(a.rig);a.rig.rotation.y=ALLY_STANCE209;a.cooldown=actionNames[i].map(()=>0)
  a.rig.traverse(o=>{if(o.isMesh){o.castShadow=true;o.frustumCulled=false;if(!i&&!Array.isArray(o.material)){o.material.metalness=0;o.material.roughness=.85}}})})
 foes.forEach((f,i)=>{f.row=encounter?encounter.row(i):0;f.castHeight=((encounter?f.row:i)?1.16:.85)*(encounter?.modelScale??1);f.name=encounter?encounter.name(i):i?'엉겅퀴':'가시덤불'})
 const spells=fx?.spells??createSpells(scene,hill,{compact}),snake=fx?.snake??createStaffSnake(scene,hill,{compact}),hail=fx?.hail??createHail(scene,{compact,ground:hill}),venom=fx?.venom??createVenomFx(scene,foes,{compact}),skills={spells,snake,hail,venom}
 if(extra?.prepareScene)extra.prepareScene(scene)
 const viewport={height:720,fov:36},m=mosesMotion(allies[0],models[0],skills,viewport,foes)
 const samson=createSamsonPilot(scene,allies[1],models[1],hill,{allies,route237:!!authority234}),david=createDavidPilot(scene,allies[2],models[2],hill,{allies,route237:!!authority234})
 const fourth=extra?extra.create(scene,allies[3],models[3],hill,{allies,foes,route237:!!authority234}):null
 const fifth=support?support.create(scene,allies[4],models[4],hill,{allies,foes}):null
 const sixth=noahPhase246?noahPhase246.create(scene,allies[5],models[5],hill,{allies,foes,compact}):null
 const elijahIndex=5+(noahPhase246?1:0),elijah=elijah247?elijah247.create(scene,allies[elijahIndex],models[elijahIndex],hill,{allies,foes,compact}):null
 const danielIndex=elijahIndex+Number(!!elijah247),daniel=daniel248?daniel248.create(scene,allies[danielIndex],models[danielIndex],hill,{allies,foes,compact}):null
 const solomonIndex=danielIndex+Number(!!daniel248),solomon=solomon249?solomon249.create(scene,allies[solomonIndex],models[solomonIndex],hill,{allies,foes,compact}):null
 const jonahIndex=solomonIndex+Number(!!solomon249),jonah=jonah254?jonah254.create(scene,allies[jonahIndex],models[jonahIndex],hill,{allies,foes,compact}):null
 const who=[m,samson,david,...[fourth,fifth,sixth,elijah,daniel,solomon,jonah].filter(Boolean)],st={phase:'ready',active:0,target:0,round:1,wave:1,clock:0,acted:fresh(),action:null,counter:null,zoom:0,terminalAt:0}
 if(joshua220)Object.assign(st,{joshua220:true,sun220:null,bonus220:null})
 let closed=false
 const signal=(type,data={})=>onEvent({type,...data},st)
 const toxin=encounter?.toxin218?createEnemyToxin218(scene,allies,encounter.toxin218,{signal,compact}):null
 const official=authority234?createOfficialAdapter234({authority:authority234,st,allies,foes,hill,encounter,signal,damage,venom,samson}):null
 const nextLive=()=>allies.findIndex((a,i)=>a.hp&&!st.acted[i]),liveFoes=()=>foes.some(f=>f.hp)
 function clearCastFx(){spells.clear();snake.clear();hail.clear()}
 function clearCounters(){for(const f of foes){f.clearCounter();f.counter=0;f.counterHit194=undefined}}
 function clearAll(){if(joshua220)st.sun220=st.bonus220=null;clearCastFx();venom.clear();who.forEach(a=>a.finish());clearCounters();toxin?.clear();st.action=st.counter=null;st.zoom=0}
 const targetable=i=>official?official.targetable(i):encounter?encounter.targetable(foes,i):!!foes[i]?.hp
 function intent224(force=false){const b=st.boss224;if(!b||!foes[BOSS_SLOT224].hp)return null
  const was=b.plan,now=planBoss224(b,allies,was)
  if(!force&&was&&was.phase===now.phase&&was.turn===now.turn&&was.targets.length===now.targets.length&&was.targets.every((v,i)=>v===now.targets[i]))return was
  b.plan=foes[BOSS_SLOT224].bossPlan224=now;signal('bossIntent224',{plan:now});return now
 }
 function enterWave(){clearAll();if(extra)st.shield=0;if(support){st.ward=null;st.wardAim=null;}foes.forEach((f,i)=>{f.hp=f.max=encounter?encounter.health(st.wave,i):allies.length*(13+st.wave*6+5*i);if(encounter)f.encounterId=(st.wave-1)*foes.length+i+1;encounter?.configure?.(f,st.wave,i);f.venom=0;f.venomTurn=-1;f.hit=-1e6;f.root.scale.setScalar(encounter?.modelScale??1);f.root.visible=!f.inactive224});st.target=0;if(encounter?.boss224){st.boss224=st.wave===3?{phase:1,turn:0,plan:null}:null;if(st.boss224)st.target=BOSS_SLOT224}signal('wave');if(st.boss224)intent224(true)}
 function reset(){if(closed)return false;if(official){if(official.current)return official.restart();official.apply(official.initial,true);return true}Object.assign(st,{phase:'ready',active:0,target:0,round:1,wave:1,clock:0,acted:fresh(),terminalAt:0});allies.forEach(a=>{a.hp=a.max=100;a.hit=-1e6;a.cooldown.fill(0);a.root.rotation.z=0;a.root.scale.setScalar(1);a.root.visible=true});enterWave();signal('ready');return true}
 function end(won){clearAll();if(st.boss224){st.boss224.plan=null;const boss=foes.find(f=>f.boss224);if(boss)boss.bossPlan224=null;}if(extra)st.shield=0;if(support){st.ward=null;st.wardAim=null;}st.phase=won?'won':'lost';st.terminalAt=st.clock;samson.cue(won?'victory':'defeat');signal('end',{won})}
 function defaultPatient(){const live=allies.filter(v=>v.hp);return live.reduce((prev,cur)=>!prev||cur.hp/cur.max<prev.hp/prev.max?cur:prev,null)}
 function selectAlly(i){if(closed||st.bonus220||!support||st.phase!=='ready'||st.active!==4||!Number.isInteger(i)||!allies[i]?.hp)return false;st.wardAim=i;signal('allyTarget',{index:i});return true}
 function ready(id){st.active=id;if(support)st.wardAim=id===4?allies.indexOf(defaultPatient()):null;st.phase='ready';if(!targetable(st.target))st.target=foes.findIndex((f,i)=>targetable(i));signal('ready')}
 function nextRound(){st.counter=null;clearCounters();st.round++;if(joshua220){st.sun220=st.bonus220=null;const cds=allies[3].cooldown;for(let i=1;i<cds.length;i++)cds[i]=Math.max(0,cds[i]-1)}toxin?.tick(st.round,damage);if(st.boss224&&allies.some(v=>v.hp))intent224();st.acted=fresh();let next=nextLive();if(next<0)return end(false);ready(next)}
 function select(i){if(closed||(st.active===4&&allies.some((v,i)=>i!==4&&v.hp))||st.phase!=='ready'||!Number.isInteger(i)||!targetable(i))return false;if(official)return official.select(i);st.target=i;signal('target');return true}
 function cast(kind){const id=st.active,a=allies[id],requested=foes[st.target],enemy=official?.visualTarget238(kind,requested)??requested
  if(closed||st.phase!=='ready'||!a?.hp||(st.bonus220?st.bonus220.actor!==id||kind!==0||!allies[3].hp:st.acted[id])||!targetable(st.target)||!Number.isInteger(kind)||kind<0||kind>=a.cooldown.length||a.cooldown[kind]||official&&!official.allowed(kind))return false
  if(joshua220&&id===3&&kind===1&&!samson.sound.muted())samson.sound.unlock()
  clearCastFx();st.action={actor:id,enemy,kind,t:st.clock,dur:actionTimes[id][kind],contact:hitTimes[id][kind],hit:false,rowTargets:foes.filter(f=>f.hp&&f.row===enemy.row)};if(official)st.action.requested238=requested.storyId234;st.phase='cast';if(st.bonus220)st.action.bonus220=true
  if(id===4&&kind===0&&!allies.some((v,i)=>i!==4&&v.hp)){st.action.finalStand=true;who[id].beginFallback(enemy,foes)}
  else if(id===4){const living=allies.filter(v=>v.hp),patient=official?allies[officialIndex234(official.patient()?.id,official.current)]:living.reduce((prev,cur)=>cur.hp/cur.max<prev.hp/prev.max?cur:prev)
   const target=kind===1?(allies[st.wardAim]?.hp?allies[st.wardAim]:patient):patient;st.action.friendlyTargets=kind===2?living:[target];who[id].begin(kind,target,st.action.friendlyTargets)
  }else if(official&&id===3&&kind===2){
   // Match cinematic234.living231/bonus selection: the actual formation's
   // first living non-Joshua, not the fixed GLB controller array order.
   // Pass only the pre-existing visual recipient contract; the main authority
   // still decides the eventual bonus, after any later loss or wave change.
   const living=official.current.units.filter(u=>u.hp>0).sort((x,y)=>x.slot-y.slot),recipient=living.find(u=>u.id!==4)??living.find(u=>u.id===4)
   st.action.sunRecipient244=recipient?allies[officialIndex234(recipient.id,official.current)]:null
   who[id].begin(kind,enemy,foes,{recipient:st.action.sunRecipient244})
  }else if(jonah&&id===jonahIndex){who[id].begin(kind,enemy,foes);if(kind===1)st.action.friendlyTargets=allies.filter(v=>v.hp)}else if(solomon&&id===solomonIndex){who[id].begin(kind,enemy,foes);if(kind===1||kind===4)st.action.friendlyTargets=allies.filter(v=>v.hp);if(kind===3)st.action.friendlyTargets=allies.filter(v=>v.hp&&v!==a&&v.storyGauge234<2)}else if(daniel&&id===danielIndex){const patient=official?allies[officialIndex234(official.patient()?.id,official.current)]:defaultPatient();who[id].begin(kind,enemy,foes,{patient});if(kind===1)st.action.friendlyTargets=[patient];else if(kind===3)st.action.friendlyTargets=allies.filter(v=>v.hp)}else who[id].begin(kind,enemy,foes)
  signal('cast',{actor:id,kind});return true
 }
 function damage(target,n,source,poison=false){if(!target.hp||n<=0)return;target.hp=Math.max(0,target.hp-n);target.hit=st.clock
  if(!target.hp){target.venom=0;target.venomTurn=-1;toxin?.clearOne(target)}signal('damage',{unit:target,amount:n,source,poison});if(!official&&st.boss224?.phase===1&&target.boss224&&target.hp>0&&target.hp*2<=target.max){st.boss224.phase=target.bossPhase224=2;signal('bossPhase224',{phase:2});intent224(true)}}
 function hit(a){a.hit=true;const id=a.actor,k=a.kind,enemy=a.enemy
  if(official){if(joshua220&&id===3&&k===1)samson.sound.playLocal220('shout-stone',joshua220.cuePcm220);official.commit(a);return}
  if(id===4&&a.finalStand){damage(enemy,support.soloDamage,4);signal('hit',{action:a});return}
  if(id===4){support.hit({kind:k,targets:a.friendlyTargets,state:st,signal});signal('hit',{action:a});return}
  if(id===3){if(joshua220&&k===1)samson.sound.playLocal220('shout-stone',joshua220.cuePcm220);extra.hit({kind:k,enemy,foes,allies,state:st,damage:(unit,n)=>damage(unit,n,3),signal});signal('hit',{action:a});return}
  const targets=(id===2?[enemy]:id===1?(k===1?a.rowTargets:[enemy]):k===1?foes:k===2?a.rowTargets:[enemy]).filter(f=>f.hp)
  if(id===1)samson.cue(['jaw','pillar','gate'][k])
  for(const f of targets){
   let n
   if(id===2)n=DAVID_DAMAGE212[k]
   else if(id===1)n=SAMSON_DAMAGE[k]
   else {n=k===2?Math.floor(HAIL_TOTAL_DAMAGE/targets.length)+(f===enemy?HAIL_TOTAL_DAMAGE%targets.length:0):[14,20,0,SNAKE_DAMAGE][k];if(k===3)venom.emit(f,st.clock,1,snake.impactPoint())}
   damage(f,n,id)
   if(f.hp&&id===0&&k===3){f.venom=VENOM_TURNS;f.venomTurn=st.round}
  }signal('hit',{action:a})
 }
 function finishCast(a){
  clearCastFx();who[a.actor].finish();st.action=null;st.zoom=0;const cd=allies[a.actor].cooldown
  if(official){const r=a.official234,c=official.counter(r);if(c){clearCounters();st.phase='counter';st.counter=c;signal('counter');return}return finishOfficial234(r)}
  if(a.bonus220){st.bonus220=null;return afterRegular220(false)}
  if(joshua220&&a.actor===3){if(a.kind>0)cd[a.kind]=a.kind===1?2:4}
  else for(let j=1;j<cd.length;j++)cd[j]=j===a.kind?(j===2?2:1):Math.max(0,cd[j]-1)
  st.acted[a.actor]=true
  if(!liveFoes()){if(st.wave===3)return end(true);st.wave++;enterWave();if(nextLive()<0)return nextRound()}
  const next=nextLive();if(next>=0)return ready(next)
  return afterRegular220(true)
 }
 function finishOfficial234(r){st.counter=null;clearCounters();official.apply(r.state);if(r.state.status!=='ready')end(r.state.status==='won')}
 function afterRegular220(tickVenom){
  if(tickVenom)for(const f of foes){if(f.hp&&f.venom&&f.venomTurn<st.round){venom.emit(f,st.clock,2);f.venom--;f.venomTurn=st.round;damage(f,VENOM_DAMAGE,'poison',true)}
  }
  if(!liveFoes()){if(st.wave===3)return end(true);st.wave++;enterWave();return nextRound()}
  const living=allies.map((v,i)=>v.hp?i:-1).filter(i=>i>=0)
  if(!living.length)return end(false)
  const arm=st.sun220
  if(arm){st.sun220=null
   if(arm.wave===st.wave&&arm.round===st.round&&allies[3].hp>0){
    const actor=living.find(i=>i!==3)??3;st.bonus220={actor,wave:st.wave,round:st.round};ready(actor);signal('bonusReady220',{actor});return
   }
  }
  if(encounter){st.phase='counter';const groups=encounter.groups(foes);return counterGroup(groups,0)}
  st.phase='counter';st.counter={t:st.clock,hit:false,targets:foes.map((f,i)=>f.hp?living[(st.round-1+i)%living.length]:null)};signal('counter')
 }
 function counterGroup(groups,index){
  const eligible=encounter.alliedFront(allies),targets=foes.map(()=>null)
  if(!eligible.length)return end(false)
  groups[index].forEach((i,j)=>{if(foes[i].hp)targets[i]=eligible[(st.round-1+index+j)%eligible.length]})
  clearCounters();st.counter={t:st.clock,hit:false,targets,groups,index};if(st.boss224){const plan=intent224();if(!plan?.targets.length)return end(false);targets[BOSS_SLOT224]=plan.targets[0];st.counter.boss224=plan}signal('counter',{group:index})
 }
 function update(dt,height=720,fov=36){
  if(closed||!Number.isFinite(dt)||dt<0)return;viewport.height=height;viewport.fov=fov;st.clock+=dt
  if(st.sun220&&!allies[3].hp)st.sun220=null
  if(st.bonus220&&(!allies[st.bonus220.actor].hp||!allies[3].hp)){
   if(st.phase==='ready'){st.bonus220=null;afterRegular220(false)}
   else if(st.phase==='cast'&&st.action?.bonus220&&!st.action.hit)finishCast(st.action)
  }
  const clock=st.clock,a=st.action,c=st.counter,phase=st.phase
  for(let i=0;i<allies.length;i++){if(a?.actor===i||allies[i].storyAbsent234)continue;const actor=who[i],v=allies[i];if(i&&!v.hp)actor.terminal(false,clock-v.hit);else if(i&&phase==='won')actor.terminal(true,clock-st.terminalAt);else{actor.idle(clock);if(i)actor.react(clock-v.hit)}}
  if(phase==='cast'){
   if(joshua220&&a.actor===3&&a.kind===1&&!a.horn220&&clock-a.t>=.18){a.horn220=true;samson.sound.playLocal220('shofar',joshua220.cuePcm220)}
   const t=clock-a.t,exact=!a.hit&&t>=a.contact,q=clamp(t/a.dur)
   if(a.actor===0)st.zoom=m.frame(a,t,exact)
   else{who[a.actor].frame(exact?a.contact:t,exact);st.zoom=a.actor===1&&a.kind===1?samson.lastStrength.zoom(compact,q):a.actor===1&&a.kind===2?samson.gazaGate.zoom(compact,q):Math.sin(Math.PI*q)*.035}
   if(exact)hit(a);if(t>=a.dur)finishCast(a)
  }else if(phase==='counter'){const p=clamp((clock-c.t)/(c.boss224?.duration??.86));foes.forEach((f,i)=>f.counter=f.hp&&(!encounter||c.targets[i]!=null)?p:0)
   if(!c.hit&&p>=(c.boss224?.contact??ENEMY_CONTACT194)){c.hit=true;if(c.official234)official.counterContact(c);else{const incoming=allies.map(()=>0),infected=toxin?new Set():null
    foes.forEach((f,i)=>{if(f.hp&&c.targets[i]!=null){for(const target of (c.boss224?.targets??[c.targets[i]])){if(!allies[target]?.hp)continue;const base=c.boss224?.damage??(encounter?encounter.strike(st.wave,f):3+st.wave),personal=support&&st.ward?.unit===allies[target]?Math.min(base,st.ward.amount):0,raw=base-personal,absorbed=extra?Math.min(raw,st.shield):0
     if(personal){const ward=st.ward;ward.amount-=personal;ward.hits--;if(!ward.amount||!ward.hits)st.ward=null;allies[target].hit=clock;signal('personalGuard',{unit:allies[target],absorbed:personal,remaining:st.ward?.amount??0,hits:st.ward?.hits??0})}
     if(absorbed){st.shield-=absorbed;allies[target].hit=clock;signal('guard',{unit:allies[target],absorbed,remaining:st.shield})}
     incoming[target]+=raw-absorbed;if(infected&&(c.boss224?.toxin||f.roster218?.toxin)&&raw>absorbed)infected.add(target);f.counterHit194=clock;if(encounter)signal('enemyHit215',{attacker:f,unit:allies[target],amount:raw-absorbed,absorbed:personal+absorbed})}}})
    incoming.forEach((n,i)=>{if(n){damage(allies[i],n,'counter');if(i===1)samson.cue('hurt')}});if(infected)for(const i of infected)toxin.apply(allies[i],st.round);signal('counterHit')}}
   if(p>=1){if(c.official234)finishOfficial234(c.official234);else if(!allies.some(v=>v.hp))end(false);else if(encounter&&c.index+1<c.groups.length)counterGroup(c.groups,c.index+1);else{if(st.boss224)st.boss224.turn++;if(extra)st.shield=0;nextRound()}}
  }
  const age=clock-allies[0].hit;allies[0].root.rotation.z=!allies[0].hp?-.40*clamp(age/.6):age>=0&&age<.30?-.087*Math.cos(age*32)*(1-age/.30)**1.52:0
  for(const v of allies)v.root.visible=!v.storyAbsent234&&(!!v.hp||clock-v.hit<.76)
  foes.forEach((f,i)=>{if(f.inactive224){f.root.visible=false;return}const age=clock-f.hit,victim=allies[st.counter?.targets[i]]??allies.find(v=>v.hp)??allies[0];f.root.scale.setScalar((encounter?.modelScale??1)*(f.hp||f.boss224?1:Math.max(.001,1-age*2.8)));f.root.visible=!!f.hp||age<(f.boss224 ? .80 : .36);const visualAge=f.hp&&a?.actor===5&&a.kind===3?sixth?.procession?.visualHitAge(f,clock-a.t)??Infinity:Infinity;f.animate(clock,Math.min(age,visualAge),f.counter||0,victim.root,f.counterHit194===clock,!!f.hp)})
  venom.frame(clock,height,fov);toxin?.frame(clock);sixth?.syncSupport?.(st);daniel?.syncGuard?.(clock)
 }
 function dispose(){if(closed)return;clearAll();if(st.boss224){st.boss224=null;const boss=foes.find(f=>f.boss224);if(boss)boss.bossPlan224=null;}samson.sound.close();david.dispose();fourth?.dispose();fifth?.dispose();sixth?.dispose();elijah?.dispose();daniel?.dispose();solomon?.dispose();jonah?.dispose();m.dispose();toxin?.dispose();closed=true}
 reset();return {state:st,allies,foes,samson,david,...(fourth?{joshua:fourth}:{}),...(fifth?{aaron:fifth,selectAlly}:{}),...(sixth?{noah:sixth}:{}),...(elijah?{elijah}:{}),...(daniel?{daniel}:{}),...(solomon?{solomon}:{}),...(jonah?{jonah}:{}),skills,select,cast,update,reset,dispose,...(encounter?{targetable}:{})}
}
