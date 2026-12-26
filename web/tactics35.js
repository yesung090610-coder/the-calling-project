// Spell scope is authored per companion, not inferred from class or the current deck.
const spellBook35=[
 ['single','silence'],['allies',''],['allies','ward'],['row','stun'],
 ['enemies','weaken'],['single','stun'],['allies','ward'],['allies',''],
 ['allies','ward'],['single','silence'],['allies',''],['allies','ward'],
 ['enemies','weaken'],['enemies','stun'],['allies','ward'],['row','bleed'],
 ['row','silence'],['enemies','silence'],['enemies','bleed'],['allies',''],
 ['allies','ward'],['single','bleed'],['enemies','weaken'],['enemies','silence'],
 ['allies',''],['allies','ward'],['single','bleed'],['enemies','weaken'],
 ['allies','ward'],['row','bleed'],['allies',''],['row','silence']
]
const scope35={single:'단일 집중',row:'같은 줄 공격',enemies:'조준 가능한 적 전체',allies:'아군 전체 지원'}
const effects35={
 bleed:['출혈','◆','다음 2턴 적 HP −3'],stun:['기절','✦','보스가 이번 반격을 건너뜀 · 다음 턴에는 기절 저항'],
 silence:['침묵','◈','보스 전용기를 2턴 동안 평타로 바꿈'],
 weaken:['약화','▼','보스가 주는 피해 −25% · 2턴'],ward:['보호막','⬡','2턴 동안 반격 피해 흡수']
}
const phaseBook35=[
 ['거인의 분노','대지를 울리는 내려치기','stone',3,'전열 집중','#ffab80'],
 ['추격 명령','홍해의 전차 돌격','wheel',2,'전열 집중','#ffdb90'],
 ['왕명 봉쇄','검은 인장의 선고','seal',2,'게이지 최다 우선','#d6b4ff'],
 ['궁정의 음모','독가시의 장막','rose',3,'후열 우선','#ff9bbb'],
 ['풀무불 격앙','일곱 배의 불길','fire',3,'체력 최다 우선','#ff9351'],
 ['왕좌의 질투','왕관의 심판','crown',2,'체력 최저 우선','#ffc695'],
 ['포위 강화','성문의 파쇄','spear',3,'전열 집중','#cfdefe'],
 ['왕의 마지막 추격','전차 위의 화살비','arrow',3,'후열 우선','#b9f4c8'],
 ['철 병거 총집결','폭풍의 병거','iron',3,'전열 집중','#a6ceff'],
 ['반역의 고조','붉은 깃발의 추격','flag',2,'게이지 최다 우선','#ffa3aa']
]
const depthPhases35=[
 ['바람이 거세지다','바다의 격랑','wheel',2,'전열 집중','#8ee7ff'],
 ['성벽의 마지막 저항','성벽의 화살비','arrow',3,'후열 우선','#ffd2a0'],
 ['사자 굴의 포효','세 갈래 발톱','claw',3,'전열 집중','#ebbd72'],
 ['풀무의 열기','불꽃의 파도','fire',3,'체력 최다 우선','#ff9b65'],
 ['거인의 분노','대지를 울리는 내려치기','stone',3,'전열 집중','#ffab80'],
 ['광야의 회오리','모래의 장막','sand',3,'전열 집중','#ffdfb0']
]
const phase35=f=>eden82(f)?edenPhase82:dungeon26(f)?depthPhases35[f.depth]:phaseBook35[f.i]
const phaseStart35=f=>f.phaseTurn35??f.turn
const phaseSpecial35=f=>secondPhase(f)&&(f.turn-phaseStart35(f))%2===0
function skillInfo35(i){
 const [scope,fx]=spellBook35[i]
 return scope35[scope]+(fx?' · '+effects35[fx][0]:'')
}
function enemyTargets35(f,main,scope){
 const possible=[main,0,...f.field.escorts.map((_,k)=>k+1)].filter((k,n,a)=>a.indexOf(k)===n&&canAim32(f,k))
 if(scope==='enemies')return possible
 if(scope==='row')return possible.filter(k=>front32(k,f)===front32(main,f))
 return possible.slice(0,1)
}
const hitArmor35=(f,k)=>k?guardArmor36(f,k):(tower27(f)&&law27(f.floor)===1?3:0)+(f.tactics&&!f.opening?escortPower(f)*(f.army?guardDEF30(f.army.stage):2):0)
function strike35(f,k,power,pierce=0,elijahDirect247=false){
 if(power<=0)return {k,damage:0,resisted:0,down:false}
 const baseArmor=hitArmor35(f,k),drought=elijahDirect247&&f.cinMode234&&f.cinDrought247?.targets.includes(k)
 // DEF cuts flat armor, not the targetability, boss phase floor, cover, or DOT.
 const armor=drought?Math.max(0,baseArmor-Math.ceil(baseArmor*.40)):baseArmor
 const flat=Math.min(Math.max(0,power-1),Math.max(0,armor-(k?pierce:0)))
 const resisted=flat+(k?0:Math.floor((power-flat)*cover30(f)/100))
 const hp=k?f.field.escorts[k-1]:f.enemy
 let damage=Math.min(power-resisted,hp)
 if(!k&&isBoss(f)&&hp>Math.floor(f.max/2)&&f.max>=4)damage=Math.min(damage,hp-Math.floor(f.max/2))
 if(k)f.field.escorts[k-1]-=damage
 else f.enemy-=damage
 return {k,damage,resisted,down:hp>0&&hp===damage}
}
const enemyFx35=(f,k)=>f.fx35?.en?.[k]
const activeFx35=(f,k,n)=>enemyFx35(f,k)?.[n]||0
const threatened35=(f,n)=>activeFx35(f,0,n)>0&&!shield32(f)
function addFx35(f,k,fx){
 const all=f.fx35??={en:{}}
 const e=all.en[k]??={}
 if(fx==='stun'&&(k!==0||f.turn<(all.stunReady??0)))return false
 e[fx]=fx==='stun'?1:2
 if(fx==='stun')all.stunReady=f.turn+3
 return true
}
function tickBleed35(f,holdBoss=false){
 // A bleed cannot bypass a closed front line or carry through a fresh wave.
 const hits=[]
 for(const k of enemyTargets35(f,targetIndex(f),'enemies')){
  if(!k&&holdBoss||!activeFx35(f,k,'bleed'))continue
  const h=strike35(f,k,3);hits.push(h)
  const e=enemyFx35(f,k);if(--e.bleed===0)delete e.bleed
 }
 return hits
}
function ward35(f,power){
 const a=f.fx35??={en:{}}
 a.ward=Math.max(a.ward||0,Math.max(4,Math.min(10,Math.ceil(power/2))))
 a.wardTurns=2
}
function counterFx35(f,counter,b,elementPct252=0){
 const raw246=counter,weak246=f.cinMode234===true&&(f.cinNoah246?.weaken>0||f.cinJonahWeak254>0),seal248=f.cinMode234===true&&f.cinDanielSeal248?.turns>0
 counter=weakenAil46(f,counter)
 const a=f.fx35
 if(!a){const raw=seal248?Math.min(counter,Math.floor(raw246*.70)):weak246?Math.min(counter,Math.floor(raw246*.75)):counter
  return {counter:elementPct252?scale252(raw,elementPct252):raw,blocked:0,...(elementPct252?{raw252:raw,base252:raw,scaled252:scale252(raw,elementPct252)}:{})}}
 if(threatened35(f,'stun'))counter=0
 if(threatened35(f,'silence'))counter=Math.min(counter,5+Math.floor((f.army?.stage||0)/2))
 if(threatened35(f,'weaken'))counter=Math.floor(counter*.75)
 // Do not multiply Noah's ATK reduction with the original weakening; use
 // whichever effect already produces the lower counter.
 if(weak246)counter=Math.min(counter,Math.floor(raw246*.75));if(seal248)counter=Math.min(counter,Math.floor(raw246*.70))
 const raw252=counter;if(elementPct252)counter=scale252(counter,elementPct252)
 const blocked=Math.min(a.ward||0,Math.max(0,counter-b))
 if(a.wardTurns){
  a.ward-=blocked
  if(--a.wardTurns===0||!a.ward){delete a.ward;delete a.wardTurns}
 }
 for(const [k,e] of Object.entries(a.en)){
  for(const n of ['stun','silence','weaken'])if(e[n]&&!--e[n])delete e[n]
  if(!Object.keys(e).length||!(+k?f.field.escorts[k-1]:f.enemy))delete a.en[k]
 }
 return {counter:counter-blocked,blocked,...(elementPct252?{raw252:Math.max(0,raw252-blocked),base252:raw252,scaled252:counter}:{})}
}
function badges35(f,k){
 const e=enemyFx35(f,k),ward=k==='team'&&f.fx35?.ward,ail=ailBadges46(f,k)
 if(!e&&!ward&&!ail)return ''
 return '<span class="effects35">'+(ward?'<span class="effect35" data-tone260="shield" aria-label="보호막 '+ward+' · 남은 '+f.fx35.wardTurns+'턴">⬡ '+ward+' · '+f.fx35.wardTurns+'턴</span>':Object.entries(e||{}).filter(([n,v])=>effects35[n]&&v>0).map(([n,v])=>'<span class="effect35 '+n+'35" data-tone260="'+(n==='ward'?'shield':'negative')+'" title="'+effects35[n][2]+'" aria-label="'+effects35[n][0]+' '+v+'턴">'+effects35[n][1]+' '+effects35[n][0]+' '+v+'T</span>').join(''))+ail+'</span>'
}
function telegraph35(f){
 if(!isBoss(f)||!f.enemy)return ''
 const [name,move,,,tip,color]=phase35(f)
 return '<div class="plan35" style="--phase35:'+color+'"><b>'+(secondPhase(f)?'Ⅱ '+name:'Ⅰ · 체력 50%에서 2페이즈')+'</b><span>'+(secondPhase(f)?(silenced46(f)?'재앙으로 전용기 봉인':phaseSpecial35(f)?'다음 반격 · '+move+' · '+tip+' (기절·침묵으로 대응)':'지금은 기본 패턴 · 다음 턴에 전용기'):'2페이즈 전용기 · '+move)+'</span></div>'
}
function forecast35(f){
 let power=weakenAil46(f,incoming(f))
 if(threatened35(f,'stun'))return 0
 if(threatened35(f,'silence'))power=Math.min(power,5+Math.floor((f.army?.stage||0)/2))
 if(threatened35(f,'weaken'))power=Math.floor(power*.75)
 const pct=typeof counterAffinity252==='function'?counterAffinity252(f,intent31(f),frontTarget(f)).elementPct:0
 return pct?scale252(power,pct):power
}
