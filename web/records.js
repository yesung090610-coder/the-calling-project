const scoreNames=['TOEFL','EJU 종합과목','EJU 일본어','EJU 수학']
const studyNames=[...scoreNames,'묵상','기타']
let monthOffset=0,examChoice=0
function calendarView(c){
 const now=new Date(),first=new Date(now.getFullYear(),now.getMonth()+monthOffset,1)
 const totalDays=new Date(first.getFullYear(),first.getMonth()+1,0).getDate(),month=localKey(first).slice(0,7)
 const totals=studyNames.map(()=>0)
 let sum=0
 const cells=Array.from({length:totalDays},(_,i)=>{
  const k=month+'-'+padTime(i+1),ms=c.days[k]||0
  sum+=ms
  let assigned=0
  ;(c.subjects?.[k]||[]).forEach((v,j)=>{totals[j]+=v;assigned+=v})
  totals[5]+=Math.max(0,ms-assigned)
  return `<button style="--shade:${ms?Math.min(95,22+ms/190000):0}%" aria-label="${k} ${duration(ms)}" onclick="dateDetail('${k}')">${i+1}<span>${ms?duration(ms).slice(0,5):'·'}</span></button>`
 }).join('')
 return `<section><div class="bar"><button onclick="monthOffset--;redrawCalendar()">이전 달</button><h3>${month}</h3><button onclick="monthOffset++;redrawCalendar()">다음 달</button></div>
 <p>월 합계 <strong data-tone260="action">${duration(sum)}</strong> · 날짜를 눌러 과목별 시간 보기</p>
 <div class="monthGrid">${weekNames.map(n=>'<b>'+n+'</b>').join('')}${'<span></span>'.repeat((first.getDay()+6)%7)}${cells}</div>
 <p id="subjectDay"></p>${studyNames.map((n,i)=>`<div class="timeRow"><span>${n}</span><div><i style="width:${sum?100*totals[i]/sum:0}%"></i></div><b data-tone260="action">${duration(totals[i])}</b></div>`).join('')}</section>`
}
function redrawCalendar(){document.getElementById('calendarBox').innerHTML=calendarView(accrue(readTimer(),Date.now()))}
function dateDetail(k){
 const c=accrue(readTimer(),Date.now()),a=c.subjects?.[k]||[]
 document.getElementById('subjectDay').textContent=k+'　'+duration(c.days[k]||0)+'　'+studyNames.map((n,i)=>a[i]?n+' '+duration(a[i]):'').filter(Boolean).join('　')
}
function scorePanel(){
 const scores=(s.scores||[]).map((a,i)=>({...a,i})).filter(a=>a.k===examChoice).sort((a,b)=>a.d.localeCompare(b.d))
 const goal=s.targets?.[examChoice],max=Math.max(1,goal||0,...scores.map(a=>a.v))
 return `<h3>모의고사 추이</h3>${trend19(scores)}<select aria-label="시험 과목" onchange="examChoice=this.selectedIndex;refreshScores()">${selectList(scoreNames,examChoice)}</select>
 <form class="scoreForm" onsubmit="event.preventDefault();addScore(this)">
 <label>시험일<input name="when" type="date" required value="${localKey(new Date())}"></label>
 <label>점수<input name="points" type="number" min="0" step="0.1" required></label>
 <label>목표 점수<input type="number" min="0" step="0.1" value="${Number(goal)||''}" onchange="s.targets??={};s.targets[examChoice]=+this.value;save()"></label><button class="gold">추가</button></form>
 ${scores.length?scores.map(a=>`<div class="timeRow"><span>${esc(a.d)}</span><div><i style="width:${100*a.v/max}%"></i></div><button title="점수 삭제" onclick="if(confirm('이 점수를 삭제할까?')){s.scores.splice(${a.i},1);save();refreshScores()}">${tone260('action',Number(a.v),true)} ×</button></div>`).join(''):'<p>첫 점수를 입력하면 날짜순 그래프가 생겨.</p>'}`
}
function addScore(form){
 const a=form.elements
 s.scores??=[];s.scores.push({k:examChoice,d:a.when.value,v:+a.points.value});save();refreshScores()
}
function refreshScores(){document.getElementById('scoresBox').innerHTML=scorePanel()}
function records(){
 return `<section class="targetCard"><h3>목표 설정　${countdown()}</h3>
 <label>목표 대학 · 학과<input value="${esc(s.school||'도시샤대학교 심리학부')}" maxlength="60" onchange="s.school=this.value;save()"></label>
 <label>목표 시험일<input type="date" value="${esc(s.exam)}" onchange="s.exam=this.value;save();go(5)"></label></section>
 <div id="calendarBox">${calendarView(accrue(readTimer(),Date.now()))}</div><section id="scoresBox">${scorePanel()}</section>`
}
