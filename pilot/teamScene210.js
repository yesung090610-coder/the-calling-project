import {createImpactScene225} from './impactScene225.js'
import {syncPartyCards211} from './edenArt211.js'
import {createBattleFrame229} from './mobileFrame229.js'
// DOM/renderer adapter for the team-only route. The same Eden scene is reused.
import * as T from 'three'
import {createTeamBattle210,TEAM_SKILLS210} from './team210.js'
import {TEAM_ALLY_SLOTS210,TEAM_FOE_SLOTS210,teamCamera210,teamBars210} from './teamView210.js'
const sp=['M13 6Q4 23 22 39Q41 23 34 7M22 39L22 45M9 17L15 19M13 24L19 25M37 17L31 19M33 24L27 25','M5 40H18M7 37L10 10L16 12L13 37M30 37L33 10L39 12L36 37M28 40H41M19 6L24 2L29 6M21 22L26 15','M9 39V8H39V39M7 40H41M14 12V38M24 12V38M34 12V38M9 20H39M9 31H39']
export function mountTeamScene210({scene,hero,foes,models,hill,fx,camera,canvas,renderer,breeze,pollen,sun,sunStrength,ring,reduceMotion,disposeFoes=null,variant=null}){
 const $=s=>document.querySelector(s),dock=$('#skills'),buttons=[...dock.querySelectorAll('button')],mosesArt=buttons.map(x=>({icon:x.querySelector('svg').innerHTML,col:x.style.getPropertyValue('--c'),sub:x.querySelector('sub').textContent})),allySlots=variant?.allySlots??TEAM_ALLY_SLOTS210,foeSlots=variant?.foeSlots??TEAM_FOE_SLOTS210,skills=variant?.skills??TEAM_SKILLS210,allies=[hero,...allySlots.slice(1).map(()=>({root:new T.Group()}))],count=allies.length,loss=count===2?'두 동료가 쓰러졌어요':count===3?'세 동료가 쓰러졌어요':count===4?'네 동료가 쓰러졌어요':'다섯 동료가 쓰러졌어요'
 allies.slice(1).forEach(a=>scene.add(a.root));const placeSlot=(u,[x,z])=>u.root.position.set(x,variant?.army?hill(x,z):0,z);allies.forEach((u,i)=>placeSlot(u,allySlots[i]));foes.forEach((u,i)=>placeSlot(u,foeSlots[i]))
 const shadow=hero.root.children.find(c=>c.isMesh&&c.geometry.type==='PlaneGeometry');allies.slice(1).forEach(a=>{if(shadow)a.root.add(shadow.clone());a.bar=hero.bar.cloneNode(true);$('#bars').append(a.bar)})
 const units=[...allies,...foes],compact=innerWidth<innerHeight,pt=new T.Vector3()
 const hpNodes=units.map(({bar})=>({bar,name:bar.querySelector('span'),fill:bar.querySelector('em'),badge:bar.querySelector('.venom'),pop:bar.querySelector('b')}))
 const skillNodes=buttons.map(b=>({name:b.querySelector('span'),sub:b.querySelector('sub'),icon:b.querySelector('svg')}))
 const proj=units.map((_,i)=>({i,x:0,y:0,guardX223:undefined,guardY223:undefined,hidden:false,badges:false}))
 const write=(e,k,v)=>{if(e[k]!==v)e[k]=v},text=(e,v)=>write(e,'textContent',v),attr=(e,k,v)=>{if(e.getAttribute(k)!==v)e.setAttribute(k,v)}
 const waveEl=$('#wave'),msgEl=$('#msg'),veilEl=$('#veil'),againEl=$('#again'),statusPanel=$('#status')
 const frame=createBattleFrame229(draw)
 let inGameTick=false,pendingHud=false,game=null,lastActor=-1,angle=0,manual=false,press=null,last=0,frameFrozen=false,terminalSeen=false
 document.body.classList.add('team210');if(variant){document.body.classList.add('team212');if(count>=4)document.body.classList.add('team213');if(count===5)document.body.classList.add('team214');variant.mountParty()}
 if(variant?.spectacle221)document.body.classList.add('team221');if(variant?.roster218)document.body.classList.add('team218');if(variant?.joshua220)document.body.classList.add('team220')
 const cards211=[...document.querySelectorAll('#partyCards211 .partyCard211')]
 const status=$('#teamTurn210'),heroSwitch=$('#heroSelect')
 if(heroSwitch){heroSwitch.disabled=true;heroSwitch.hidden=true}
 const overlay219=variant?.hud219?.(document,{buttons,cards:cards211,skills})
 const bossHud224=variant?.bossHud224?.(document)
 const impact225=variant?.spectacle221?createImpactScene225(scene,{hill,compact:Math.min(innerWidth,innerHeight)<=640,reduced:reduceMotion,getGame:()=>game}):null
 const onGesture225=()=>impact225?.initSound();if(impact225){document.addEventListener?.('pointerdown',onGesture225,{capture:true,passive:true});document.addEventListener?.('keydown',onGesture225,true)}
 const noOtherAlly=()=>count===5&&allies.slice(0,4).every(v=>!v.hp)
 function refresh(){if(!game)return;const st=game.state,id=st.active,active=allies[id],ready=st.phase==='ready',terminal=st.phase==='won'||st.phase==='lost'
  units.forEach((v,i)=>{const {bar,name,fill,badge}=hpNodes[i],foe=i>=count;text(name,v.name+' '+v.hp);write(fill.style,'width',100*v.hp/(v.max||1)+'%');bar.classList.toggle('selected',foe&&(id!==4||noOtherAlly())&&i-count===st.target);bar.classList.toggle('teamActive',!foe&&i===id&&!terminal&&st.phase!=='counter'&&v.hp>0);bar.classList.toggle('teamDown',!v.hp);if(count===5&&!foe){bar.classList.toggle('wardAim214',ready&&!st.bonus220&&id===4&&i===st.wardAim&&v.hp>0);bar.classList.toggle('warded214',st.ward?.unit===v)}
   if(variant?.roster218){write(bar.dataset,'foeRole218',v.roster218?.id??'');if(!foe)attr(bar,'aria-label',v.name+' · 체력 '+v.hp+(v.toxin218&&v.hp?' · 중독 '+v.toxin218+'회 남음':''))}
   if(foe){const locked=!!variant?.army&&v.hp>0&&!game.targetable(i-count);if(variant?.army)bar.classList.toggle('rowLocked215',locked);write(bar,'disabled',!ready||locked||!v.hp||(id===4&&!noOtherAlly()));attr(bar,'aria-label',v.name+' · 체력 '+v.hp+(locked?' · 전열 생존: 후열 선택 불가':' · 목표 선택')+(variant?.roster218?' · '+(v.roster218?.cue||''):''));attr(bar,'aria-pressed',String((id!==4||noOtherAlly())&&i-count===st.target))}
   const toxin=variant?.roster218&&!foe?v.toxin218:0,turns=foe?v.venom:toxin;write(badge,'hidden',!turns||!v.hp);if(!badge.hidden)text(badge,(toxin?'중독 ':'독 ')+turns)
  })
  syncPartyCards211(cards211,allies,id,!terminal&&st.phase!=='counter')
  if(count===5)cards211.forEach((card,i)=>{const unit=allies[i],can=ready&&!st.bonus220&&id===4&&unit.hp>0,aim=can&&i===st.wardAim,ward=st.ward?.unit===unit?st.ward:null
   card.classList.toggle('canAim214',can);card.classList.toggle('wardAim214',aim);card.classList.toggle('warded214',!!ward);card.tabIndex=can?0:-1;card.setAttribute('role',can?'button':'img')
   if(can)card.setAttribute('aria-pressed',String(aim));else card.removeAttribute?.('aria-pressed')
   card.setAttribute('aria-label',card.getAttribute('aria-label')+(ward?' · 보호막 '+ward.amount+' · 남은 피격 '+ward.hits+'회':'')+(can?' · '+(aim?'보호 대상 선택됨':'보호 대상으로 선택'):'')+(variant?.roster218&&unit.toxin218&&unit.hp?' · 중독 '+unit.toxin218+'회 남음':''))
   card.onclick=can?()=>game.selectAlly(i):null;card.onkeydown=can?e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();game.selectAlly(i)}}:null})
  text(waveEl,'웨이브 '+st.wave+' / 3　·　'+st.round+'라운드'+(variant?.army?' · 적 '+foes.filter(f=>f.hp).length+'/'+(st.wave===3&&st.boss224?1:6):''))
  const next=st.phase==='counter'?'적 반격':st.phase==='won'?'승리':st.phase==='lost'?'패배':active.name+' 차례'
  if(status){write(status,'hidden',false);text(status,next+(count>=4&&st.shield?' · 보호막 '+st.shield:'')+(count===5&&st.ward?' · '+st.ward.unit.name+' 방패 '+st.ward.amount+'('+st.ward.hits+'회)':''))}
  const cue=variant?.roster218&&st.counter?.targets?foes.filter((_,i)=>st.counter.targets[i]!=null).map(f=>f.roster218.cue).join(' · '):''
  text(msgEl,terminal?(st.phase==='won'?(st.boss224?'에덴 보스 정화 완료':'동산 입구 정화 완료'):loss):st.phase==='counter'?(cue||'적 반격'):st.action?active.name+' · '+(st.action.finalStand?'지팡이 일격':skills[id][st.action.kind]):st.bonus220?'추가 행동 · 기본기만 사용':id===4&&ready&&st.wardAim!=null?'보호 대상: '+allies[st.wardAim].name+' · 초상을 눌러 변경':active.name+'의 행동을 선택하세요')
  dock.classList.toggle('samson',id===1);if(variant)dock.classList.toggle('david212',id===2);if(count>=4)dock.classList.toggle('joshua213',id===3);if(count===5)dock.classList.toggle('aaron214',id===4)
  buttons.forEach((b,k)=>{const available=k<skills[id].length;write(b,'hidden',!available);write(b,'disabled',!available||!ready||!!active.cooldown[k]||!!st.bonus220&&k!==0);if(!available)return;const {name,sub,icon}=skillNodes[k]
   if(lastActor!==id){icon.innerHTML=id===4?variant.aaronIcons[k]:id===3?variant.joshuaIcons[k]:id===2?variant.icons[k]:id?'<path d="'+sp[k]+'"/>':mosesArt[k].icon;b.style.setProperty('--c',id===4?variant.aaronColors[k]:id===3?variant.joshuaColors[k]:id===2?variant.colors[k]:id?['#8d5b35','#93523c','#83642b'][k]:mosesArt[k].col);text(sub,id===4?variant.aaronNotes[k]:id===3?variant.joshuaNotes[k]:id===2?['물매 · 단일 14','강한 물매 · 24','근접 · 단일 30'][k]:id?['단일 14','전열 20','단일 30'][k]:mosesArt[k].sub)}
   const fallback=id===4&&k===0&&noOtherAlly(),cd=active.cooldown[k],label=fallback?'지팡이 일격':skills[id][k];if(id===4&&k===0)text(sub,fallback?'단일 8 · 단독 생존':variant.aaronNotes[0]);if(id===4&&k===1)text(sub,'방패 24 · '+(allies[st.wardAim]?.name??'한 명'));text(name,label+(cd?' '+cd+'턴':''));const title=active.name+' · '+label+(id===4&&k===2?' (Budding Ward) · 민수기 17:8 · 생존 동료 전원 HP +16(최대 체력 한도)':id===4&&k===1?' · 출애굽기 17:10–13 · 선택한 한 명에게 보호막 24, 최대 두 번의 피격까지':'')+(cd?' · '+cd+'턴 후 사용':'')+(st.bonus220?(k?' · 추가 행동: 기본기만 가능':' · 추가 행동'):'');write(b,'title',title);attr(b,'aria-label',title)})
  overlay219?.update(game);bossHud224?.update(game);lastActor=id
 }
 function event(e){if(!game)return;impact225?.event(e);bossHud224?.cue(e);if(e.type==='damage'||e.type==='guard'||e.type==='heal'||e.type==='personalGuard'){const b=e.unit.bar.querySelector('b');b.textContent=e.type==='heal'?'+'+e.amount:e.type==='personalGuard'?'방패 '+e.absorbed:e.type==='guard'?'막음 '+e.absorbed:e.source==='enemy-toxin218'?'독 −'+e.amount:'−'+e.amount;b.classList.toggle('poison-hit',!!e.poison);if(count===5)b.classList.toggle('heal214',e.type==='heal');b.getAnimations?.().forEach(a=>a.cancel());const pop=b.animate?.([{opacity:1,transform:'translateY(0)'},{opacity:0,transform:'translateY(-40px)'}],{duration:680,fill:'forwards'});if(pop&&game.playback216)pop.playbackRate=game.playback216.state().speed}
  if(e.type==='end'){terminalSeen=true;$('#title').textContent=e.won?(game.state.boss224?'에덴 보스 정화 완료':'동산 입구 정화 완료'):loss;$('#again').hidden=false}
  // Keep individual hit animations. In a 6-target cast, sync 11 labels and
  // the skill dock only once after the complete combat frame, never seven times.
  if(variant?.army&&inGameTick)pendingHud=true;else refresh()
 }
 game=(variant?.createBattle??createTeamBattle210)({scene,allies,foes,models,hill,fx,compact,onEvent:event})
 buttons.forEach((b,i)=>{b.onclick=()=>{game.cast(i)}});foes.forEach((f,i)=>f.bar.onclick=()=>game.select(i))
 const sfx=$('#samsonSfx');sfx.hidden=false;sfx.onclick=()=>{const off=game.samson.sound.setMuted(!game.samson.sound.muted());sfx.textContent=off?'효과음 끔':'효과음 켬';sfx.setAttribute('aria-pressed',String(!off))}
 $('#camera').onclick=()=>{manual=!manual;angle=manual?.43:0;$('#camera').textContent=manual?'기본 시점':'시점 전환'}
 canvas.onpointerdown=e=>{press={x:e.clientX,y:e.clientY,start:angle};canvas.setPointerCapture(e.pointerId)}
 canvas.onpointermove=e=>{if(press)angle=T.MathUtils.clamp(press.start-(e.clientX-press.x)/innerWidth*1.7,-.12,.59)}
 canvas.onpointerup=e=>{if(press&&game.state.phase==='ready'&&(game.state.active!==4||noOtherAlly())&&Math.hypot(press.x-e.clientX,press.y-e.clientY)<10){const ray=new T.Raycaster();ray.setFromCamera({x:2*e.clientX/innerWidth-1,y:1-2*e.clientY/innerHeight},camera);const hits=foes.map((f,i)=>({i,h:f.hp?ray.intersectObject(f.root,true)[0]:null})).filter(x=>x.h).sort((a,b)=>a.h.distance-b.h.distance);if(hits.length)game.select(hits[0].i)}press=null};canvas.onpointercancel=()=>{press=null}
 let inSky221=false
 function setSky221(yes){if(yes===inSky221)return;inSky221=yes;document.body.classList.toggle('joshuaSky221',yes)}
 function reset(){impact225?.clear();setSky221(false);press=null;terminalSeen=false;last=0;hpNodes.forEach(({pop:b})=>{b.getAnimations?.().forEach(a=>a.cancel());text(b,'')});game.reset();veilEl.hidden=true;againEl.hidden=true;refresh();frame.start()}
 againEl.onclick=$('#reset').onclick=reset
 let partyCeiling221=0,partyWidth221=0,partyHeight221=0
 function draw(now){const dt=last?Math.min(.19,(now-last)*.001):0;last=now;inGameTick=true;game.update(dt,canvas.height,camera.fov);inGameTick=false;if(pendingHud){pendingHud=false;refresh()}const st=game.state,a=st.action
  setSky221(!!(variant?.skyCut221&&a?.actor===3&&a.kind===2&&variant.skyCut221(st.clock-a.t,reduceMotion)))
  if(terminalSeen&&st.clock-st.terminalAt>=1.1){veilEl.hidden=false;frame.stop();return}
  const {focus}=(variant?.camera??teamCamera210)(camera,{input:angle,manual,reduced:reduceMotion,kind:a?.kind??null,samson:a?.actor===1,t:a?st.clock-a.t:0,dur:a?.dur||1,zoom:st.zoom,active:st.active,allies,foes})
  impact225?.cameraKick(camera,st.clock);impact225?.frame(st.clock,camera)
  scene.fog.near=focus-2.6;scene.fog.far=focus+27;const hitAge=a?.hit?st.clock-a.enemy.hit:2;sun.intensity=sunStrength+(!impact225&&hitAge>=0&&hitAge<.16?1.25*(1-hitAge/.16)**2:0)
  breeze.value=st.clock;pollen.rotation.y=st.clock*.027;pollen.position.y=Math.sin(st.clock)*.28
  const dest=foes[st.target];ring.visible=!!dest?.hp&&!terminalSeen&&(st.active!==4||(noOtherAlly()&&(!st.action||st.action.finalStand)));if(ring.visible){if(variant?.army)ring.scale.setScalar(dest.boss224?1.72:variant.enemyScale);ring.position.copy(dest.root.position);ring.position.y=hill(ring.position.x,ring.position.z)+.045}
  // Reuse projection records across frames. Every field is assigned, including
  // guard coordinates that apply only at narrow widths and to live plant rigs.
  for(let i=0;i<units.length;i++){const v=units[i],p=proj[i],h=i<count?(i===2?variant.davidHeight+.11:i===3?variant.joshuaHeight+.11:i===4?variant.aaronHeight+.11:2.55):((variant?.army?v.row===0:i===count)?1.86:2.14)*(variant?.enemyScale??1)
   pt.copy(v.root.position);pt.y+=h;pt.project(camera);p.hidden=!!(i>=count&&st.wave===3&&st.boss224)||!v.hp&&st.clock-v.hit>.68;write(v.bar,'hidden',p.hidden)
   p.x=(pt.x+1)*innerWidth*.5;p.y=(1-pt.y)*innerHeight*.5;p.guardX223=p.guardY223=undefined
   if(i>=count&&(innerWidth<=340||innerHeight<470)&&v.hp&&v.getPlantRig223?.()){v.plantImpact223(pt).project(camera);p.guardX223=2*Math.round((pt.x+1)*innerWidth*.25);p.guardY223=2*Math.round((1-pt.y)*innerHeight*.25)}
   p.badges=!!(variant&&(i>=count&&v.venom||variant.roster218&&i<count&&v.toxin218))
  }
  // Only the v221 wall opens this wide lens; its low HP chips may otherwise
  // fall behind the landscape party panel. Read once per cast or screen resize.
  const protect=variant?.spectacle221&&a?.actor===3&&a.kind===1&&innerWidth>=600&&innerHeight<470
  if(!protect)partyCeiling221=0
  else if(!partyCeiling221||partyWidth221!==innerWidth||partyHeight221!==innerHeight){partyWidth221=innerWidth;partyHeight221=innerHeight;const y=statusPanel?.getBoundingClientRect?.().top;partyCeiling221=Number.isFinite(y)&&y>0?Math.floor(y)-4:innerHeight-63}
  const placed=(variant?.bars??teamBars210)(proj,innerWidth,innerHeight,overlay219?.topInset()??0,partyCeiling221)
  units.forEach((v,i)=>{const b=placed[i],x=Math.round(b.x*2)/2,y=Math.round(b.y*2)/2;if(x!==v.barX229||y!==v.barY229){v.bar.style.transform='translate('+x+'px,'+y+'px) translate(-50%,-100%)';v.barX229=x;v.barY229=y}})
  renderer.render(scene,camera)
 }
 const release=game.dispose;let disposed=false
 const unwatch=game.watchFrame216?.(({frozen})=>{if(frozen!==frameFrozen){frameFrozen=frozen;last=0;frame.suspend(frozen)}})
 const hide=e=>{if(!e.persisted)dispose()}
 function dispose(){if(disposed)return;disposed=true;impact225?.dispose();document.removeEventListener?.('pointerdown',onGesture225,true);document.removeEventListener?.('keydown',onGesture225,true);setSky221(false);unwatch?.();frame.dispose();if(variant?.spectacle221)document.body.classList.remove('team221');if(variant?.joshua220)document.body.classList.remove('team220');overlay219?.dispose();bossHud224?.dispose();release();disposeFoes?.();window.removeEventListener?.('pagehide',hide)}
 if(overlay219)game.dispose=dispose
 window.addEventListener('pagehide',hide)
 veilEl.hidden=true;refresh();frame.start();return game
}
