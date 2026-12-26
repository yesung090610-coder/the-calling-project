import * as T from 'three'
import {createSamsonPilot} from './samsonPilot201.js'
import {createDavidPilot} from './david212.js'
import {JOSHUA_STAGE227} from './joshuaStage221.js'
import {createStoryFallbackFx229} from './storyFallbackFx229.js'
import {HERO_IDS229} from './storyProtocol229.js'
import {createAaronPilot} from './aaron214.js'
import {createSpells,SEA_PLANT} from './spells190.js'
import {createHail} from './hail192.js'
import {createPillarFault215} from './pillarFault215.js'
import {createVenomFx} from './venom193.js'
import {createImpactScene225} from './impactScene225.js'
import {createStaffSnake,SNAKE_BITE,SNAKE_END} from './staffSnake191.js'
import {ALLY_STANCE209,mosesYaw209} from './battleView207.js'
import {TEAM_ALLY_SLOTS215 as A,TEAM_FOE_SLOTS215 as F} from './teamView215.js'
import {combatFloor207 as floor} from './terrainB217.js'
import {createSerpentPack224} from './serpentMotion224.js'
export const STORY_MODELS229=['samsonRig202.glb','joshuaRig213.glb','mosesCast143.glb','davidRig212.glb','aaronRig214.glb']
export const BOSS_SLOTS229=Object.freeze([[3.14,-1.08],[2.55,.94],[2.11,4.48],[6.48,-1.22],[5.20,5.62],[5.66,2.50]])
const slots=[A[1],A[3],A[0],A[2],A[4]],V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),clamp=t=>Math.max(0,Math.min(1,t))
export function skillView229(actor,e){const logical=e.logical,k=e.skill
 if(logical==='duo')return 'duo'
 const cinematic={samsonJaw:'jaw',samsonPillars:'pillars',samsonGate:'gate',joshuaBlade:'blade',joshuaJericho:'jericho',joshuaSun:'sun',mosesWind:'wind',redSea:'sea',mosesHail:'hail',staffSnake:'snake',davidSling:'sling',davidEla:'ela',davidSword:'sword',aaronHeal:'heal',aaronWard:'ward',aaronBudding:'budding',aaronStaff:'staff'}
 if(Object.hasOwn(cinematic,logical))return cinematic[logical]
 if(actor===26)return k===0?'jaw':logical==='samsonGate'?'gate':logical==='samsonJawSweep'?'sweep':'sign'
 if(actor===4)return k===0?'blade':logical==='joshuaJordan'?'jordan':logical==='joshuaJericho'?'jericho':'sign'
 if(actor===13)return k===0?'wind':logical==='staffSnake'?'snake':logical==='redSea'?'sea':'plague'
 if(actor===5)return k===0?'sling':logical==='davidMarkedStone'||k===2?'ela':'mark'
 if(actor===28)return k===0?'staff':logical==='aaronSupport'?'support':'budding'
 return 'sign'
}
function makeMoses(root,model,scene,allies,compact){
 const rig=model.scene,mix=new T.AnimationMixer(rig),acts=model.animations.map(c=>mix.clipAction(c).play());if(acts.length<3)throw Error('모세 원본 동작이 없어요.')
 const activate=(i,t)=>{acts.forEach((a,j)=>a.enabled=i===j);acts[i].time=Math.min(Math.max(0,t),acts[i].getClip().duration-.001);mix.update(0)}
 activate(2,0);const box=new T.Box3().setFromObject(rig,true);rig.scale.multiplyScalar(2.44/(box.max.y-box.min.y));rig.position.y-=new T.Box3().setFromObject(rig,true).min.y;const sy=rig.scale.y
 const spells=createSpells(scene,floor,{compact}),snake=createStaffSnake(scene,floor,{compact}),hail=createHail(scene,{compact,ground:floor});spells.attach(rig);snake.attach(rig);snake.setGroundParty215?.(allies)
 let a=null;function finish(){a=null;snake.clear();spells.clear();hail.clear();activate(2,0);rig.scale.y=sy;rig.rotation.y=ALLY_STANCE209}
 finish();return{begin(kind,target,others){a={kind,target,others,contact:kind==='snake'?SNAKE_BITE:kind==='sea'?1.22:kind==='hail'?1.69:.93,dur:kind==='snake'?SNAKE_END:kind==='sea'?2.60:kind==='hail'?2.38:1.48};return a},frame(t,exact=false){if(!a)return;const {kind,target,others,contact,dur}=a,age=t-contact;rig.rotation.y=mosesYaw209(t,dur)
 const i=kind==='snake'?0:kind==='sea'?1:2,peak=i===1?1.08:2.32;activate(i,i===0?t:age<0?(i===1?Math.min(peak,t/SEA_PLANT*peak):peak*t/contact):peak+(acts[i].getClip().duration-peak)*clamp(age/(dur-contact)))
 if(kind==='snake')snake.frame(exact?contact:t,target);else if(kind==='hail')hail.frame(exact?0:age,target,others);else if(kind==='sea'||kind==='wind')spells.renderFrame(kind==='sea'?1:0,exact?contact:t,contact,others,target,root,700,36)
 },finish,idle(t){if(!a){rig.rotation.y=ALLY_STANCE209;rig.scale.y=sy*(1+.005*Math.sin(t*2.7))}},dispose(){snakestop();mix.stopAllAction();mix.uncacheRoot(rig)}}
 function snakestop(){snake.clear();spells.clear();hail.clear()}
}
const makeUnit=(scene,xy)=>{const [x,z]=xy,root=new T.Group();root.position.set(x,floor(x,z),z);scene.add(root);return{root,hp:1,max:1,castHeight:1,hit:-1e6}}
export function createStoryCast229(scene,models,pack,bossAsset=null,{compact=true,roster=HERO_IDS229}={}){
 const allies=slots.map(x=>makeUnit(scene,x)),foes=F.map((x,i)=>{const u=makeUnit(scene,x);u.root.userData.armySlot215=i;u.root.scale.setScalar(.82);return u});let boss=bossAsset?createSerpentPack224(bossAsset,{ground:floor}):null
 // These factories only pose meshes. No createTeamBattle, no HP arithmetic,
 // skill cost, turn or target inference. The presentation's only HP writer is apply().
 let byId=new Map(),snap=null,live=null,bossMounted=false,closed=false
 // Positions belong to formation slots, not heroes. Empty slots have no model
 // or controller and never become live targets.
 const reduced=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches,fx=createStoryFallbackFx229(scene,allies,{reduced})
 roster.forEach((id,i)=>{const u=allies[i];u.id=id;u.hp=id===null?0:1;u.root.visible=id!==null})
 // Ward dimensions are authored by hero, not formation index. Keep canonical
 // pilot identity order (including harmless holes) for these mesh factories.
 const pilotOrder=[13,26,5,4,28].map(id=>allies.find(x=>x.id===id)??{hp:0,root:new T.Group()})
 const who=Array(5).fill(null),aaronPresentation={compact,reduced,teamWard:false}
 let rowFault=null
 function create(id,i){
  const u=allies[i],m=models[HERO_IDS229.indexOf(id)]
  if(!m?.scene)throw Error('선택한 동료의 3D 원본이 없어요.')
  if(id===26){u.root.add(m.scene);const w=createSamsonPilot(scene,u,m,floor);w.sound.setMuted(true);rowFault=createPillarFault215(scene,floor);w.lastStrength.setRowFault215(rowFault);return w}
  if(id===4)return JOSHUA_STAGE227.create(scene,u,m,floor,{allies:pilotOrder,foes})
  if(id===13){u.root.add(m.scene);return makeMoses(u.root,m,scene,allies,compact)}
  if(id===5){u.root.userData.counterTorsoRadius215=.15;return createDavidPilot(scene,u,m,floor,{allies})}
  if(id===28)return createAaronPilot(scene,u,m,floor,{allies:pilotOrder,presentation228:aaronPresentation})
  throw Error('지원하지 않는 동료')
 }
 // Joshua's rim-light factory indexes materials already mounted on all rigs.
 // Create it last so reordered and sparse parties are lit on their real unit.
 for(const id of [13,26,5,28,4]){const i=roster.indexOf(id);if(i>=0)who[i]=create(id,i)}
 const gold=who[roster.indexOf(28)]?.presentation228?.gold,venom=createVenomFx(scene,foes,{compact})
 // Pure visual adapter for the already authored v225–v228 physical contacts,
 // camera shake and trails. It exposes no battle methods and no audio output:
 // the story's separate userCues227 player is the only audible source.
 const visualState={clock:0,action:null,sun220:false}
 const byHero=id=>who[roster.indexOf(id)]
 const visualGame={state:visualState,allies:pilotOrder,samson:byHero(26)?{...byHero(26),sound:{muted:()=>true}}:null,david:byHero(5),joshua:byHero(4),aaron:byHero(28)}
 const impact=createImpactScene225(scene,{hill:floor,compact,reduced,getGame:()=>visualGame})
 const visualKinds={wind:[0,0],sea:[0,1],hail:[0,2],snake:[0,3],jaw:[1,0],pillars:[1,1],gate:[1,2],sling:[2,0],ela:[2,1],sword:[2,2],blade:[3,0],jericho:[3,1],sun:[3,2],heal:[4,0],ward:[4,1],budding:[4,2],staff:[4,0]}
 const wardRuntime={clock:0,wave:-1,phase:'ready',ward:null}
 function setWard(slot,amount,hits,announce=false){
  const unit=allies[slot]
  if(!unit?.hp||!(amount>0&&hits>0)){wardRuntime.ward=null;return}
  if(wardRuntime.ward?.unit===unit&&!announce)Object.assign(wardRuntime.ward,{amount,hits})
  else wardRuntime.ward={unit,amount,hits}
  if(announce)gold?.event({type:'protection',unit},wardRuntime)
 }
 function updateWard(){wardRuntime.clock=t;gold?.update(wardRuntime)}
 const aim=V(),rootP=V();let t=0
 function clear(){fx.clear();impact.clear();visualState.action=null;if(live){who[live.slot].finish?.();live=null}for(const u of foes){u.hit=-1e6;u.counter=0}}
 function apply(s){if(closed)return;clear();const boundary=snap?.stage!==s.stage||snap?.wave!==s.wave||s.turn<(snap?.turn??0)
  if(boundary){gold?.clear();venom.clear();wardRuntime.ward=null}
  snap=s;wardRuntime.wave=s.wave;wardRuntime.phase=s.status==='win'?'won':s.status==='defeat'?'lost':'ready'
  const final=s.stage===10&&s.wave===3,xy=final?BOSS_SLOTS229:F;byId=new Map()
  for(const k of s.allies){const u=allies[k.slot];u.hp=k.hp;u.max=k.maxHp;u.id=k.id;u.name=k.name;u.root.visible=k.hp>0;who[k.slot]?.finish?.();if(!k.hp)who[k.slot]?.terminal?.(false,.8)}
  const ward=s.allies.find(x=>x.hp>0&&x.ward>0&&x.wardHits>0);setWard(ward?.slot,ward?.ward,ward?.wardHits);updateWard()
  for(const k of s.enemies){const u=foes[k.slot],[x,z]=xy[k.slot];u.root.position.set(x,floor(x,z),z);u.id=k.id;u.hp=k.hp;u.max=k.maxHp;u.name=k.name;u.row=k.row==='front'?0:1;u.boss224=k.kind==='boss';u.root.visible=k.hp>0;u.venom=k.status?.bite??k.status?.poison??k.status?.venom??0;u.castHeight=(k.kind==='boss'?1.24:k.row==='front'?.89:1.12)
   if(u.kind!==k.kind){u.skin?.dispose();u.skin=null
    if(u.kind==='boss'&&boss){boss.clear();boss.group.removeFromParent();bossMounted=false}
    if(k.kind==='boss'){if(!boss)throw Error('보스 실모델을 불러오지 못했어요.');boss.mount(u,allies);bossMounted=true;u.skin=null;u.plantImpact223=(out,variant)=>boss.impact(out,variant);u.serpentImpact224=(out,variant)=>boss.impact(out,variant);u.getPlantRig223=()=>null}
    else{delete u.serpentImpact224;u.skin=pack.create(k.kind);u.root.add(u.skin.group);u.plantImpact223=out=>u.skin.impact(out);u.getPlantRig223=()=>u.skin}
   }u.kind=k.kind;u.root.userData.plantRole223=k.kind;if(u.boss224)boss.setPhase(s.boss?.phase??1);byId.set(k.id,u)
  }
  scene.updateMatrixWorld(true);for(const w of who)w?.idle?.(t);poseFoes(0)
 }
 function poseFoes(dt,ev=null,p=0,age=0){for(const u of foes){if(!u.root.visible)continue;const death=ev?.hits?.find(h=>h.target===u.id&&h.drop&&(!h.periodic?live?.handled:live?.ticked)),ko=!!death,deathAt=death?.periodic?live.dur+.22:live?.contact,fallen=ko?clamp((age-deathAt)/.53):0,flinch=clamp(1-(t-u.hit)/.23),counter=ev?.counter?.source===u.id&&p>0?p:0
  if(u.boss224){const a=allies[ev?.counter?.slot];const kind=String(ev?.counter?.kind??'');const id=/독|venom|dart|poison/i.test(kind)?'venom':/tail|coil|휩|꼬리|sweep/i.test(kind)?'tail':kind==='fruit'?'fruit':'bite';boss.pose(t,ko?age-deathAt:t-u.hit,counter,a?.root,false,!ko&&u.hp>0,counter?{id,contact:.61,duration:1}:null,a?[a.root]:[])}
  else{const a=allies[ev?.counter?.slot]?.hp?allies[ev.counter.slot]:allies.find(u=>u.hp>0)??allies[0],dx=a.root.position.x-u.root.position.x,dz=a.root.position.z-u.root.position.z;u.skin.pose(Math.atan2(dx,dz),t*2.4+u.id,Math.sin(Math.PI*Math.min(1,counter/.5))*.6,counter?Math.sin(Math.PI*clamp((counter-.25)/.72)):0,flinch,0,fallen)}
 }}
 function start(e,after=null){clear();const u=allies[e.actor];if(!u)throw Error('알 수 없는 동작 주체')
  const mapped=e.logical!=='duo'&&Array.isArray(e.enemyTargets),actualTargets=mapped?e.enemyTargets:(e.hits||[]).filter(h=>!h.periodic).map(h=>h.target)
  const enemies=[...new Set(actualTargets)].map(x=>byId.get(x)).filter(x=>x?.hp>0),target=byId.get(e.target)??enemies[0]??foes.find(f=>f.hp)
  const dest=mapped?enemies:enemies.length?enemies:target?[target]:[]
  const slots=Array.isArray(e.friendlyTargets)?e.friendlyTargets:(e.heals||[]).map(x=>x.slot)
  const friends=[...new Set(slots)].map(x=>allies[x]).filter(x=>x?.hp>0),selected=allies[e.allyTarget],w=who[e.actor],v=skillView229(u.id,e);let action=null
  if(['jaw','sweep','gate','pillars'].includes(v))action=w.begin(v==='gate'?2:v==='pillars'?1:0,target,v==='pillars'?dest:foes)
  else if(v==='blade'||v==='jericho'||v==='sun')action=w.begin(v==='blade'?0:v==='jericho'?1:2,target,v==='jericho'?dest:foes,v==='sun'?{recipient:Number.isInteger(after?.bonus)?allies[after.bonus]:null}:{})
  else if(['wind','snake','sea','plague','hail'].includes(v))action=w.begin(v,target,dest)
  else if(['sling','mark','ela','sword'].includes(v))action=w.begin(v==='sword'?2:v==='ela'?1:0,target,foes)
  else if(v==='staff'&&w.beginFallback)action=w.beginFallback(target,foes)
  else if(v==='support'||v==='ward'){aaronPresentation.teamWard=v==='support';action=w.begin(1,v==='support'?u:selected??u,v==='support'?allies.filter(a=>a.hp>0):[selected??u])}
  else if(v==='heal'){aaronPresentation.teamWard=false;action=w.begin(0,selected??friends[0]??u,[selected??friends[0]??u])}
  else if(v==='budding'){aaronPresentation.teamWard=false;action=w.begin(2,friends[0]??u,friends.length?friends:allies.filter(x=>x.hp))}
  live={slot:e.actor,event:e,v,action,contact:action?.contact??.65,dur:action?.dur??1.32,target,dest,friends,after,handled:false,at:t}
  if(action&&Array.isArray(e.enemyTargets)&&visualKinds[v]){const [actor,kind]=visualKinds[v];visualState.clock=t;visualState.action={actor,kind,t,dur:live.dur,contact:live.contact,enemy:target,friendlyTargets:friends,finalStand:v==='staff'};impact.event({type:'cast'})}
  return live
 }
 function sample(delta,age){if(closed||!snap)return;t+=Math.min(.10,Math.max(0,delta));const a=live;let counter=0
  wardRuntime.clock=t
  if(a){if(age==null)age=0
   const time=Math.min(a.dur,age);visualState.clock=a.at+age;const crossing=!a.handled&&age>=a.contact;if(a.action&&!crossing)who[a.slot].frame(time,false)
   if(crossing){a.handled=true;if(a.action)who[a.slot].frame(a.contact,true);for(const h of a.event.hits||[]){if(h.periodic)continue;const u=byId.get(h.target);if(u)u.hit=t}
    if(visualState.action){
     visualState.clock=a.at+a.contact
     for(const unit of a.dest)impact.event({type:'damage',unit,source:visualState.action.actor})
     for(const unit of a.friends)impact.event({type:'heal',unit})
     impact.event({type:'hit'});visualState.clock=a.at+age
    }
    if(a.v==='snake'&&a.target)venom.emit(a.target,t,1,a.target.plantImpact223(V()))
    if(a.v==='ward'){const slot=a.event.allyTarget,after=a.after?.allies[slot],guard=a.event.wardGuards?.find(g=>g.slot===slot);setWard(slot,guard?guard.remaining+guard.absorbed:after?.ward,guard?guard.hits+1:after?.wardHits,true)}
    if(a.action&&time>a.contact)who[a.slot].frame(time,false)
   }
   if(age>=a.dur){counter=clamp((age-a.dur)/.66);if(!a.returned){who[a.slot].finish?.();a.returned=true;visualState.action=null}}
   if(!a.ticked&&age>=a.dur+.22){a.ticked=true;for(const h of a.event.hits||[]){if(!h.periodic)continue;const u=byId.get(h.target);if(u){u.hit=t;if(/bite|poison|venom|독/i.test(String(h.periodic)))venom.emit(u,t,2,u.plantImpact223(V()))}}}
   if(!a.guarded&&age>=a.dur+.37){a.guarded=true;for(const g of a.event.wardGuards||[]){const unit=allies[g.slot];if(!unit?.hp||!g.absorbed)continue;setWard(g.slot,g.remaining,g.hits);gold?.event({type:'personalGuard',unit,absorbed:g.absorbed},wardRuntime);const attacker=byId.get(a.event.counter?.source);if(attacker)gold?.event({type:'enemyHit215',unit,attacker},wardRuntime)}}
  }
  for(let i=0;i<who.length;i++){if(!allies[i].hp)continue;if(!a&&snap?.status==='win'&&who[i].terminal)who[i].terminal(true,.85);else if(!a||i!==a.slot||a.returned||!a.action)who[i].idle?.(t+i*.14);if(a&&counter>.55&&counter<1&&a.event.counters?.some(c=>c.slot===i&&c.damage>0))who[i].react?.((counter-.55)*.66)}
  updateWard();venom.frame(t,700,36);poseFoes(delta,a?.event,counter,age??0);fx.frame(a,age,byId);return t}
 function renderImpact(camera){impact.cameraKick(camera,visualState.clock);impact.frame(visualState.clock,camera)}
 function anchor(side,id,out=V()){const u=side==='ally'?allies[id]:byId.get(id);if(!u)return null;if(side==='enemy'){return u.plantImpact223(out)}u.root.getWorldPosition(out);return out.add(V(0,1.40,0))}
 function dispose(){if(closed)return;clear();closed=true;who.forEach(w=>{w?.sound?.close();w?.dispose?.()});boss?.dispose();rowFault?.dispose();impact.dispose();venom.clear();fx.dispose();pack.dispose()}
 return{apply,start,sample,clear,anchor,dispose,renderImpact,impact,get ward(){return wardRuntime.ward},allies,foes,who,byId:()=>byId,get boss(){return boss},setBoss(asset){if(!boss)boss=createSerpentPack224(asset,{ground:floor})},bossMounted:()=>bossMounted,active:()=>live}
}
