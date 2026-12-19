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
function face(i){return figure(i,true)}
function effect(i){return statLine(skillStats(i))}
function teamBar(){
 const {met,party,wins}=journey()
 return `<section class="party"><div><small>성경 동료 ${met.length}/${allies.length}　·　시련 ${wins.length}/10</small><h3>함께하는 동료 ${party.length}/5</h3><button class="gold" onclick="summon25()">뽑기</button><button onclick="openPage(12)">덱 편성</button></div>
 ${party.map(i=>`<button onclick="toggleAlly(${i})" aria-label="${allies[i][0]} 동행 해제">${face(i)}${allies[i][0]} ×</button>`).join('')}
 <div class="hint">${party.length===5?'동료를 눌러 교대할 자리를 만들어 줘.':'소환의 전당에서 동료를 뽑아 덱에 편성해.'}<br>첫 승리마다 말씀 10개, 30 XP와 15 G를 받아.</div>
 <label class="quickPlace">지역 이동 <select onchange="visit(+this.value)">${places.map(([name],k)=>`<option value="${k}" ${k===chosen?'selected':''}>${name}</option>`).join('')}</select></label>
 ${met.length?`<details><summary>영입한 동료 보기</summary><div class="roster">${met.map(i=>`<button onclick="toggleAlly(${i})">${face(i)}<span>${allies[i][0]} · ${party.includes(i)?'해제':'동행'}<br>${effect(i)}</span></button>`).join('')}</div></details>`:''}</section>`
}
function encounter(i){
 const j=journey()
 return `<div class="encounter">${warrior(i)}<div><b>${enemies[i][0]}</b> · ${enemies[i][1]}<p>${enemies[i][5]}</p></div></div>
 <button class="gold" onclick="startTrial(${i})">${!j.party.length?j.met.length?'덱 편성':'동료 뽑기':j.wins.includes(i)?'다시 도전':'시련 도전'}</button>`
}
function drawTrip(scroll=false){
 migrate25()
 save()
 const panel=document.getElementById('panel')
 app.dataset.zone=journey().fight?'battle':'map'
 panel.innerHTML=atlas()
 sides18()
 if(scroll)panel.scrollIntoView({block:'start'})
}
function toggleAlly(i){
 const j=journey()
 if(j.fight||!j.met.includes(i))return
 if(j.party.includes(i)||j.party.length<5)addMember(j,i)
 else msg('동행 중인 동료 한 명을 해제해 줘.')
 drawTrip()
}
function startTrial(i){
 const j=journey()
 if(j.fight||!prepare25())return
 const max=leaderHP30(72+8*i)
 j.fight={training24:study24().skills,field:deployLine(false),i,max,enemy:max,hp:24,turn:0,used:[],log:'상대의 다음 공격을 보고 행동을 골라 봐.'}
 const stage=Math.floor(i/2)
 army30(j.fight,stage,6+2*stage+Math.floor(stage*stage/7))
 drawTrip(true)
 document.querySelector(".arena,.atlas").classList.add("arrive")
}
const incoming=f=>eden82(f)?edenPower82(f):beforeFinal44(f)?frontPower44(f):preBoss43(f)?clashPower43(f):dungeon26(f)&&f.depthCurve36?depthAttack36(f):f.army?counter30(f):dungeon26(f)?Math.max(0,Math.min(f.silence?5:99,previewDamage(f)+(secondPhase(f)?2:0)-(f.depth===2&&journey().party.includes(14)&&standing(14)?3:0))):(tower27(f)?Math.floor(f.floor/20)+(law27(f.floor)===3?2:0):0)+previewDamage(f)+(secondPhase(f)?2:0)+escortPower(f)+pressure(f)+surge19(f)
function leaveTrial(){
 if(exhibition56){arenaExit56();return}
 const j=journey()
 autoTarget=null;manualAim38=null
 if(tower27(j.fight)){j.fight=null;openPage(3);return}
 if(dungeon26(j.fight)){gate26=j.fight.depth;j.fight=null;openPage(3);return}
 if(j.fight.practice){j.fight=null;openPage(12);return}
 if(j.fight.mode){j.fight=null;openPage(10);return}
 chosen=j.fight.i;j.fight=null;drawTrip(true)
}
