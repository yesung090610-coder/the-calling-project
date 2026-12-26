// v241 · 불꽃의 용사. Game presentation only: preserve the canonical
// collection, inventory, formation, growth, skill and equipment handlers.
const flameScreens241=Object.freeze({4:['장비의 성소','ARMORY',4],11:['동료의 전당','COMPANIONS',0],12:['출전 편성','FORMATION',9]})
const flameScope241=t=>!s.simple&&Object.hasOwn(flameScreens241,t)
const flameFrameBefore241=gameFrame20,flameCollectionBefore241=collection,flameBagBefore241=bag,flameRelicBefore241=relicPanel,flameDeckBefore241=deckPage,flameSidesBefore241=sides18
function flameGem241(n,extra=''){
 return '<span class="flameGem241 '+extra+'" aria-hidden="true"><i></i>'+emblem75(n)+'</span>'
}
function flameNav241(t){
 const selected=menus.find(([,ids])=>ids.includes(t))
 const sub=selected?'<nav class="flameSub241" aria-label="'+selected[0]+' 세부 메뉴">'+selected[1].map(id=>'<button type="button" '+(id===t?'aria-current="page"':'')+' onclick="openRoute21('+id+')">'+flameGem241(pageArt75[id]??9)+'<span>'+esc(pages[id])+'</span></button>').join('')+'<button type="button" id="wings18" onclick="toggleSides18()" aria-controls="sides18" aria-expanded="false" aria-label="상태 · 빠른 이동">상태</button></nav>':''
 const icons=[null,8,5,13]
 const dock='<nav class="flameDock241" aria-label="주 메뉴">'+menus.map(([name,ids,path],k)=>'<button type="button" aria-pressed="'+ids.includes(t)+'" onclick="openPage('+ids[0]+')">'+(icons[k]===null?'<span class="flameGem241" aria-hidden="true"><i></i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="'+path+'"/></svg></span>':flameGem241(icons[k]))+'<span>'+name+'</span></button>').join('')+'</nav>'
 return sub+dock
}
function flameFrame241(t,spec=flameScreens241[t]){
 const [title,english]=spec,p=progression(),shortTitle=spec[3]||{4:'장비',11:'동료',12:'편성'}[t]||title
 return '<header class="flameHeader241 lobbyHud240" aria-label="'+title+' 상태">'+
 '<div class="flameHeaderIdentity241"><button class="flameBack241" type="button" aria-label="예루살렘 로비 돌아가기" onclick="openPage(9)">'+icon20('back')+'</button><div><small>THE CALLING · '+english+'</small><strong aria-label="'+title+'"><span class="headerTitleLong241">'+title+'</span><span class="headerTitleShort241">'+shortTitle+'</span></strong></div></div>'+
 '<div class="wallet240 flameWallet241" role="group" aria-label="보유 재화">'+lobbyResource240('g','골드',s.g)+lobbyResource240('energy','행동력',p.energy)+lobbyResource240('words','말씀',ledger25().words)+'</div>'+
 '<div class="controls240 flameControls241" role="group" aria-label="조작">'+
 lobbyMini240(icon20('time'),'타이머','onclick="launch59(\'timer\')" aria-label="공부 타이머" title="공부 타이머"')+
 bgmButton101('song20','miniControl240','<span class="miniFace240">'+icon20('music')+'</span><span class="miniLabel240">음악</span>')+
 lobbyMini240(menuGlyph240,'메뉴','onclick="launch59(\'menu\')" aria-label="전체 메뉴" title="전체 메뉴"')+
 lobbyMini240(icon20('settings'),'설정','onclick="optionsOpen()" aria-label="환경 설정과 백업" title="환경 설정과 백업"')+
 '</div></header>'+scroll20('clock20','공부 시간','<div id="studyClock"></div>')+flameNav241(t)+
 '<div class="workspace18 flameWorkspace241"><div id="sides18"></div><div id="panel"></div></div>'
}
gameFrame20=function(t){
 if(!flameScope241(t))return flameFrameBefore241(t)
 // sides18 still populates this original host and toggles its native control.
 return flameFrame241(t)
}
sides18=function(){
 flameSidesBefore241()
 if(flameScope241(tab)){const b=byId('wings18');if(b){b.textContent='상태';b.setAttribute('aria-label','상태 · 빠른 이동')}}
}
function flameArt241(i,mini=false){
 const m=stars26(i)===6?null:LOBBY_MODELS240[i]
 const cls='collectionArt241 '+(m?'hasModel241':'')+(mini?' smallArt241':'')
 // Native five-model look from v240; retain the original art in case the
 // exact immutable image is absent or cannot be decoded. No live GLB load here.
 return '<span class="'+cls+'" aria-hidden="true" style="--heroTint241:'+allies[i][7]+'">'+cardArt24(i)+(m?'<img src="/lobby240-'+m[0]+'.webp?v=240" alt="" decoding="async" onload="this.parentElement.classList.add(\'imageReady241\')" onerror="this.parentElement.classList.remove(\'imageReady241\');this.remove()">':'')+'</span>'
}
function flameRosterCard241(i,met,j){
 const owned=met.includes(i),inParty=j.party.includes(i),name=allies[i][0],tier=tier26(i),n=stars26(i)
 const growth=owned&&!j.fight?growth77(i):[],hints=growth.map((ok,k)=>ok?'<small class="rosterFlag241 '+(k?'rankReady241':'levelReady241')+'">'+['↑ 레벨업','★ 합성·돌파'][k]+'</small>':'').join('')
 return '<button type="button" class="rosterCard241 frame240 '+(owned?'met24 ':'')+(inParty?'inParty241':'')+'" data-companion-id241="'+i+'" aria-label="'+esc(name)+' · '+(owned?'레벨 '+level25(i)+' · '+n+'성 · '+identity251(i).join(' · ')+(inParty?' · 편성 중':''):'미영입 · '+identity251(i).join(' · '))+'" onclick="inspect24('+i+')" style="--heroTint241:'+allies[i][7]+';--rarity241:'+tints26[tier]+'">'+
 '<span class="cardTop241"><small class="rarity241">'+classArt253(0,tiers26[tier])+tiers26[tier]+'</small><small class="ownership241">'+(inParty?'편성 중':owned?'영입':'미영입')+'</small></span>'+
 flameArt241(i)+'<span class="rosterHints241">'+hints+(owned?badge29(i):'')+'</span>'+
 '<span class="rosterName241">'+esc(name)+'</span>'+badges251(i)+
 '<span class="rosterStats241">'+(owned?'<b class="number240">Lv.'+level25(i)+'</b><span class="rosterStars241" aria-label="'+n+'성">'+('★'.repeat(n))+'</span>':'<span>미영입</span>')+'</span>'+
 '<span class="roleStory241">'+(owned?allyStage(i):'도감 보기')+'</span></button>'
}
function flameCodex241(){
 const j=journey(),met=j.met
 return '<section class="codex24 flameCodex241 frame240" aria-label="믿음의 사람들 도감">'+
 '<div class="rosterCommand241"><div class="rosterActions241"><button class="flamePrimary241" type="button" onclick="summon25()">'+flameGem241(1)+'<span>동료 · 장비 뽑기</span></button><button type="button" onclick="openPage(12)">'+flameGem241(9)+'<span>덱 편성 <b class="number240">'+j.party.length+'/5</b></span></button>'+batchButton31()+'</div></div>'+
 '<div class="rosterTools241"><span class="legacyLabel251">기존 전투 보너스 필터</span>'+classList32()+classRosterFilters251()+'</div>'+
 '<div class="cards24 flameCards241">'+allies.map((_,i)=>flameRosterCard241(i,met,j)).join('')+'</div></section>'
}
function flameOwned241(j,p){
 const items=j.met.map(i=>{
  const name=allies[i][0],deployed=j.party.includes(i),bond=p.bond[i]||0
  return '<article class="ownedCard241 frame240" style="--rarity241:'+tints26[tier26(i)]+'">'+
   '<div class="ownedModel241">'+flameArt241(i,true)+'<span class="ownedBadge241">'+(deployed?'편성 중':'대기')+'</span></div>'+
   '<div class="ownedInfo241"><div><b>'+esc(name)+'</b><span class="number240">Lv.'+level25(i)+'</span> '+badges251(i,true)+'</div>'+
   '<div class="ownedStats241"><span>친밀도 <b class="number240" data-tone260="action">'+bond+'</b></span><span>'+allyStage(i)+'</span></div>'+
   '<progress class="segProgress240" value="'+Math.min(12,bond)+'" max="12" aria-label="친밀도"></progress><p>'+esc(allies[i][1])+' · '+effect(i)+'</p><details><summary>성경 이야기</summary><p>'+esc(allies[i][2])+' '+esc(allies[i][3])+'</p></details>'+
   '<div class="ownedActions241"><button type="button" onclick="viewSignature('+i+')">동료 상세 · '+(typeof exclusiveSupported257==='function'&&exclusiveSupported257(s,i)?exclusiveStatus257(i):'+'+signatureRank(i))+'</button><button type="button" onclick="partyChange('+i+')">'+(deployed?'동행 해제':'동행하기')+'</button>'+
   ((p.shards||0)&&bondLevel(i)<4?'<button type="button" class="shardAction241" onclick="useShard('+i+')">'+icon32('shards')+' 각성석 사용 · 친밀도 +4 (보유 '+Number(p.shards)+')</button>':'')+'</div></div></article>'
 }).join('')
 return '<section class="flameOwned241 frame240"><div class="flameSectionHead241"><div><small>ACTIVE COMPANIONS</small><h2>영입한 동료 <b class="number240">'+j.met.length+'</b></h2><p>연계 공격 '+tone260('positive','+'+synergy())+' · 친밀도 4마다 능력이 성장해.</p></div><button type="button" onclick="openPage(12)">덱 편성 →</button></div><div class="ownedFusion241">'+batchButton31()+'<details class="fusionHelp241"><summary>합성 미리보기</summary><div><button type="button" onclick="showMerge29(13)">6성 합성 미리보기</button><button type="button" onclick="demo34()">일괄 합성 연출 보기</button><p>같은 동료 카드 1장으로 별 하나를 올려. 1성부터 6성까지 중복 카드 5장이 필요해. 기존 전용 조각 1개는 카드 1장으로 인정돼.</p></div></details></div><details class="rules241"><summary>동행과 성장 규칙</summary><p>두 명 이상 동행 시 공격 +1, 솔로몬과 다윗 · 베드로와 나다나엘 · 룻과 다비다는 +2. 전용 무기는 영입 즉시 장착되고, 친밀도 4단계에서 동료가 각성해.</p></details><div class="ownedGrid241">'+(items||'<div class="empty241"><b>아직 영입한 동료가 없습니다.</b><button class="flamePrimary241" type="button" onclick="summon25()">동료 뽑기</button></div>')+'</div></section>'
}
function flameAchievements241(j,p){
 const badges=[['첫걸음',s.xp>0,'경험치 얻기'],['길잡이',j.met.length>=3,'동료 3명'],['개척자',j.wins.length>=10,'지도 시련 10곳'],['꾸준한 학자',Object.keys(p.daily).length>=3,'일일 완료 3번'],['거인 사냥꾼',p.boss>0,'보스 격파'],['순례의 완성',p.chapter>=12,'12장 완료'],['빛의 수호자',Object.keys(p.raid).length>0,'주간 레이드 승리']]
 return '<section class="flameAchievement241 frame240"><div class="flameSectionHead241"><div><small>TITLES & ACHIEVEMENTS</small><h2>업적과 칭호</h2><p>획득한 칭호를 누르면 홈에 표시돼.</p></div><b class="number240">'+badges.filter(([,yes])=>yes).length+' / '+badges.length+'</b></div><div class="achievementGrid241">'+badges.map(([name,yes,desc])=>'<button class="achievementTile241 frame240" type="button" aria-pressed="'+(s.title===name)+'" title="'+desc+'" '+(yes?'':'disabled')+' onclick="s.title=\''+name+'\';go(11)">'+flameGem241(0)+'<b>'+name+'</b><small>'+desc+'</small><span>'+(!yes?'잠김':s.title===name?'장착 중':'장착 가능')+'</span></button>').join('')+'</div>'+
 (p.scholar?'<div class="scholar241"><button type="button" onclick="s.title=\'새벽의 학자\';go(11)">새벽의 학자 칭호 장착</button><button type="button" onclick="progression().halo=!progression().halo;go(11)">황금 후광 '+(p.halo?'끄기':'켜기')+'</button></div>':'')+'</section>'
}
let rosterTab241=0
function selectRosterTab241(button,n){
 const root=button.closest('.collection241')
 if(!root||n<0||n>2)return
 rosterTab241=n
 root.querySelectorAll('[data-roster-tab241]').forEach((b,k)=>{b.setAttribute('aria-selected',String(k===n));b.tabIndex=k===n?0:-1})
 root.querySelectorAll('[data-roster-panel241]').forEach((p,k)=>p.hidden=k!==n)
}
function moveRosterTab241(e){
 const buttons=[...e.currentTarget.querySelectorAll('[data-roster-tab241]')],k=buttons.indexOf(e.target)
 if(k<0)return
 const n={ArrowRight:(k+1)%3,ArrowLeft:(k+2)%3,Home:0,End:2}[e.key]
 if(n==null)return
 e.preventDefault();buttons[n].focus();selectRosterTab241(buttons[n],n)
}
function flameCollection241(){
 const j=journey(),p=progression(),n=j.met.length
 return '<div class="collection241"><div class="flameSceneBanner241 rosterBanner241"><div><small>THE CALLING · FAITHFUL COMPANIONS</small><h1>믿음의 사람들</h1><p>성경의 동료를 만나고, 함께 성장하세요.</p></div><div class="bannerMetric241 frame240"><span>영입 동료</span><strong class="number240">'+n+' / '+allies.length+'</strong><progress class="segProgress240" value="'+n+'" max="'+allies.length+'" aria-label="영입 진행"></progress></div></div>'+
 '<div class="rosterTabs241" role="tablist" aria-label="동료의 전당 메뉴" onkeydown="moveRosterTab241(event)">'+['도감','보유 동료','업적·칭호'].map((name,k)=>'<button type="button" id="rosterTab241-'+k+'" data-roster-tab241 role="tab" aria-selected="'+(rosterTab241===k)+'" aria-controls="rosterPanel241-'+k+'" tabindex="'+(rosterTab241===k?0:-1)+'" onclick="selectRosterTab241(this,'+k+')">'+flameGem241([0,9,3][k])+'<span>'+name+(k===0?' <b class="number240 rosterTabCount241">'+n+'/'+allies.length+'</b>':'')+'</span></button>').join('')+'</div>'+
 [flameCodex241(),flameOwned241(j,p),flameAchievements241(j,p)].map((html,k)=>'<div id="rosterPanel241-'+k+'" data-roster-panel241 role="tabpanel" aria-labelledby="rosterTab241-'+k+'" '+(rosterTab241===k?'':'hidden')+'>'+html+'</div>').join('')+'</div>'
}
collection=function(){return flameScope241(11)?flameCollection241():flameCollectionBefore241()}
bag=function(){
 const html=flameBagBefore241()
 if(!flameScope241(4))return html
 // Use the original inventory selection and transaction markup as-is. Add
 // only scoped layout hooks and the existing companion equipment shortcut.
 const setInfo=html.match(/<p>최고 등급 무기 \+ 갑옷[^<]*<\/p>/)?.[0]||''
 let decorated=html.replace('<section class="arsenal">','<section class="arsenal flameArmory241 frame240">')
 .replace('<div class="bar">','<div class="bar armoryHeader241">')
 .replace('onclick="switchBook(true)">장비 도감</button></div></div>','onclick="switchBook(true)">장비 도감</button> <button type="button" onclick="launch59(\'gear\')">동료 장비</button></div></div>')
 if(setInfo)decorated=decorated.replace(setInfo,'').replace('<div class="bar bottomGear">','<details class="armoryBonus241"><summary>최고 등급 장비 세트 효과</summary>'+setInfo+'</details><div class="bar bottomGear">')
 return '<div class="flameSceneBanner241 armoryBanner241"><div><small>THE CALLING · EQUIPMENT FORGE</small><h1>장비의 성소</h1><p>장비를 확인하고 강화하세요.</p></div><div class="bannerMetric241 frame240"><span>보유 장비</span><strong class="number240">'+s.bag.length+'</strong><span>'+stash32('ore')+'</span></div></div>'+decorated
}
relicPanel=function(){
 const html=flameRelicBefore241()
 return flameScope241(4)?html.replace('<section>','<section class="flameRelic241 frame240">'):html
}
deckPage=function(){
 const html=flameDeckBefore241()
 return flameScope241(12)?'<div class="flameSceneBanner241 deckBanner241"><div><small>THE CALLING · BATTLE FORMATION</small><h1>출전 편성</h1><p>두 전열과 세 후열을 구성하세요.</p></div><div class="bannerMetric241 frame240"><span>덱 전투력</span><strong class="number240" data-tone260="action">'+number240(power27())+'</strong></div></div>'+html.replace('<section class="setupDeck">','<section class="setupDeck flameDeck241 frame240">'):html
}
// The native 3D contract and every old profile handler are untouched.
// A transparent existing model still makes loading/fallback look intentional;
// on failed decode the original artwork remains as before.
const flameProfileBefore241=companionProfile230
companionProfile230=function(i,owned,tier,n,statistics,selected){
 const html=flameProfileBefore241(i,owned,tier,n,statistics,selected),m=LOBBY_MODELS240[i]
 if(!m||s.simple||stars26(i)===6||bondLevel(i)===4)return html
 return html.replace('<div class="compFallback230">','<div class="compFallback230"><img class="detailRender241" src="/lobby240-'+m[0]+'.webp?v=240" alt="" decoding="async" onload="this.parentElement.classList.add(\'detailImageReady241\')" onerror="this.parentElement.classList.remove(\'detailImageReady241\');this.remove()">')
}
