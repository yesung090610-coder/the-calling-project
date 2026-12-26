const byId=id=>document.getElementById(id)
function showStudyLog(){go(5);byId('studyLog')?.scrollIntoView({block:'start'})}
function compareGear(a){
 const suit=suitNo(a)>=0,old=s.bag[suit?s.armor:s.equip]
 if(a===old)return '<small>현재 장착한 장비</small>'
 const delta=Math.floor(a.l/5)-Math.floor((old?.l||0)/5)
 return '<p class="comparison">'+(old?esc(old.n)+' +'+old.l:'미장착')+' → +'+a.l+'<br>'+(suit?'DEF ':'동료 평타 · 스킬 ')+(delta>0?'+':'')+delta+'</p>'
}
function optionsOpen(){
 const el=byId('optionsRoom')
 el.innerHTML=`<div class="bar"><h2>환경 설정</h2><button onclick="this.closest('dialog').close()">닫기 ×</button></div>${bgmSettings102()}<button onclick="s.fx=!s.fx;save();optionsOpen()">효과음 ${s.fx?'켜짐':'꺼짐'}</button><button onclick="s.simple=!s.simple;this.closest('dialog').close();go(tab)">${s.simple?'RPG':'학습'} 모드로 전환</button><button onclick="const sea=localStorage.getItem('sea66');localStorage.setItem('sea66',sea==='low'?'high':'low');optionsOpen()">스킬 연출 ${localStorage.getItem('sea66')==='low'?'경량':'고화질'}</button><button onclick="this.closest('dialog').close();openPage(6)">개발자 도구</button><h3>계정 저장</h3><div id="save20">${cloudPanel()}</div><h3>백업 · 복원</h3>${backupPanel()}`
 if(!el.open)el.showModal()
}
function priorityCard(){
 const c=readTimer(),f=journey().fight,k=nextQuest()
 const [title,label,action]=c.since!==null?[studyNames[c.subject]+' 공부 중','집중 화면','focusRoomOpen()']:f?[region(f),f.enemy&&f.hp?'전투 이어하기':'결과 보기','openPage(8)']:unclaimed().length?['공부 보상이 도착했어','보상 받기','collectTime()']:k>=0?[esc(tasks[k][1]),'퀘스트 열기','openPage(0)']:['오늘의 미션 완료','스토리 열기','openPage(10)']
 return `<section class="nextStep" id="priority"><div><small>지금 할 일</small><h3>${title}</h3></div><button class="gold" onclick="${action}">${label} →</button></section>`
}
function useShard(i){
 const p=progression()
 if(!p.shards||!journey().met.includes(i)||bondLevel(i)>=4||!confirm(allies[i][0]+'에게 각성석 1개를 사용할까?'))return
 p.shards--;bondUp(i,4);go(11)
 showcase(allies[i][7],'친밀도 +4',allies[i][0]+' · '+allyStage(i),figure(i),'<p>'+effect(i)+'</p>','확인')
}
function nextMilestone(){
 const c=accrue(readTimer(),Date.now()),ms=c.days[localKey(new Date())]||0
 const target=[1,2,3,5,7,...(progression().scholar?[]:[8])].find(h=>h*3600000>ms)
 return target?target+'시간까지 '+duration(target*3600000-ms):'오늘의 특별 보상 달성'
}
function finishSession(ms){
 if(byId('focusRoom')?.open)byId('focusRoom').close()
 go(tab)
 const n=unclaimed().reduce((v,[,a,b])=>v+a-b,0)
 showcase('#88ecc5','공부 기록 저장 완료',duration(ms),avatar(),`<p>성전 ${study24().level+1}단계 · 이번 주 ${duration(study24().sum)}</p><p>오늘 누적 ${duration(readTimer().days[localKey(new Date())]||0)}</p>${n?`<button class="claimAction" onclick="this.closest('dialog').close();collectTime()">미수령 보상 받기 · +${n*10} XP · 행동력 +${n*5}</button>`:'<p>'+nextMilestone()+'</p>'}`,'돌아가기')
}
function focusRoomOpen(){
 const c=readTimer(),i=c.subject??0,running=c.since!==null,el=byId('focusRoom')
 el.innerHTML=`<div><small>THE CALLING　/　FOCUS</small><h2>${studyNames[i]} · ${running?'집중 중':c.session?'일시정지':'준비'}</h2>
 <output id="largeClock"></output><progress id="dailyFill" max="100"></progress><p id="dailyLabel"></p>
 <label>오늘 목표 <input type="number" min="1" max="1440" value="${goal(i)}" onchange="setGoal(${i},this)">분</label>
 <div class="actions"><button class="gold" onclick="changeTimer('${running?'pause':'start'}')">${running?'일시정지':c.session?'계속하기':'시작'}</button>
 ${c.session||running?'<button onclick="changeTimer(\'end\')">공부 종료</button>':''}<button onclick="this.closest('dialog').close()">작게 보기</button></div></div>`
 if(!el.open)el.showModal()
 tickStudy()
}
function goal(i){return Number(s.minutes?.[i])||60}
function setGoal(i,input){
 if(!input.checkValidity()||!input.value){input.value=goal(i);return}
 s.minutes??={};s.minutes[i]=+input.value;save();tickStudy()
}
function updateFocus(c,k){
 const i=c.subject??0
 if(byId('goals'))studyNames.forEach((_,idx)=>{
  const minutes=(c.subjects?.[k]?.[idx]||0)/60000
  byId('goal'+idx).textContent=Math.floor(minutes)+'분 ('+Math.floor(100*minutes/goal(idx))+'%)'
 })
 if(byId('largeClock')){
  const ms=c.subjects?.[k]?.[i]||0
  byId('largeClock').textContent=duration(c.session)
  byId('dailyFill').value=Math.min(100,100*ms/(goal(i)*60000))
  byId('dailyLabel').textContent='오늘 이 과목 '+duration(ms)+' · '+Math.floor(ms/(goal(i)*600))+'%'
 }
 if(byId('priority')){
  const state=[c.since!==null,i,unclaimed().length].join('/')
  if(byId('priority').dataset.key!==state){
   byId('priority').outerHTML=priorityCard();byId('priority').dataset.key=state
  }
 }
 if(byId('milestone'))byId('milestone').textContent=nextMilestone()
}
function timeEditor(){
 const c=accrue(readTimer(),Date.now()),k=localKey(new Date())
 return `<section id="goals"><h3>과목별 하루 목표</h3>${studyNames.map((n,i)=>`<label class="goalRow">${n}<span><b id="goal${i}">${Math.floor((c.subjects?.[k]?.[i]||0)/60000)}분</b> / <input type="number" min="1" max="1440" value="${goal(i)}" onchange="setGoal(${i},this)">분</span></label>`).join('')}
 <details><summary>기록 수정 · 날짜별 과목 시간</summary><p>공부 종료 후 수정할 수 있어. 이미 받은 보상은 다시 지급되지 않아.</p>
 <input type="date" id="editDay" value="${k}" max="${k}" onchange="loadMinutes()"><select id="editSubject" onchange="loadMinutes()">${selectList(studyNames,c.subject??0)}</select>
 <button onclick="loadMinutes()">기록 불러오기</button><div id="editBox"></div></details></section>`
}
function loadMinutes(){
 const k=byId('editDay').value,i=byId('editSubject').selectedIndex,c=readTimer()
 const ms=c.subjects?.[k]?.[i]||0
 byId('editBox').innerHTML=c.since!==null||c.session?'진행 중인 공부를 먼저 종료해 줘.':!k||k>localKey(new Date())?'날짜를 확인해 줘.':`<p>기존 ${duration(ms)}</p><input type="number" min="0" max="1440" id="newMinutes" value="${Math.floor(ms/60000)}">분 <button onclick="correctTime('${k}',${i},${ms})">수정 저장</button>`
}
function correctTime(k,i,prior){
 if(lockedTab)return
 const c=readTimer(),value=byId('newMinutes').value,n=Number(value)
 if(c.since!==null||c.session||(c.subjects?.[k]?.[i]||0)!==prior)return loadMinutes()
 const total=(c.days[k]||0)-prior+n*60000
 if(!value||!Number.isInteger(n)||n<0||total<0||total>86400000)return msg('하루 합계가 24시간 이내가 되게 분 단위로 입력해 줘.')
 if(!confirm(k+' '+studyNames[i]+' '+duration(prior)+' → '+n+'분으로 수정할까?'))return
 c.subjects??={};c.subjects[k]??=Array(6).fill(0);c.subjects[k][i]=n*60000;c.days[k]=total
 localStorage.setItem(clockKey,JSON.stringify(c));dirtyCloud();showStudyLog();msg('기록 수정 완료')
}
const bonds14=[[13,28,'받는 피해 −2','동료 뽑기 · 아론'],[5,29,'기본 공격 치명타 +20%p','동료 뽑기 · 요나단'],[3,30,'회복 기술 +3','동료 뽑기 · 요한'],[15,31,'하만의 봉인 면역','동료 뽑기 · 실라'],[4,21,'보스·레이드 공격 피해 +3','동료 뽑기 · 갈렙']]
function linked(k){return bonds14[k].slice(0,2).every(i=>journey().party.includes(i)&&standing(i))}
function trait26(i){
 if([0,3,17,23].includes(i))return '제어'
 const [d,h,b]=allies[i].slice(4,7)
 return b>=8?'수호':h>=8?'치유':d>=9?'공격':'지원'
}
function linkPanel(){
 return `<details class="links14"><summary>동료 시너지 · ${bonds14.filter((_,i)=>linked(i)).length}/5 활성</summary>${bonds14.map(([a,b,desc,hint],k)=>`<p class="${linked(k)?'activePair':''}">${linked(k)?'✓ 활성':'◇'}　${allies[a][0]} × ${allies[b][0]} · ${desc}<br><small>${hint}</small></p>`).join('')}</details>`
}
const lines14=[
 ['이 동산에서 네가 돌보고 싶은 것은 뭐야?','작은 씨앗 하나도 돌보는 손길을 기다려.','오늘 내가 돌볼 수 있는 작은 일은 뭘까?'],
 ['비가 그쳐도 조금 더 기다려 보자.','이제 땅 위에 다시 발을 디딜 때야.','기다리는 동안 준비할 일은 뭘까?'],
 ['아직 길 끝은 보이지 않아. 함께 걸어 줄래?','낯선 곳에서도 약속을 기억하자.','오늘 믿음으로 내디딜 한 걸음은?'],
 ['풍년이 계속될 때 흉년을 준비해야 해.','이 곡식으로 많은 이의 배고픔을 덜 수 있겠어.','미래를 위해 오늘 쌓아 둘 것은?'],
 ['바다가 길을 막아도 뒤를 돌아보지 말자.','우리 모두 바다를 건넜어. 함께 노래하자.','두려울 때 무엇을 의지할까?'],
 ['성벽을 따라 오늘도 한 바퀴 더 걷자.','함께 외친 함성이 성벽을 넘어갔어.','반복 속에서 지키고 싶은 약속은?'],
 ['무거운 갑옷 대신 익숙한 물매를 들겠어.','작은 돌 하나를 들고도 용기를 낼 수 있었어.','내 손에 이미 있는 도구는 뭘까?'],
 ['두 사람의 이야기를 끝까지 들어 보자.','판결의 중심에는 아이의 생명이 있었어.','판단하기 전에 누구의 말을 더 들어야 할까?'],
 ['오늘도 늘 하던 대로 기도할 거야.','흔들리는 순간에도 기도의 자리를 지켰어.','바쁜 날에도 지킬 나만의 시간은?'],
 ['그물을 내려놓고 떠날 때가 왔어.','호숫가에서 새로운 길이 시작됐어.','새로운 길을 위해 내려놓을 것은?'],
 ['눈앞이 캄캄해. 내 손을 잡아 줄래?','도움을 받으면서 다른 길을 배우고 있어.','내 생각이 바뀐 경험은 언제였을까?'],
 ['이 집을 찾아오는 사람들을 함께 맞자.','여기서도 소식을 전할 길이 열렸어.','오늘 누구에게 따뜻한 소식을 전할까?']
]
function chapterIntro(i){
 const f=journey().fight
 if(i===0&&typeof edenStoryEntry130==="function"&&edenStoryEntry130(f))return;
 if(regionMinor110(f)){const [place,a]=chapters[i];return showcase(allies[a][7],place+' · 스테이지 '+regionNum110(f.regionStage110),fightName(f),s.simple?figure(a):face22(i),'<p>'+regionLabels110(i,f.regionStage110).map(esc).join(' · ')+'</p>','전투 시작')}
 if(edenMinor106(f)){const a=edenPlan106(f.edenStage106);return showcase(allies[10][7],'에덴동산 · 1-'+f.edenStage106,a.name,s.simple?figure(10):face22(0),'<p>덤불과 엉겅퀴 세 진형을 모두 돌파해 길을 열어.</p>','전투 시작')}
 const [place,a,theme,,ref]=chapters[i]
 showcase(allies[a][7],(i+1)+'장 · '+theme,place,s.simple?figure(a):face22(i),`<strong>${allies[a][0]}　“${lines14[i][0]}”</strong>${chapterHint30(i)}<p>${lands22[i][0]} · ${rule22(lands22[i])}</p><p>${ref} · 성경을 바탕으로 재구성한 대사와 가상 대결</p>`,'전투 시작')
}
function reflection14(i){
 const [place,a,,,ref]=chapters[i]
 return `<section class="reflection14"><small>${place} · ${ref} · 창작 대사</small><p>본문 요약　${chapters[i][3]}</p><h3>${allies[a][0]}　“${lines14[i][1]}”</h3><p>${lands22[i][5]}</p><textarea aria-label="이 장의 묵상" maxlength="1000" placeholder="묵상 한 줄 · 자동 저장" oninput="rememberVerse(${i},this.value)">${esc(s.reflections?.[i]||'')}</textarea></section>`
}
function rememberVerse(i,value){s.reflections??={};s.reflections[i]=value;save()}
function storyEnding(f){if(regionMinor110(f))return f.enemy?'':regionEnding110(f);if(edenMinor106(f))return f.enemy?'':edenStageEnding106(f);return f.mode==='story'&&!f.enemy&&chapters[f.chapter]?(edenV84(f)?edenEnding84(f):'')+(realStory112(f)?stageOutcome112(f):objectives37(f.chapter,f))+reflection14(f.chapter):''}
function routeHistory(){
 const k=progression().chapter
 return `<details class="path14"><summary>걸어온 길 · ${k}/12장　${chapters[k]?.[0]||'완주'}</summary><div>${chapters.map(([name],i)=>i<k?`<details><summary>✓ ${i+1}장 · ${name}</summary>${reflection14(i)}</details>`:`<p>${i===k?'◆ 다음':'◇'} ${name}</p>`).join('')}</div></details>`
}
// Preferences belong to this browser, not to a fight or a cloud progress snapshot.
const fightPrefsKey38='callingLab.fightPrefs.v1'
function readFightPrefs38(){
 try{
  const value=JSON.parse(localStorage.getItem(fightPrefsKey38)||'null')
  return {auto:value?.auto===true,fast:value?.fast===true}
 }catch{return {auto:false,fast:false}}
}
const fightPrefs38=readFightPrefs38()
let fastMode=fightPrefs38.fast,autoEnabled38=fightPrefs38.auto,autoTarget=null
let manualAim38=null
function saveFightPrefs38(){
 if(exhibition56)return
 try{localStorage.setItem(fightPrefsKey38,JSON.stringify({auto:autoEnabled38,fast:fastMode}))}catch{}
}
function isBoss(f){return !beforeFinal44(f)&&!edenMinor106(f)&&(f?.army&&f.mode==='story'||tower27(f)&&f.floor%10===0||dungeon26(f)||f?.mode==='boss'&&!preBoss43(f)||f?.mode==='raid')}
function secondPhase(f){return isBoss(f)&&f.enemy>0&&f.enemy<=f.max/2}
function sceneTone(f){
 return f.mode==='story'?['#20564a','#414d75','#796032','#854f38','#13597d','#71403d','#64652f','#75613a','#573b75','#1b5670','#9c5d32','#633648'][f.chapter??progression().chapter]||'#343855':rival(f)[3]+'44'
}
function fightTools(f){
 return `<div class="fightTools"><b>${isBoss(f)?secondPhase(f)?'Ⅱ 폭주 · 적 피해 +2':'Ⅰ 체력 절반부터 폭주':'턴제 전투'}</b><button aria-pressed="${autoEnabled38}" onclick="toggleAuto(this)">${autoEnabled38?'자동 중지':'자동 전투'}</button><button aria-pressed="${fastMode}" onclick="togglePace(this)">${fastMode?'2×':'1×'}</button>${typeof cutButton160==='function'?cutButton160():''}</div>`
}
function toggleAuto(button){
 const f=journey().fight
 if(!f?.hp||!f.enemy||lockedTab)return
 autoEnabled38=!autoEnabled38;autoTarget=autoEnabled38?f:null
 nextTurn=Date.now()+(fastMode?500:1000)
 saveFightPrefs38()
 button.textContent=autoEnabled38?'자동 중지':'자동 전투';button.setAttribute('aria-pressed',autoEnabled38)
}
function togglePace(button){
 fastMode=!fastMode;button.textContent=fastMode?'2×':'1×';button.setAttribute('aria-pressed',fastMode)
 button.closest('.arena')?.classList.toggle('accelerate',fastMode)
 saveFightPrefs38()
}
let nextTurn=0
function advanceAuto(){
 // Slow first loads can tick before app.js creates its state. Never attempt
 // journey initialization (or any save) until the normal game boot exists.
 if(typeof s==='undefined'||!s)return
 if(typeof activeCanvas63!=='undefined'&&activeCanvas63?.isConnected){autoTarget=null;return}
 const f=journey().fight
 if(!autoEnabled38||tab!==8||!f?.enemy||!f.hp){autoTarget=null;return}
 if(document.hidden||lockedTab||battleExitPending105||document.querySelector('dialog[open],.arena[aria-busy="true"]'))return
 if(autoTarget!==f){
  autoTarget=f
  nextTurn=Date.now()+(fastMode?500:1000)
  if(manualAim38?.fight!==f)manualAim38=null
  return
 }
 if(Date.now()<nextTurn)return
 nextTurn=Date.now()+(fastMode?500:1000)
 if(f.field){
  if(manualAim38?.fight===f&&canAim32(f,manualAim38.k))f.field.mark=manualAim38.k
  else{manualAim38=null;f.field.mark=autoMark(f)}
 }
 const move=chooseMove(f);if(move)act(move.i,move.skill,move.pair,move.moses??move.kit47)
}
setInterval(advanceAuto,180)
function awakenedArt(id,f){
 const base=figure(id)
 if(bondLevel(id)<4&&!f.allyBurst)return base
 return base.replace('<ellipse',`<g fill="${allies[id][7]}" stroke="#fff3b0" stroke-width=".8"><path d="M25 50L2 18l2 16 9 9-9-3 7 12 13 5M38 50l21-32-2 16-9 9 9-3-7 12-13 5"/><ellipse cx="32" cy="5" rx="19" ry="3" fill="none" stroke-width="2"/></g><ellipse`)
}
function landscape14(f){
 if(f.mode!=='story')return ''
 const n=f.chapter??progression().chapter
 const skyline=['M0 75Q20 10 40 72T80 72T120 72T160 72T200 72','M0 80L50 15L95 70L140 20L200 72','M0 60Q40 24 90 67T200 45','M0 76L45 26L84 76L140 10L200 76','M0 20Q50 0 58 75H142Q150 0 200 20','M0 32H15V48H35V32H48V48H69V36H82V56H140V32H160V47H180V32H200','M0 28L65 63L92 78L158 48L200 23','M0 61H22V38H41V46H76V31H92V20H112V31H124V46H163V29H181V61H200','M0 70H41V58H57V44H72V29H87V16H113V29H128V44H143V58H159V70H200','M0 56Q50 50 100 56T200 56','M0 64L42 47L80 70L110 52L168 38L200 65','M0 70V30H200V70H186V54Q170 20 154 54V70H135V54Q120 20 105 54V70H85V54Q70 20 55 54V70H35V54Q20 20 5 54V70']
 return `<svg class="backdrop14" viewBox="0 0 200 100" preserveAspectRatio="none" aria-hidden="true"><circle cx="${25+n*13}" cy="22" r="13" fill="#ffdc97" opacity=".38"/><path fill="#10142a" opacity=".52" d="${skyline[n]}V100H0Z"/><path d="M0 85Q50 80 100 85T200 85" fill="none" stroke="#fff" opacity=".18"/></svg>`
}
