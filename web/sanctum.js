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
 refresh77()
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
 ${home?'<button aria-label="시장" onclick="launch59()">${emblem75(2)}시장</button>':''}
 <span class="wealth20">${icon32('g')} ${s.g.toLocaleString()} <i>G</i>　${icon32('energy')} ${p.energy}　${icon32('words')} 말씀 ${ledger25().words}</span>
 <button class="time20" onclick="launch59('timer')" aria-label="공부 타이머">${icon20('time')}<span id="time20">${timeText20()}</span></button>
 <button class="round20" id="song20" aria-label="베드로의 고백 재생 또는 종료" title="베드로의 고백 · 송승현" aria-pressed="${!!musicLoop}" onclick="soundSwitch()">${icon20('music')}</button>
 <button class="round20" aria-label="환경 설정과 백업" title="환경 설정과 백업" onclick="launch59('options')">${icon20('settings')}</button></div></div>
 ${scroll20('clock20','공부 시간','<div id="studyClock"></div>')}
 ${home?'':navigation(t)}
 <div class="workspace18">${home?'':'<button type=button id=wings18 aria-controls=sides18 aria-expanded=false onclick="toggleSides18()">상태 보기</button><div id=sides18></div>'}<div id=panel></div></div>`
}
// Four columns, indexed in reading order. Shared by lobby and canvas menus.
const pageArt75=[4,5,11,7,14,10,15,13,8,null,12,0,9]
function emblem75(n){
 return `<b aria-hidden="true" class="art75" data-art75="${n}" style="background-position:${n%4*100/3}% ${Math.floor(n/4)*100/3}%"></b>`
}
function paintIcon75(c,img,n,x,y,size){
 if(n==null||!img.naturalWidth)return false
 const w=img.naturalWidth/4,h=img.naturalHeight/4
 c.drawImage(img,n%4*w,Math.floor(n/4)*h,w,h,x-size/2,y-size/2,size,size)
 return true
}
function court20(){
 const f=journey().fight,k=progression().chapter,now=chapters[k]
 const [ref,line]=verses[day.v].split('|')
 const action=(kind,label,attrs)=>`<button class="charm20" ${attrs}><i>${emblem75(kind)}</i><span>${label}</span></button>`
 return `<div class="sanctum20">
 <div class="landscape20 ${light27()}27"><i class="temple24" style="--glow:${study24().level/4}"></i></div><div id="air19" aria-hidden="true">${weather19()}</div>
 <div class="name20"><small>✦　THE CALLING　✦</small><h1>예루살렘</h1><div class="strength27">덱 전투력　<b>${power27()}</b></div><div id="streak22">${lamps22()}</div></div>
 <div class="company20 ${progression().halo?"halo20":""}">${petArt()}${lobbyGroup()}</div>
 <aside id="speech27" hidden></aside><div class="left20 rail20">
 ${action(4,'퀘스트 <sup>'+doneCount()+'/'+activeCount()+'</sup>','onclick="openPage(0)"')}
 ${action(5,'묵상','popovertarget="verse20"')}
 ${action(3,'보상','id="treasure20" popovertarget="loot20"')}
 ${action(6,'다윗 결투',`onclick="location.href='/elah.html'"`)}</div>
 <div class="right20 rail20">
 ${action(8,'성경 지도','onclick="openPage(8)"')}
 ${action(9,'덱 편성','onclick="openPage(12)"')}
 ${action(1,'소환','onclick="summon25()"')}
 ${action(7,'전장 체험',`onclick="location.href='/?arena=58'"`)}</div>
 <div class="worldNav20">
 <div><button onclick="openPage(5)">${emblem75(10)}<span>학습 기록</span></button><button onclick="openPage(2)">${emblem75(11)}<span>노트</span></button></div>
 <button class="journey20" onclick="depart21()"><small>${f?region(f):now?(k+1)+'장 · '+now[0]:'열두 장 완주'}</small><b>${f?f.hp&&f.enemy?'전투 복귀':'결과 보기':'모험 시작'}</b></button>
 <div><button onclick="openRoute21(10)">${emblem75(12)}<span>스토리</span></button><button onclick="openPage(11)">${emblem75(0)}<span>동료 성장</span></button></div></div>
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
