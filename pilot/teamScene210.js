import {elijahFoley247} from './elijahFoley247.js'
import {firstFrame232} from './startup232.js'
import {createImpactScene225} from './impactScene225.js'
import {syncPartyCards211} from './edenArt211.js'
import {createBattleFrame229} from './mobileFrame229.js'
import {createEdenFinale238} from './edenFinale238.js'
import {createCombatFeedback244} from './combatFeedback244.js'
// DOM/renderer adapter for the team-only route. The same Eden scene is reused.
import * as T from 'three'
import {createTeamBattle210,TEAM_SKILLS210} from './team210.js'
import {TEAM_ALLY_SLOTS210,TEAM_FOE_SLOTS210,teamCamera210,teamBars210} from './teamView210.js'
import {makeElementArt253} from './elementArt253.js'
import {markTone260,renderParts260,feedbackParts260} from './semanticTypography260.js'
const sp=['M13 6Q4 23 22 39Q41 23 34 7M22 39L22 45M9 17L15 19M13 24L19 25M37 17L31 19M33 24L27 25','M5 40H18M7 37L10 10L16 12L13 37M30 37L33 10L39 12L36 37M28 40H41M19 6L24 2L29 6M21 22L26 15','M9 39V8H39V39M7 40H41M14 12V38M24 12V38M34 12V38M9 20H39M9 31H39']
export function mountTeamScene210({scene,hero,foes,models,hill,fx,camera,canvas,renderer,breeze,pollen,sun,sunStrength,ring,reduceMotion,disposeFoes=null,variant=null,authority234=null}){
 const $=s=>document.querySelector(s),dock=$('#skills');if(variant?.solomonIndex!=null){const extra=dock.querySelectorAll('button')[3].cloneNode(true);extra.hidden=true;extra.disabled=true;extra.dataset.solomon249='ultimate';dock.append(extra)}const buttons=[...dock.querySelectorAll('button')],mosesArt=buttons.map(x=>({icon:x.querySelector('svg').innerHTML,col:x.style.getPropertyValue('--c'),sub:x.querySelector('sub').textContent})),allySlots=variant?.allySlots??TEAM_ALLY_SLOTS210,foeSlots=variant?.foeSlots??TEAM_FOE_SLOTS210,skills=variant?.skills??TEAM_SKILLS210,allies=[hero,...allySlots.slice(1).map(()=>({root:new T.Group()}))],count=allies.length,loss=count===2?'두 동료가 쓰러졌어요':count===3?'세 동료가 쓰러졌어요':count===4?'네 동료가 쓰러졌어요':'다섯 동료가 쓰러졌어요'
 allies.slice(1).forEach(a=>scene.add(a.root));const placeSlot=(u,[x,z])=>u.root.position.set(x,variant?.army?hill(x,z):0,z);allies.forEach((u,i)=>placeSlot(u,allySlots[i]));foes.forEach((u,i)=>placeSlot(u,foeSlots[i]))
 const shadow=hero.root.children.find(c=>c.isMesh&&c.geometry.type==='PlaneGeometry');allies.slice(1).forEach(a=>{if(shadow)a.root.add(shadow.clone());a.bar=hero.bar.cloneNode(true);$('#bars').append(a.bar)})
 const units=[...allies,...foes],compact=innerWidth<innerHeight,pt=new T.Vector3()
 const hpNodes=units.map(({bar})=>{
  const name=bar.querySelector('span'),base={bar,name,fill:bar.querySelector('em'),badge:bar.querySelector('.venom'),pop:bar.querySelector('b')}
  if(!authority234)return base
  // Allocate once, never recreate image nodes inside refresh or the projected
  // frame loop. Keep the exact existing HP bar and its accessible name.
  const element=makeElementArt253(document),copy=document.createElement('small')
  copy.className='hpName253';const unitName=document.createElement('span'),hpValue=document.createElement('span');hpValue.className='hpValue260';copy.append(unitName,hpValue);name.textContent='';name.append(element.root,copy)
  return {...base,name:unitName,hpValue,element}
 })
 const skillNodes=buttons.map(b=>({name:b.querySelector('span'),sub:b.querySelector('sub'),icon:b.querySelector('svg')}))
 const proj=units.map((_,i)=>({i,x:0,y:0,guardX223:undefined,guardY223:undefined,hidden:false,badges:false}))
 const write=(e,k,v)=>{if(e[k]!==v)e[k]=v},text=(e,v)=>write(e,'textContent',v),attr=(e,k,v)=>{if(e.getAttribute(k)!==v)e.setAttribute(k,v)}
 const waveEl=$('#wave'),msgEl=$('#msg'),veilEl=$('#veil'),againEl=$('#again'),statusPanel=$('#status')
 const boot232=globalThis.edenBoot232,official=!!authority234
 const feedback244=official?createCombatFeedback244():null
 // Keep the large original number's impact motion. A narrow stationary,
 // pointer-inert detail below it fades on the same clock, without drifting
 // across another unit's HP chip. Allocate once, never in the frame loop.
 const breakdown244=official?new Map(units.map(u=>{const el=document.createElement('output');el.className='impactBreakdown244';el.hidden=true;el.setAttribute('aria-hidden','true');u.bar.append(el);return [u,el]})):null
 function showBreakdown244(unit,value){const el=breakdown244?.get(unit);if(!el)return;el.getAnimations?.().forEach(a=>a.cancel());renderParts260(el,feedbackParts260(value,allies.includes(unit)));write(el,'hidden',!value);if(!value)return;const fade=el.animate?.([{opacity:1},{opacity:0}],{duration:680,fill:'forwards'});if(fade&&game.playback216)fade.playbackRate=game.playback216.state().speed}
 let presented232=false
 const snapshot239=now=>{if(!presented232||disposed||document.hidden||boot232?.failed)return;try{draw(now,false)}catch(e){console.error('Eden resize frame failed',e);boot232?.fail('draw')}}
 const frame=createBattleFrame229(now=>{if(boot232?.failed){frame.stop();return}
  try{draw(now)}catch(e){frame.stop();if(!boot232)throw e;console.error('Eden frame failed',e);boot232.fail('draw')}},{snapshot:official?snapshot239:null})
 let inGameTick=false,pendingHud=false,game=null,lastActor=-1,angle=0,manual=false,press=null,last=0,frameFrozen=false,terminalSeen=false
 document.body.classList.add('team210');if(variant){document.body.classList.add('team212');if(count>=4)document.body.classList.add('team213');if(count>=5)document.body.classList.add('team214');if(variant.noah246)document.body.classList.add('team246');variant.mountParty()}
 if(variant?.spectacle221)document.body.classList.add('team221');if(variant?.roster218)document.body.classList.add('team218');if(variant?.joshua220)document.body.classList.add('team220')
 const cards211=[...document.querySelectorAll('#partyCards211 .partyCard211')]
 let result234,next234,deck234,stars238,starHeadline238,starRows238,banner238,bannerSmall238,bannerTitle238,resultShown238=false,lastBanner238='',wasRestored238=false
 const finale238=official?createEdenFinale238({scene,sun,sunStrength,reduced:reduceMotion}):null
 if(official){
  document.body.classList.add('official234')
  const mode=$('#currentMode222 strong');if(mode)mode.textContent=authority234.state.units.length+'인 대 6 · 3웨이브'
  const bossEntry=$('#bossEntry224');if(bossEntry)bossEntry.hidden=true
  $('.route207 small').textContent='에덴동산　1-'+authority234.state.stage
  $('.route207 h1').textContent=authority234.state.title
  const connect=(type,confirm=false)=>{const r=authority234.send(type,{confirm});if(!r?.ok&&r?.reason==='stale')authority234.discard?.();return r}
  for(const a of [$('#menuPanel a[href="/"]'),$('#veil a')])if(a){a.textContent='스테이지 목록';a.onclick=e=>{e.preventDefault();connect('exit',true)}}
  const result=$('#veil .result207');result.querySelector('small').textContent='THE CALLING　/　에덴 스토리 전투'
  result234=document.createElement('p');result234.id='resultStory234';result234.hidden=true;result.insertBefore(result234,$('#again'))
  stars238=document.createElement('section');stars238.className='resultStars238';stars238.hidden=true;stars238.setAttribute('aria-label','스테이지 별 조건 및 최고 기록')
  starHeadline238=document.createElement('strong');stars238.append(starHeadline238)
  const list=document.createElement('ul');starRows238=Array.from({length:3},()=>{const li=document.createElement('li');list.append(li);return li});stars238.append(list);result.insertBefore(stars238,$('#again'))
  banner238=document.createElement('aside');banner238.id='edenFinaleBanner238';banner238.hidden=true;banner238.setAttribute('role','status');banner238.setAttribute('aria-live','polite')
  bannerSmall238=document.createElement('small');bannerTitle238=document.createElement('strong');banner238.append(bannerSmall238,bannerTitle238);$('#hud').append(banner238)
  next234=document.createElement('button');next234.type='button';next234.hidden=true;next234.onclick=()=>connect('next');result.insertBefore(next234,$('#again'))
  deck234=document.createElement('button');deck234.type='button';deck234.textContent='편성 바꾸기';deck234.hidden=true;deck234.onclick=()=>connect('deck');result.insertBefore(deck234,$('#again'))
 }
 const status=$('#teamTurn210'),heroSwitch=$('#heroSelect')
 if(heroSwitch){heroSwitch.disabled=true;heroSwitch.hidden=true}
 const overlay219=variant?.hud219?.(document,{buttons,cards:cards211,skills})
 const bossHud224=variant?.bossHud224?.(document)
 const impact225=variant?.spectacle221?createImpactScene225(scene,{hill,compact:Math.min(innerWidth,innerHeight)<=640,reduced:reduceMotion,getGame:()=>game}):null
 const onGesture225=()=>impact225?.initSound();if(impact225){document.addEventListener?.('pointerdown',onGesture225,{capture:true,passive:true});document.addEventListener?.('keydown',onGesture225,true)}
 const noOtherAlly=()=>count>=5&&allies.every((v,i)=>i===4||!v.hp)
 function refresh(){if(!game)return;if(official)rectsDirty239=true;const st=game.state,id=st.active,active=allies[id],ready=st.phase==='ready',terminal=st.phase==='won'||st.phase==='lost'
  units.forEach((v,i)=>{const {bar,name,fill,badge,element,hpValue}=hpNodes[i],foe=i>=count;element?.update(v.element252);if(hpValue){text(name,v.name+' ');text(hpValue,String(v.hp));markTone260(hpValue,foe?'neutral':v.hp<=(v.max||1)/4?'negative':'positive')}else text(name,v.name+' '+v.hp);write(fill.style,'width',100*v.hp/(v.max||1)+'%');bar.classList.toggle('selected',foe&&(id!==4||noOtherAlly())&&i-count===st.target);bar.classList.toggle('teamActive',!foe&&i===id&&!terminal&&st.phase!=='counter'&&v.hp>0);bar.classList.toggle('teamDown',!v.hp);if(count>=5&&!foe){bar.classList.toggle('wardAim214',ready&&!st.bonus220&&id===4&&i===st.wardAim&&v.hp>0);bar.classList.toggle('warded214',st.ward?.unit===v)}
   if(variant?.roster218){write(bar.dataset,'foeRole218',v.roster218?.id??'');if(!foe)attr(bar,'aria-label',v.name+' · 체력 '+v.hp+(v.element252?' · '+v.element252:'')+(v.missionPct252?' · 사명 +'+v.missionPct252+'%':'')+(v.toxin218&&v.hp?' · 중독 '+v.toxin218+'회 남음':'')+(official&&v.tempted238&&v.hp?' · 유혹 표식':'')+(variant?.noah246&&v.noahWard246?' · 노아 물 보호막 '+v.noahWard246+' · '+v.noahWardTurns246+'회 남음':''))}
   if(foe){const locked=!!variant?.army&&v.hp>0&&!game.targetable(i-count);if(variant?.army)bar.classList.toggle('rowLocked215',locked);write(bar,'disabled',!ready||locked||!v.hp||(id===4&&!noOtherAlly()));attr(bar,'aria-label',v.name+' · 체력 '+v.hp+(v.element252?' · '+v.element252:'')+(v.affinity252?' · 공격 상성 '+(v.affinity252.elementPct>0?'+':'')+v.affinity252.elementPct+'%':'')+(v.elijahDef247?' · 방어력 40% 감소, 엘리야 '+v.elijahDef247+'행동':'')+(locked?' · 전열 생존: 후열 선택 불가':' · 목표 선택')+(variant?.roster218?' · '+(v.roster218?.cue||''):'')+(variant?.noah246&&v.noahWeak246?' · 반격 피해 25% 감소 '+v.noahWeak246+'회 남음':''));attr(bar,'aria-pressed',String((id!==4||noOtherAlly())&&i-count===st.target))}
   const toxin=variant?.roster218&&!foe?v.toxin218:0,turns=foe?v.venom:toxin,tempted=official&&!foe&&!!v.tempted238
   const markNoah=[v.jonahWeak254?'반격↓'+v.jonahWeak254:'',v.solomonWisdom249?'지혜 '+v.solomonWisdom249:'',v.solomonJudgment249?'판결':'',v.danielWard248?'보호':v.danielSeal248===2?'봉인':v.danielSeal248===1?'반격↓':'',foe&&v.elijahDef247?'방↓'+v.elijahDef247:'',variant?.noah246?(foe&&v.noahWeak246?'▼'+v.noahWeak246:!foe&&v.noahWard246?'⬡'+v.noahWard246:''):''].filter(Boolean).join(' · ')
   write(badge,'hidden',(!turns&&!tempted&&!markNoah)||!v.hp);if(!badge.hidden&&official){renderParts260(badge,[{text:turns?'독'+turns:'',tone:'negative'},{text:tempted?'유혹':'',tone:'negative'},{text:v.jonahWeak254?'반격↓'+v.jonahWeak254:'',tone:'negative'},{text:v.solomonWisdom249?'지혜 '+v.solomonWisdom249:'',tone:'positive'},{text:v.solomonJudgment249?'판결':'',tone:'negative'},{text:v.danielWard248?'보호':'',tone:'shield'},{text:v.danielSeal248===2?'봉인':v.danielSeal248===1?'반격↓':'',tone:'negative'},{text:foe&&v.elijahDef247?'방↓'+v.elijahDef247:'',tone:'negative'},{text:variant?.noah246?(foe&&v.noahWeak246?'▼'+v.noahWeak246:!foe&&v.noahWard246?'⬡'+v.noahWard246:''):'',tone:foe?'negative':'shield'}])}else if(!badge.hidden)text(badge,markNoah?[turns?'독'+turns:'',tempted?'유혹':'',markNoah].filter(Boolean).join(' · '):tempted?[turns?'독'+turns:'','유혹'].filter(Boolean).join(' · '):(toxin?'중독 ':'독 ')+turns)
   if(official)attr(badge,'data-tempted238',String(tempted))
  })
  syncPartyCards211(cards211,allies,id,!terminal&&st.phase!=='counter');if(official)cards211.forEach((card,i)=>{card.hidden=!!allies[i].storyAbsent234})
  if(count>=5)cards211.forEach((card,i)=>{const unit=allies[i],can=ready&&!st.bonus220&&id===4&&unit.hp>0,aim=can&&i===st.wardAim,ward=st.ward?.unit===unit?st.ward:null
   card.classList.toggle('canAim214',can);card.classList.toggle('wardAim214',aim);card.classList.toggle('warded214',!!ward);card.tabIndex=can?0:-1;card.setAttribute('role',can?'button':'img')
   if(can)card.setAttribute('aria-pressed',String(aim));else card.removeAttribute?.('aria-pressed')
   card.setAttribute('aria-label',card.getAttribute('aria-label')+(ward?' · 보호막 '+ward.amount+' · 남은 피격 '+ward.hits+'회':'')+(can?' · '+(aim?'보호 대상 선택됨':'보호 대상으로 선택'):'')+(variant?.roster218&&unit.toxin218&&unit.hp?' · 중독 '+unit.toxin218+'회 남음':'')+(official&&unit.tempted238&&unit.hp?' · 유혹 표식':''))
   card.onclick=can?()=>game.selectAlly(i):null;card.onkeydown=can?e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();game.selectAlly(i)}}:null})
  text(waveEl,'웨이브 '+st.wave+' / 3　·　'+st.round+(official?'턴':'라운드')+(variant?.army?' · 적 '+foes.filter(f=>f.hp).length+'/'+(st.wave===3&&st.boss224&&!official?1:6):''))
  const next=st.phase==='counter'?'적 반격':st.phase==='won'?'승리':st.phase==='lost'?'패배':active.name+' 차례'
  if(status){write(status,'hidden',false);text(status,next+(count>=4&&st.shield?' · 보호막 '+st.shield:'')+(count>=5&&st.ward?' · '+st.ward.unit.name+' 방패 '+st.ward.amount+'('+st.ward.hits+'회)':''))}
  const cue=official&&st.counter?.boss224?st.counter.boss224.name+(st.counter.boss224.cut238?' · 차단':''):variant?.roster218&&st.counter?.targets?foes.filter((_,i)=>st.counter.targets[i]!=null).map(f=>f.roster218.cue).join(' · '):''
  text(msgEl,terminal?(st.phase==='won'?(st.boss224?'에덴 보스 정화 완료':'동산 입구 정화 완료'):loss):st.phase==='counter'?(cue||'적 반격'):st.action?active.name+' · '+(st.action.finalStand?'지팡이 일격':skills[id][st.action.kind]):st.bonus220?'추가 행동 · 기본기만 사용':id===4&&ready&&st.wardAim!=null?'보호 대상: '+allies[st.wardAim].name+' · 초상을 눌러 변경':active.name+'의 행동을 선택하세요')
  dock.classList.toggle('samson',id===1);if(variant)dock.classList.toggle('david212',id===2);if(count>=4)dock.classList.toggle('joshua213',id===3);if(count>=5)dock.classList.toggle('aaron214',id===4);if(variant?.noah246)dock.classList.toggle('noah246',id===5);if(variant?.elijahIndex)dock.classList.toggle('elijah247',id===variant.elijahIndex);if(variant?.danielIndex!=null)dock.classList.toggle('daniel248',id===variant.danielIndex);if(variant?.solomonIndex!=null)dock.classList.toggle('solomon249',id===variant.solomonIndex);if(variant?.jonahIndex!=null)dock.classList.toggle('jonah254',id===variant.jonahIndex)
  buttons.forEach((b,k)=>{const available=k<skills[id].length;write(b,'hidden',!available);write(b,'disabled',!available||!ready||!!active.cooldown[k]||!!st.bonus220&&k!==0);if(!available)return;const {name,sub,icon}=skillNodes[k]
   if(lastActor!==id){icon.innerHTML=id===variant?.jonahIndex?variant.jonahIcons[k]:id===variant?.solomonIndex?variant.solomonIcons[k]:id===variant?.danielIndex?variant.danielIcons[k]:id===variant?.elijahIndex?variant.elijahIcons[k]:id===5?variant.noahIcons[k]:id===4?variant.aaronIcons[k]:id===3?variant.joshuaIcons[k]:id===2?variant.icons[k]:id?'<path d="'+sp[k]+'"/>':mosesArt[k].icon;b.style.setProperty('--c',id===variant?.jonahIndex?'#327d9b':id===variant?.solomonIndex?'#d3a15a':id===variant?.danielIndex?(k===3?'#b18b58':'#8565ae'):id===variant?.elijahIndex?(k===3?'#cc8030':'#ae5539'):id===5?'#3b7e99':id===4?variant.aaronColors[k]:id===3?variant.joshuaColors[k]:id===2?variant.colors[k]:id?['#8d5b35','#93523c','#83642b'][k]:mosesArt[k].col);text(sub,id===variant?.jonahIndex?['물 · 단일','회복 · 정화','광역 · 반격↓'][k]:id===variant?.solomonIndex?['인장 · 단일','공격·치명타↑','판결 · 적 제어','게이지 +1','성전 · 광역 정화'][k]:id===variant?.danielIndex?['빛 · 단일','회복 · 게이지','반격 봉인','정화 · 피해↓'][k]:id===variant?.elijahIndex?['불씨 · 단일','하늘불 · 광역','방어↓ · 광역','불수레 · 광역'][k]:id===5?(k===2?'전원 · 실드8':k===1?'공격↓25% · 실드4':'물결 · 단일'):id===4?variant.aaronNotes[k]:id===3?variant.joshuaNotes[k]:id===2?['물매 · 단일 14','강한 물매 · 24','근접 · 단일 30'][k]:id?['단일 14','전열 20','단일 30'][k]:mosesArt[k].sub)}
   const fallback=id===4&&k===0&&noOtherAlly(),cd=active.cooldown[k],label=fallback?'지팡이 일격':skills[id][k];if(id===4&&k===0)text(sub,fallback?'단일 8 · 단독 생존':variant.aaronNotes[0]);if(id===4&&k===1)text(sub,'방패 24 · '+(allies[st.wardAim]?.name??'한 명'));text(name,label+(cd?' '+cd+'턴':''));const title=active.name+' · '+label+(id===4&&k===2?' (Budding Ward) · 민수기 17:8 · 생존 동료 전원 HP +16(최대 체력 한도)':id===4&&k===1?' · 출애굽기 17:10–13 · 선택한 한 명에게 보호막 24, 최대 두 번의 피격까지':'')+(cd?' · '+cd+'턴 후 사용':'')+(st.bonus220?(k?' · 추가 행동: 기본기만 가능':' · 추가 행동'):'');write(b,'title',title);attr(b,'aria-label',title)
   if(official){const gauge=active.storyGauge234??0;text(name,label);markTone260(sub,k===0?'neutral':gauge>=2?'positive':'shield');text(sub,k===0?'기본기':id===variant?.solomonIndex&&k===4?'성전 '+(st.story234?.solomon249?.charge??0)+'/3 · '+gauge+'/2':id===variant?.danielIndex&&k===3?'보호 '+(st.story234?.daniel248?.charge??0)+'/3 · '+gauge+'/2':id===variant?.elijahIndex&&k===3?'승천 '+(st.story234?.elijahCharge247??0)+'/3 · '+gauge+'/2':'게이지 '+gauge+'/2');b.title=active.name+' · '+label+(id===variant?.jonahIndex?' · '+['물결 단일 공격','생존 아군 치유·정화 · 이번 반격 25% 감소','큰 물고기가 적진에 광역 공격 · 반격 피해 25% 감소 2회'][k]:id===variant?.solomonIndex?' · '+['왕의 인장 · 단일','아군 공격 +25% · 평타 치명타 +12%p · 공격 2회','선택 적 반격 억제 · 보스 게이지 −2','다른 생존 아군 게이지 +1','광역 피해·생존 아군 정화와 회복'][k]:id===variant?.danielIndex?' · '+['지혜의 빛 · 단일 공격','최저 체력 아군 회복 · 다른 생존 아군 게이지 +1','적 전체 반격 −30% · 선택 적 반격 차단','아군 독·유혹 정화 · 다음 적 공격 피해 −60%'][k]:id===variant?.elijahIndex?' · '+['지팡이 불씨로 한 명 공격','하늘에서 불이 내려와 광역 공격','광역 방어력 40% 감소 · 엘리야의 다음 2행동','두 불말과 불수레로 광역 공격 · 엘리야 3행동 재충전'][k]:'')+(k?' · 게이지 '+gauge+'/2':' · 기본기');attr(b,'aria-label',b.title)}
  })
  overlay219?.update(game);bossHud224?.update(game);lastActor=id
 }
 function event(e){if(!game)return;impact225?.event(e);bossHud224?.cue(e);
  if(e.type==='affinityHit252'&&feedback244){const pct=e.elementPct||0,m=e.missionPct||0,extra=[pct?(allies.includes(e.unit)?'적 ':'')+(pct>0?'유리 +':'불리 ')+pct+'%':'',m?'사명 +'+m+'%':''].filter(Boolean).join(' · ');if(extra){const last=breakdown244?.get(e.unit),current=last&&!last.hidden?last.textContent:'';showBreakdown244(e.unit,[current,extra].filter(Boolean).join(' · '))}}

  const action247=game.state.action;if(variant?.elijahIndex!=null&&action247?.actor===variant.elijahIndex&&action247.kind===3&&(e.type==='cast'||e.type==='hit'))game.samson?.sound?.playLocal220?.('247:chariot:'+(e.type==='hit'?'contact':'release'),elijahFoley247,game.playback216?.state?.().speed??1);if(e.type==='noahShieldHit246')game.noah?.flood?.impact(e.unit,game.state.clock);if(e.type==='danielGuard248')game.daniel?.guard(e.unit,game.state.clock);
  if(feedback244&&e.type==='wave'){feedback244.clear(foes);for(const u of foes){const b=u.bar.querySelector('b');b.getAnimations?.().forEach(a=>a.cancel());text(b,'');attr(b,'data-detail244','');showBreakdown244(u,'');b.classList.toggle('poison-hit',false);b.classList.toggle('heal214',false)}}
  if(e.type==='damage'||e.type==='guard'||e.type==='heal'||e.type==='personalGuard'||e.type==='noahShieldHit246'||e.type==='danielGuard248'){const b=e.unit.bar.querySelector('b'),summary=feedback244?.record(e,game.state.clock);b.textContent=summary?.label??(e.type==='heal'?'+'+e.amount:e.type==='personalGuard'?'방패 '+e.absorbed:e.type==='guard'?'막음 '+e.absorbed:e.source==='enemy-toxin218'?'독 −'+e.amount:'−'+e.amount);if(summary){attr(b,'data-detail244',summary.detail);showBreakdown244(e.unit,summary.detail)}
   if(official){const label=b.textContent;markTone260(b,summary?.healing||e.type==='heal'?'positive':label.startsWith('막음')||label.startsWith('방패')||label.startsWith('보호')?'shield':allies.includes(e.unit)||summary?.poison?'negative':'damage')}b.classList.toggle('poison-hit',summary?.poison??!!e.poison);if(count>=5)b.classList.toggle('heal214',summary?.healing??(e.type==='heal'));b.getAnimations?.().forEach(a=>a.cancel());const pop=b.animate?.([{opacity:1,transform:'translateY(0)'},{opacity:0,transform:'translateY(-40px)'}],{duration:680,fill:'forwards'});if(pop&&game.playback216)pop.playbackRate=game.playback216.state().speed}
  if(e.type==='end'){terminalSeen=true;$('#title').textContent=e.won?(game.state.boss224?'에덴 보스 정화 완료':'동산 입구 정화 완료'):loss;$('#again').hidden=false
   if(official){const r=game.state.story234;$('#title').textContent=(r.title||'에덴동산')+(e.won?' 정화 완료':' · 전투 종료');$('#again').textContent='다시 도전'
    next234.hidden=!r.next;if(r.next)next234.textContent='다음 스테이지 · 1-'+r.next
    deck234.hidden=e.won;result234.hidden=false
    const countStars=mask=>[1,2,4].filter(b=>mask&b).length,k=countStars(r.earned),reward=r.reward||{},prize=r.prize||'클리어'
    // The canonical prize may already include a signed reward (e.g. 말씀 +20).
    // Render that exact amount once rather than listing it twice.
    const gifts=[reward.gold?'골드 +'+reward.gold:'',reward.xp?'XP +'+reward.xp:'',reward.words?'말씀 +'+reward.words:''].filter(v=>v&&!prize.includes(v))
    markTone260(result234,e.won?(Object.values(reward).some(n=>Number(n)>0)?'reward':'neutral'):'negative');result234.textContent=e.won?prize+(gifts.length?' · '+gifts.join(' · '):''):'출전 동료 전원 전투 불능 · 승리 보상 없음'
    const starData=r.stars238;stars238.hidden=!starData
    if(starData){starHeadline238.textContent='이번 전투 '+ '★'.repeat(k)+'☆'.repeat(3-k)+' · 최고 '+countStars(starData.best)+'/3 · '+r.turn+'턴';attr(starHeadline238,'aria-label','이번 전투 별 '+k+'개 / 3개 · 최고 '+countStars(starData.best)+'개 / 3개 · '+r.turn+'턴')
     starData.conditions.forEach((c,i)=>{const li=starRows238[i];li.textContent=(c.met?'★ ':'☆ ')+c.label;attr(li,'data-met238',String(c.met));markTone260(li,c.met?'positive':'negative')})}
   }
  }
  // Keep individual hit animations. In a 6-target cast, sync 11 labels and
  // the skill dock only once after the complete combat frame, never seven times.
  if(variant?.army&&inGameTick)pendingHud=true;else refresh()
 }
 game=(variant?.createBattle??createTeamBattle210)({scene,allies,foes,models,hill,fx,compact,onEvent:event})
 buttons.forEach((b,i)=>{b.onclick=()=>{game.cast(i)}});foes.forEach((f,i)=>f.bar.onclick=()=>game.select(i))
 const sfx=$('#samsonSfx');sfx.hidden=false;if(official){const muted=game.samson.sound.setMuted(!authority234.sound);sfx.textContent=muted?'효과음 끔':'효과음 켬';sfx.setAttribute('aria-pressed',String(!muted))}sfx.onclick=()=>{const off=game.samson.sound.setMuted(!game.samson.sound.muted());sfx.textContent=off?'효과음 끔':'효과음 켬';sfx.setAttribute('aria-pressed',String(!off))}
 $('#camera').onclick=()=>{manual=!manual;angle=manual?.43:0;$('#camera').textContent=manual?'기본 시점':'시점 전환'}
 canvas.onpointerdown=e=>{if(official&&(e.isPrimary===false||e.button!=null&&e.button!==0||press))return
  press={x:e.clientX,y:e.clientY,start:angle,id:e.pointerId};try{canvas.setPointerCapture(e.pointerId)}catch{if(official)press=null}}

 canvas.onpointermove=e=>{if(press&&(!official||e.pointerId===press.id))angle=T.MathUtils.clamp(press.start-(e.clientX-press.x)/innerWidth*1.7,-.12,.59)}
 canvas.onpointerup=e=>{if(official&&(!press||e.pointerId!==press.id))return;if(press&&game.state.phase==='ready'&&(game.state.active!==4||noOtherAlly())&&Math.hypot(press.x-e.clientX,press.y-e.clientY)<10){const ray=new T.Raycaster(),rect=official?canvas.getBoundingClientRect?.():null,w=rect?.width||innerWidth,h=rect?.height||innerHeight;ray.setFromCamera({x:2*(e.clientX-(rect?.left||0))/w-1,y:1-2*(e.clientY-(rect?.top||0))/h},camera);const hits=foes.map((f,i)=>({i,h:f.hp?ray.intersectObject(f.root,true)[0]:null})).filter(x=>x.h).sort((a,b)=>a.h.distance-b.h.distance);if(hits.length)game.select(hits[0].i)}press=null};canvas.onpointercancel=e=>{if(!official||e.pointerId===press?.id)press=null};if(official)canvas.onlostpointercapture=e=>{if(e.pointerId===press?.id)press=null}
 let inSky221=false,inArk246=false,arkCaption246=null,chariotCaption247=null,inChariot247=false
 if(variant?.elijahIndex){chariotCaption247=document.createElement('aside');chariotCaption247.id='elijahCaption247';chariotCaption247.hidden=true;chariotCaption247.textContent='열왕기하 2:11 · 불수레의 승천';$('#hud').append(chariotCaption247)}
 let solCaption249=null;if(variant?.solomonIndex!=null){solCaption249=document.createElement("aside");solCaption249.id="solomonCaption249";solCaption249.hidden=true;$("#hud").append(solCaption249)}
 let danCaption248=null,inDaniel248=false
 if(variant?.danielIndex!=null){danCaption248=document.createElement('aside');danCaption248.id='danielCaption248';danCaption248.hidden=true;danCaption248.textContent='다니엘 6:22 · 천사의 보호';$('#hud').append(danCaption248)}
 function setDaniel248(yes){if(yes===inDaniel248)return;inDaniel248=yes;document.body.classList.toggle('danielAngel248',yes);if(danCaption248)danCaption248.hidden=!yes}
 function setChariot247(yes){if(yes===inChariot247)return;inChariot247=yes;document.body.classList.toggle('elijahChariot247',yes);if(chariotCaption247)chariotCaption247.hidden=!yes}
 if(variant?.noah246){arkCaption246=document.createElement('aside');arkCaption246.id='arkCaption246';arkCaption246.hidden=true;arkCaption246.textContent='창세기 6:14–16 · 구원의 방주';$('#hud').append(arkCaption246)}
 function setArk246(yes){if(yes===inArk246)return;inArk246=yes;document.body.classList.toggle('noahArk246',yes);if(arkCaption246){arkCaption246.hidden=!yes;arkCaption246.textContent=game.noah?.ark?.mode===3?"창세기 6:19–20 · 방주의 대행진":"창세기 6:14–16 · 구원의 방주"}}
 function setSky221(yes){if(yes===inSky221)return;inSky221=yes;document.body.classList.toggle('joshuaSky221',yes)}
 function reset(){if(official){const r=authority234.send('restart',{confirm:true});if(!r?.ok&&r?.reason==='stale')authority234.discard?.();return}impact225?.clear();setSky221(false);press=null;terminalSeen=false;last=0;hpNodes.forEach(({pop:b})=>{b.getAnimations?.().forEach(a=>a.cancel());text(b,'')});game.reset();veilEl.hidden=true;againEl.hidden=true;refresh();frame.start()}
 againEl.onclick=$('#reset').onclick=reset
 let partyCeiling221=0,partyWidth221=0,partyHeight221=0
 let lastViewport239='',rectsDirty239=true,rects239=[],rectKey239=''
 const viewportKey239=()=>[innerWidth,innerHeight,canvas.width,canvas.height].join('/')
 const dirtyRects239=()=>{rectsDirty239=true}
 const observer239=official&&globalThis.ResizeObserver?new ResizeObserver(dirtyRects239):null
 if(official)for(const el of [statusPanel,dock,banner238])if(el)observer239?.observe(el)
 function hudRects239(){
  if(!official)return null
  const key=[innerWidth,innerHeight,banner238?.hidden,lastBanner238].join('/')
  if(rectsDirty239||key!==rectKey239){rectsDirty239=false;rectKey239=key;rects239=[]
   for(const el of [statusPanel,dock,banner238]){if(!el||el.hidden)continue
    const r=el.getBoundingClientRect?.();if(r&&[r.left,r.right,r.top,r.bottom].every(Number.isFinite)&&r.right-r.left>1&&r.bottom-r.top>1)
     rects239.push({l:Math.floor(r.left),r:Math.ceil(r.right),t:Math.floor(r.top),b:Math.ceil(r.bottom)})
   }
  }
  return rects239
 }

 function draw(now,advance=true){game.jonah?.restoreLens(camera);game.noah?.ark?.restoreLens(camera);if(advance){const dt=last?Math.min(.19,(now-last)*.001):0;last=now;inGameTick=true;game.update(dt,canvas.height,camera.fov);inGameTick=false;if(pendingHud){pendingHud=false;refresh()}}const st=game.state,a=st.action
  setSky221(!!(variant?.skyCut221&&a?.actor===3&&a.kind===2&&variant.skyCut221(st.clock-a.t,reduceMotion)))
  if(advance&&terminalSeen&&st.clock-st.terminalAt>=1.1){veilEl.hidden=false;if(official&&!resultShown238){resultShown238=true;if(banner238)banner238.hidden=true;const r=authority234.send('resultShown238');if(!r?.ok&&r?.reason==='stale')authority234.discard?.()}frame.stop()
   // Rotation in the exact terminal park tick may already have cleared the
   // drawing buffer. Present the frozen result once for the new viewport.
   if(official&&!disposed&&!document.hidden&&innerWidth>0&&innerHeight>0&&viewportKey239()!==lastViewport239)frame.redraw()
   return
  }
  const {focus}=(variant?.camera??teamCamera210)(camera,{input:angle,manual,reduced:reduceMotion,kind:a?.kind??null,samson:a?.actor===1,t:a?st.clock-a.t:0,dur:a?.dur||1,zoom:st.zoom,active:st.active,allies,foes})
  impact225?.cameraKick(camera,st.clock);impact225?.frame(st.clock,camera)
  scene.fog.near=focus-2.6;scene.fog.far=focus+27;const hitAge=a?.hit?st.clock-a.enemy.hit:2,flash=!impact225&&hitAge>=0&&hitAge<.16?1.25*(1-hitAge/.16)**2:0
  if(finale238){const light=finale238.frame(st,{sky:inSky221,flash})
   if(light.restored!==wasRestored238){wasRestored238=light.restored;document.body.classList.toggle('edenRestored238',light.restored)}
   if(light.banner!==lastBanner238){lastBanner238=light.banner;banner238.hidden=!light.banner;if(light.banner){attr(banner238,'data-mode238',light.banner);text(bannerSmall238,light.banner==='phase'?'창세기 3장 · 두 번째 국면':'에덴동산 · 1-10');text(bannerTitle238,light.banner==='phase'?'깊어지는 유혹':'낙원의 회복 · 정화 완료')}}
  }else sun.intensity=sunStrength+flash
  const arkView=!!game.noah?.ark?.setCamera(camera);setArk246(arkView);if(!arkView&&a?.actor===5&&a.kind===3){const d=game.noah?.procession?.frameCamera(camera,st.clock-a.t,reduceMotion)||0;scene.fog.near+=d;scene.fog.far+=d}
  let chariotCut247=false;if(a&&variant?.elijahIndex!=null&&a.actor===variant.elijahIndex&&a.kind===3){const result=game.elijah?.chariot?.frameCamera(camera,st.clock-a.t,reduceMotion);chariotCut247=!!result?.cut;scene.fog.near+=result?.fog||0;scene.fog.far+=result?.fog||0}setChariot247(chariotCut247);const dan248=a&&a.actor===variant?.danielIndex&&a.kind===3?game.daniel?.frameCamera(camera,st.clock-a.t,reduceMotion):null;const danielCut248=!!dan248?.cut;setDaniel248(danielCut248);if(dan248?.light){sun.intensity*=1-.58*dan248.light;scene.fog.near+=36*dan248.light;scene.fog.far+=50*dan248.light}
  const sol249=a&&a.actor===variant?.solomonIndex?game.solomon?.frameCamera(camera,st.clock-a.t,reduceMotion):(game.solomon?.restoreLens(camera),null);const solomonCut249=!!sol249?.cut;scene.fog.near+=sol249?.fog||0;scene.fog.far+=sol249?.fog||0;document.body.classList.toggle('solomonCut249',solomonCut249);if(solCaption249){solCaption249.hidden=!solomonCut249;if(solomonCut249)solCaption249.textContent=a.kind===3?'열왕기상 10:18–20 · 상아의 왕좌':'역대하 7:1–3 · 성전의 영광'}
  const jon254=a&&a.actor===variant?.jonahIndex&&a.kind===2?game.jonah?.frameCamera(camera,st.clock-a.t,reduceMotion):null;const jonahCut254=!!jon254?.cut;scene.fog.near+=jon254?.fog||0;scene.fog.far+=jon254?.fog||0;document.body.classList.toggle('jonahCut254',jonahCut254)
  breeze.value=st.clock;pollen.rotation.y=st.clock*.027;pollen.position.y=Math.sin(st.clock)*.28
  const dest=official&&a?a.enemy:foes[st.target];ring.visible=!!dest?.hp&&!terminalSeen&&(st.active!==4||(noOtherAlly()&&(!st.action||st.action.finalStand)));if(ring.visible){if(variant?.army)ring.scale.setScalar(dest.boss224?1.72:variant.enemyScale);ring.position.copy(dest.root.position);ring.position.y=hill(ring.position.x,ring.position.z)+.045}
  // Reuse projection records across frames. Every field is assigned, including
  // guard coordinates that apply only at narrow widths and to live plant rigs.
  for(let i=0;i<units.length;i++){const v=units[i],p=proj[i],h=i<count?(i===2?variant.davidHeight+.11:i===3?variant.joshuaHeight+.11:i===4?variant.aaronHeight+.11:i===variant?.jonahIndex?variant.jonahHeight+.11:i===variant?.solomonIndex?variant.solomonHeight+.11:i===variant?.danielIndex?variant.danielHeight+.11:i===variant?.elijahIndex?variant.elijahHeight+.11:i===5&&variant.noah246?variant.noahHeight+.11:2.55):((variant?.army?v.row===0:i===count)?1.86:2.14)*(variant?.enemyScale??1)
   if(variant?.noah246||variant?.elijahIndex||variant?.danielIndex||variant?.solomonIndex||variant?.jonahIndex)p.noah246=i>=5&&i<count
   p.hidden=arkView||chariotCut247||danielCut248||solomonCut249||jonahCut254||!!v.storyAbsent234||!!(i>=count&&st.wave===3&&st.boss224&&(!official||v.boss224))||!v.hp&&st.clock-v.hit>.68;write(v.bar,'hidden',p.hidden)
   p.guardX223=p.guardY223=undefined
   // Hidden HP DOM/guard projections do not participate in visible label
   // placement. On reappearance all fields are filled on that same frame.
   if(official&&p.hidden){p.touch239=p.badges=false;continue}
   pt.copy(v.root.position);pt.y+=h;pt.project(camera)
   p.x=(pt.x+1)*innerWidth*.5;p.y=(1-pt.y)*innerHeight*.5
   if(i>=count&&(innerWidth<=340||innerHeight<470)&&v.hp&&v.getPlantRig223?.()){v.plantImpact223(pt).project(camera);p.guardX223=2*Math.round((pt.x+1)*innerWidth*.25);p.guardY223=2*Math.round((1-pt.y)*innerHeight*.25)}
   p.touch239=official&&i>=count&&!v.bar.disabled&&!p.hidden
   p.badges=!!(variant&&(i>=count&&v.venom||variant.roster218&&i<count&&(v.toxin218||official&&v.tempted238)||variant.noah246&&(v.noahWard246||v.noahWeak246)||v.elijahDef247||v.danielWard248||v.danielSeal248||v.solomonWisdom249||v.solomonJudgment249||v.jonahWeak254))
  }
  // Only the v221 wall opens this wide lens; its low HP chips may otherwise
  // fall behind the landscape party panel. Read once per cast or screen resize.
  const protect=variant?.spectacle221&&a?.actor===3&&a.kind===1&&innerWidth>=600&&innerHeight<470
  if(!protect)partyCeiling221=0
  else if(!partyCeiling221||partyWidth221!==innerWidth||partyHeight221!==innerHeight){partyWidth221=innerWidth;partyHeight221=innerHeight;const y=statusPanel?.getBoundingClientRect?.().top;partyCeiling221=Number.isFinite(y)&&y>0?Math.floor(y)-4:innerHeight-63}
  const placed=(variant?.bars??teamBars210)(proj,innerWidth,innerHeight,overlay219?.topInset()??0,partyCeiling221,hudRects239())
  units.forEach((v,i)=>{if(official&&proj[i].hidden)return;const b=placed[i],x=Math.round(b.x*2)/2,y=Math.round(b.y*2)/2;if(x!==v.barX229||y!==v.barY229){v.bar.style.transform='translate('+x+'px,'+y+'px) translate(-50%,-100%)';v.barX229=x;v.barY229=y}})
  renderer.render(scene,camera)
  if(official)lastViewport239=viewportKey239()
  if(!presented232){if(!firstFrame232(renderer)){boot232?.fail('draw');return}presented232=true;boot232?.ready()}
 }
 const release=game.dispose;let disposed=false
 const onResize239=()=>{
  rectsDirty239=true;press=null
  if(disposed||!presented232||document.hidden||boot232?.failed||innerWidth<1||innerHeight<1)return
  if(viewportKey239()!==lastViewport239)frame.redraw()
 }
 const unwatch=game.watchFrame216?.(({frozen,hidden})=>{if(frozen!==frameFrozen){frameFrozen=frozen;last=0;frame.suspend(frozen)}if(official){if(hidden)frame.cancelRedraw();else if(frozen)onResize239()}})
 if(official){window.addEventListener('resize',onResize239);window.addEventListener('pageshow',onResize239);document.addEventListener?.('visibilitychange',onResize239)}

 const hide=e=>{if(!e.persisted)dispose()}
 function dispose(){if(disposed)return;disposed=true;press=null;if(official){window.removeEventListener?.('resize',onResize239);window.removeEventListener?.('pageshow',onResize239);document.removeEventListener?.('visibilitychange',onResize239);observer239?.disconnect()}finale238?.restore();banner238?.remove();if(official)document.body.classList.remove('edenRestored238');impact225?.dispose();document.removeEventListener?.('pointerdown',onGesture225,true);document.removeEventListener?.('keydown',onGesture225,true);setSky221(false);setArk246(false);setChariot247(false);setDaniel248(false);arkCaption246?.remove();chariotCaption247?.remove();danCaption248?.remove();game.noah?.ark?.restoreLens(camera);unwatch?.();frame.dispose();if(variant?.spectacle221)document.body.classList.remove('team221');if(variant?.joshua220)document.body.classList.remove('team220');overlay219?.dispose();bossHud224?.dispose();release();disposeFoes?.();window.removeEventListener?.('pagehide',hide)}
 if(overlay219)game.dispose=dispose
 window.addEventListener('pagehide',hide)
 veilEl.hidden=true;refresh();frame.start();return game
}
