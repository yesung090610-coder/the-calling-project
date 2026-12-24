import * as T from 'three'
import {createSamsonPilot} from './samsonPilot201.js'
import {createDavidPilot} from './david212.js'
import {JOSHUA_STAGE227} from './joshuaStage221.js'
import {createStoryFallbackFx229} from './storyFallbackFx229.js'
import {HERO_IDS229} from './storyProtocol229.js'
import {createAaronPilot} from './aaron214.js'
import {createSpells} from './spells190.js'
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
 const spells=createSpells(scene,floor,{compact}),snake=createStaffSnake(scene,floor,{compact});spells.attach(rig);snake.attach(rig);snake.setGroundParty215?.(allies)
 let a=null;function finish(){a=null;snake.clear();spells.clear();activate(2,0);rig.scale.y=sy;rig.rotation.y=ALLY_STANCE209}
 finish();return{begin(kind,target,others){a={kind,target,others,contact:kind==='snake'?SNAKE_BITE:kind==='sea'?1.22:.93,dur:kind==='snake'?SNAKE_END:kind==='sea'?2.60:1.48};return a},frame(t,exact=false){if(!a)return;const {kind,target,others,contact,dur}=a,age=t-contact;rig.rotation.y=mosesYaw209(t,dur)
 const i=kind==='snake'?0:kind==='sea'?1:2,peak=i===1?1.08:2.32;activate(i,i===0?t:age<0?(i===1?Math.min(peak,t/.59*peak):peak*t/contact):peak+(acts[i].getClip().duration-peak)*clamp(age/(dur-contact)))
 if(kind==='snake')snake.frame(exact?contact:t,target);else if(kind==='sea'||kind==='wind')spells.renderFrame(kind==='sea'?1:0,exact?contact:t,contact,others,target,root,700,36)
 },finish,idle(t){if(!a){rig.rotation.y=ALLY_STANCE209;rig.scale.y=sy*(1+.005*Math.sin(t*2.7))}},dispose(){snakestop();mix.stopAllAction();mix.uncacheRoot(rig)}}
 function snakestop(){snake.clear();spells.clear()}
}
const makeUnit=(scene,xy)=>{const [x,z]=xy,root=new T.Group();root.position.set(x,floor(x,z),z);scene.add(root);return{root,hp:1,max:1,castHeight:1,hit:-1e6}}
export function createStoryCast229(scene,models,pack,bossAsset=null,{compact=true,roster=HERO_IDS229}={}){
 const allies=slots.map(x=>makeUnit(scene,x)),foes=F.map((x,i)=>{const u=makeUnit(scene,x);u.root.userData.armySlot215=i;u.root.scale.setScalar(.82);return u});let boss=bossAsset?createSerpentPack224(bossAsset,{ground:floor}):null
 // These factories only pose meshes. No createTeamBattle, no HP arithmetic,
 // skill cost, turn or target inference. The presentation's only HP writer is apply().
 let byId=new Map(),snap=null,live=null,bossMounted=false,closed=false
 // Positions belong to formation slots, not heroes. Empty slots have no model
 // or controller and never become live targets.
 const reduced=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches,fx=createStoryFallbackFx229(scene,allies,{reduced});const who=roster.map((id,i)=>{
  const u=allies[i];u.id=id;u.hp=id===null?0:1;u.root.visible=id!==null
  if(id===null)return null
  const m=models[HERO_IDS229.indexOf(id)];if(!m?.scene)throw Error('선택한 동료의 3D 원본이 없어요.')
  if(id===26){u.root.add(m.scene);const w=createSamsonPilot(scene,u,m,floor);w.sound.setMuted(true);return w}
  if(id===4)return JOSHUA_STAGE227.create(scene,u,m,floor,{allies,foes})
  if(id===13){u.root.add(m.scene);return makeMoses(u.root,m,scene,allies,compact)}
  if(id===5)return createDavidPilot(scene,u,m,floor,{allies})
  if(id===28)return createAaronPilot(scene,u,m,floor,{allies,presentation228:{compact,reduced,teamWard:true}})
  throw Error('지원하지 않는 동료')
 })
 const aim=V(),rootP=V();let t=0
 function clear(){fx.clear();if(live){who[live.slot].finish?.();live=null}for(const u of foes){u.hit=-1e6;u.counter=0}}
 function apply(s){if(closed)return;clear();snap=s;const final=s.stage===10&&s.wave===3,xy=final?BOSS_SLOTS229:F;byId=new Map()
  for(const k of s.allies){const u=allies[k.slot];u.hp=k.hp;u.max=k.maxHp;u.id=k.id;u.name=k.name;u.root.visible=k.hp>0;who[k.slot]?.finish?.();if(!k.hp)who[k.slot]?.terminal?.(false,.8)}
  for(const k of s.enemies){const u=foes[k.slot],[x,z]=xy[k.slot];u.root.position.set(x,floor(x,z),z);u.id=k.id;u.hp=k.hp;u.max=k.maxHp;u.name=k.name;u.row=k.row==='front'?0:1;u.boss224=k.kind==='boss';u.root.visible=k.hp>0;u.castHeight=(k.kind==='boss'?1.24:k.row==='front'?.89:1.12)
   if(u.kind!==k.kind){u.skin?.dispose();u.skin=null
    if(u.kind==='boss'&&boss){boss.clear();boss.group.removeFromParent();bossMounted=false}
    if(k.kind==='boss'){if(!boss)throw Error('보스 실모델을 불러오지 못했어요.');boss.mount(u,allies);bossMounted=true;u.skin=null;u.plantImpact223=(out,variant)=>boss.impact(out,variant);u.getPlantRig223=()=>null}
    else{u.skin=pack.create(k.kind);u.root.add(u.skin.group);u.plantImpact223=out=>u.skin.impact(out);u.getPlantRig223=()=>u.skin}
   }u.kind=k.kind;u.root.userData.plantRole223=k.kind;if(u.boss224)boss.setPhase(s.boss?.phase??1);byId.set(k.id,u)
  }
  scene.updateMatrixWorld(true);for(const w of who)w?.idle?.(t);poseFoes(0)
 }
 function poseFoes(dt,ev=null,p=0,age=0){for(const u of foes){if(!u.root.visible)continue;const ko=!!live?.handled&&ev?.hits?.some(h=>h.target===u.id&&h.drop),fallen=ko?clamp((age-live.contact)/.53):0,flinch=clamp(1-(t-u.hit)/.23),counter=ev?.counter?.source===u.id&&p>0?p:0
  if(u.boss224){const a=allies[ev?.counter?.slot];const kind=String(ev?.counter?.kind??'');const id=/독|venom|dart|poison/i.test(kind)?'venom':/tail|coil|휩|꼬리|sweep/i.test(kind)?'tail':kind==='fruit'?'fruit':'bite';boss.pose(t,ko?age-live.contact:t-u.hit,counter,a?.root,false,!ko&&u.hp>0,counter?{id,contact:.61,duration:1}:null,a?[a.root]:[])}
  else{const a=allies[ev?.counter?.slot]?.hp?allies[ev.counter.slot]:allies.find(u=>u.hp>0)??allies[0],dx=a.root.position.x-u.root.position.x,dz=a.root.position.z-u.root.position.z;u.skin.pose(Math.atan2(dx,dz),t*2.4+u.id,Math.sin(Math.PI*Math.min(1,counter/.5))*.6,counter?Math.sin(Math.PI*clamp((counter-.25)/.72)):0,flinch,0,fallen)}
 }}
 function start(e){clear();const u=allies[e.actor];if(!u)throw Error('알 수 없는 동작 주체')
  const target=byId.get(e.target)??byId.get(e.hits?.[0]?.target)??foes.find(f=>f.hp),enemies=(e.hits||[]).map(x=>byId.get(x.target)).filter(Boolean),dest=enemies.length?enemies:target?[target]:[],friends=(e.heals||[]).map(x=>allies[x.slot]).filter(Boolean),w=who[e.actor],v=skillView229(u.id,e);let action=null
  if(['jaw','sweep','gate'].includes(v))action=w.begin(v==='gate'?2:0,target,foes)
  else if(v==='blade'||v==='jericho')action=w.begin(v==='blade'?0:1,target,dest)
  else if(['wind','snake','sea','plague'].includes(v))action=w.begin(v,target,dest)
  else if(['sling','mark','ela'].includes(v))action=w.begin(v==='ela'?1:0,target,foes)
  else if(v==='staff'&&w.beginFallback)action=w.beginFallback(target,foes)
  else if(v==='support')action=w.begin(1,u,allies.filter(a=>a.hp>0))
  else if(v==='budding')action=w.begin(2,friends[0]??u,friends.length?friends:allies.filter(x=>x.hp))
  // Canonical Aaron BASIC can harm an enemy; pilot BASIC heals, so don't
  // substitute it. Duos/Exodus and team ward use a neutral signal + event anchors.
  live={slot:e.actor,event:e,v,action,contact:action?.contact??.65,dur:action?.dur??1.32,target,dest,friends,handled:false};return live
 }
 function sample(delta,age){if(closed)return;t+=Math.min(.10,Math.max(0,delta));const a=live;let counter=0
  if(a){if(age==null)age=0
   const time=Math.min(a.dur,age);if(a.action)who[a.slot].frame(time,false)
   if(!a.handled&&age>=a.contact){a.handled=true;if(a.action)who[a.slot].frame(a.contact,true);for(const h of a.event.hits||[]){const u=byId.get(h.target);if(u)u.hit=t} }
   if(age>=a.dur){counter=clamp((age-a.dur)/.66);if(!a.returned){who[a.slot].finish?.();a.returned=true}}
  }
  for(let i=0;i<who.length;i++){if(!allies[i].hp)continue;if(!a&&snap?.status==='win'&&who[i].terminal)who[i].terminal(true,.85);else if(!a||i!==a.slot||a.returned||!a.action)who[i].idle?.(t+i*.14);if(a&&counter>.55&&counter<1&&a.event.counters?.some(c=>c.slot===i&&c.damage>0))who[i].react?.((counter-.55)*.66)}
  poseFoes(delta,a?.event,counter,age??0);fx.frame(a,age,byId);return t}
 function anchor(side,id,out=V()){const u=side==='ally'?allies[id]:byId.get(id);if(!u)return null;if(side==='enemy'){return u.plantImpact223(out)}u.root.getWorldPosition(out);return out.add(V(0,1.40,0))}
 function dispose(){if(closed)return;clear();closed=true;who.forEach(w=>{w?.sound?.close();w?.dispose?.()});boss?.dispose();fx.dispose();pack.dispose()}
 return{apply,start,sample,clear,anchor,dispose,allies,foes,who,byId:()=>byId,get boss(){return boss},setBoss(asset){if(!boss)boss=createSerpentPack224(asset,{ground:floor})},bossMounted:()=>bossMounted,active:()=>live}
}
