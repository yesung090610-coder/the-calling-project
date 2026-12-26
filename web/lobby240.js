// THE CALLING v240 · approved "불꽃의 용사" on the existing cinematic court.
// Presentation only: original account, quests, deck, story, and all existing
// handlers are still the source of truth. No save schema or battle rule here.
const LOBBY_MODELS240=Object.freeze({
 13:['moses',424,697],26:['samson',364,687],5:['david',264,586],
 4:['joshua',346,696],28:['aaron',310,682]
})
// Keep this synchronous capability list aligned with VIEW_RIGS230. Supported
// seats start hidden, not with a legacy portrait that flashes on every entry.
const LOBBY_NATIVE_IDS258=new Set([24,0,14,18,11,13,26,5,4,28])
function lobbyPending258(host,pending){
 for(const seat of host.querySelectorAll('button[data-lobby-ally]'))if(LOBBY_NATIVE_IDS258.has(+seat.dataset.lobbyAlly)){
  seat.classList.toggle('lobby3dPending258',pending);seat.classList.remove('lobby3dReady254')
 }
}
const number240=v=>Number.isFinite(+v)?Math.max(0,+v).toLocaleString('ko-KR'):'0'
const lobbyDigits240=v=>Math.max(.57,Math.min(1,7/Math.max(1,Array.from(v).length)))
const menuGlyph240='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round"><path d="M3.5 3.5h6.5v6.5H3.5zM14 3.5h6.5v6.5H14zM3.5 14h6.5v6.5H3.5zM14 14h6.5v6.5H14z"/></svg>'
function lobbyResource240(id,label,value){
 const valueText=number240(value)
 return '<div class="resource240 frame240" aria-label="'+label+' '+valueText+'" title="'+label+' '+valueText+'"><i class="resourceIcon240">'+icon32(id)+'</i><b class="number240" data-tone260="'+resourceTone260(id)+'" style="--digit240:'+lobbyDigits240(valueText)+'">'+valueText+'</b><small>'+label+'</small></div>'
}
function lobbyMini240(icon,label,attrs){
 return '<button class="miniControl240" type="button" '+attrs+'><span class="miniFace240">'+icon+'</span><span class="miniLabel240">'+label+'</span></button>'
}
function lobbyFrame240(){
 const p=progression(),lv=levelAt(s.xp),title=esc(s.title||s.role||'순례자'),xp=progressXP(),limit=need()
 return '<header class="lobbyHud240" aria-label="예루살렘 상태">'+
  '<div class="profile240 frame240"><button class="portrait240" type="button" aria-label="내 캐릭터" onclick="openPage(7)"><i>'+avatar()+'</i></button>'+
  '<button class="profileXp240 '+(lv>earned32()?'pendingLobby240':'')+'" type="button" onclick="route32()" title="레벨 '+lv+' '+title+' 경험치 '+xp+' / '+limit+'" aria-label="레벨업 보상 · 레벨 '+lv+' '+title+' · 경험치 '+xp+' / '+limit+'"><b><span class="number240" data-tone260="action">Lv. '+lv+'</span> <span class="playerTitle240">'+title+'</span></b><progress class="segProgress240" value="'+xp+'" max="'+limit+'" aria-label="경험치"></progress><small>경험치 <span>· 레벨업 보상</span></small></button></div>'+
  '<div class="brand240" aria-label="THE CALLING 부르심"><strong>THE CALLING</strong><small>부르심</small></div>'+
  '<div class="utility240 frame240"><div class="wallet240" role="group" aria-label="보유 재화">'+lobbyResource240('g','골드',s.g)+lobbyResource240('energy','행동력',p.energy)+lobbyResource240('words','말씀',ledger25().words)+'</div>'+
  '<div class="controls240" role="group" aria-label="로비 조작">'+
  lobbyMini240(icon20('time'),'타이머','onclick="launch59(\'timer\')" aria-label="공부 타이머" title="공부 타이머"')+
  bgmButton101('song20','miniControl240','<span class="miniFace240">'+icon20('music')+'</span><span class="miniLabel240">음악</span>')+
  lobbyMini240(menuGlyph240,'메뉴','popovertarget="lobbyMore240" onclick="lobbyPopoverFallback240(event,\'lobbyMore240\')" aria-label="전체 메뉴" title="전체 메뉴"')+
  lobbyMini240(icon20('settings'),'설정','onclick="optionsOpen()" aria-label="환경 설정과 백업" title="환경 설정과 백업"')+
  '</div></div></header>'+
  scroll20('clock20','공부 시간','<div id="studyClock"></div>')+
  '<div class="workspace18"><div id="panel"></div></div>'
}
function lobbyJewel240(kind,label,attrs='',extra=''){
 return '<button type="button" class="jewelAction240 '+extra+'" '+attrs+'>'+
 '<span class="jewel240" aria-hidden="true"><i class="jewelCore240"></i>'+emblem75(kind)+'</span><span class="jewelLabel240">'+label+'</span></button>'
}
function lobbyHeroFallback240(img,i){
 if(!img?.isConnected||!allies[i])return
 const fallback=document.createElement('span');fallback.className='heroFallback240';fallback.setAttribute('aria-hidden','true');fallback.innerHTML=figure(i);img.replaceWith(fallback)
}
function lobbyParty240(){
 const j=journey(),ids=j.party.filter((id,n,a)=>Number.isInteger(id)&&allies[id]&&a.indexOf(id)===n)
 // The saved canonical line can contain vacant slots. Read it only when its
 // membership exactly agrees with the actual party; do not migrate/write.
 const members=Array.isArray(j.line)&&j.line.filter(x=>x!==null).length===ids.length&&ids.every(x=>j.line.includes(x))?j.line.filter(x=>x!==null):ids
 const n=members.length,center=Math.floor((n-1)/2)
 if(!n)return '<div class="emptyParty240"><button class="emptySeat240" onclick="openPage(7)" aria-label="내 캐릭터">'+avatar()+'</button><div class="emptyCopy240 frame240"><b>함께할 동료를 만나세요</b><button type="button" onclick="summon25()">소환하기 ›</button><button type="button" onclick="openPage(12)">덱 편성 ›</button></div></div>'
 return '<div class="partyLine240" role="group" aria-label="편성된 동료 '+n+'명" style="--partyCount240:'+n+'">'+members.map((id,index)=>{
  const m=LOBBY_MODELS240[id],name=esc(allies[id][0]),lead=index===center,depth=Math.abs(index-center)
  const art=m?'<img class="heroRender240" src="/lobby240-'+m[0]+'.webp?v=240" width="'+m[1]+'" height="'+m[2]+'" alt="" decoding="async" onerror="lobbyHeroFallback240(this,'+id+')">':'<span class="heroFallback240" aria-hidden="true">'+figure(id)+'</span>'
  // Each companion gets its own non-overlapping real button. The model can
  // extend out of that hit box naturally (staff/cape), but never steals taps.
  return '<button type="button" class="seat240 lobbySeat129 '+(lead?'lead240':'')+(LOBBY_NATIVE_IDS258.has(id)?' lobby3dPending258':'')+'" data-lobby-ally="'+id+'" aria-label="'+name+' · 동료 대화 및 성장" onclick="greet27('+id+',this)" style="--depth240:'+depth+';--heroScale240:'+(id===5?.82:1)+';--layer240:'+(lead?8:4-depth)+'"><span class="heroFigure240" aria-hidden="true"><i class="heroGround240"></i>'+art+'</span><span class="nameplate240 frame240">'+name+'</span></button>'
 }).join('')+'</div>'
}
function lobbyScroll240(id,label,contents){
 // Existing popover contents stay native, with a close button that also
 // works on browsers without the HTML Popover API.
 return scroll20(id,label,contents).replace('popovertargetaction="hide"','popovertargetaction="hide" onclick="lobbyPopoverFallback240(event,\''+id+'\')"')
}
function lobbyQuest240(){
 const done=doneCount(),total=activeCount(),next=nextQuest(),all=tasks.map((t,id)=>t?{id,t}:null).filter(Boolean)
 const picks=[14,next,...all.filter(x=>day.done.includes(x.id)).map(x=>x.id),...all.map(x=>x.id)].filter((id,k,a)=>id>=0&&tasks[id]&&a.indexOf(id)===k).slice(0,3)
 const row=id=>{const t=tasks[id],finished=day.done.includes(id),icon=t[0]===3?5:t[0]===0?11:4
  return '<li><span class="questIcon240" aria-hidden="true" style="background-position:'+icon%4*100/3+'% '+Math.floor(icon/4)*100/3+'%"></span><span><b title="'+esc(t[1])+'">'+esc(t[1])+'</b><small class="'+(finished?'complete240':'')+'">'+(finished?'완료':'미완료')+'</small></span></li>'}
 return '<section class="mission240 frame240" aria-label="오늘의 소명"><div class="missionCounter240"><div class="missionTitle240">오늘의 소명</div><small>퀘스트 진행</small><strong class="number240" data-tone260="'+(done>=total?'positive':'action')+'">'+done+' / '+total+'</strong></div><div class="missionBody240">'+
 '<h2 class="missionMobileTitle240">오늘의 소명</h2><progress class="segProgress240" value="'+done+'" max="'+Math.max(1,total)+'" aria-label="퀘스트 진행 '+done+' / '+total+'"></progress>'+
 '<ul class="questRows240">'+picks.map(row).join('')+'</ul>'+
 '<div class="questNext240"><span title="'+esc(next>=0?tasks[next][1]:'오늘의 퀘스트 완료')+'">'+(next>=0?esc(tasks[next][1]):'오늘의 퀘스트 완료')+'</span><small>공부 <output id="timeMobile240" data-tone260="action">'+timeText20()+'</output></small></div>'+
 '<button class="missionOpen240 frame240" data-quest-mirror240 type="button" onclick="openPage(0)" aria-label="오늘의 퀘스트 열기"><span class="missionDesktopLabel240">퀘스트 열기</span><span class="missionMobileLabel240">보기 ›</span></button></div></section>'
}
function lobbyMoreAction240(which){
 const more=byId('lobbyMore240')
 if(more){if(typeof more.hidePopover==='function'){try{more.hidePopover()}catch{}}more.removeAttribute('data-open')}
 if(which==='menu')return launch59('menu')
 if(which==='shop')return launch59()
 if(which==='david'){location.href='/elah.html';return}
 if(which==='arena'){location.href='/?arena=58';return}
 if(which==='weather'){const sky=byId('sky20');if(typeof sky?.showPopover==='function')sky.showPopover();else sky?.setAttribute('data-open','');return}
}
function lobbyPopoverFallback240(event,id){
 const box=byId(id);if(!box||typeof box.showPopover==='function')return
 event.preventDefault();box.toggleAttribute('data-open')
}
function lobbyCourt240(){
 const p=progression(),k=p.chapter,now=chapters[k],verse=verses[day.v].split('|'),title=now?'스토리 · '+(k+1)+'장 '+esc(now[0]):'스토리 · 열두 장 완주'
 return '<div class="sanctum20 lobby240">'+
  '<div class="landscape240" aria-hidden="true"><i class="temple24" style="--glow:'+study24().level/4+'"></i></div><div id="air19" aria-hidden="true">'+weather19()+'</div>'+
  '<section class="sceneTitle240" aria-label="예루살렘"><small class="brandMobile240">THE CALLING</small><small class="titleKicker240">순례자의 성소</small><h1>예루살렘</h1><div class="power240 frame240"><span>덱 전투력</span><strong class="number240" data-tone260="action">'+number240(power27())+'</strong></div><div id="streak22">'+lamps22()+'</div></section>'+
  '<div class="partyStage240 '+(p.halo?'partyHalo240':'')+'">'+lobbyParty240()+'<div class="pet240">'+petArt()+'</div></div>'+
  '<aside id="speech27" hidden></aside>'+
  lobbyQuest240()+
  '<aside class="quickRail240" aria-label="학습 및 보상 바로가기"><div class="quickButtons240">'+
  lobbyJewel240(4,'퀘스트','onclick="openPage(0)" aria-label="퀘스트 '+doneCount()+'/'+activeCount()+'"','mobileQuest240')+
  lobbyJewel240(5,'묵상','popovertarget="verse20" onclick="lobbyPopoverFallback240(event,\'verse20\')"')+
  lobbyJewel240(3,'보상','id="treasure20" popovertarget="loot20" onclick="lobbyPopoverFallback240(event,\'loot20\')"')+
  lobbyJewel240(6,'다윗 결투','onclick="location.href=\'/elah.html\'"','desktopOnly240')+
  '</div><button class="studyClock240" type="button" onclick="launch59(\'timer\')" aria-label="오늘의 공부 시간과 타이머">오늘의 공부 <output id="time20" data-tone260="action">'+timeText20()+'</output></button></aside>'+
  '<aside class="adventureRail240" aria-label="모험 준비"><h2>모험 준비</h2><div class="adventureButtons240">'+
  lobbyJewel240(8,'성경 지도','onclick="openPage(8)"','mapAction240')+
  lobbyJewel240(9,'덱 편성','onclick="openPage(12)"','deckAction240')+
  lobbyJewel240(1,'소환','onclick="summon25()"','summonAction240')+
  lobbyJewel240(7,'전장 체험','onclick="location.href=\'/?arena=58\'"','desktopOnly240')+
  lobbyJewel240(2,'시장','onclick="launch59()"','desktopOnly240 marketAction240')+
  '</div></aside>'+
  '<footer class="lobbyDock240" aria-label="주요 메뉴">'+
  lobbyJewel240(10,'학습 기록','onclick="openPage(5)"','historyAction240')+
  lobbyJewel240(11,'노트','onclick="openPage(2)"','notesAction240')+
  '<button class="adventureCta240" type="button" onclick="depart21()" aria-label="모험 시작 · '+title+'"><span>'+title+'</span><b>모험 시작</b><i aria-hidden="true">›</i></button>'+
  lobbyJewel240(12,'스토리','onclick="openRoute21(10)"','storyAction240')+
  lobbyJewel240(0,'동료 성장','onclick="openPage(11)"','growthAction240')+
  '</footer>'+
  lobbyScroll240('sky20','예루살렘',lobbyBar19()+linkStrip()+'<button type="button" onclick="openPage(12)">동료 편성</button>')+
  lobbyScroll240('loot20','여정의 보상',rewardsPanel())+
  lobbyScroll240('verse20','오늘의 말씀','<blockquote>'+esc(verse[1])+'</blockquote><p>'+esc(verse[0])+' · 의역</p><button class="gold" onclick="openPage(1)">묵상 기록하기</button>')+
  '<div id="lobbyMore240" class="scroll20 lobbyMore240" popover="auto"><div class="cap20"><b>전체 메뉴</b><button type="button" popovertarget="lobbyMore240" popovertargetaction="hide" onclick="lobbyPopoverFallback240(event,\'lobbyMore240\')" aria-label="닫기">×</button></div><div class="moreActions240">'+
  '<button type="button" class="moreAll240 frame240" onclick="lobbyMoreAction240(\'menu\')">'+menuGlyph240+'<b>전체 메뉴 열기</b><small>학습 · 동료 · 장비 · 던전</small></button>'+
  '<button type="button" data-market-mirror240 onclick="lobbyMoreAction240(\'shop\')">'+emblem75(2)+'<span>시장</span></button>'+
  '<button type="button" onclick="lobbyMoreAction240(\'david\')">'+emblem75(6)+'<span>다윗 결투</span></button>'+
  '<button type="button" onclick="lobbyMoreAction240(\'arena\')">'+emblem75(7)+'<span>전장 체험</span></button>'+
  '<button type="button" onclick="lobbyMoreAction240(\'weather\')">'+icon20('view')+'<span>풍경과 파티 정보</span></button>'+
  '</div><a class="fontLicense240" href="/lobby240-font-license.html" target="_blank" rel="noopener">서체 라이선스</a></div></div>'
}
// Only the existing home route is replaced. The legacy gameFrame20 remains
// untouched for every other page and simple-study mode. This UI module is
// omitted from the older synthetic battle kernel, which stays byte-identical.
const previousFrame240=gameFrame20,previousCourt240=court20,previousTickHud240=tickHud20
gameFrame20=function(t){return t===9?lobbyFrame240():previousFrame240(t)}
court20=lobbyCourt240
tickHud20=function(){
 previousTickHud240()
 const mobile=byId('timeMobile240'),clock=byId('time20')
 if(mobile&&clock&&mobile.textContent!==clock.textContent)mobile.textContent=clock.textContent
 for(const [target,source] of [['#lobbyMore240 [data-market-mirror240]','.lobby240 .marketAction240'],['.lobby240 [data-quest-mirror240]','.lobby240 .mobileQuest240']]){
  const mirror=document.querySelector?.(target),original=document.querySelector?.(source)
  if(mirror&&original){const state=original.dataset.flags77??'';if(mirror.dataset.flags77!==state){mirror.dataset.flags77=state;mirror.querySelector('.flags77')?.remove();const flags=original.querySelector('.flags77');if(flags)mirror.append(flags.cloneNode(true));if(original.title)mirror.title=original.title;else mirror.removeAttribute('title')}}
 }
}

// v254 lobby 3D lifecycle. The original seat buttons, greet27 and formation
// membership are left intact. A pending dynamic import is cancelled on a new
// route; static artwork is retained in the DOM but only revealed on fallback.
let lobbyThree254=null,lobbyObserver254=null
function stopLobbyThree254(){
 const current=lobbyThree254;if(!current)return
 lobbyThree254=null;clearTimeout(current.timeout)
 current.request.abort();current.control?.dispose();current.hint?.remove()
}
function syncLobbyThree254(){
 const host=document.querySelector?.('#app[data-page="9"] .lobby240 .partyLine240')
 const covered=!!document.querySelector?.('dialog[open]')
 if(!host||document.hidden||covered){stopLobbyThree254();if(host)lobbyPending258(host,true);return}
 if(lobbyThree254?.host===host)return
 stopLobbyThree254()
 lobbyPending258(host,true)
 const request=new AbortController(),hint=document.createElement('small')
 hint.className='lobby3dHint254';hint.setAttribute('role','status');hint.textContent='3D 모습 불러오는 중…'
 host.append(hint)
 const work={host,request,hint,timeout:0,control:null};lobbyThree254=work
 const current=()=>lobbyThree254===work&&host.isConnected&&!request.signal.aborted
 const fallback=reason=>{
  if(!current())return
  clearTimeout(work.timeout);request.abort();work.control?.dispose();work.control=null
  lobbyPending258(host,false)
  hint.textContent=reason==='webgl'?'3D 미지원 · 기존 모습':'3D 연결 실패 · 기존 모습'
 }
 const report=(ready,total,supported)=>{
  if(!current())return
  if(ready){
   const suffix=ready<total?' · '+ready+'/'+total+'명'+(host.querySelector('.lobby3dPending258')?'':' · 일부 기존 모습'):''
   const message='좌우 드래그로 3D 회전'+suffix
   if(hint.textContent!==message)hint.textContent=message
  }
  else if(!supported)hint.remove()
  else if(!host.querySelector('.lobby3dPending258'))hint.textContent='3D 연결 실패 · 기존 모습'
 }
 work.timeout=setTimeout(()=>fallback('timeout'),45000)
 import('./companionViewer230.js?v=261').then(mod=>{
  if(!current())return null
  const seats=[...host.querySelectorAll('button[data-lobby-ally]')]
  for(const seat of seats)seat.classList.toggle('lobby3dPending258',!!mod.VIEW_RIGS230[+seat.dataset.lobbyAlly])
  const supported=seats.some(el=>mod.VIEW_RIGS230[+el.dataset.lobbyAlly])
  if(!supported){clearTimeout(work.timeout);hint.remove();return null}
  return mod.mountLobbyParty254(host,{signal:request.signal,status:report,failed:fallback})
 }).then(control=>{
  if(!control)return
  if(!current()){control.dispose();return}
  clearTimeout(work.timeout);work.control=control
 }).catch(e=>fallback(e?.code||'load'))
}
const priorLobbyThreeTick254=tickHud20
tickHud20=function(){priorLobbyThreeTick254();syncLobbyThree254()}
if(typeof MutationObserver==='function'&&document.body){
 // Dialogs can cover the lobby without navigating. Release the lobby GPU
 // before another WebGL showroom/skill preview takes its context.
 lobbyObserver254=new MutationObserver(records=>{
  if(records.some(r=>r.type==='attributes'||lobbyThree254&&!lobbyThree254.host.isConnected))syncLobbyThree254()
 })
 lobbyObserver254.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['open']})
}
document.addEventListener?.('visibilitychange',syncLobbyThree254)
globalThis.addEventListener?.('pagehide',stopLobbyThree254)
globalThis.addEventListener?.('pageshow',syncLobbyThree254)
