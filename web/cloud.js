const syncKey='callingSync10',gameKey='callingLabV1'
let meta=JSON.parse(localStorage.getItem(syncKey)||'{}'),remoteSave=null,pushing=false,pulling=false,syncDelay,readyCloud=false,lockedTab=false
let cloudMessage='계정 확인 중',syncedText='',localChange=0,checkedAccount=false
function setCloud(text){
 cloudMessage=text
 const el=document.getElementById('cloudLine')
 if(el){
  // Routine offline/retry is a status, not a floating alert. Save settings keep the
  // honest detailed message and manual sync button. Priority data conflicts remain visible.
  const priority=!!(remoteSave||lockedTab||/중지|초과|필요해|다른 탭/.test(text))
  el.classList.toggle('local22',text.startsWith('이 기기에만 저장')&&!remoteSave&&!lockedTab)
  el.classList.toggle('quietSync253',!priority)
  el.innerHTML=cloudPanel();el.classList.toggle('warn20',priority)
 }
 const line=document.getElementById('save20')
 if(line)line.innerHTML=cloudPanel()
}
function cloudPanel(){
 return `<span>☁　${esc(cloudMessage)}</span>${remoteSave?'<button onclick="chooseCloud()">기록 비교</button>':lockedTab?'<button onclick="location.reload()">다시 열기</button>':'<button onclick="syncNow()">동기화</button>'}`
}
function rememberSync(){localStorage.setItem(syncKey,JSON.stringify(meta))}
function localData(){
 return JSON.stringify({format:'calling-lab-1',game:progressOnly126(s),clock:readTimer()})
}
function dirtyCloud(){
 if(!readyCloud||lockedTab)return
 const data=localData()
 if(data===syncedText&&!meta.pending)return
 localChange++;meta.pending=true;rememberSync()
 if(remoteSave)return
 setCloud('기기에 저장됨 · 동기화 대기')
 clearTimeout(syncDelay);syncDelay=setTimeout(syncNow,650)
}
function statusTime(at){return '계정 저장 완료 · '+new Date(at).toLocaleTimeString('ko-KR')}
function checkRemote(data){
 const parsed=JSON.parse(data),since=parsed.clock.since
 if(since!==null&&(!Number.isSafeInteger(since)||since<1500000000000||since>Date.now()+86400000))throw Error('clock')
 parsed.clock.since=null
 const pack=validatePack(JSON.stringify(parsed))
 pack.clock.since=since
 return pack
}
function installCloud(row){
 const pack=checkRemote(row.payload),game=restoredProgress126(pack.game),clock=pack.clock
 if(localStorage.getItem(gameKey))localStorage.setItem(rollbackKey,durableSnapshot126())
 localStorage.setItem(clockKey,JSON.stringify(clock))
 localStorage.setItem(gameKey,JSON.stringify(game))
 s=game;selectedGear=null
 meta={owner:row.owner,rev:row.rev,pending:false};rememberSync()
 syncedText=localData()
}
function conflict(row){
 remoteSave=row;setCloud('다른 기기와 기록이 달라. 자동 덮어쓰기 중지')
}
function chooseCloud(){
 if(!remoteSave)return
 const other=checkRemote(remoteSave.payload)
 const line=g=>'Lv. '+levelAt(g.xp)+' · '+Object.keys(g.days).length+'일 · '+g.g+' G'
 const box=document.getElementById('moment')
 box.innerHTML=`<h2 id="momentTitle">기록 선택</h2><p>이 기기　${line(s)}</p><p>클라우드　${line(other.game)}<br>${new Date(remoteSave.at).toLocaleString('ko-KR')}</p>
 <p>선택한 기록으로 계정과 기기를 맞춰. 먼저 이 기기의 백업을 저장할 수 있어.</p>
 <div class="actions"><button onclick="exportStudy()">기기 백업 저장</button><button onclick="resolveSync(true)">클라우드 이어하기</button><button onclick="resolveSync(false)">기기 기록 사용</button><button onclick="this.closest('dialog').close()">나중에</button></div>`
 box.showModal()
}
function resolveSync(download){
 const row=remoteSave
 if(!row||!confirm(download?'이 기기 기록을 클라우드 기록으로 교체할까?':'계정에 저장된 기록을 현재 기기 기록으로 교체할까?'))return
 document.getElementById('moment').close()
 if(download){installCloud(row);location.reload();return}
 meta={owner:row.owner,rev:row.rev,pending:true};rememberSync()
 remoteSave=null;syncNow()
}
async function requestSync(opts={}){
 const res=await fetch('/api/save',{cache:'no-store',signal:AbortSignal.timeout(10000),...opts})
 if(!res.ok)throw Object.assign(new Error(),{status:res.status})
 return res.json()
}
function cloudFail(error){
 setCloud(error.status===413?'저장 용량 초과 · 기기 백업을 저장해 줘':error.status===401?'이 기기에만 저장 · 계정 동기화는 로그인 후 가능':'기기 저장 중 · 연결 후 재시도')
}
async function pullCloud(first=false){
 if(pulling||pushing||remoteSave||lockedTab)return
 pulling=true
 try{
  const row=await requestSync()
  if(!row.owner||!Number.isSafeInteger(row.rev))throw Error()
  if(meta.owner&&meta.owner!==row.owner){
   lockedTab=true;setCloud('계정 변경 감지 · 동기화 중지');return
  }
  checkedAccount=true
  const hasLocal=!!localStorage.getItem(gameKey)||!!localStorage.getItem(clockKey)
  if(row.payload&&row.rev!==meta.rev){
   checkRemote(row.payload)
   if(hasLocal&&(meta.pending||!meta.rev)){conflict(row);return}
   if(!first&&(battleFight105()||document.activeElement?.matches('input,textarea,select')||document.querySelector?.('dialog[open],.arena[aria-busy=true]')))return
   installCloud(row)
   if(!first)go(tab)
  }else if(!row.rev&&meta.rev){checkedAccount=false;throw Error()}
  meta.owner=row.owner;meta.rev=row.rev
  if(!row.rev)meta.pending=true
  rememberSync()
  if(!meta.pending){syncedText=localData();setCloud(statusTime(row.at))}
 }catch(e){cloudFail(e)}
 finally{pulling=false}
}
async function syncNow(){
 if(pushing||pulling||lockedTab||remoteSave)return
 if(!checkedAccount||!meta.pending)await pullCloud()
 if(!checkedAccount||!meta.pending||remoteSave||lockedTab||pushing||pulling)return
 const payload=localData(),seq=localChange
 pushing=true;setCloud('계정에 저장 중')
 try{
  const result=await requestSync({method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({owner:meta.owner,rev:meta.rev,payload}),keepalive:payload.length<15000})
  if(lockedTab)return
  meta.rev=result.rev;syncedText=payload;meta.pending=seq!==localChange;rememberSync()
  setCloud(meta.pending?'저장 대기':statusTime(result.at))
  if(meta.pending)setTimeout(syncNow,200)
 }catch(e){
  if(e.status===409){pushing=false;await pullCloud();return}
  cloudFail(e)
 }finally{pushing=false}
}
async function bootGame(){
 if(exhibition56){
  migrateXP();initHero();progression();ledger25();setup()
  if(tour74){
   s.fx=true
   summon25();finishIntro50()
   byId('hall25').onclose=()=>{location.href='/'}
   return
  }
  rehearsal56();finishIntro50()
  return
 }
 const root=document.getElementById('app')
 root.innerHTML='<p>☁　저장된 여정을 확인하고 있어…</p>'
 await pullCloud(true)
 if(lockedTab){root.textContent='이 기기에 다른 계정의 기록이 있어. 원래 계정으로 다시 접속해 줘.';finishIntro50();return}
 readyCloud=true;go(9);sunday19();finishIntro50()

 if(meta.pending&&checkedAccount)syncNow()
 window.addEventListener('storage',e=>{
  if(![gameKey,clockKey,syncKey].includes(e.key))return
  lockedTab=true;setCloud('다른 탭에서 기록 변경 · 다시 열어 줘')
  root.inert=true
 })
 document.addEventListener('visibilitychange',()=>{if(!document.hidden||meta.pending)syncNow()})
 let leftPage126=false;
 window.addEventListener('pagehide',()=>{
  // A browser Back/Forward cache can retain the entire JS heap, unlike a reload.
  const f=s.journey?.fight;if(f){leftPage126=true;stopBattle105(f);journey().fight=null;battleExitPending105=null;}
  if(meta.pending)syncNow()
 })
 window.addEventListener('pageshow',e=>{if(e.persisted&&leftPage126)location.reload()})
 setInterval(()=>{if(!document.hidden)syncNow()},30000)
}
