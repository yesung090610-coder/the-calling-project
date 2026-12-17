// Each skill has damage, recovery, and protection against the current counterattack.
const allies=[
 ['솔로몬','분별의 지혜','백성을 잘 다스리기 위해 듣는 마음을 구했어.','열왕기상 3:9–12',6,0,6,'#dfa74b'],
 ['룻','이삭 줍기','베들레헴에서 이삭을 주워 나오미와 나눴어.','룻기 2:17–18',4,9,0,'#a4bd69'],
 ['마리아','믿음의 응답','나사렛에서 천사의 소식을 듣고 믿음으로 응답했어.','누가복음 1:26–38',0,8,99,'#72b8ed'],
 ['베드로','깊은 곳의 그물','예수님의 말씀을 따라 그물을 내려 많은 물고기를 잡았어.','누가복음 5:4–11',7,4,0,'#4dcac1'],
 ['여호수아','여리고의 함성','백성이 함께 외치자 여리고 성벽이 무너졌어.','여호수아 6:16–20',9,0,3,'#ed7958'],
 ['다윗','물맷돌','돌 하나를 물매로 던져 골리앗을 쓰러뜨렸어.','사무엘상 17:49–50',13,0,0,'#de9b67'],
 ['요셉','풍년의 창고','풍년 동안 곡식을 모아 흉년에 대비했어.','창세기 41:47–49, 56',2,12,0,'#b18afa'],
 ['고넬료','나눔과 기도','가이사랴에서 가난한 이들을 돕고 하나님께 기도했어.','사도행전 10:1–4',3,5,6,'#f4a49a'],
 ['다비다','사랑의 옷','욥바에서 어려운 이들을 돕고 옷을 지었어.','사도행전 9:36–39',0,15,3,'#e389b6'],
 ['나다나엘','무화과나무 아래','예수님이 자신을 미리 보셨다는 말씀을 듣고 믿음을 고백했어.','요한복음 1:47–49',5,0,99,'#7bbf97']
]
const shadows=['혼란','메마름','두려움','풍랑','장벽','거만','기근','탐욕','외로움','의심']
function journey(){
 return s.journey??={met:[],party:[],wins:[],fight:null}
}
function face(i){
 const c=allies[i][7],veil=[1,2,8,16,20,22,25,27].includes(i),beard=[0,3,4,7,9,11,12,13,15,17,18,19,21,23,24,26].includes(i)
 return `<svg class="friend" aria-hidden="true" viewBox="0 0 32 32" shape-rendering="crispEdges">
 <path fill="#171428" d="M5 31v-6h4v-4H6V9h3V5h4V3h7v2h4v4h2v12h-3v4h4v6z"/>
 <path fill="${c}" d="M6 31v-5h5v-4h10v4h5v5z"/><path fill="#ffe4a1" d="M10 25h3v2h3v2h-3zm11 0h-2v3h-3v2h4z"/>
 <path fill="#${['513331','6f3e32','392940','85543a','332832'][i%5]}" d="M7 20V9h3V6h3V4h6v2h4v3h2v11z"/>
 <path fill="#e4a273" d="M9 13h14v7h-2v3H11v-3H9z"/><path fill="#ffcd98" d="M10 13h10v7H10z"/>
 <path fill="#292137" d="M12 15h2v3h-2zm6 0h2v3h-2z"/>
 ${beard?'<path fill="'+(i===3?'#9e8272':'#573538')+'" d="M9 18h2v2h10v-2h2v5h-3v2h-8v-2H9z"/>':''}
 <path fill="#bd6551" d="M15 20h3v1h-3z"/>
 <path fill="${c}" d="${veil?'M5 25V10h2V6h4V3h10v3h4v4h2v15h-5V12h-3V9h-6v3h-3v13z':i===0||i===5||i===16?'M7 4l5 4 4-7 4 7 5-4-2 8H9z':'M7 9h18v3H7z'}"/>
 <path fill="#fff2c6" d="M9 9h12v1H9zM15 8h2v3h-2z"/></svg>`
}
function effect(i){
 const [d,h,b]=skillStats(i)
 return [d&&'피해 '+d,h&&'회복 '+h,b&&(b===99?'전부 방어':'방어 '+b)].filter(Boolean).join(' · ')
}
function teamBar(){
 const {met,party,wins}=journey()
 return `<section class="party"><div><small>성경 동료 ${met.length}/${allies.length}　·　시련 ${wins.length}/10</small><h3>함께하는 동료 ${party.length}/2</h3></div>
 ${party.map(i=>`<button onclick="toggleAlly(${i})" aria-label="${allies[i][0]} 동행 해제">${face(i)}${allies[i][0]} ×</button>`).join('')}
 <div class="hint">${party.length===2?'동료를 눌러 교대할 자리를 만들어 줘.':'마을을 눌러 새 동료를 만나 봐.'}<br>첫 승리마다 30 XP와 15 G를 받아.</div>
 <label class="quickPlace">지역 이동 <select onchange="visit(+this.value)">${places.map(([name],k)=>`<option value="${k}" ${k===chosen?'selected':''}>${name} · ${allies[k][0]}</option>`).join('')}</select></label>
 ${met.length?`<details><summary>영입한 동료 보기</summary><div class="roster">${met.map(i=>`<button onclick="toggleAlly(${i})">${face(i)}<span>${allies[i][0]} · ${party.includes(i)?'해제':'동행'}<br>${effect(i)}</span></button>`).join('')}</div></details>`:''}</section>`
}
function encounter(i){
 const [name,skill,story,ref]=allies[i],{met,party,wins}=journey()
 return `<div class="encounter">${face(i)}<div><b>${name}</b>　${skill}<br><em>${effect(i)}</em></div></div>
 <p>${story}<br><strong>${ref}</strong></p>
 <button class="${met.includes(i)?'':'gold'}" onclick="toggleAlly(${i})">${name} ${!met.includes(i)?'영입하기':party.includes(i)?'동행 해제':'동행하기'}</button>
 <button class="${met.includes(i)?'gold':''}" onclick="startTrial(${i})" ${!party.length?'disabled':''}>${enemies[i][0]} ${wins.includes(i)?'다시 도전':'도전'}</button>${meetings(i)}`
}
function drawTrip(scroll=false){
 save()
 const panel=document.getElementById('panel')
 panel.innerHTML=atlas()
 if(scroll)panel.scrollIntoView({block:'start'})
}
function toggleAlly(i){
 const j=journey(),newFriend=!j.met.includes(i)
 if(newFriend)j.met.push(i)
 if(j.party.includes(i))j.party=j.party.filter(k=>k!==i)
 else if(j.party.length<2)j.party.push(i)
 else if(!newFriend)msg('동행 중인 동료 한 명을 해제해 줘.')
 drawTrip()
 if(newFriend)recruitShow(i)
}
function startTrial(i){
 const j=journey()
 if(!j.party.length||j.fight)return
 const max=24+2*i
 j.fight={i,max,enemy:max,hp:24,turn:0,used:[],log:'상대의 다음 공격을 보고 행동을 골라 봐.'}
 drawTrip(true)
 document.querySelector(".arena,.atlas").classList.add("arrive")
}
const incoming=f=>previewDamage(f)
function power(){
 const f=journey().fight,penalty=f&&(f.i===1||f.i===0&&f.turn%3===2)?2:0
 return 5+Math.floor((s.bag[s.equip]?.l||0)/5)+synergy()+gearStat('attack')-penalty
}
function act(id){
 const j=journey(),f=j.fight
 if(!f||!f.hp||!f.enemy||document.querySelector('.arena[aria-busy="true"]'))return
 const oldHp=f.hp,attack=incoming(f)
 let damage=power(),heal=0,block=0,name='공격'
 f.crit=false
 if(id===-3){
  if((f.charge||0)<3)return
  damage=power()*3;block=99;name='빛의 일격';f.charge=0
 }else if(id===-2){damage=2;block=f.guarded?2:99;name='방어 반격'}
 else if(id!==-1){
  if(sealed(f)||!j.party.includes(id)||f.used.includes(id))return
  f.used.push(id)
  const ally=allies[id]
  name=ally[0]+'의 '+ally[1]
  ;[damage,heal,block]=skillStats(id)
 }
 f.guarded=id===-2
 if(id!==-3)f.charge=Math.min(3,(f.charge||0)+1)
 if(id===-1&&Math.random()<.12+gearStat('crit')*.06){damage*=2;f.crit=true;name='치명타'}
 if(id>=0)damage+=gearStat('skill')
 block+=gearStat('guard')
 heal=Math.min(24-f.hp,heal)
 damage=Math.min(damage,f.enemy)
 f.enemy-=damage
 const hit=f.enemy?Math.max(0,incoming(f)-block):0
 f.hp=Math.max(0,f.hp+heal-hit)
 if(f.i===3)f.roll=foes[3][2][Math.floor(Math.random()*5)]
 f.turn++
 f.log=name+' · 피해 '+damage+(heal?' · 회복 '+heal:'')+' · 받은 피해 '+hit
 const first=!f.enemy
 if(first){
  f.prize=victoryPrize(f)
  f.log+=' · '+f.prize+(f.mode?' · +50 XP · +25 G':'')
  if(f.mode)growPet()
 }
 save();go(8);turnEffects(id,damage,heal,block,hit,f,first,oldHp,attack)
}
function leaveTrial(){
 const j=journey()
 if(j.fight.mode){j.fight=null;openPage(10);return}
 chosen=j.fight.i;j.fight=null;drawTrip(true)
}
function arena(){
 const {fight:f,party}=journey(),end=!f.hp||!f.enemy
 return `<section class="arena ${!f.turn?'entryBattle':''}"><small>${region(f)}　/　${end?f.turn:f.turn+1}턴</small>
 <h2>${!f.enemy?'시련 극복!':!f.hp?'다시 힘을 모아 봐':fightName(f)}</h2>
 ${end?'':turnHeader(f)}<div class="duel"><div>${avatar()}<b>순례자　${f.hp}/24</b><progress max="24" value="${f.hp}"></progress></div>
 <strong>${end?'✦':(incoming(f)>=8?'강공격':'공격')+' 예고<br>피해 '+incoming(f)}</strong>
 <div>${warrior(f.i)}<b>${fightName(f)}　${f.enemy}/${f.max}</b><progress max="${f.max}" value="${f.enemy}"></progress></div></div>
 <p role="status">${esc(f.log)}</p>
 ${end?'':`<div class="moves"><button onclick="act(-1)">공격<br><em>피해 ${power()}</em></button><button onclick="act(-2)">방어 반격<br><em>피해 2 · ${f.guarded?'방어 2':'전부 방어'}</em></button>
 ${party.map(i=>`<button onclick="act(${i})" ${sealed(f)||f.used.includes(i)?'disabled':''}>${face(i)}${allies[i][0]} · ${allies[i][1]}<br><em>${sealed(f)?'봉인':f.used.includes(i)?'사용 완료':effect(i)}</em></button>`).join('')}<button class="gold" style="grid-column:1/-1" onclick="act(-3)" ${(f.charge||0)<3?'disabled':''}>빛의 일격 ${f.charge||0}/3 · 공격 3배 + 완전 방어</button></div>
 <p>동료 능력은 전투마다 한 번씩 쓸 수 있어. 연속 방어는 두 번째부터 피해를 2만 막아.</p>`}
 <button onclick="leaveTrial()">${f.mode?(end?'여정으로 돌아가기':'전투 포기'):(end?'지도로 돌아가기':'전투를 끝내고 지도로')}</button></section>`
}
