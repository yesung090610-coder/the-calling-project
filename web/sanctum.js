// The court is a single full-screen scene. Its HUD opens the same saved features as study mode.
const glyph20={
 time:'M6 3h12M6 21h12M8 3v4l4 5-4 5v4M16 3v4l-4 5 4 5v4M9 7h6M9 18h6',
 settings:'M12 2l2 3 4-1 2 4-2 3 3 3-2 4h-4l-2 4H9l-1-4-4-1-1-4 3-3-1-4 4-1zM8 12a4 4 0 1 0 8 0 4 4 0 0 0-8 0',
 music:'M7 18V6l13-3v12M7 10l13-3M7 18a3 2.5 0 1 1-1-2M20 15a3 2.5 0 1 1-1-2',
 back:'M21 12H4M12 4l-8 8 8 8',
 path:'M12 2l2 7 8 3-8 2-2 8-2-8-8-2 8-3Z',
 view:'M2 12Q12-3 22 12Q12 27 2 12ZM8 12a4 4 0 1 0 8 0 4 4 0 0 0-8 0',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14M5 9h4M5 12h4M15 9h4M15 12h4'
}
function icon20(key){
 return `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.7"><path d="${glyph20[key]}"/></svg>`
}
function timeText20(){
 const c=accrue(readTimer(),Date.now())
 return (c.since===null?'':'▶ ')+duration(c.days[localKey(new Date())]||0)
}
function tickHud20(){
 const line=byId('time20')
 if(line)line.textContent=timeText20()
 const dot=byId('treasure20')
 if(dot)dot.classList.toggle('ready20',!!unclaimed().length||progression().chests.some(Boolean))
}
function scroll20(id,label,contents){
 return `<div class="scroll20" id="${id}" popover="auto"><div class="cap20"><b>${label}</b><button popovertarget="${id}" popovertargetaction="hide" aria-label="닫기">×</button></div>${contents}</div>`
}
function gameFrame20(t){
 const home=t===9,p=progression()
 const identity=`<div class="profile20"><button class="portrait32" aria-label="내 캐릭터" onclick="openPage(7)"><i>${avatar()}</i></button><button class="xp32 ${levelAt(s.xp)>earned32()?'pending32':''}" onclick="route32()" aria-label="레벨업 보상 · 레벨 ${levelAt(s.xp)}"><span><b>Lv. ${levelAt(s.xp)}　${esc(s.title||s.role||'순례자')}</b><progress aria-label="경험치" value="${progressXP()}" max="${need()}"></progress></span></button></div>`
 return `<div class="hud20">
 ${home?identity:`<button class="return20" onclick="openPage(9)">${icon20('back')} 예루살렘</button><b class="title20">${sectionStyle[t][1]}</b>`}
 <div class="hudRight20">
 <button class="menu62" aria-label="전체 메뉴" title="전체 메뉴" onclick="launch59('menu')"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"/></svg></button>
 ${home?'<button onclick="launch59()">시장</button>':''}
 <span class="wealth20">${icon32('g')} ${s.g.toLocaleString()} <i>G</i>　${icon32('energy')} ${p.energy}　${icon32('words')} 말씀 ${ledger25().words}</span>
 <button class="time20" onclick="launch59('timer')" aria-label="공부 타이머">${icon20('time')}<span id="time20">${timeText20()}</span></button>
 <button class="round20" id="song20" aria-label="베드로의 고백 재생 또는 종료" title="베드로의 고백 · 송승현" aria-pressed="${!!musicLoop}" onclick="soundSwitch()">${icon20('music')}</button>
 <button class="round20" aria-label="환경 설정과 백업" title="환경 설정과 백업" onclick="launch59('options')">${icon20('settings')}</button></div></div>
 ${scroll20('clock20','공부 시간','<div id="studyClock"></div>')}
 ${home?'':navigation(t)}
 <div class="workspace18">${home?'':'<button type=button id=wings18 aria-controls=sides18 aria-expanded=false onclick="toggleSides18()">상태 보기</button><div id=sides18></div>'}<div id=panel></div></div>`
}
function badge20(kind){
 const inside={
 scroll:'<path fill="#b57234" d="M9 6H37V36H9Z"/><path fill="#ffe6a6" d="M10 7H33V34H10Z"/><path fill="#956439" d="M6 4H38V9H6ZM6 32H38V37H6ZM14 14H29V16H14ZM14 19H25V21H14Z"/><path fill="#b73838" d="M26 26H34L36 42L30 38L25 42Z"/><circle cx="30" cy="27" r="6" fill="#ef8246" stroke="#ffe5a0" stroke-width="2"/>',
 map:'<path fill="#ffdb92" d="M3 10L16 5L29 10L41 5V34L29 39L16 34L3 39Z"/><path fill="#bd8d4c" d="M16 5L29 10V39L16 34Z"/><path fill="none" stroke="#773526" stroke-width="2" stroke-dasharray="3 2" d="M6 28Q18 35 16 22T33 19"/><path fill="none" stroke="#b03232" stroke-width="3" d="M28 13l9 10m0-10-9 10"/>',
 bible:'<path fill="#fff1bc" d="M4 8h36v27H4Z"/><path fill="#863356" stroke="#ffcd76" stroke-width="2" d="M6 5H37V33H6Z"/><path fill="#ffe094" d="M9 6h2v26H9ZM22 10h3v18h-3zM17 15h13v3H17ZM28 35h6v8l-3-3-3 3Z"/>',
 crest:'<path fill="#f0a950" stroke="#fff1b2" stroke-width="2" d="M4 9l10 7 8-13 8 13 10-7-5 24H9Z"/><path fill="#924323" d="M9 28h26v4H9z"/><path fill="#5ae4ff" stroke="#924323" d="M22 14l5 7-5 6-5-6Z"/>',
 deck:'<g stroke="#f5cc72" stroke-width="2"><path fill="#375585" d="M3 11l13-4 6 25-13 4z"/><path fill="#843953" d="M41 11L28 7l-6 25 13 4z"/><path fill="#2c786e" d="M13 4h18v34H13z"/></g><path fill="#ffedb4" d="M22 10l2 9 5 2-5 2-2 9-2-9-5-2 5-2Z"/>'
 }[kind]
 if(kind==='loot')return chestArt()
 if(kind==='blade')return relic('전설 · 새벽의 검',5)
 return '<svg viewBox="0 0 44 44" aria-hidden="true">'+inside+'</svg>'
}
function court20(){
 const f=journey().fight,k=progression().chapter,now=chapters[k]
 const [ref,line]=verses[day.v].split('|')
 const action=(kind,label,attrs)=>`<button class="charm20" ${attrs}><i>${badge20(kind)}</i><span>${label}</span></button>`
 return `<div class="sanctum20">
 <div class="landscape20 ${light27()}27"><i class="temple24" style="--glow:${study24().level/4}"></i></div><div id="air19" aria-hidden="true">${weather19()}</div>
 <div class="name20"><small>✦　THE CALLING　✦</small><h1>예루살렘</h1><div class="strength27">덱 전투력　<b>${power27()}</b></div><div id="streak22">${lamps22()}</div></div>
 <div class="company20 ${progression().halo?"halo20":""}">${petArt()}${lobbyGroup()}</div>
 <aside id="speech27" hidden></aside><div class="left20 rail20">
 ${action('scroll','퀘스트 <sup>'+doneCount()+'/'+activeCount()+'</sup>','onclick="openPage(0)"')}
 ${action('bible','묵상','popovertarget="verse20"')}
 ${action('loot','보상','id="treasure20" popovertarget="loot20"')}
 ${action('crest','다윗 결투',`onclick="location.href='/elah.html'"`)}</div>
 <div class="right20 rail20">
 ${action('map','성경 지도','onclick="openPage(8)"')}
 ${action('deck','덱 편성','onclick="openPage(12)"')}
 ${action('crest','뽑기','onclick="summon25()"')}
 ${action('blade','전장 체험',`onclick="location.href='/?arena=58'"`)}</div>
 <div class="worldNav20">
 <div><button onclick="openPage(5)">${uiIcon(5)}<span>학습 기록</span></button><button onclick="openPage(2)">${uiIcon(2)}<span>노트</span></button></div>
 <button class="journey20" onclick="depart21()"><small>${f?region(f):now?(k+1)+'장 · '+now[0]:'열두 장 완주'}</small><b>${f?f.hp&&f.enemy?'전투 복귀':'결과 보기':'모험 시작'}</b></button>
 <div><button onclick="openRoute21(10)">${uiIcon(10)}<span>스토리</span></button><button onclick="openPage(11)">${uiIcon(11)}<span>동료</span></button></div></div>
 <button class="weather20" popovertarget="sky20" aria-label="풍경과 파티 정보">${icon20('view')}<span>풍경</span></button>
 ${scroll20('sky20','예루살렘',lobbyBar19()+linkStrip()+'<button onclick="openPage(12)">동료 편성</button>')}
 ${scroll20('loot20','여정의 보상',rewardsPanel())}
 ${scroll20('verse20','오늘의 말씀',`<blockquote>${line}</blockquote><p>${ref} · 의역</p><button class="gold" onclick="openPage(1)">묵상 기록하기</button>`)}
 </div>`
}

let crossing21=false
function routeGate21({title,subtitle,detail},onReady){
 if(crossing21||lockedTab)return
 const gate=document.createElement?.('dialog')
 if(!gate?.showModal||!document.body.appendChild)return onReady()
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 gate.id='gate21'
 gate.setAttribute('aria-labelledby','destination21')
 gate.setAttribute('aria-describedby','loadingVerse21')
 gate.innerHTML=`<div class="doors21" aria-hidden="true"><i></i><i></i></div>
 <div class="sun21" aria-hidden="true"></div>
 <div class="sparks21" aria-hidden="true">${reduced?'':Array.from({length:42},(_,i)=>'<i style="--a:'+i*137.51+'deg;--delay:'+(i%8)*44+'ms"></i>').join('')}</div>
 <div class="inscription21"><small>✦　${esc(subtitle)}　✦</small><b id="destination21">${esc(title)}</b><span>${esc(detail)}</span></div>
 <p id="loadingVerse21" class="loadingVerse21">${loadingVerseHtml50()}</p>
 <button type="button" autofocus>건너뛰기　»</button>`
 const timers=[]
 function finish(){
  if(!crossing21)return
  crossing21=false
  timers.forEach(clearTimeout)
  if(gate.open)gate.close()
  gate.remove()
  if(!lockedTab)onReady()
 }
 gate.querySelector('button').onclick=finish
 gate.oncancel=e=>{e.preventDefault();finish()}
 document.body.appendChild(gate)
 try{gate.showModal()}catch{gate.remove();return onReady()}
 crossing21=true
 timers.push(setTimeout(finish,reduced?1150:1720))
 if(s.fx&&!reduced){
  for(const [ms,hz,volume] of [[0,131,.07],[140,196,.04],[280,392,.036],[440,494,.03],[630,587,.03],[985,131,.07],[1040,784,.035]]){
   timers.push(setTimeout(()=>{if(s.fx)noteHz(hz,.68,volume)},ms))
  }
 }
}
function openRoute21(target){
 if(target===tab)return
 if(target!==3&&target!==10)return openPage(target)
 const story=target===10
 routeGate21({title:story?'스토리':'던전',subtitle:story?'믿음의 여정':'시련의 문',detail:story?'다음 장을 준비하는 중':'던전을 불러오는 중'},()=>openPage(target))
}
function depart21(){
 if(crossing21||lockedTab||tab!==9)return
 const f=journey().fight,k=progression().chapter,c=chapters[k],target=f?8:10
 if(f&&(!f.hp||!f.enemy))return openPage(target)
 routeGate21({title:f?region(f):c?c[0]:'열두 장의 여정',
 subtitle:f?'전투 복귀':c?'제 '+(k+1)+' 장':'모험의 기록',
 detail:f?fightName(f):c?c[2]+'　·　'+c[4]:'예루살렘'},()=>openPage(target))
}
