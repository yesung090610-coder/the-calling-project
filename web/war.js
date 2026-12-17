const guests=[
 ['에스더','왕 앞의 결단','위험을 무릅쓰고 왕에게 나아가기로 결심했어.','에스더 4:16',8,0,8,'#fb93cf','왕비의 관'],
 ['사무엘','부르심에 응답','하나님의 부르심에 귀 기울였어.','사무엘상 3:10',6,6,3,'#8bd9fb','작은 겉옷'],
 ['엘리야','갈멜산의 불','갈멜산에서 드린 기도에 불로 응답하셨어.','열왕기상 18:36–39',16,0,0,'#ff8147','선지자의 겉옷'],
 ['안드레','보리떡 다섯 개','떡과 물고기를 가진 아이를 예수님께 소개했어.','요한복음 6:8–9',3,11,4,'#e8b972','떡 바구니'],
 ['라합','붉은 줄','정탐꾼들을 숨겨 주고 창문에 붉은 줄을 매었어.','여호수아 2:15–21',4,5,99,'#fa586c','붉은 줄'],
 ['갈렙','산지를 향해','나이가 들어서도 약속의 산지를 구했어.','여호수아 14:10–12',12,0,4,'#dcb074','산길의 신'],
 ['드보라','승리의 노래','바락과 함께 승리를 노래했어.','사사기 5:1–3',10,6,0,'#c59bff','종려나무 잎'],
 ['기드온','횃불과 나팔','횃불과 나팔을 든 삼백 명을 이끌었어.','사사기 7:19–22',11,0,5,'#ffe082','횃불'],
 ['요나','깊은 곳의 기도','물고기 배 속에서 하나님께 기도했어.','요나 2:1',0,14,7,'#51c7ea','푸른 물결'],
 ['한나','마음의 기도','마음을 쏟아 기도했어.','사무엘상 1:10–15',0,10,99,'#eaaad5','기도의 띠'],
 ['삼손','사자의 힘','맨손으로 사자를 이겨 냈어.','사사기 14:5–6',18,0,0,'#d67451','힘의 허리띠'],
 ['미리암','소고의 노래','바다를 건넌 뒤 소고를 들고 찬양했어.','출애굽기 15:20–21',7,7,4,'#5de2c7','소고']
]
guests.push(
 ['아론','두 손의 수호','훌과 함께 모세의 손을 붙들었어.','출애굽기 17:12',3,3,10,'#ffce87','싹 난 지팡이'],
 ['요나단','우정의 화살','다윗에게 활과 무기를 건네며 언약을 맺었어.','사무엘상 18:3–4',12,0,2,'#89bafa','언약의 활'],
 ['요한','함께 드린 기도','베드로와 함께 기도하러 성전에 올라갔어.','사도행전 3:1',3,12,0,'#82eecf','기도의 두루마리'],
 ['실라','한밤의 찬송','옥중에서 바울과 함께 기도하고 찬송했어.','사도행전 16:25',7,5,5,'#d8acff','풀린 사슬']
)
for(const guest of guests){allies.push(guest.slice(0,8));tokens.push(guest[8])}
const enemies=[
 ['골리앗','거인의 창','사무엘상 17:4–7','#e87958',[3,5,13,4],'3턴마다 일반 공격 −2'],
 ['바로','전차 돌격','출애굽기 14:6–9','#ffcb64',[5,4,11,6],'일반 공격 −2'],
 ['하만','봉인의 조서','에스더 3:8–13','#bc92ff',[4,10,5,8],'짝수 턴 동료 기술 봉인'],
 ['이세벨','왕인의 계략','열왕기상 21:8–10','#ff7faa',[10,3,11,4,6],'매 턴 공격 순서 변경'],
 ['느부갓네살','풀무불','다니엘 3:19–23','#ff693f',[4,7,16,5,11],'세 번째 공격에 큰 피해'],
 ['헤롯 대왕','왕의 명령','마태복음 2:16','#e59877',[5,8,3,12],'4턴마다 강공격'],
 ['산헤립','성문 압박','열왕기하 18:13–17','#abbbe2',[3,6,9,13],'공격이 점점 강해짐'],
 ['아합','왕의 전차','열왕기상 22:34–35','#91dfbb',[7,2,12,5],'약공격 직후 강공격'],
 ['시스라','철 병거','사사기 4:13','#9fbcff',[10,4,6,11],'첫 턴부터 강공격'],
 ['압살롬','반역의 깃발','사무엘하 15:10–12','#ed727d',[4,9,4,12],'짝수 턴에 강공격']
]
foes.splice(0,foes.length,...enemies.map(([name,skill,ref,color,pattern,rule])=>[name,rule,pattern]))
const rival=f=>enemies[f.i]
const previewDamage=f=>f.roll??rival(f)[4][f.turn%rival(f)[4].length]
function meetings(k){
 const j=journey()
 return [k+16,...(k<2?[26+k]:[]),...([6,5,3,7].includes(k)?[28+[6,5,3,7].indexOf(k)]:[])].map(i=>`<div class="guest"><div class="encounter">${face(i)}<div><b>${allies[i][0]}</b> · ${allies[i][1]}<br><em>${effect(i)}</em></div></div>
 <p>${allies[i][2]} <strong>${allies[i][3]}</strong></p>
 <button class="${!j.met.includes(i)?'equipAction':''}" onclick="toggleAlly(${i})">${allies[i][0]} ${!j.met.includes(i)?'영입하기':j.party.includes(i)?'동행 해제':'동행하기'}</button></div>`).join('')
}
function warrior(i){
 const [name,,,color]=enemies[i]
 const crown=['M11 18V9h4V5h4V2h4v9h14v7Z','M6 27L10 8l14-5 14 5 4 19-8-4-6-11h-9l-6 13z','M10 15l5-10h18l5 10z','M11 15L9 4l9 6 6-9 6 9 9-6-3 11Z','M10 16V6h4V3h20v3h4v10z'][i%5]
 const weapon=[
 'M5 0l5 10-4 3v32H4V13l-4-3Z',
 'M4 41V12L1 8l2-6h5l3 6-3 3-1-5H5v3l2 3v29Z',
 'M1 12h9v17H1zM4 29h3v8H4z',
 'M5 1l5 9-4 4v26H4V14l-4-4Z',
 'M5 1q1 7 4 5 4 5-2 10v24H4V16Q-2 11 5 1Z',
 'M4 35V13L1 9l2-6 3 4 3-4 2 6-4 4v22z',
 'M6 1l4 6-3 6v28H4V13L1 7Z',
 'M1 5Q19 19 2 35L6 20Z',
 'M3 43V14l-3-4 5-9 6 9-5 4v29Z',
 'M5 4l3 7v13h3v2H7v11H4V26H1v-2h2V11Z'
 ][i]
 const insignia=['M12 30h23v2H12zm2 4h19v2H14z','M12 9h25v1H12zm1 18 11 7 11-7-11 11z','M1 16h9v2H1zm0 4h9v2H1z','M12 18h2v7h-2zm22 0h2v7h-2z','M14 7h20v2H14zm0-4h20v1H14z','M16 6l7 2 6-5-2 9H16z','M12 26l12 12 12-12-12 8z','M1 4h1v31H1zm0 15h14v2H1Z','M4 9h3v5H4zm10 22h18v2H14z','M10 10h3v23h-3zm25 0h3v22h-3z'][i]
 return `<svg role="img" aria-label="${name}" viewBox="0 0 48 48" shape-rendering="crispEdges">
 <ellipse cx="24" cy="44" rx="21" ry="3" opacity=".4"/>
 <path fill="#17142d" d="M10 23h28v5h4v14H6V28h4zM12 13h24v11H12z"/>
 <path fill="${color}" d="${weapon}M10 25h28v4h3v8h-8v4H15v-4H7v-8h3Z"/>
 <path fill="#332444" d="M17 24h14v17H17zM12 39h9v6h-9zm15 0h10v6H27z"/>
 <path fill="#b97557" d="M15 14h18v9h-3v3H18v-3h-3z"/>
 <path fill="#2a1830" d="M15 15l7 2v3h-6zm18 0-7 2v3h6z${i%3===0?'M15 21h4v2h10v-2h4v5l-9 5-9-5Z':''}"/>
 <path fill="${color}" stroke="#29182f" d="${crown}"/>
 <path fill="#fff0a4" d="M12 12h24v2H12zm6 6h3v1h-3zm9 0h3v1h-3zM24 29l4 4-4 4-4-4z"/>
 <path fill="#633954" d="M8 30h8v2H8zm24 0h8v2h-8z"/>
 <path fill="#fff1c5" d="${insignia}"/>
 ${i>=5?'<path fill="#241934" stroke="'+color+'" d="M31 31l7-4 7 4v7l-7 6-7-6Z"/>':''}</svg>`
}
function turnHeader(f){
 const [name,move,ref,tone,,rule]=rival(f)
 return `<div class="turnOrder" style="--enemy:${tone}"><span>① 내 행동</span><span>② ${name} · ${move} ${incoming(f)}</span></div><small>${rule}　·　${ref}</small>`
}
function codexFoes(){
 return `<details class="enemyBook"><summary>성경 속 적 도감 · 10명</summary><p>성경 속 인물에서 영감을 얻은 창작 대결이야. 실제 사건과 등장 장소, 기술은 다를 수 있어.</p><div class="pairGrid">${enemies.map(([n,m,r,c,,rule],i)=>`<section style="border-color:${c}">${warrior(i)}<b>${n} · ${m}</b><p>${rule}<br>${r}</p></section>`).join('')}</div></details>`
}
function turnEffects(id,damage,heal,block,hit,f,first,oldHp,attack){
 const board=document.querySelector('.arena'),stage=board.querySelector('.duel')
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 const [name,move,,tone]=rival(f)
 const opposition=stage.lastElementChild
 const pace=fastMode?2:1
 board.setAttribute('aria-busy','true')
 board.querySelectorAll('button:not(:disabled):not(.fightTools button)').forEach(b=>{b.disabled=true;b.dataset.wait='1'})
 const hp=stage.firstElementChild.querySelector('progress')
 const hpName=stage.firstElementChild.querySelector('b')
 const log=board.querySelector('[role=status]')
 const round=board.querySelector('.turnOrder')
 const prior=log.textContent
 const cue=id===-1?'일반 공격':id===-2?'방어 반격':id<=-10?arts[-10-id][f.burst?1:0]:allies[id][1]
 hp.value=Math.min(24,oldHp+heal);hpName.textContent='순례자　'+hp.value+'/24'
 log.textContent='① '+cue+' · '+(f.crit?'치명타! ':'')+'피해 '+damage+(heal?' · 회복 '+heal:'')
 if(round)round.innerHTML='<span>① '+cue+'</span><span>② '+name+' · '+move+' '+attack+'</span>'
 battleShow(id,damage,heal,block,0,f,first)
 if(id>=0&&!reduced){
  stage.insertAdjacentHTML('beforeend',`<aside class="cutIn" style="--a:${allies[id][7]}">${awakenedArt(id,f)}<div>${bondLevel(id)===4||f.allyBurst?'✦ 각성 · ':''}${allies[id][0]}<br><b>${allies[id][1]}</b></div></aside>`)
 }
 if(id<=-10){
  const moveId=-10-id
  stage.classList.add(['bladeArc','aegis','spring','comets'][moveId])
  stage.insertAdjacentHTML('beforeend','<div class="artFX" aria-hidden="true">'+Array.from({length:f.burst?11:5},(_,n)=>'<i style="--x:'+(n*37%92)+'%;--t:'+(n*53)+'ms"></i>').join('')+'</div>')
 }
 if(s.fx)noteHz(f.burst?880:id>=0?660:260,.22)
 stage.style.setProperty('--enemy',tone)
 if(id>=0||id<=-10){
  const rune=heal>0?'✚':block>=attack?'◇':'✦'
  stage.insertAdjacentHTML('beforeend','<div class="spellGlyph" aria-hidden="true">'+rune+'</div>')
 }
 if(id<=-10||id>=0){
  stage.insertAdjacentHTML('beforeend','<div class="skillRays"></div>')
  if(f.burst)stage.classList.add('ultimate')
 }
 function finish(){
  if(!board.isConnected)return
  board.removeAttribute('aria-busy')
  board.querySelectorAll('[data-wait]').forEach(b=>{b.disabled=false;delete b.dataset.wait})
  log.textContent=prior
  if(round)round.outerHTML=turnHeader(f).split('<small>')[0]
 }
 setTimeout(()=>{
  if(!board.isConnected)return
  hp.value=f.hp;hpName.textContent='순례자　'+f.hp+'/24'
  if(!f.enemy){finish();return}
  if(round)round.classList.add('reply')
  opposition.classList.add('rushBack')
  stage.firstElementChild.classList.add(hit?'tookHit':'deflect')
  log.textContent='② '+name+' · '+move+'　'+(hit?'받은 피해 '+hit:'방어 성공')
  stage.firstElementChild.insertAdjacentHTML('beforeend','<span class="floatNum counterLoss">'+(hit?'−'+hit:'막음')+'</span>')
  stage.insertAdjacentHTML('beforeend','<div class="enemyWave"></div>')
  if(s.fx)noteHz(hit?130:528,.28)
  setTimeout(finish,reduced?0:780/pace)
 },reduced?0:820/pace)
}
