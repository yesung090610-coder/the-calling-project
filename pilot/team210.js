// An independent, opt-in two-person pilot. No persistence, progression, or solo-mode state.
import * as T from 'three'
import {createSamsonPilot,SAMSON_DUR,SAMSON_CONTACT,SAMSON_DAMAGE} from './samsonPilot201.js'
import {ALLY_STANCE209,mosesYaw209} from './battleView207.js'
import {createSpells,SEA_PLANT} from './spells190.js'
import {createHail,HAIL_TOTAL_DAMAGE} from './hail192.js'
import {createStaffSnake,SNAKE_BITE,SNAKE_END,SNAKE_DAMAGE,VENOM_DAMAGE,VENOM_TURNS} from './staffSnake191.js'
import {createVenomFx} from './venom193.js'
import {ENEMY_CONTACT194} from './enemyMotion194.js'
const MD=[1.48,2.6,2.38,SNAKE_END],MC=[.93,1.22,1.69,SNAKE_BITE], clamp=(t,a=0,b=1)=>Math.max(a,Math.min(t,b))
export const TEAM_SKILLS210=[['돌풍','홍해','우박','뱀'],['턱뼈 평타','마지막 힘','가사 성문']]
export function createTeamBattle210({scene,allies,foes,models,hill,compact=false,fx=null,onEvent=()=>{}}){
 const [m,s]=allies
 if(allies.length!==2||foes.length!==2||models.length!==2||m.root===s.root||models[0].scene===models[1].scene)throw Error('Expected two independent ally rigs and two enemies')
 allies.forEach((a,i)=>{a.name=i?'삼손':'모세';a.rig=models[i].scene;a.root.add(a.rig);a.rig.rotation.y=ALLY_STANCE209
  a.rig.traverse(o=>{if(o.isMesh){o.castShadow=true;o.frustumCulled=false;if(!i&&!Array.isArray(o.material)){o.material.metalness=0;o.material.roughness=.85}}})
  a.cooldown=Array(TEAM_SKILLS210[i].length).fill(0)})
 foes.forEach((f,i)=>{f.castHeight=i?1.16:.85;f.name=i?'엉겅퀴':'가시덤불';f.row=0})
 const mixer=new T.AnimationMixer(m.rig),clips=models[0].animations.map(c=>mixer.clipAction(c).play())
 for(const c of clips)c.enabled=false
 clips[2].enabled=true;mixer.update(0);const bounds=new T.Box3().setFromObject(m.rig,true)
 m.rig.scale.multiplyScalar(2.44/(bounds.max.y-bounds.min.y));m.rig.position.y-=new T.Box3().setFromObject(m.rig,true).min.y
 const baseY=m.rig.scale.y;clips[2].enabled=false
 const samson=createSamsonPilot(scene,s,models[1],hill)
 const spells=fx?.spells??createSpells(scene,hill,{compact}),snake=fx?.snake??createStaffSnake(scene,hill,{compact}),hail=fx?.hail??createHail(scene,{compact}),venom=fx?.venom??createVenomFx(scene,foes,{compact})
 spells.attach(m.rig);snake.attach(m.rig)
 const state={phase:'ready',active:0,target:0,round:1,wave:1,clock:0,acted:[false,false],action:null,counter:null,zoom:0,terminalAt:0}
 let closed=false
 const signal=(type,data={})=>onEvent({type,...data},state)
 function clearFx(){spells.clear();snake.clear();hail.clear()}
 function clearEnemyMotion(){for(const f of foes){f.clearCounter();f.counter=0;f.counterHit194=undefined}}
 function neutralMoses(){for(const c of clips)c.enabled=false;clips[2].enabled=true;clips[2].time=0;mixer.update(0);clips[2].enabled=false;m.rig.rotation.y=ALLY_STANCE209;m.rig.scale.y=baseY}
 function clearTransient(){clearFx();venom.clear();samson.finish();neutralMoses();clearEnemyMotion();state.action=state.counter=null;state.zoom=0}
 function enterWave(){clearTransient();foes.forEach((f,i)=>{f.hp=f.max=2*(13+state.wave*6+5*i);f.venom=0;f.venomTurn=-1;f.hit=-1e6;f.root.scale.setScalar(1);f.root.visible=true});state.target=0;signal('wave')}
 function reset(){if(closed)return false;Object.assign(state,{phase:'ready',active:0,target:0,round:1,wave:1,clock:0,acted:[false,false],terminalAt:0});allies.forEach(a=>{a.hp=a.max=100;a.hit=-1e6;a.cooldown.fill(0);a.root.rotation.z=0;a.root.scale.setScalar(1);a.root.visible=true});enterWave();signal('ready');return true}
 function end(won){clearTransient();state.phase=won?'won':'lost';state.terminalAt=state.clock;samson.cue(won?'victory':'defeat');signal('end',{won})}
 function liveTarget(){if(!foes[state.target]?.hp)state.target=foes.findIndex(f=>f.hp>0)}
 function ready(id){state.active=id;state.phase='ready';liveTarget();signal('ready')}
 function select(i){if(closed||state.phase!=='ready'||!Number.isInteger(i)||!foes[i]?.hp)return false;state.target=i;signal('target');return true}
 function cast(kind){const id=state.active,a=allies[id],f=foes[state.target]
  if(closed||state.phase!=='ready'||!a?.hp||state.acted[id]||!f?.hp||!Number.isInteger(kind)||kind<0||kind>=a.cooldown.length||a.cooldown[kind])return false
  clearFx();const dur=(id?SAMSON_DUR:MD)[kind],contact=(id?SAMSON_CONTACT:MC)[kind]
  state.phase='cast';state.action={actor:id,enemy:f,kind,t:state.clock,dur,contact,hit:false,rowTargets:foes.filter(o=>o.hp&&o.row===f.row)}
  if(id){samson.begin(kind,f,foes)}else {neutralMoses();m.rig.scale.y=baseY}
  signal('cast',{actor:id,kind});return true
 }
 function damage(v,n,source,poison=false){if(!v.hp||n<=0)return;v.hp=Math.max(0,v.hp-n);v.hit=state.clock;if(!v.hp){v.venom=0;v.venomTurn=-1}
  signal('damage',{unit:v,amount:n,source,poison})}
 function hit(a){a.hit=true;const id=a.actor,k=a.kind,f=a.enemy,targets=id?(k===1?a.rowTargets:[f]):k===1?foes:k===2?a.rowTargets:[f]
  const live=targets.filter(x=>x.hp),n=live.length;if(!n)return
  if(id)samson.cue(['jaw','pillar','gate'][k])
  for(const target of live){
   if(!id&&k===3)venom.emit(target,state.clock,1,snake.impactPoint())
   const amount=id?SAMSON_DAMAGE[k]:k===2?Math.floor(HAIL_TOTAL_DAMAGE/n)+(target===f?HAIL_TOTAL_DAMAGE%n:0):[14,20,0,SNAKE_DAMAGE][k]
   damage(target,amount,id);if(!id&&k===3&&target.hp){target.venom=VENOM_TURNS;target.venomTurn=state.round}
  }
  signal('hit',{action:a})
 }
 function startCounters(){
  const living=allies.map((a,i)=>a.hp?i:-1).filter(i=>i>=0);if(!living.length)return end(false)
  state.phase='counter';state.counter={t:state.clock,hit:false,targets:foes.map((f,i)=>f.hp?living[(state.round-1+i)%living.length]:null)};signal('counter')
 }
 function finishCast(a){
  clearFx();if(a.actor)samson.finish();else neutralMoses();state.action=null;state.zoom=0;const c=allies[a.actor].cooldown
  for(let j=1;j<c.length;j++)c[j]=j===a.kind?(j===2?2:1):Math.max(0,c[j]-1)
  state.acted[a.actor]=true
  if(!foes.some(f=>f.hp)){if(state.wave===3)return end(true);state.wave++;enterWave();if(!allies.some((v,i)=>v.hp&&!state.acted[i]))return nextRound()}
  const next=allies.findIndex((v,i)=>v.hp&&!state.acted[i]);if(next>=0)return ready(next)
  // Poison and enemy retaliation happen once per round, never once per ally.
  for(const f of foes){if(f.hp&&f.venom&&f.venomTurn<state.round){venom.emit(f,state.clock,2);f.venom--;f.venomTurn=state.round;damage(f,VENOM_DAMAGE,'poison',true)}}
  if(!foes.some(f=>f.hp)){if(state.wave===3)return end(true);state.wave++;enterWave();return nextRound()}
  startCounters()
 }
 function nextRound(){state.round++;state.acted=[false,false];state.counter=null;clearEnemyMotion();ready(allies[0].hp?0:1)}
 function poseCast(a,t,exact){
  const k=a.kind,q=clamp(t/a.dur),age=t-a.contact
  if(a.actor){samson.frame(t,exact);state.zoom=k===1?samson.lastStrength.zoom(compact,q):k===2?samson.gazaGate.zoom(compact,q):Math.sin(Math.PI*q)*.035;return}
  const clip=clips[k===3?0:k===1?1:2],plant=t<SEA_PLANT?1.08*t/SEA_PLANT:1.08
  const at=k===3?t:age<0?(k===1?plant:2.32*t/a.contact):(k===1?1.08:2.32)+(clip.getClip().duration-(k===1?1.08:2.32))*clamp(age/(a.dur-a.contact))
  m.rig.rotation.y=mosesYaw209(t,a.dur);clip.time=Math.min(at,clip.getClip().duration-.0001);clip.enabled=true;mixer.update(0)
  state.zoom=Math.sin(Math.PI*q)*(k===1?-.055:k===2?.12:.035)
  if(k===3)snake.frame(exact?a.contact:t,a.enemy)
  else if(k===2)hail.frame(exact?0:age,a.enemy,a.rowTargets)
  else spells.renderFrame(k,exact?a.contact:t,a.contact,foes,a.enemy,m.root,viewport.height,viewport.fov)
 }
 const viewport={height:720,fov:36}
 function update(dt,height=720,fov=36){
  if(closed||!Number.isFinite(dt)||dt<0)return;viewport.height=height;viewport.fov=fov;state.clock+=dt
  const clock=state.clock,phase=state.phase,act=state.action,c=state.counter
  // Keep the real non-casting ally visible in their own idle or KO animation.
  if(!act||act.actor!==0){m.rig.rotation.y=ALLY_STANCE209;m.rig.scale.y=baseY*(1+.006*Math.sin(clock*2.7))}
  if(!act||act.actor!==1){if(!s.hp)samson.terminal(false,clock-s.hit);else if(phase==='won')samson.terminal(true,clock-state.terminalAt);else{samson.idle(clock);samson.react(clock-s.hit)}}
  if(phase==='cast'){
   const t=clock-act.t,exact=t>=act.contact&&!act.hit;poseCast(act,t,exact);if(exact)hit(act);if(t>=act.dur)finishCast(act)
  }else if(phase==='counter'){
   const elapsed=clock-c.t,p=clamp(elapsed/.86)
   foes.forEach((f,i)=>{f.counter=f.hp?p:0})
   if(!c.hit&&p>=ENEMY_CONTACT194){c.hit=true;const incoming=Array(allies.length).fill(0);foes.forEach((f,i)=>{if(!f.hp||c.targets[i]===null)return;incoming[c.targets[i]]+=3+state.wave;f.counterHit194=clock})
    incoming.forEach((n,i)=>{if(n){damage(allies[i],n,'counter');if(i)samson.cue('hurt')}});signal('counterHit')
   }
   if(p>=1){if(!allies.some(x=>x.hp))end(false);else nextRound()}
  }
  const mAge=clock-m.hit;m.root.rotation.z=!m.hp?-.40*clamp(mAge/.6):mAge>=0&&mAge<.30?-.087*Math.cos(mAge*32)*(1-mAge/.30)**1.52:0
  for(const a of allies)a.root.visible=!!a.hp||clock-a.hit<.76
  foes.forEach((f,i)=>{const age=clock-f.hit,which=state.counter?.targets[i],victim=allies[which]??allies.find(x=>x.hp)??m;f.root.scale.setScalar(f.hp?1:Math.max(.001,1-age*2.8));f.root.visible=!!f.hp||age<.36
   f.animate(clock,age,f.counter||0,victim.root,f.counterHit194===clock,!!f.hp)})
  venom.frame(clock,viewport.height,viewport.fov)
 }
 function dispose(){if(closed)return;clearTransient();samson.sound.close();closed=true}
 reset();return {state,allies,foes,samson,skills:{spells,snake,hail,venom},select,cast,update,reset,dispose}
}
