const honors19=[[1,'첫 빛'],[10,'열 시간의 순례자'],[50,'지혜의 탐구자'],[100,'백 시간의 파수꾼'],[300,'배움의 등불']]
function weekStats19(c,now,offset=0){
 const start=new Date(now.getFullYear(),now.getMonth(),now.getDate()-(now.getDay()+6)%7+7*offset)
 const values=studyNames.map(()=>0)
 const keys=Array.from({length:7},(_,n)=>localKey(new Date(start.getFullYear(),start.getMonth(),start.getDate()+n)))
 let sum=0
 for(const k of keys){
  const total=c.days[k]||0
  sum+=total
  const row=c.subjects?.[k]||[]
  row.forEach((v,i)=>values[i]+=v)
  values[5]+=Math.max(0,total-row.reduce((a,b)=>a+b,0))
 }
 return {sum,values,keys}
}
function weekly19(clock=accrue(readTimer(),Date.now()),now=new Date()){
 const a=weekStats19(clock,now),b=weekStats19(clock,now,-1),max=Math.max(1,...a.values,...b.values)
 const change=b.sum?((a.sum-b.sum)*100/b.sum).toFixed(1):null
 const hours=Object.values(clock.days).reduce((a,b)=>a+b,0)/3600000
 return `<section class="report19"><small>WEEKLY　/　${a.keys[0]} – ${a.keys[6]}</small><h2>${esc(s.school||'도시샤대학교 심리학부')}　${countdown()}</h2><strong>${duration(a.sum)}</strong><p>이번 주 누적　·　지난주 전체 ${duration(b.sum)}　${change===null?'비교 기록 없음':(Number(change)>0?'+':'')+change+'%'}</p>
 <div class="legend19">민트 · 이번 주　회색 · 지난주</div>
 ${studyNames.map((name,i)=>`<div class="bars19"><b>${name}</b><div><i style="width:${a.values[i]*100/max}%"></i><i style="width:${b.values[i]*100/max}%"></i></div><span>${duration(a.values[i])}</span></div>`).join('')}
 <h3>누적 ${Math.floor(hours)}시간 · 칭호 선택</h3>
 ${ascent27().floor===100?`<button onclick="wearTitle19('시련의 정복자',this)">시련의 정복자</button>`:''}${honors19.map(([n,title])=>`<button ${hours<n?'disabled':''} aria-pressed="${s.title===title}" onclick="wearTitle19('${title}',this)">${hours>=n?'✦':'◇'} ${title} · ${n}h</button>`).join('')}</section>`
}
function wearTitle19(t,btn){
 s.title=t;save()
 btn.parentElement.querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',el===btn))
 msg(t+' 칭호 장착')
}
function trend19(list){
 if(list.length<2)return ''
 const max=Math.max(1,...list.map(a=>a.v)),delta=list.at(-1).v-list.at(-2).v
 const coords=list.map((a,i)=>[8+384*i/(list.length-1),86-77*a.v/max])
 return `<p>${scoreNames[examChoice]} · 최근 ${list.at(-1).v}점　직전 대비 ${delta>0?'+':''}${+delta.toFixed(1)}점</p>
 <svg viewBox="0 0 400 98" class="trend19" aria-label="날짜순 모의고사 점수 추이"><path d="M8 86H392M8 47H392M8 9H392" stroke="#384762" stroke-dasharray="3 3"/><polyline points="${coords.map(p=>p.join(',')).join(' ')}" fill="none" stroke="#81ebc5" stroke-width="2.5"/>${coords.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="3" fill="#fff2b3"><title>${esc(list[i].d)} · ${list[i].v}</title></circle>`).join('')}</svg>`
}
function sunday19(){
 const now=new Date(),key=localKey(now),el=byId('moment')
 if(now.getDay()!==0||tab!==9||!byId('air19')||lockedTab||!el||el.open||document.querySelector('dialog[open]')||s.weekSeen===key||readTimer().since!==null)return
 s.weekSeen=key;save()
 el.className='summary19';el.innerHTML='<h2 id="momentTitle">일요일 성장 리포트</h2>'+weekly19()+'<button class="gold" onclick="this.closest(\'dialog\').close()">확인</button>';el.showModal()
}
let lastMinute19=-1
function refresh19(){
 const minute=Math.floor(Date.now()/60000)
 if(lastMinute19===minute)return
 lastMinute19=minute
 if(byId("streak22"))byId("streak22").innerHTML=lamps22()
 if(byId('air19')){byId('air19').innerHTML=weather19();byId('mood19').textContent='예루살렘 · '+mood19()}
 const report=document.querySelector('#panel>.report19')
 if(report&&report.matches?.('.report19')&&!report.contains(document.activeElement))report.outerHTML=weekly19()
 if(tab===9&&typeof readyCloud!=='undefined'&&readyCloud)sunday19()
}
