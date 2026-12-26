// Real local dates stay independent of the developer's simulated quest day.
const clockKey='callingLabStudyV1'
function readTimer(){
 return JSON.parse(localStorage.getItem(clockKey)||'null')||{days:{},since:null,session:0}
}
const padTime=n=>String(n).padStart(2,'0')
function duration(ms){
 const sec=Math.floor(ms/1000)
 return [Math.floor(sec/3600),Math.floor(sec/60)%60,sec%60].map(padTime).join(':')
}
function localKey(d){
 return [d.getFullYear(),padTime(d.getMonth()+1),padTime(d.getDate())].join('-')
}
function accrue(clock,now){
 if(clock.since===null||now<=clock.since)return clock
 let start=clock.since
 while(start<now){
  const d=new Date(start),key=localKey(d)
  const end=Math.min(now,new Date(d.getFullYear(),d.getMonth(),d.getDate()+1).getTime())
  clock.days[key]=(clock.days[key]||0)+(end-start)
  clock.subjects??={}
  const bucket=clock.subjects[key]??=[0,0,0,0,0,0]
  bucket[clock.subject??5]+=end-start
  clock.session+=end-start
  start=end
 }
 clock.since=now
 return clock
}
function changeTimer(action){
 if(lockedTab)return
 const now=Date.now(),clock=accrue(readTimer(),now)
 if(action==='start'&&clock.since===null){clock.since=now;clock.subject??=0}
 if(typeof action==='number')clock.subject=action
 if(action==='pause'||action==='end')clock.since=null
 const elapsed=clock.session
 if(action==='end')clock.session=0
 localStorage.setItem(clockKey,JSON.stringify(clock));dirtyCloud()
 renderTimer()
 if(action==='end')finishSession(elapsed)
 else if(byId('focusRoom')?.open)focusRoomOpen()
}
function renderTimer(){
 const el=document.getElementById('studyClock')
 if(!el)return
 const c=readTimer(),running=c.since!==null
 el.classList.toggle('running',running)
 el.innerHTML=`<div class="clockMain"><div><span class="dial"></span>오늘 공부 시간　<time id="realDate"></time></div><b id="studyTime" data-tone260="action"></b></div>
 <div class="currentRun"><span>${running?'공부 중':c.session?'일시정지':'이번 공부'}</span><output id="sessionTime" data-tone260="action"></output></div>
 <div class="clockBtns"><select aria-label="공부 과목" onchange="changeTimer(this.selectedIndex)">${selectList(studyNames,c.subject??0)}</select><button class="timerAction" onclick="changeTimer('${running?'pause':'start'}')">${running?'Ⅱ　일시정지':c.session?'▶　계속하기':'▶　타이머 시작'}</button>
 ${running||c.session?'<button onclick="changeTimer(\'end\')">종료</button>':''}<button onclick="showStudyLog()">시간 기록</button><button onclick="focusRoomOpen()">집중 모드</button></div>
 <div class="clockNote">${running?'창을 닫아도 계속 측정돼. 쉬는 동안에는 일시정지를 눌러 줘.':'기기 날짜 기준 · 계정 동기화 상태는 환경 설정에서 확인'}${date!==todayNum()?' · 테스트 날짜와 별도로 기록돼.':''}</div>`
 tickStudy()
}
function tickStudy(){
 sideTime18();refresh19();tickHud20()
 const display=document.getElementById('studyTime')
 if(!display)return
 const now=Date.now(),clock=accrue(readTimer(),now),today=localKey(new Date(now))
 display.textContent=duration(clock.days[today]||0)
 document.getElementById('realDate').textContent=today
 document.getElementById('sessionTime').textContent=duration(clock.session)
 updateFocus(clock,today)
 const pending=document.getElementById('pendingTime')
 if(pending){const points=unclaimed().reduce((v,[,n,m])=>v+n-m,0)*5;pending.dataset.tone260=points?'reward':'neutral';pending.textContent=points?'행동력 +'+points+' 받기':'받을 시간 보상 없음';pending.parentElement.disabled=!points;pending.parentElement.classList.toggle('attention',!!points)}
 const history=document.getElementById('studyLog')
 if(history){
  const token=today+':'+Math.floor((clock.days[today]||0)/1000)
  if(history.dataset.token!==token){history.innerHTML=studyHistory(clock,new Date(now));history.dataset.token=token}
 }
}
function studyHistory(clock=accrue(readTimer(),Date.now()),today=new Date()){
 const days=Array.from({length:7},(_,i)=>new Date(today.getFullYear(),today.getMonth(),today.getDate()-i))
 const times=days.map(d=>clock.days[localKey(d)]||0)
 const max=Math.max(1,...times)
 const rows=days.map((d,i)=>`<div class="timeRow"><span>${i===0?'오늘 · ':''}${localKey(d).slice(5).replace('-','/')} (${'일월화수목금토'[d.getDay()]})</span><div><i style="width:${100*times[i]/max}%"></i></div><b>${duration(times[i])}</b></div>`).join('')
 const old=Object.keys(clock.days).filter(k=>k<localKey(days[6])).sort().reverse()
 return `<div class="timeTitle"><h2>공부 시간 기록</h2><strong>최근 7일 합계　${duration(times.reduce((a,b)=>a+b,0))}</strong></div>${rows}${old.length?'<h3>이전 기록</h3>'+old.map(k=>'<div class="timeRow"><span>'+k+'</span><div></div><b>'+duration(clock.days[k])+'</b></div>').join(''):''}`
}
window.addEventListener('storage',e=>{if(e.key===clockKey)renderTimer()})
document.addEventListener('visibilitychange',()=>{if(!document.hidden)renderTimer()})
setInterval(tickStudy,1000)
