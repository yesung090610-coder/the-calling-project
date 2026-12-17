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
 return `<section class="party"><div><small>성경 동료 ${met.length}/${allies.length}　·　시련 ${wins.length}/10</small><h3>함께하는 동료 ${party.length}/5</h3><button onclick="openPage(12)">덱 편성</button></div>
 ${party.map(i=>`<button onclick="toggleAlly(${i})" aria-label="${allies[i][0]} 동행 해제">${face(i)}${allies[i][0]} ×</button>`).join('')}
 <div class="hint">${party.length===5?'동료를 눌러 교대할 자리를 만들어 줘.':'마을을 눌러 새 동료를 만나 봐.'}<br>첫 승리마다 30 XP와 15 G를 받아.</div>
 <label class="quickPlace">지역 이동 <select onchange="visit(+this.value)">${places.map(([name],k)=>`<option value="${k}" ${k===chosen?'selected':''}>${name} · ${allies[k][0]}</option>`).join('')}</select></label>
 ${met.length?`<details><summary>영입한 동료 보기</summary><div class="roster">${met.map(i=>`<button onclick="toggleAlly(${i})">${face(i)}<span>${allies[i][0]} · ${party.includes(i)?'해제':'동행'}<br>${effect(i)}</span></button>`).join('')}</div></details>`:''}</section>`
}
function encounter(i){
 const [name,skill,story,ref]=allies[i],{met,party,wins}=journey()
 return `<div class="encounter">${face(i)}<div><b>${name}</b>　${skill}<br><em>${effect(i)}</em></div></div>
 <p>${story}<br><strong>${ref}</strong></p>
 <button class="${met.includes(i)&&party.length?'':'gold'}" onclick="toggleAlly(${i})">${name} ${!met.includes(i)?'영입하기':party.includes(i)?'동행 해제':'동행하기'}</button>
 <button class="${met.includes(i)&&party.length?'gold':''}" onclick="startTrial(${i})" ${!party.length?'disabled':''}>${!party.length?'동료를 먼저 편성해 줘':enemies[i][0]+' '+(wins.includes(i)?'다시 도전':'도전')}</button>${meetings(i)}`
}
function drawTrip(scroll=false){
 save()
 const panel=document.getElementById('panel')
 app.dataset.zone=journey().fight?'battle':'map'
 panel.innerHTML=atlas()
 sides18()
 if(scroll)panel.scrollIntoView({block:'start'})
}
function toggleAlly(i){
 const j=journey(),newFriend=!j.met.includes(i)
 if(newFriend)j.met.push(i)
 if(j.party.includes(i)||j.party.length<5)addMember(j,i)
 else if(!newFriend)msg('동행 중인 동료 한 명을 해제해 줘.')
 drawTrip()
 if(newFriend)recruitShow(i)
}
function startTrial(i){
 const j=journey()
 if(!j.party.length||j.fight)return
 const max=54+4*i
 j.fight={training24:study24().skills,field:deployLine(false),i,max,enemy:max,hp:24,turn:0,used:[],log:'상대의 다음 공격을 보고 행동을 골라 봐.'}
 drawTrip(true)
 document.querySelector(".arena,.atlas").classList.add("arrive")
}
const incoming=f=>previewDamage(f)+(secondPhase(f)?2:0)+escortPower(f)+pressure(f)+surge19(f)
function power(){
 const f=journey().fight,penalty=f&&(f.i===1||f.i===0&&f.turn%3===2)?2:0
 return 5+Math.floor((s.bag[s.equip]?.l||0)/5)+synergy()+gearStat('attack')-penalty
}
function act(id){
 const j=journey(),f=j.fight
 if(!f||!f.hp||!f.enemy||document.querySelector('.arena[aria-busy="true"]'))return
 const oldHp=f.hp,attack=incoming(f)
 let damage=power(),heal=0,block=0,name='STRIKE'
 if(!Number.isInteger(id)||restTime(f,id))return
 const live=f.awake>0
 if(id<=-10){
  const index=-10-id
  if(!equippedArts().includes(index))return
  name=arts[index][live?1:0]
  ;[damage,heal,block]=artValues(index,live)
 }else if(id===-2){damage=2;block=f.guarded?2:99;name='GUARD'}
 else if(id===-1){if(live)damage+=4}
 else{
  if(!standing(id)||sealed(f)||!j.party.includes(id)||f.used.includes(id))return
  name=allies[id][0]+'의 '+(live&&finals24[id]||allies[id][1])
  ;[damage,heal,block]=battleStats(id)
 }
 ;[damage,heal,block]=lessonBuff24(f,id,damage,heal,block)
 const land=activate22(f,id)
 if(land){damage+=land[4];heal+=land[5];name+=' · '+land[0]}
 f.cool??={}
 if(id<=-10||id>=0)f.cool[id]=f.turn+(id>=0?3:2)-(active19(2)?1:0)-(id<=-10&&equippedIds().includes(16)?1:0)
 f.crit=false;f.burst=live&&id<=-10;f.allyBurst=live&&id>=0
 f.guarded=id===-2
 if(!f.transformed)f.charge=Math.min(3,(f.charge||0)+(!f.turn&&equippedIds().includes(15)?1:0)+(id<=-10||id>=0?2:1))
 if(live)f.awake--
 const procs={}
 const mark=targetIndex(f),enemyHp=mark?f.field.escorts[mark-1]:f.enemy
 const patient=injured(f),support=patient==null?0:Math.min(heal,unitMax(patient)-f.field.hp[patient])
 const exposed=frontTarget(f)
 const baseCrit=.12+gearStat('crit')*.06
 if(id===-1){
  const roll=Math.random()
  if(roll<baseCrit+(linked(1)?.2:0)){
   if(roll>=baseCrit)procs[1]='CRIT'
   damage*=2;f.crit=true;name='CRIT'
  }
 }
 if(linked(3)&&f.i===2&&f.turn%2===1)procs[3]='IMMUNE'
 if(linked(2)&&heal>0){
  const extra=Math.min(heal,24-f.hp)-Math.min(heal-3,24-f.hp)
  if(extra>0)procs[2]='HP +'+extra
 }
 const ultimate=surge19(f)
 const weakness=f.legion&&!mark&&id===enemyLinks19[f.i][3]
 if(weakness)damage+=4
 const resisted=Math.min(Math.max(0,damage-1),enemyArmor(f))
 damage-=resisted
 if(isBoss(f)&&linked(4)&&damage>0&&damage<enemyHp)procs[4]='ATK +'+Math.min(3,enemyHp-damage)
 block+=(linked(0)?2:0)+gearStat('guard')+forwardGuard()
 heal=Math.min(24-f.hp,heal)
 if(isBoss(f)&&linked(4)&&damage)damage+=3
 damage=Math.min(damage,enemyHp)
 if(mark){f.field.escorts[mark-1]-=damage;if(!f.field.escorts[mark-1])f.field.mark=0}
 else f.enemy-=damage
 const hit=f.enemy?Math.max(0,attack-block):0
 f.hp=Math.max(0,f.hp+heal-hit)
 if(f.tactics)f.opening=previewDamage(f)>=10
 if(f.i===3)f.roll=foes[3][2][Math.floor(Math.random()*5)]
 f.turn++
 f.log=name+'  /  −'+damage+(heal?'   +'+heal:'')+(f.enemy?'   ·   '+(hit?'HP −'+hit:'GUARD'):'')
 if(linked(0)&&f.enemy){
  const saved=Math.max(0,attack-block+2)-hit
  if(saved)procs[0]='DMG −'+saved
 }
 f.summary={name,ultimate,weakness,damage,heal,hit,resisted,absorbed:f.enemy?attack-hit:0,procs}
 f.events=[...(f.events||[]).slice(-3),f.turn+"T · "+name+"　−"+damage+" / HP −"+hit]
 if(f.field)resolveField(f,id,mark,exposed,patient,support)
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
 autoTarget=null
 if(j.fight.practice){j.fight=null;openPage(12);return}
 if(j.fight.mode){j.fight=null;openPage(10);return}
 chosen=j.fight.i;j.fight=null;drawTrip(true)
}
