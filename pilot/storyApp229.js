import {connectEdenStory229} from '../web/edenStoryClient229.js'
import {makePresentation229,HERO_IDS229} from './storyProtocol229.js'
import {createStoryView229} from './storyScene229.js'
export async function mountStory229(dlg,{stage,unlocked,party,eden,sound=true,signal,onClose}){
 const game=dlg.querySelector('.svGame229'),intro=dlg.querySelector('.svIntro229'),title=dlg.querySelector('h2')
 const opts={auto:false,speed:1,paused:false,sound},allowStage=n=>n>=1&&n<=10&&(unlocked.has(n)||stable?.status==='win'&&stable.next===n)
 let closed=false,faulted=false,view=null,channel=null,timer=0,stable=null,busy=true
 game.innerHTML='<div class="svInfo229"><b></b><span></span><em>내 편성 시험 · 저장/보상 없음</em></div><div class="svField229"><canvas aria-label="에덴 스토리 3D 전장"></canvas><div class="svLabels229" aria-hidden="true"></div></div><div class="svPanel229"><div class="svRoster229" aria-label="내 시험 편성과 체력"></div><div class="svCtrl229"><select aria-label="공격 대상"></select><button type="button" data-p="auto" aria-pressed="false">자동</button><button type="button" data-p="speed" aria-label="재생 속도 1배">1×</button><button type="button" data-p="pause" aria-pressed="false">멈춤</button><button type="button" data-p="sound" aria-label="효과음">소리</button></div><div class="svSkills229" aria-label="행동 선택"></div><div class="svMsg229" role="status">선택한 편성과 에덴 전장 불러오는 중…</div><div class="svResult229"></div></div>'
 const q=s=>game.querySelector(s),msg=q('.svMsg229'),field=q('.svField229'),target=q('select'),skills=q('.svSkills229'),res=q('.svResult229'),btn=(name,cb)=>{const b=document.createElement('button');b.type='button';b.textContent=name;b.onclick=cb;return b},auto=q('[data-p=auto]'),spd=q('[data-p=speed]'),pause=q('[data-p=pause]'),sfx=q('[data-p=sound]');sfx.setAttribute('aria-pressed',String(opts.sound));sfx.onclick=()=>{opts.sound=!opts.sound;sfx.setAttribute('aria-pressed',String(opts.sound));view?.setMuted(!opts.sound)}
 intro.hidden=true;game.hidden=false
 function stopTimer(){clearTimeout(timer);timer=0}
 function schedule(){stopTimer();if(!closed&&opts.auto&&!opts.paused&&!busy&&!document.hidden&&stable?.status==='active')timer=setTimeout(()=>{timer=0;if(!closed&&!document.hidden&&!busy&&!opts.paused)channel.request('autoStep')},300/opts.speed)}
 function enabled(){if(faulted)return;target.disabled=busy||opts.paused||stable?.status!=='active';for(const b of skills.children)b.disabled=busy||opts.paused||b.dataset.allowed!=='1';for(const b of res.children)if(b.tagName==='BUTTON'&&b.dataset.retry)b.disabled=busy||opts.paused;auto.disabled=!stable||stable.status!=='active';schedule()}
 function error(reason,fatal=true){if(closed)return;stopTimer();opts.auto=false;auto.setAttribute('aria-pressed','false')
  if(fatal){faulted=true;busy=true;msg.textContent='3D 미리보기를 계속할 수 없어요. 기존 2D 전투/기록에는 영향이 없어요.';skills.replaceChildren();sfx.disabled=target.disabled=auto.disabled=pause.disabled=spd.disabled=true;res.replaceChildren(btn('2D 지도 돌아가기',onClose));view?.cancel()}
  else{msg.textContent='지금은 선택할 수 없는 행동이에요. 다른 행동을 골라 주세요.';enabled()}}
 function show(s){if(closed)return;stable=s;title.textContent='에덴 1-'+s.stage+' · 3D 미리보기'
 q('.svInfo229 b').textContent='웨이브 '+s.wave+'/3 · 턴 '+s.turn;q('.svInfo229 span').textContent=s.boss?'유혹의 뱀 · '+s.boss.phase+'단계 · 유혹 '+s.boss.gauge+'/'+s.boss.maxGauge:s.planned?.name?'적 예고: '+s.planned.name:'에덴동산'
 const roster=q('.svRoster229');roster.replaceChildren(...s.allies.map(a=>{const d=document.createElement('span');d.className=a.hp<=0?'svDown229':a.canAct?'svActive229':'';d.textContent=a.empty?'빈 자리':a.name+' '+(a.hp>0?a.hp:'쓰러짐')+(a.poison?' ☠':'')+(a.tempted?' ◈':'');d.title=a.empty?'빈 자리':a.name+' Lv.'+a.lv+' · 체력 '+a.hp+'/'+a.maxHp+' · 게이지 '+a.gauge+(a.poison?' · 중독':'');return d}))
 target.replaceChildren(...s.enemies.filter(e=>e.hp>0).map(e=>{const o=document.createElement('option');o.value=e.id;o.selected=e.id===s.aim;o.disabled=!e.canAim;o.textContent=(e.kind==='boss'?'보스':e.row==='front'?'전열 '+(e.slot%3+1):'후열 '+(e.slot%3+1))+' · Lv.'+e.lv+' '+e.name+' '+e.hp+'/'+e.maxHp+(e.marked?' · 표식':'')+(e.canAim?'':' · 잠김');return o}));skills.replaceChildren();res.replaceChildren()
 if(s.status==='active'){const a=s.allies[s.actor];msg.textContent=a.name+' 차례 · 게이지 '+a.gauge+(s.field?.ward?' · 파티 보호 '+s.field.ward:'')
 function add(label,can,act,detail){const b=btn(label,act);b.dataset.allowed=can?'1':'0';b.title=detail||label;skills.append(b)}
 add('기본 공격',a.canAct,()=>channel.request('cast',{actor:s.actor,skill:0,target:s.aim}))
 a.skills.forEach((v,i)=>add(v.name,v.canUse,()=>channel.request('cast',{actor:s.actor,skill:i+1,target:s.aim,variant:v.variant}),v.canUse?v.name:'현재 사용할 수 없음: '+v.name))
 for(const duo of s.combos.filter(d=>d.actor===s.actor))add('연계 · '+duo.name,true,()=>channel.request('cast',{actor:s.actor,skill:1,pair:duo.index,target:s.aim}))
 }else{opts.auto=false;auto.setAttribute('aria-pressed','false');msg.textContent=s.status==='win'?'시험 전투 승리 · 실제 보상이나 지도 해금은 없어요.':'시험 전투 패배 · 실제 기록은 변경되지 않았어요.'
 if(s.status==='defeat'){const b=btn('같은 시험 다시',()=>channel.request('retry'));b.dataset.retry='1';res.append(b)}
 if(s.status==='win'&&s.runStars!=null){const stars=[1,2,4].filter(v=>s.runStars&v).length,out=document.createElement('span');out.textContent='이번 시험 '+('★'.repeat(stars))+('☆'.repeat(3-stars));out.setAttribute('aria-label','시험 클리어 별 '+stars+'개');res.append(out)}
 if(s.status==='win'&&s.syntheticOutcome?.credited===false){const x=s.syntheticOutcome,b=document.createElement('span');b.textContent='시험 계산: 골드 +'+x.gold+' · XP +'+x.xp+' · 말씀 +'+x.words+' (실제 지급 없음)';res.append(b)}
 if(s.status==='win'&&s.next&&allowStage(s.next)){const b=btn('다음 시험 1-'+s.next,()=>channel.request('next'));b.dataset.retry='1';res.append(b)}
 if(s.status==='win'){const q=btn('같은 시험 한 번 더',()=>channel.request('replay'));q.dataset.retry='1';res.append(q)}res.append(btn('2D 지도로',onClose))}enabled()}
 function visibility(){if(document.hidden)stopTimer();else schedule()}
 function dispose(){if(closed)return;closed=true;stopTimer();document.removeEventListener('visibilitychange',visibility);signal.removeEventListener('abort',dispose);channel?.dispose();view?.cancel()}
 signal.addEventListener('abort',dispose,{once:true});try{
 view=await createStoryView229(field,{stage,signal,roster:party.line,sound,onSelect:id=>{if(!opts.paused)channel?.request('aim',{target:id})},onCue:t=>{msg.textContent=t},onFailure:r=>{channel?.dispose();error(r)}})
 if(closed||signal.aborted){view.cancel();throw Error('closed')}
 channel=makePresentation229({connect:connectEdenStory229,render:view,onState:show,onBusy:b=>{busy=b;enabled()},onError:error,allowStage})
 game.addEventListener('click',()=>{if(opts.sound)view.unlock()},{capture:true,signal});target.onchange=()=>channel.request('aim',{target:Number(target.value)});auto.onclick=()=>{opts.auto=!opts.auto;auto.setAttribute('aria-pressed',String(opts.auto));schedule()};spd.onclick=()=>{opts.speed=opts.speed===1?2:1;spd.textContent=opts.speed+'×';spd.setAttribute('aria-label','재생 속도 '+opts.speed+'배');view.setSpeed(opts.speed);schedule()}
 pause.onclick=()=>{opts.paused=!opts.paused;pause.textContent=opts.paused?'계속':'멈춤';pause.setAttribute('aria-pressed',String(opts.paused));view.setPaused(opts.paused);enabled()}
 document.addEventListener('visibilitychange',visibility);channel.request('init',{stage,roster:party.line,party,eden})
 }catch(e){dispose();throw e}return{dispose}
}
