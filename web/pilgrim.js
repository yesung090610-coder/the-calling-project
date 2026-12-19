const linesComp19=[
 '먼저 두 사람의 이야기를 끝까지 들어 보자.','오늘 주운 이삭은 함께 나누고 싶어.','아직 다 이해하지 못해도 한 걸음 내딛을게.','밤새 빈 그물이었어도 다시 던져 보자.',
 '성벽을 돌던 발걸음 하나하나를 기억해.','내 손에 익숙한 물매 하나면 충분해.','풍년일 때 내일의 몫을 남겨 두자.','기도한 뒤에는 이웃을 돌아보자.',
 '누군가의 추운 밤을 위해 한 땀 더 꿰맬게.','무화과나무 아래 있던 나를 알아보셨지.','오늘은 동산의 어느 곳을 돌볼까?','비가 그쳐도 땅이 마를 때를 기다려야 해.',
 '별을 볼 때마다 그 약속을 떠올려.','뒤에는 전차가 있고 앞에는 바다가 있었지. 그래도 길이 열렸어.','오늘도 창을 열고 기도할 거야.','내게 맡겨진 길을 끝까지 달리고 싶어.',
 '두렵지만 내 백성을 위해 나아가겠어.','조용히 귀를 기울이면 부르심을 들을 수 있어.','갈멜산에서 응답을 기다리던 순간을 기억해.','보리떡 다섯 개와 물고기 두 마리를 가져왔어.',
 '창가의 붉은 줄을 잊지 마.','아직 오를 산이 남아 있어.','함께 부를 승리의 노래를 준비했어.','횃불은 신호가 올 때까지 감춰 두자.',
 '깊은 물속에서도 기도할 수 있었어.','말이 나오지 않아도 마음을 다해 기도해.','내 힘이 어디서 오는지 잊지 않을게.','바다를 건넜으니 이제 소고를 울리자.',
 '지친 손을 혼자 들고 있을 필요는 없어.','내 활을 건네던 날의 약속을 기억해.','베드로와 함께 기도하러 가는 길이야.','깊은 밤에도 함께 찬송할 수 있어.'
]
function mantle19(i,c){
 const plume=['M30 48L2 13l2 18 10 9-11-2 8 12 17 7Z','M30 48L13 9 4 14 12 44 2 36 6 51 29 60Z','M30 50L8 20 2 36 12 42 5 49 28 60Z'][i%3]
 return `<g stroke="#fff5af" fill="${c}" stroke-width=".8"><circle cx="32" cy="23" r="20" fill="none" stroke-dasharray="3 2"/><path d="${plume}"/><path transform="translate(64 0) scale(-1 1)" d="${plume}"/><path fill="#fff7cc" d="M4 25l17 20-10-7zm56 0L44 45l10-7Z"/></g>`
}
function faceDetail19(i,hair,ink,awake){
 const brow=['M24 19l5 1m6 0 6-1','M24 21l5-2m6 0 6 2','M24 20h5m6 0h6','M24 18l5 2m6 0 6-2'][i%4]
 return `<path fill="none" stroke="${ink}" stroke-width="1.3" d="${brow}"/><path fill="#9d583b" d="M32 22v4h2l-1-1v-3z"/><path fill="#ffe2a8" d="M22 22h1v3h-1zm19 0h1v3h-1z"/><path class="lock19" fill="${hair}" d="M20 16l${4+i%4}-5 4 2-5 ${5+i%4}v-3L20 22ZM43 13l-4 2 5 ${5+i%3}Z"/>${awake?'<path fill="#fff4a2" d="M30 17l2-3 2 3-2 3Z"/>':''}`
}
function preview19(btn,i){
 const host=btn.closest('dialog').querySelector('.relicView')
 const compare=host.classList.toggle('compare19')
 btn.closest('dialog').setAttribute('aria-label',allies[i][0]+' 전용 무기')
 host.innerHTML=compare?[false,true].map(a=>`<div>${figure(i,false,a)}<b>${a?'각성':'기본'}</b></div>`).join(''):''
 if(!compare)viewSignature(i)
 else btn.textContent='전용 무기 보기'
}
function city19(){
 return `<g fill="#65547b" stroke="#413354" stroke-width="1">${Array.from({length:16},(_,i)=>{
 const y=119+i*17%27
 return `<g transform="translate(${i*39} ${y})"><path d="M0 45V0h6v5h7V0h8v5h8V0h10v45Z"/><path fill="#ffdc8d" d="M6 12h3v6H6zm20 0h3v6h-3Z"/></g>`
 }).join('')}<path fill="#ba8765" d="M221 145v-37h24V90h20V77h70v13h20v18h24v37Z"/><path fill="#ffe198" d="M253 87l47-22 47 22ZM242 95h116v4H242z"/><path d="M285 143v-34q15-26 30 0v34Z"/>${[255,269,326,340].map(x=>`<path fill="#ecc698" d="M${x} 102h6v35h-6Z"/>`).join('')}</g>`
}
const weatherNames19=['자동','반딧불','비','눈','낙엽','맑음']
function hours19(){const c=accrue(readTimer(),Date.now());return (c.days[localKey(new Date())]||0)/3600000}
function weather19(){
 const h=hours19(),n=s.weather19||1+todayNum()%4
 return `<div class="sky19 w${n} mood${Math.min(3,Math.floor(h))}">${Array.from({length:n===5?0:24},(_,i)=>`<i style="left:${i*37%100}%;top:${i*17%95}%;animation-delay:-${i*.63}s;--speed:${3+i%6}s"></i>`).join('')}</div>`
}
function lobbyBar19(){
 return `<div class="lobby19"><span id="mood19">예루살렘 · ${mood19()}</span><label>풍경 <select onchange="s.weather19=this.selectedIndex;save();byId('air19').innerHTML=weather19()">${selectList(weatherNames19,s.weather19||0)}</select></label></div>`
}
function mood19(){return ['새벽 안개','첫 햇살','황금빛 하늘','별빛 축제'][Math.min(3,Math.floor(hours19()))]}
const sets19=[
 ['다윗의 용맹',[7,1,2],'공격 +1 · 치명타 +12%p','#ff9769'],
 ['모세의 권능',[8,3,11],'기술 피해 +2','#73ddff'],
 ['솔로몬의 지혜',[0,4,5],'전투 시작 시 각자 게이지 +1','#ffe18b'],
 ['다니엘의 신념',[9,4,12],'하만의 봉인 면역','#ce9aff'],
 ['천상의 군단',[6,10,12],'공격 · 기술 · DEF +1','#91ffd5']
]
function active19(i){const ids=equippedIds();return sets19[i][1].every(n=>ids.includes(n))}
function aura19(){
 return sets19.map((a,i)=>active19(i)?`<ellipse class="aura19" cx="24" cy="24" rx="${17+i}" ry="${19+i}" stroke="${a[3]}" stroke-width="1" fill="none" stroke-dasharray="5 2"/>`:'').join('')
}
function setsPanel19(){
 const ids=equippedIds()
 return `<details class="sets19"><summary>장비 세트 · ${sets19.filter((_,i)=>active19(i)).length}/5 활성</summary><p>원정 장비 세 부위를 함께 착용하면 효과가 적용돼. 같은 부위는 교체돼.</p>${sets19.map(([name,parts,desc,tone],k)=>`<section style="--tone:${tone}"><b>${name} · ${active19(k)?'ACTIVE':parts.filter(n=>ids.includes(n)).length+'/3'}</b><p>${desc}</p>${parts.map(i=>`<button onclick="byId('sacred${i}').scrollIntoView({block:'center'})">${ids.includes(i)?'✓ ':''}${sacred[i][1]}</button>`).join('')}</section>`).join('')}</details>`
}
const enemyLinks19=[
 ['블레셋 군대','거인의 쇄도','물맷돌',5],
 ['이집트 전차대','검은 전차의 물결','바다의 길',13],
 ['왕궁 호위대','왕인의 봉쇄','왕 앞의 결단',16],
 ['바알의 사제단','불길한 제단','갈멜산의 불',18],
 ['바벨론 군대','일곱 겹 풀무불','기도의 힘',14],
 ['왕실 근위대','붉은 칙령','믿음의 응답',2],
 ['앗수르 공성대','무너지는 성문','여리고의 함성',4],
 ['사마리아 전차대','전차의 포위','횃불과 나팔',23],
 ['철 병거 부대','강철 폭풍','승리의 노래',22],
 ['반란군','꺾인 왕관','분별의 지혜',0]
]
function arrival19(f){
 const [force,skill,weak,i]=enemyLinks19[f.i]
 if(s.fx)chord24(f.i,true)
 const named=!dungeon26(f)||![1,2,5].includes(f.depth)
 const intro=named?villainAura40(f.i,1,true)+foeArt26(f):foeArt26(f)
 const detail=named?`<p class="rivalBio40"><b>${villains40[f.i][1]}</b> · ${villains40[f.i][2]}</p>`:''
 showcase(rival(f)[3],'BOSS　/　'+force,fightName(f),intro,`${detail}<p>“${taunts24[f.i]}” · 창작 대사</p><strong>${skill}</strong><p>호위병이 살아 있으면 4턴마다 합동기를 써. 호위병을 전부 쓰러뜨리면 합동기를 막을 수 있어.</p><p>약점 · ${allies[i][0]}의 ${weak} +4</p>`,'전투 시작')
}
function surge19(f){return f.legion&&(f.turn+1)%4===0?escortPower(f)*2:0}
function enemyBar19(f){
 if(eden82(f))return ''
 const [force,skill,weak,i]=enemyLinks19[f.i]
 return `<div class="enemy19 ${surge19(f)?'blaze19':''}"><b>${force} ×${escortPower(f)}</b>　${escortPower(f)?skill+' · '+(surge19(f)?'이번 턴 +'+surge19(f):(3-f.turn%4)+'턴 뒤'):'연계 해제'}　<small>약점 · ${allies[i][0]} +4</small></div>`
}
function impact19(stage,actor,foe,pace,final,melee,hit=175){
 if(!actor?.animate||!foe)return
 const duration=(final?870:460)/pace
 if(melee){
  const x=Math.max(0,foe.offsetLeft-actor.offsetLeft-stage.clientWidth*.14)
  const y=foe.offsetTop-actor.offsetTop
  const at='translate('+x+'px,'+y+'px) rotate(7deg)'
  const contact=hit/(duration*pace)
  actor.animate([
   {transform:'none',easing:'ease-out'},
   {transform:'translate(-3px,2px) rotate(-2deg)',offset:contact*.32,easing:'cubic-bezier(.45,0,.36,1)'},
   {transform:at,offset:contact},
   {transform:at,offset:final?.44:.51,easing:'ease-in-out'},
   {transform:'translate('+x*.17+'px,'+(y*.17-5)+'px)',offset:.84,easing:'ease-out'},
   {transform:'none'}
  ],{duration})
 }

}
function scatter19(foe,pace,final){
 const duration=(final?900:470)/pace
 const art=foe.querySelector?.('svg')
 art?.animate?.([{opacity:1,filter:'none'},{opacity:1,filter:'brightness(2.6) saturate(.4)',offset:.23},
  {opacity:0,filter:'brightness(1.6)',clipPath:'inset(0 0 100% 0)'}],{duration,fill:'forwards'})
 foe.insertAdjacentHTML('beforeend',`<aside class="scatter19" aria-hidden="true">${Array.from({length:final?32:15},(_,n)=>`<i style="--x:${Math.sin(n*2.4)*(45+n*2)}px;--y:${-20-n*3+Math.cos(n)*48}px;animation-duration:${duration}ms"></i>`).join('')}</aside>`)
}
function regalia19(i,c){
 const d={
  '공격':'M19 15l-4-9 13 7 4-10 4 10 13-7-4 9-13 1Z',
  '수호':'M19 14l1-7 11 5 1-9 2 9 11-6 1 8-13 1Z',
  '제어':'M15 8l13 6 4-12 4 12 13-6-7 12H22Z',
  '지원':'M18 10l8 3 6-4 6 4 8-3-5 6-9-2-9 2Z',
  '치유':'M18 9l8 1 6 5 6-5 8-1-6 6H24ZM31 3h2v2h3v2h-3v3h-2V7h-3V5h3Z'
 }[trait26(i)]
 return `<path fill="#ffe69b" stroke="#302038" d="${d}"/><path fill="${c}" stroke="#fff6d2" stroke-width=".55" d="M32 10l3 4-3 4-3-4Z"/>`
}
