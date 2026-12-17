const arts=[
 ['새벽 베기','천광 참격',6,0,0,15,0,3,'#ffce76','✧'],
 ['수호의 벽','불멸의 성채',2,0,7,7,4,99,'#82daff','⬡'],
 ['샘물의 기도','생명의 강',1,7,0,5,13,4,'#82e7b6','✚'],
 ['별빛 화살','유성의 비',4,0,3,10,0,8,'#ceafff','➹']
]
let slotPick=0
function formation(j=journey()){
 if(!j.line||j.party.some(i=>!j.line.includes(i))||j.line.filter(i=>i!==null).length!==j.party.length)
  j.line=Array.from({length:5},(_,i)=>j.party[i]??null)
 return j.line
}
function syncLine(j){
 j.party=j.line.filter(i=>i!==null)
}
function addMember(j,i){
 const line=formation(j),k=line.indexOf(i)
 if(k!==-1)line[k]=null
 else if(line.includes(null))line[line.indexOf(null)]=i
 syncLine(j)
}
function equippedArts(){return journey().arts||[0,1]}
function updateDeck(){
 const y=window.scrollY
 go(12);window.scrollTo(0,y)
}
function placeMember(i){
 const j=journey()
 if(j.fight||i!==null&&!j.met.includes(i))return
 const line=formation(j),prev=i===null?-1:line.indexOf(i)
 if(prev>=0)line[prev]=line[slotPick]
 line[slotPick]=i
 syncLine(j)
 if(i!==null&&line.includes(null))slotPick=line.indexOf(null)
 updateDeck()
}
function equipArt(i){
 const j=journey()
 if(j.fight)return
 const a=[...equippedArts()]
 if(a.includes(i))return msg('이미 장착한 기술이야.')
 a[skillPick]=i;j.arts=a;skillPick=1-skillPick;updateDeck()
}
let skillPick=0
function presetDeck(index,load){
 const j=journey()
 if(j.fight)return
 j.presets??=[null,null,null]
 if(load){
  const item=j.presets[index]
  if(!item)return
  j.line=[...item.line];j.arts=[...item.arts];syncLine(j)
 }else{
  if(j.presets[index]&&!confirm('저장한 '+(index+1)+'번 덱을 지금 편성으로 바꿀까?'))return
  j.presets[index]={line:[...formation()],arts:[...equippedArts()]}
 }
 updateDeck();msg((index+1)+'번 덱 '+(load?'불러오기':'저장')+' 완료')
}
function artValues(i,awake){
 const a=arts[i],v=awake?a.slice(5,8):a.slice(2,5)
 if(v[1]&&linked(2))v[1]+=3
 v[0]+=gearStat('skill')+Math.floor((s.bag[s.equip]?.l||0)/5)
 return v
}
function statLine([d,h,b]){
 return [d&&metric('blade',d),h&&metric('heart','+'+h),b&&metric('guard',b===99?'∞':b)].filter(Boolean).join(' ')
}
function rankBonus(i){
 const p=formation().indexOf(i)
 return p<0?'':p<2?'전열':'후열'
}
function forwardGuard(){return formation().slice(0,2).filter(i=>i!==null&&standing(i)).length}
function battleStats(i){
 const v=skillStats(i)
 if(rankBonus(i)==='후열')v[v[0]?0:1]+=3
 if(v[1]&&linked(2))v[1]+=3
 v[0]+=gearStat('skill')+(equippedIds().includes(14)?2:0)
 return v
}
function deckPage(){
 const j=journey(),line=formation(),pair=equippedArts()
 const slot=(i,n)=>`<button aria-pressed="${slotPick===n}" onclick="slotPick=${n};updateDeck()">${i===null?'<span>＋</span>':face(i)}${i===null?'빈 자리':allies[i][0]}</button>`
 return `<section class="setupDeck">
 <div class="bar"><div><small>THE CALLING　/　FORMATION</small><h2>출전 덱　${j.party.length}/5</h2></div>
 ${j.fight?'<button class="gold" onclick="openPage(8)">전투로 복귀</button>':'<button class="gold" onclick="practiceBattle()">연습 전투 →</button>'}</div>
 ${j.fight?'<p>전투를 마치면 편성을 변경할 수 있어.</p>':''}
 ${linkStrip()}<fieldset ${j.fight?'disabled':''}>
 <div class="lineup"><div><b>전열 · GUARD</b> · 한 명당 받는 피해 −1</div><div class="unitRow">${line.slice(0,2).map(slot).join('')}</div>
 <div><b>후열 · 기술</b> · 해당 동료의 피해 +3 또는 회복 전용 기술 회복 +3</div>
 <div class="unitRow">${line.slice(2).map((i,k)=>slot(i,k+2)).join('')}</div></div>
 <div class="bar"><b>받는 피해 −${forwardGuard()}　연계 공격 +${synergy()}</b><button onclick="placeMember(null)">선택 자리 비우기</button></div>
 <p><b class="cursorLabel">선택 중 · ${slotPick<2?'전열 '+(slotPick+1):'후열 '+(slotPick-1)}</b> 아래 동료를 누르면 선택한 자리에 배치돼. 이미 출전 중인 동료를 누르면 두 자리가 바뀌어.</p>
 <div class="bench">${j.met.map(i=>`<button aria-pressed="${line.includes(i)}" onclick="placeMember(${i})">${face(i)}<b>${allies[i][0]} ${rankBonus(i)} · ${roleOf(i)}</b><br>${allies[i][1]}<br><em>${statLine(battleStats(i))}</em></button>`).join('')||'<button onclick="openPage(8)">지도에서 동료 영입</button>'}</div>
 ${linkPanel()}<h3>순례자 기술 · 두 개 선택</h3><div class="unitRow">${pair.map((i,k)=>`<button aria-pressed="${skillPick===k}" onclick="skillPick=${k};updateDeck()">${k+1} · ${arts[i][0]}</button>`).join('')}</div>
 <div class="pairGrid">${arts.map((a,i)=>`<button class="skillChoice" aria-pressed="${pair.includes(i)}" style="--a:${a[8]}" onclick="equipArt(${i})"><b>${a[9]} ${a[0]}${pair.includes(i)?' ✓':''}</b><br>${statLine(artValues(i,false))}<br><strong>각성 · ${a[1]}</strong><br>${statLine(artValues(i,true))}</button>`).join('')}</div>
 <p>기술 칸을 누르고 원하는 기술을 골라. 위력에는 현재 장비가 반영돼.</p>
 <h3>저장한 편성</h3>${[0,1,2].map(k=>`<div class="row"><span>${k+1}번　${j.presets?.[k]?j.presets[k].line.filter(i=>i!==null).map(i=>allies[i][0]).join(' · ')||'단독':'비어 있음'}</span><button onclick="presetDeck(${k},false)">저장</button><button ${j.presets?.[k]?'':'disabled'} onclick="presetDeck(${k},true)">불러오기</button></div>`).join('')}
 </fieldset></section>`
}
function practiceBattle(){
 const j=journey()
 if(j.fight)return
 j.fight={training24:study24().skills,field:deployLine(true),practice:true,i:0,max:100,enemy:100,hp:24,turn:0,charge:0,used:[],log:'연습 전투 · 행동력 소모와 보상 없음. 기술 두 번으로 각성해 봐.'}
 openPage(8)
}
function ascended(){
 return avatar().replace('<g class="cloak">',wingArt(15,'#fff1a6')+'<g class="cloak">').replace('</g></svg>', '<path fill="#fff4ad" stroke="#b3743a" stroke-width=".5" d="M14 10L12 3l7 4 5-6 5 6 7-4-2 7Z"/><path fill="#fff" d="M22 6h4v3h-4z"/></g></svg>')
}
function awaken(silent=false){
 const f=journey().fight
 if(!f||!f.enemy||!f.hp||f.transformed||f.charge!==3||document.querySelector('.arena[aria-busy="true"]'))return
 f.transformed=true;f.awake=3;f.charge=0;f.cool={};f.used=[]
 f.log='새벽의 서약 · 기술 대기시간 초기화, 3턴 동안 각성'
 go(8)
 if(silent)return
 showcase('#ffe397','각성 · 3턴','새벽의 서약',ascended(),'<strong>'+equippedArts().map(i=>arts[i][1]).join('　·　')+'</strong><p>이번 턴을 그대로 이어가. 각성 중에는 기본 공격도 +4.</p>','각성 기술 사용하기')
 document.getElementById('moment').classList.add('dawnShow')
 if(s.fx)[392,494,587,784].forEach((hz,k)=>setTimeout(()=>noteHz(hz,.65),k*95))
}
function restTime(f,id){return Math.max(0,(f.cool?.[id]||0)-f.turn)}
function deckMoves(f){
 const live=f.awake>0,ready=f.charge===3&&!f.transformed
 return `<div class="awakening ${ready?'charged':''}">
 <span>${live?'✦ 새벽의 서약 · '+f.awake+'턴':f.transformed?'각성 사용 완료':'각성 '+(f.charge||0)+'/3'}</span>
 <div>${[1,2,3].map(k=>'<i class="'+(k<=(live?f.awake:f.charge||0)?'lit':'')+'"></i>').join('')}</div>
 <button onclick="awaken()" ${ready?'':'disabled'}>${ready?'✦ 각성 발동':live?'각성 중':f.transformed?'사용 완료':'충전 중'}</button></div>
 <div class="moves">
 <button class="quickMove" onclick="act(-1)" aria-label="기본 공격 ${power()+(live?4:0)}">${sigil('blade')}<span>STRIKE<em>${power()+(live?4:0)}</em></span></button>
 <button class="quickMove" onclick="act(-2)" aria-label="반격 2, ${f.guarded?'피해 2 감소':'모든 피해 차단'}">${sigil('guard')}<span>GUARD<em>${statLine([2,0,f.guarded?2:99])}</em></span></button>
 ${equippedArts().map(i=>{
 const a=arts[i],wait=restTime(f,-10-i)
 return `<button style="--a:${a[8]}" class="skillChoice" onclick="act(${-10-i})" ${wait?'disabled':''}>${a[9]} ${a[live?1:0]}<br><em>${wait?wait+'턴 대기':statLine(artValues(i,live))}</em></button>`
 }).join('')}</div>
 <div class="battleDeck">${formation().map((i,k)=>{
 if(i===null)return ''
 const wait=restTime(f,i)
 return `<button class="member17" style="--tint:${allies[i][7]}" ${!standing(i)||wait||sealed(f)||f.used.includes(i)?'disabled':''} onclick="act(${i})">${face(i)}${k<2?'전':'후'} · ${allies[i][0]}<br>${live&&finals24[i]?finals24[i]:allies[i][1]}<br><em>${!standing(i)?'OUT':sealed(f)?'봉인':wait?wait+'턴 대기':f.used.includes(i)?'각성 시 회복':statLine(battleStats(i))}</em></button>`
 }).join('')}</div>
 <p>기술 +2 · STRIKE / GUARD +1 · 각성은 전투당 한 번, 턴 소모 없이 3턴 지속</p>
 <details><summary>전투 규칙 · 적 특성</summary><p>${rival(f)[5]} · ${rival(f)[2]}</p>${f.field?'순례자가 쓰러지면 패배해. 반격이 적중하면 표시된 동료도 절반의 피해를 받아. 회복 기술은 가장 많이 다친 생존 동료 한 명도 치유해. 호위병 한 명당 적 공격이 1 증가해. 새 보스전과 레이드에서는 호위병 한 명당 대장이 받는 피해도 2 줄어. 강공격 다음 턴에는 이 보호가 사라져. 대장을 쓰러뜨리면 승리해.':'이전 버전에서 시작한 전투는 파티 체력을 공유해.'} 전열이 피해 ${forwardGuard()}을 막아 주고, GUARD는 2만큼 반격하고 첫 사용 시 모든 피해를 막아. 연속 사용하면 2만 추가로 막아. ${active19(2)?'솔로몬의 지혜로 순례자 기술은 매턴, 동료 기술은 1턴 쉬고 사용할 수 있어.':'순례자 기술은 1턴, 동료 기술은 2턴 쉬고 다시 쓸 수 있어.'} 각성 뒤에는 두 기술이 강화돼.</details>`
}
