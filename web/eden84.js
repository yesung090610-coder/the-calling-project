const edenV84=f=>eden82(f)&&f.eden82>=3;
const edenNames84=[null,['가시덤불 A','가시덤불 B','가시덤불 C','엉겅퀴 A','엉겅퀴 B','엉겅퀴 C'],['갈퀴덤불 A','갈퀴덤불 B','갈퀴덤불 C','보라엉겅퀴 A','보라엉겅퀴 B','보라엉겅퀴 C']];
const edenRoute84=['에덴의 동쪽','가시덤불의 길','엉겅퀴의 가시비','덩굴 휘감기','cut','가시비','seal','#a6ddac','leaf'];
const edenRear84=f=>edenRearSlots83.filter(k=>f.field?.escorts?.[k-1]>0);
function edenIntent84(f,muted){
 const w=edenKitWave107(f),turn=waveTurn44(f),rear=edenSwarm83(f)?edenRear84(f):[],anchor=edenAnchor82(f);
 const open=!muted&&!f.silence&&!threatened35(f,'silence');
 let pattern=w===1?'vine':w===2?'thorn':'bite';
 if(w<3){
  if(rear.length&&!shield32(f))pattern='dart';
  if(w===2&&rear.length&&turn%2===1&&open)pattern='rain';
 }else if(edenKit93(f)){
  const beat=secondPhase(f)?f.turn-phaseStart35(f):turn;
  pattern=edenPlan93(f,open,beat);
 }else if(open){
  const beat=secondPhase(f)?f.turn-phaseStart35(f):turn;
  if(secondPhase(f)?beat%3===0:beat%4===3)pattern='coil';
  else if(secondPhase(f)?beat%3===1:beat%4===1)pattern='gaze';
 }
 const def={vine:['덩굴 휘감기','cut','전열 우선',1,0],thorn:['가시 후려치기','cut','전열 우선',1,0],dart:['엉겅퀴 가시탄','arrow','후열 우선',1,0],rain:['엉겅퀴 가시비','seal','게이지 최다 우선',3,1],bite:['뱀의 날쌘 물기','cut','전열 우선',1,0],coil:['똬리 돌진','spear','전열 우선',2,1],gaze:['유혹의 눈빛','rose','후열 우선',1,1]}[pattern];
 let [name,art,tip,hits,special]=def??['선악과의 유혹','seal','게이지 최다 우선',1,1];
 if(edenKit93(f)){name=edenSkills93[pattern].name;if(pattern==='coil'){tip='아군 전체';hits=1;}}
 return {name,art,projectile:art,tip,hits,special:!!special,edenAnchor:anchor,edenPattern84:pattern,edenSource84:pattern==='rain'||pattern==='dart'?rear.at(-1):w===3?0:anchor};
}
const edenExtra84={rain:6,coil:6,gaze:3,fruit:4};
function edenPower84(f){
 if(edenV85(f))return edenPower85(f,intent31(f));
 const w=edenKitWave107(f),m=intent31(f),n=size30(),extra=edenExtra84[m.edenPattern84]||0;
 return (w===1?2+(n>1&&escortPower(f)>2?2:0):w===2?2+(n>1?2:0)+(m.edenPattern84==='dart'?1:0):6+(secondPhase(f)?2:0)+Math.min(2,escortPower(f)))+extra;
}
function edenCut84(f,m,strikes,skill,reply,tags){
 const p=m.edenPattern84;
 if(p==='fruit'&&skill&&strikes.some(h=>h.k===m.edenAnchor&&h.damage>0)){m.edenCut=true;tags.push('선악과의 유혹 차단');return 0;}
 if((p!=='rain'&&(p!=='gaze'||!skill))||!strikes.some(h=>h.k===m.edenAnchor&&h.damage>0))return reply;
 m.edenCut=true;tags.push(p==='rain'?'가시비 차단 · 예고 차단':'유혹 차단 · 예고 차단');
 return Math.max(0,reply-(edenExtra84[p]||0)-(p==='rain'?edenRainBonus111(f):0));
}
function edenGaze84(f,i=null){const a=f?.edenGaze84;return edenV84(f)&&f.front44?.wave===3&&Array.isArray(a)&&a[1]>=f.turn&&(i==null||a[0]===i)?a:null;}
// Shared pure target candidate: the 3D camera can follow the exact same
// canonical temptation redirect before a swing, without consuming the mark.
function edenRedirectTarget238(f,mark){return [1,2,3,4,5,6,0].find(k=>k!==mark&&canAim32(f,k))}
function edenRedirect84(f,i,mark,damage,tags){
 if(damage<=0||!edenGaze84(f,i))return {mark,damage};
 delete f.edenGaze84;
 const other=edenRedirectTarget238(f,mark);
 if(other!=null){tags.push('유혹 · '+edenFoe82(f,other)+'로 조준 변경');return {mark:other,damage}}
 tags.push('유혹 · 공격 피해 −25%');return {mark,damage:Math.max(1,Math.floor(damage*.75))};
}
function edenAfter84(f,m,target,tags){
 if(!edenV84(f))return;
 if(m.edenPattern84==='gaze'&&!m.stopped&&!m.edenCut&&f.enemy&&f.field.hp[target]>0&&!edenGaze84(f)){
  f.edenGaze84=[target,f.turn+size30()+1];tags.push(allies[target][0]+' · 유혹 표식');m.edenGazed84=true;
 }
 if(f.edenGaze84&&(!f.enemy||!f.hp||!f.field.hp[f.edenGaze84[0]]||f.edenGaze84[1]<=f.turn))delete f.edenGaze84;
}
function edenGuide84(f){
 if(!f.hp||!f.enemy)return '';
 const w=edenKitWave107(f),m=intent31(f),p=m.edenPattern84,k=m.edenAnchor??0,label=edenFoe82(f,k),a=edenGaze84(f);
 const [head,tip]=p==='rain'?[edenRainBonus111(f)?'강한 가시비 예고':'가시비 예고','금빛 표적 '+label+'에 평타나 공격 스킬을 맞혀 가시비를 끊어.']:p==='gaze'?['유혹의 눈빛','금빛 표적 '+label+'에 공격 스킬을 맞혀 유혹을 끊어.']:p==='coil'?['똬리 돌진','전열을 향해 강하게 돌진해. 보호막이나 회복으로 대비해.']:w<3?shield32(f)?['전열 잠금','앞 덤불을 모두 걷어야 뒤 엉겅퀴를 조준할 수 있어.']:['후열 조준','엉겅퀴는 먼 거리에서 가시를 던져.']:['에덴의 뱀','유혹에는 공격 스킬을, 돌진에는 보호를 준비해.'];
 return (edenKit93(f)?edenGuide93(f,p,label):`<div class="edenGuide82${m.special?' alert82':''}"><b>${head}</b><span>${tip}</span></div>`)+(a?`<div class="edenGaze84"><b>${allies[a[0]][0]} · 유혹 표식</b><span>다음 공격은 다른 조준 가능 적에게 향해. 다른 적이 없으면 공격 피해가 25% 줄어.</span></div>`:'');
}
function edenPlant84(f,k,label){
 const rear=k>=4,mark=edenMarked82(f,k),w=edenKitWave107(f),id=`eden84-${w}-${k}`,tan=w===2?'#e2ae77':'#c9a36f',lime=mark?'#ffe5a0':'#a4bf76';
 const grad=(key,a,b,c)=>`<linearGradient id="${id}-${key}" x2=".8" y2="1"><stop stop-color="${a}"/><stop offset=".42" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>`;
 const defs=grad('twig',lime,tan,'#40342f')+grad('bloom',mark?'#f8dbae':'#e8b7ed','#9456b9','#38264f')+grad('stem','#b5cc8b','#56715a','#243831');
 const leaf=(x,y,r,s)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0l-8-7 2-4-5-5 4-4-2-8 8 4 3-2 3 6 5 2-2 5 1 4-5 5Z" fill="url(#${id}-stem)" stroke="#253c34" stroke-width="1.15"/><path d="M0 0Q4-13-8-27m8 15-5-5m5 2 5-4" fill="none" stroke="#d9df8b" stroke-width="1.1"/></g>`;
 const bloom=(x,y,s,r)=>`<g class="edenFlower84" transform="translate(${x} ${y}) scale(${s})"><g transform="rotate(${r})"><path d="M-11 4l-8-4 6-1-3-9 5 3 0-10 4 5 3-11 3 7 5-9 1 8 6-5-1 9 7-3-3 7 6 1-7 8Z" fill="url(#${id}-bloom)" stroke="#54385e" stroke-width="1.3"/><path d="m-13 0 4 9 10 6 10-5 4-10-6 5 0-5-5 4-3-2-4 3-5-5-1 4Z" fill="url(#${id}-stem)" stroke="#324e43" stroke-width="1.2"/><path d="m-7-10 2 8m4-15 1 11m5-13-1 10m7-6-3 9m-8 10v6m5-5-2 7" stroke="#f7c9f5" stroke-opacity=".7" stroke-width="1.15" fill="none"/></g></g>`;
 const shift=(k%3-1)*4;
 const thornBranches=['M48 91Q27 72 24 53T8 30','M57 92Q33 73 40 48T32 18','M64 90Q49 70 64 49T59 16','M67 92Q70 69 89 63T105 38','M66 93Q46 78 62 70T85 36','M61 95Q80 80 102 86'];
 const thorn=thornBranches.map((d,j)=>`<g class="brambleStem116"><path d="${d}" fill="none" stroke="#293130" stroke-width="${j%2?10:8}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="url(#${id}-twig)" stroke-width="${j%2?7:5}" stroke-linecap="round"/></g>`).join('');
 const art=rear?`<g class="edenThistle84"><path d="M54 91Q34 91 25 98M61 92Q78 90 95 98" fill="none" stroke="#293e36" stroke-width="7" stroke-linecap="round"/>${['M59 96Q59 73 64 56T65 25','M58 86Q38 72 34 53','M59 83Q78 70 88 48'].map(d=>`<g class="brambleStem116"><path d="${d}" fill="none" stroke="#293e36" stroke-width="7" stroke-linecap="round"/><path d="${d}" fill="none" stroke="url(#${id}-stem)" stroke-width="4.5"/></g>`).join('')}${leaf(44,73,-59,.85)}${leaf(68,72,56,1.02)}${leaf(59,60,-30,.83)}${leaf(77,60,58,.64)}${bloom(34,49,.78,-23)}${bloom(89,44,.84,16)}${bloom(65+shift,29,1.08,shift*2)}</g>`:`<g class="edenBramble84" transform="translate(${shift} 0)"><path d="M68 91Q23 105 10 83m76 12q20-12 24-7" fill="none" stroke="#586743" stroke-width="4"/><g class="edenTendril84">${thorn}<path fill="${mark?'#ffdf98':'#d8aa74'}" stroke="#6e5037" d="m22 53-14-8 14 1m11 23-18-4 15-2m13-15-8-17 12 12m4 22 4-17 5 13m5-17 15-10-11 14m11 20 15-2-12 7m7-32 12-10-8 15m-31-8 1-13 6 10m-4 52 13-11-8 13"/><path d="M29 64l3-4m16 12 6-7m16 12 6-4m-11-23 2-7m-30 6 3-6m49 18 6-5" fill="none" stroke="#f3c99e" stroke-opacity=".7" stroke-width="1.45"/>${leaf(30,64,-62,.55)}${leaf(45,38,31,.72)}${leaf(80,59,54,.73)}${leaf(62,58,-30,.63)}</g></g>`;
 return `<svg class="edenArt82 bramble116 ${rear?'edenRearArt84':'edenFrontArt84'}" viewBox="0 0 120 112" role="img" aria-label="${label}"><defs>${defs}</defs><ellipse cx="60" cy="97" rx="50" ry="9" fill="#111c1a" opacity=".53"/>${art}</svg>`;
}
function serpentAim120(rig,target){
 if(!target?.getBoundingClientRect)return
 const r=rig.getBoundingClientRect(),t=target.getBoundingClientRect()
 const dx=t.left+t.width*.5-(r.left+r.width*.264),dy=t.top+t.height*.44-(r.top+r.height*.41)
 const distance=Math.hypot(dx,dy)||1
 rig.style.setProperty('--sight-x',4*dx/distance+'px')
 rig.style.setProperty('--sight-y',4*dy/distance+'px')
}
function edenGateArt84(suffix=''){
 const wings=(x,flip)=>`<g transform="translate(${x} 0) scale(${flip} 1)"><path d="M6 89Q23 40 91 39Q82 56 47 73L79 67Q58 92 26 95L58 94Q41 108 27 106L15 138Z" fill="#8aaf94" stroke="#d4dfb2" stroke-width="2"/><path d="M13 92Q39 67 81 44M22 99Q46 83 74 71M24 107l30-10" fill="none" stroke="#fbeca8" stroke-opacity=".75" stroke-width="2"/><path d="M12 71Q29 70 33 93L30 144H-12l3-51Z" fill="#35465b" stroke="#9a9d91" stroke-width="2"/><path d="M-7 84Q8 100 28 88L24 104 8 114 -7 104Z" fill="#b6b18d"/><path d="M1 59Q12 44 21 60L18 76 10 81 2 75Z" fill="#d5ad88" stroke="#564e52" stroke-width="2"/><ellipse cx="10" cy="56" rx="16" ry="6" fill="none" stroke="#ebd895" stroke-width="2.5"/></g>`;
 return `<svg viewBox="0 0 400 168" role="img" aria-label="동산 문 바깥으로 이어지는 길과, 생명나무로 가는 길을 지키는 그룹들"><defs><linearGradient id="eden-end-bg84" x2="0" y2="1"><stop stop-color="#142629"/><stop offset="1" stop-color="#4f593a"/></linearGradient><radialGradient id="eden-end-glow84"><stop stop-color="#ffdc83" stop-opacity=".8"/><stop offset=".85" stop-color="#eda661" stop-opacity="0"/></radialGradient></defs><rect width="400" height="168" fill="url(#eden-end-bg84)"/><circle cx="200" cy="79" r="80" fill="url(#eden-end-glow84)"/><path d="M148 126V64Q200 20 252 64V126M149 125H251M162 123V67Q200 32 238 67V123" fill="none" stroke="#c9b47c" stroke-width="5"/><path d="M183 123L125 168H280l-63-45Z" fill="#9f8462" opacity=".59"/>${wings(95,1)}${wings(305,-1)}<circle cx="200" cy="89" r="36" fill="none" stroke="#ea9c54" stroke-dasharray="13 6 4 7" opacity=".62"/><g class="edenSword84"><path d="M200 51l10 16-5 31h-10l-5-31Z" fill="#fff1ae" stroke="#f29b43" stroke-width="3"/><path d="M193 106Q182 89 193 81q-1-13 6-22l-3 12 6 8 4-13q18 24 1 39" fill="none" stroke="#ffac66" stroke-width="2"/><path d="M187 99h26m-13 0v14" stroke="#ffe386" stroke-width="4" stroke-linecap="round"/></g></svg>`.replaceAll('eden-end-bg84','eden-end-bg84'+suffix).replaceAll('eden-end-glow84','eden-end-glow84'+suffix);
}
function edenEnding84(f){
 if(!edenV84(f)||f.enemy)return '';
 return `<aside class="edenEnd84" aria-label="에덴 동쪽을 지키는 그룹들과 불칼">${edenGateArt84()}<div><small>에필로그 · 창세기 3:22–24</small><h3>닫힌 동산, 동쪽으로</h3><p>하나님은 사람을 동산 밖으로 내보내셨어. 동쪽에는 그룹들과 사방으로 도는 불칼을 두어 생명나무로 가는 길을 지키게 하셨어.</p><small>그룹들은 전투 상대가 아니야.</small></div></aside>`;
}
function plantCaster126(f,m){
 const alive=slots=>slots.filter(k=>f.field.escorts[k-1]>0);
 const front=alive([1,2,3]),rear=alive([4,5,6]),wanted=plantKey101(m),melee=wanted==='vine'||wanted==='thorn';
 const preferred=melee?front:rear,ids=preferred.length?preferred:melee?rear:front;
 if(!ids.length)return null;
 const key=preferred.length?wanted:melee?'dart':edenKitWave107(f)===1?'vine':'thorn';
 const k=ids.includes(m.edenSource84)?m.edenSource84:ids[melee?0:ids.length-1];
 return {key,k};
}
function edenMotion84(stage,major,target,f,m,pace,later,hit,number,shake){
 if(m.stopped){edenSyncVenom96(stage,f,m);return;}
 const p=m.edenPattern84,swarm=edenSwarm83(f),source=major;
 const gaze=p==='gaze'&&!m.edenCut,coil=p==='coil';
 const kit=edenKit93(f)&&!m.edenCut;
 const at=edenContact101(f,m);
 if(swarm){
  const cast=plantCaster126(f,m);
  const who=cast&&stage.querySelector('[data-enemy="'+cast.k+'"]:not([hidden])');
  const melee=cast&&(cast.key==='vine'||cast.key==='thorn');
  const strike=who&&(melee?brambleLash116(stage,who,target,pace,at,cast.key):plantFx101(stage,who,target,cast.key,pace));
  later(at,()=>{
   const contacted=strike?.(hit>0);
   if(!hit){if(contacted)edenLanded85(stage,target,f,m,0,pace,0,true);return}
   edenLanded85(stage,target,f,m,hit,pace);
   if(!melee)shake(target);
  });
  return;
 }
 const contactFx=kit&&(p==='bite'?hit>0:p==='fruit'?hit>0||m.edenGazed84:m.edenImpactIds94?.length)?edenSkillFx93(stage,source,edenSkillTargets93(stage,m,target),p,pace,at):null;
 // The rig is a rendering-only child. Reuse the exact contact clock used by HP.
 const rig=edenV84(f)&&f.front44?.wave===3&&!swarm&&(p==='bite'||coil||kit&&p==='fruit')&&(hit>0||m.edenImpactIds94?.length||m.edenGazed84)&&!m.edenCut?source?.querySelector('.edenSerpentRig92'):null;
 const recover=kit?(coil?575:p==='bite'?420:350):300;
 if(rig){
  serpentAim120(rig,target);
  if(p==='bite'&&rig.classList?.contains('serpent122')&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
   rig.querySelector('.edenRigTail92')?.animate?.([
    {transform:'none'},{transform:'rotate(-10deg)',offset:.35},
    {transform:'rotate(5deg)',offset:.65},{transform:'none'}
   ],{duration:(at+recover)/pace,easing:'ease-in-out'})
   rig.querySelector('.iris120')?.animate?.([{opacity:1},{opacity:.12,offset:.31},{opacity:1,offset:.46},{opacity:1}],{duration:at/pace})
  }
  rig.style.setProperty('--serpent-warn-ms',at/pace+'ms');
  rig.style.setProperty('--serpent-strike-ms',recover/pace+'ms');
  rig.dataset.edenStyle95=kit?p:'';
  rig.setAttribute('data-serpent-motion','warn');
 }
 const box=stage.getBoundingClientRect(),point=(u)=>{const r=u.getBoundingClientRect();return [r.left-box.left+r.width*.5,r.top-box.top+r.height*.44]};
 const head=source?.querySelector(gaze?'.edenHead83,.edenRigFace92':'.edenHead83');
 if(coil&&!rig)source?.querySelector('.edenCoil84')?.animate?.([{transform:'none'},{transform:'translate(5px,2px) scale(.83,.86)',offset:.32},{transform:'translate(-12px,-2px) scale(1.19,1.05)',offset:.75},{transform:'none'}],{duration:(at+180)/pace,delay:70/pace,easing:'cubic-bezier(.25,.05,.37,1)'});
 if(coil&&!rig)head?.animate?.([{transform:'none'},{transform:'translate(9px,7px) rotate(26deg) scale(.84)',offset:.47},{transform:'translate(-25px,-6px) rotate(-24deg) scale(1.15)',offset:.75},{transform:'none'}],{duration:(at+185)/pace,easing:'cubic-bezier(.3,0,.42,1)'});
 else if(gaze)head?.animate?.([{transform:'none'},{transform:'translate(2px,-8px) rotate(18deg)',offset:.28},{transform:'translate(2px,-8px) rotate(18deg)',offset:.78},{transform:'none'}],{duration:(at+150)/pace,easing:'ease-out'});
 else if(!swarm&&!rig)head?.animate?.([{transform:'none'},{transform:'translate(-11px,-1px) rotate(-9deg)',offset:.62},{transform:'none'}],{duration:(at+125)/pace});
 if(box.width&&box.height&&source&&target&&(gaze||coil&&!kit)){
  const [x,y]=point(source),[a,b]=point(target),wrap=document.createElement('i');wrap.className='edenBurst83 edenAttack84';wrap.setAttribute('aria-hidden','true');stage.append(wrap);
  if(coil&&!kit){
   const dx=a-x,dy=b-y,arc=coil?32:14,sty=coil?'#ffe1a1':'#c4ab74';
   wrap.innerHTML=`<svg viewBox="0 0 ${box.width} ${box.height}" aria-hidden="true"><path pathLength="1" fill="none" stroke="#2d342e" stroke-width="${coil?12:8}" stroke-linecap="round" d="M${x} ${y}q${dx*.35} ${dy*.4-arc} ${dx*.55} ${dy*.5-arc*.3}T${a} ${b}"/><path pathLength="1" fill="none" stroke="${sty}" stroke-width="${coil?5:3.8}" stroke-linecap="round" d="M${x} ${y}q${dx*.35} ${dy*.4-arc} ${dx*.55} ${dy*.5-arc*.3}T${a} ${b}"/></svg>`;
   for(const path of wrap.querySelectorAll('path'))path.animate([{strokeDasharray:'1 1',strokeDashoffset:1,opacity:0},{strokeDashoffset:.25,opacity:.84,offset:.58},{strokeDashoffset:0,opacity:.9,offset:.8},{strokeDashoffset:0,opacity:0}],{duration:(at+125)/pace,fill:'both',easing:'ease-out'});
  }else if(gaze){
   const dx=a-x,dy=b-y;wrap.innerHTML=`<svg viewBox="0 0 ${box.width} ${box.height}" aria-hidden="true"><path d="M${x} ${y}q${dx*.47} ${dy*.55-24} ${dx} ${dy}" fill="none" stroke="#edbaff" stroke-width="2" stroke-dasharray="3 7"/></svg>`;
   wrap.firstElementChild?.animate?.([{opacity:0},{opacity:.9,offset:.3},{opacity:.65,offset:.78},{opacity:0}],{duration:(at+130)/pace,fill:'both'});edenSpark83(stage,source,pace,'whisper');
  }
  setTimeout(()=>wrap.remove(),(at+250)/pace);
 }
 later(at,()=>{contactFx?.();if(m.edenHitRows93){if(rig)rig.setAttribute('data-serpent-motion','strike');edenSkillContact93(stage,f,m,pace,shake);return;}if(m.edenGazed84)edenSpark83(stage,target,pace,'whisper');if(!hit)return;rig?.setAttribute('data-serpent-motion','strike');if(!m.edenGazed84)edenSpark83(stage,target,pace,gaze?'whisper':'rust');if(edenV84(f))edenLanded85(stage,target,f,m,hit,pace);else number(target,'−'+hit,'#ffa88a');shake(target);});
 if(rig)later(at+recover,()=>{
  rig.removeAttribute('data-serpent-motion');delete rig.dataset.edenStyle95;
  rig.style.removeProperty('--sight-x');rig.style.removeProperty('--sight-y');
  rig.style.removeProperty('--serpent-warn-ms');
  rig.style.removeProperty('--serpent-strike-ms');
 });
}
