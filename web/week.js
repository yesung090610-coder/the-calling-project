const weekNames=['월','화','수','목','금','토','일']
const weekday=d=>new Date(d*86400000).getUTCDay()
const japanese=d=>[1,3,5].includes(weekday(d))
const mathDay=d=>[2,4].includes(weekday(d))
const schedule=d=>[...(japanese(d)?[2]:mathDay(d)?[4]:[]),0,1,3]
const mathUnits=['함수','도형','확률']
const lessons=[
 ['정의역과 치역','일차함수의 식 구하기','증가와 감소'],
 ['삼각형의 넓이','원의 넓이','호의 길이'],
 ['경우의 수','기본 확률','여사건']
]
const exercises=[
 [['y = 2x + 1의 정의역이 −3 ≤ x ≤ 2일 때, y의 최솟값은?',-5,'증가함수니까 x에 −3을 대입해 봐.'],
 ['y = ax + b, a > 0이고 정의역이 −3 ≤ x ≤ 2, 치역이 −4 ≤ y ≤ 6일 때 a는?',2,'기울기는 y의 변화량을 x의 변화량으로 나눈 값이야.'],
 ['y = −3x + 2에서 x가 2만큼 증가할 때 y의 변화량은?',-6,'기울기와 x의 변화량을 곱해 봐.']],
 [['밑변 8, 높이 5인 삼각형의 넓이는?',20,'밑변과 높이를 곱하고 2로 나눠 봐.'],['반지름 4인 원의 넓이는 π의 몇 배일까?',16,'반지름을 제곱해 봐.'],['반지름 6, 중심각 120°인 부채꼴의 호의 길이는 π의 몇 배일까?',4,'원주에 120/360을 곱해 봐.']],
 [['서로 다른 동전 3개를 한 번씩 던질 때 가능한 결과는 몇 가지일까?',8,'각 동전마다 결과가 두 가지야.'],['공정한 주사위를 한 번 던져 짝수가 나올 확률은 몇 %일까?',50,'짝수인 눈은 총 3개야.'],['비가 올 확률이 35%라면 비가 오지 않을 확률은 몇 %일까?',65,'전체 확률은 100%야.']]
]
function assignWeek(){
 const w=weekday(date)
 if(!japanese(date))for(let i=10;i<=13;i++)delete tasks[i]
 if(w===1||w===5)tasks[15]=[2,'기술 400~500자 작성',120]
 if(mathDay(date)){
  day.unit??=s.unit??0
  day.lesson??=0
  const label=mathUnits[day.unit]+' · '+lessons[day.unit][day.lesson]
  tasks[30]=[4,label+' 개념 정리',60]
  tasks[31]=[4,'연습문제 풀기',80]
  tasks[32]=[4,'풀이 과정과 오답 정리',40]
 }
 let jp=0
 for(let i=1;i<=7;i++){
  if(japanese(date-i))jp++
  const prev=s.days[date-i]
  if(!prev)continue
  if(i<=3)for(const [id,name] of [[0,'보카 Day '+prev.n],[7,topics[prev.topic]+' 필기'],[9,'학원 오답']])
   if(prev.done.includes(id))tasks[100+i*10+id]=[id===0?0:1,name+' · '+i+'차 복습',20]
  if(japanese(date)&&japanese(date-i)&&prev.done.includes(10))
   tasks[200+i]=[2,stamp(date-i).slice(5)+' 단어 · '+jp+'차 복습',20]
 }
}
function activeCount(){return tasks.filter(Boolean).length}
function doneCount(){return tasks.filter((_,id)=>day.done.includes(id)).length}
function viewDay(d){s.sim=d===todayNum()?null:d;go(0)}
function weekly(){
 const monday=date-(weekday(date)+6)%7
 return `<section class="week"><div class="weekdayTitle"><h3>주간 퀘스트</h3><button onclick="viewDay(todayNum())">오늘로</button></div>
 <div class="weekdays">${weekNames.map((n,i)=>{
 const d=monday+i,kind=japanese(d)?'jp':mathDay(d)?'math':'weekend'
 return `<button class="${kind}" aria-pressed="${date===d}" onclick="viewDay(${d})"><b>${n}</b><span>${stamp(d).slice(5).replace('-','/')}</span><em>${japanese(d)?'일본어':mathDay(d)?'수학':'기본'}</em></button>`
 }).join('')}</div>
 <div class="weekInfo">매일 영어 · 종과 · 묵상 <span>${date===todayNum()?'오늘':'테스트 날짜'}　${stamp(date)} (${weekNames[(weekday(date)+6)%7]})</span></div></section>`
}
function mathPanel(){
 const u=day.unit,l=day.lesson,locked=[30,31,32].some(id=>day.done.includes(id))
 return `<div class="studyMath"><label>단원 <select ${locked?'disabled':''} onchange="s.unit=day.unit=+this.value;day.lesson=0;go(0)">${selectList(mathUnits,u)}</select></label>
 <label>주제 <select ${locked?'disabled':''} onchange="day.lesson=+this.value;go(0)">${selectList(lessons[u],l)}</select></label></div>
 <details class="practice"><summary>확인 문제 · ${lessons[u][l]}</summary>
 <p>${exercises[u][l][0]}</p>
 <form onsubmit="event.preventDefault();gradeMath(this)">
 <input name="answer" required type="text" placeholder="숫자로 입력" aria-label="수학 정답"><button>채점</button><output aria-live="polite"></output></form></details>
 <textarea class="mathMemo" aria-label="수학 풀이 노트" placeholder="풀이 과정과 오답을 남겨 봐." oninput="day.mathMemo=this.value;save()">${esc(day.mathMemo)}</textarea>`
}
function gradeMath(form){
 const [,answer,hint]=exercises[day.unit][day.lesson],value=form.elements.answer.value.trim().replace('−','-').replace(/%$/,'')
 form.querySelector('output').textContent=value!==''&&Number(value)===answer?'정답이야! 연습을 마쳤다면 아래에서 완료를 눌러 줘.':hint
}
