function unitMax(i){return max25(i,level25(i))}
function deployLine(guarded){
 return {hp:Object.fromEntries(journey().party.map(i=>[i,unitMax(i)])),escorts:guarded?[9,9]:[],mark:0,stats:{}}
}
function validField(field,party,levels={},army,expected=null,fight=null){
 const valid=n=>Number.isSafeInteger(n)&&n>=0
 return field.hp&&party.every(i=>valid(field.hp[i])&&field.hp[i]<=max25(i,levels[i]||1))&&Array.isArray(field.escorts)&&(army?field.escorts.length===(expected??party.length-1)&&valid(army.hp)&&army.hp>0&&army.hp<=60&&(army.elite36==null||valid(army.elite36)&&army.elite36===eliteTier36(army.stage))&&valid(army.stage)&&army.stage<=11:[0,2].includes(field.escorts.length))&&field.escorts.every((n,k)=>valid(n)&&n<=guardMax36(fight||{army},k+1))&&valid(field.mark)&&field.mark<=field.escorts.length&&field.stats&&typeof field.stats==='object'&&Object.entries(field.stats).every(([k,v])=>(k==='-1'||party.includes(+k))&&Array.isArray(v)&&v.length===3&&v.every(valid))
}
function standing(i){return journey().fight?.field?.hp[i]!==0}

function escortPower(f){return f.field?.escorts.filter(Boolean).length||0}
function pickTarget(k){
 const f=journey().fight
 if(!Number.isInteger(k)||k<0||!f?.field||!f.enemy||!f.hp||!canAim32(f,k)||document.querySelector('.arena[aria-busy="true"]'))return
 const last=document.activeElement,keyboard=edenV84(f)&&last?.matches?.('button:focus-visible'),inList=keyboard&&!!last.closest?.('.aim32')
 f.field.mark=k;manualAim38={fight:f,k}
 const y=window.scrollY
 if(typeof redrawEdenTurn146!=='function'||!redrawEdenTurn146(f))go(8)
 if(window.scrollY!==y)window.scrollTo(0,y)
 if(keyboard)document.querySelector(inList?'.aim32 [data-aim32="'+k+'"]':'.duel [data-enemy="'+k+'"] button.aim17')?.focus?.({preventScroll:true})
 cue34(document.querySelector('.duel .foe'+k),'#ffc467',[440,660])
 cue34(document.querySelector('.aim32 [aria-pressed=true]'),'#ffe597',[])
}
function frontTarget(f){
 if(!f.field)return null
 const live=formation().filter(i=>i!==null&&standing(i))
 const front=live.filter(i=>rankBonus(i)==='전열')
 const line=front.length&&f.turn%3!==2?front:live
 return focus31(f,live,front)??line[f.turn%line.length]??null
}
function injured(f){
 if(!f.field)return null
 const missing=i=>unitMax(i)-f.field.hp[i]
 return journey().party.filter(i=>standing(i)&&missing(i)>0).sort((a,b)=>missing(b)-missing(a))[0]??null
}
function recap(f){
 if(!f.field)return ''
 const score=([d,h,b])=>d+h+b
 const rows=Object.entries(f.field.stats).filter(([i])=>i!=='-1').sort((a,b)=>score(b[1])-score(a[1]))
 if(!rows.length)return ''
 return `<section class="report17"><h3>전투 결산</h3>${rows.map(([i,v],k)=>`<div>${face(+i)}<b>${k?'':'MVP · '}${allies[i][0]}</b><span>${metric('blade',v[0])} ${metric('heart',v[1])} ${metric('guard',v[2])}</span></div>`).join('')}<small>피해 · 회복 · 차단 합계 기준</small></section>`
}
function horizon(f){
 const theme=f.mode==='story'?f.chapter??progression().chapter:f.i
 const sunset=['#f8ab76','#ad9bf8','#ffcf8b','#ff9577','#70cfea','#e0af82','#ffad84','#f6cd84','#df94d1','#74dbf9','#ff9152','#ed9f96'][theme]||'#ffc57e'
 const towers=Array.from({length:38},(_,i)=>{
  const x=i*28,y=140+(i*31+theme*11)%53
  return `<g transform="translate(${x} ${y})"><path d="M0 88V0h5v6h5V0h7v6h5V0h6v88Z"/>${i%4?'':'<path d="M0 0v-9q14-30 28 0V0zM14-20v-14" stroke="#242544"/>'}<path fill="${sunset}" opacity=".64" d="M5 15h3v6H5zM15 15h3v6h-3zM15 28h3v5h-3z"/></g>`
 }).join('')
 const columns=[-24,60,891,970].map((x,k)=>`<g transform="translate(${x} ${k===1||k===2?86:-25})" fill="#16182e"><path d="M0 0h53v12h-5v9h-5v193h7v10h6v18H-3v-18h7v-10h6V21H5v-9H0Z"/><path d="M13 24v184m9-184v184m14-184v184M4 10h45" stroke="#41405c" stroke-width="4"/></g>`).join('')
 return `<svg class="horizon17" viewBox="0 0 1000 400" preserveAspectRatio="none" aria-hidden="true"><defs>
 <linearGradient id="twilight17" x2="0" y2="1"><stop stop-color="#101930"/><stop offset=".31" stop-color="${sceneTone(f)}"/><stop offset=".58" stop-color="${sunset}"/><stop offset="1" stop-color="#211c3a"/></linearGradient>
 <radialGradient id="sun17"><stop stop-color="#fffde0"/><stop offset=".28" stop-color="#ffebc6"/><stop offset=".30" stop-color="${sunset}" stop-opacity=".7"/><stop offset="1" stop-color="${sunset}" stop-opacity="0"/></radialGradient>
 <linearGradient id="floor17" x2="0" y2="1"><stop stop-color="#414360"/><stop offset="1" stop-color="#141526"/></linearGradient></defs>
 <rect width="1000" height="400" fill="url(#twilight17)"/><circle cx="576" cy="108" r="124" fill="url(#sun17)"/>
 ${Array.from({length:40},(_,i)=>`<circle fill="#fff0ce" cx="${i*317%1000}" cy="${i*29%116}" r="${i%3*.6+.55}"/>`).join('')}
 <path fill="#231e40" opacity=".58" d="M0 48L122 120 201 92 340 160 411 138 508 182 651 107 687 122 834 59 958 94 1000 60V238H0Z"/>
 <g fill="#252640">${towers}</g><path fill="url(#floor17)" d="M0 217H1000V400H0Z"/>
 <g stroke="#9a8c94" stroke-width="2" opacity=".24">${Array.from({length:19},(_,i)=>`<path d="M${285+i*25} 217L${-880+i*155} 400"/>`).join('')}<path d="M0 225H1000M0 244H1000M0 272H1000M0 309H1000M0 364H1000"/></g>
 ${columns}<path fill="#0d1327" d="M0 0H210Q43 26 0 180ZM1000 0H790Q957 26 1000 180Z"/>
 <g fill="none" stroke="${sunset}" opacity=".38"><ellipse cx="510" cy="308" rx="248" ry="51"/><ellipse cx="510" cy="308" rx="232" ry="46"/><path d="M315 308l195-36 195 36-195 36Z"/></g></svg>`
}
function partyField(f,end){
 if(!f.field)return ''
 return formation().map((i,k)=>{
  if(i===null)return ''
  const hp=f.field.hp[i]
  return `<aside class="unit17 pos${k} ${i===13&&hp?(!f.enemy?"won71":hp*4<=unitMax(i)?"weak71":""):""} ${!end&&chosenActor43(f)===i?"selected56":""} ${hp?'':'down17'} ${!end&&edenGaze84(f,i)?'edenTempted84':''} ${!end&&frontTarget(f)===i?'risk17':''}" data-unit="${i}" title="${allies[i][0]} · ${hp}/${unitMax(i)}${edenGaze84(f,i)?' · 유혹 표식':''}">${figure(i,false,bondLevel(i)===4,false,true)}${typeof groundShadow52==='function'?groundShadow52():''}<span>${hp?allies[i][0]+(full25(f,i)?' ✦':''):'OUT'}</span>${edenV84(f)?edenHeadHud86(f,'a',i,{name:allies[i][0],hp,max:unitMax(i),lv:'Lv. '+level25(i),end}):`<progress max="${unitMax(i)}" value="${hp}"></progress>`}${!end&&hp&&chosenActor43(f)===i?`<button class="pick56" aria-label="${allies[i][0]} 선택" onclick="fieldPick56(${i})"></button>`:''}</aside>`
 }).join('')
}
function fieldEnemy(f,k,end){
 const hp=k?f.field.escorts[k-1]:f.enemy
 const label=k?rank36(f,k):fightName(f)
 const active=!end&&targetIndex(f)===k
 const selectable=!end&&hp&&(escortPower(f)||edenV84(f)),locked=selectable&&!canAim32(f,k)
 return `<div data-enemy="${k}" class="enemy17 ${locked?'sealed32':''} foe${k} ${active?'locked17':''} ${edenMarked82(f,k)?'edenMark82':''}" ${k&&!hp?'hidden':''}>${k?guardArt30(f,k):foeArt26(f)}${typeof groundShadow52==='function'?groundShadow52():''}<b title="${label}">${label} <em>${hp}/${k?guardMax36(f,k):f.max}</em></b>${edenV84(f)?edenHeadHud86(f,'e',k,{name:label,hp,max:k?guardMax36(f,k):f.max,lv:'Lv. '+edenLevel93(f,k),locked,end}):`<progress max="${k?guardMax36(f,k):f.max}" value="${hp}"></progress>${badges35(f,k)}`}${selectable?`<button class="aim17" ${locked?'disabled':''} aria-pressed="${active}" aria-label="${label}${typeof foeElement252==='function'&&edenV84(f)?' · '+foeElement252(f,k):''}${!edenV84(f)&&k?k:''} ${edenMarked82(f,k)?'반격 예고 표적 ':''}${locked?'후열 잠김':'조준'}" onclick="pickTarget(${k})"></button>`:''}</div>`
}
function arena(){
 const f=journey().fight,end=!f.hp||!f.enemy
 const threat=frontTarget(f),escort=escortPower(f),scene=terrain56(f)
 const bgm=!end&&eden82(f)&&(exhibition56||s.simple)?bgmButton101('edenMusic101','','♪'):''
 const hasGarden=!s.simple&&edenV84(f)&&fronts44(f)
 // The illustrated garden covers the old sky completely. Its perspective
 // plate, floor SVG, mist and generic weather are already display:none.
 // Omit their markup rather than rebuilding invisible layers every turn.
 const stageDepth=typeof stageClass52==='function',title=!f.enemy?'VICTORY':!f.hp?'DEFEAT':fightName(f)
 return `<section style="--land:${sceneTone(f)}" class="arena stage17 bronze43 ${stageDepth?stageClass52():''} ${dungeon26(f)&&!f.turn?'entry26':''} ${isBoss(f)?'king24':''} ${secondPhase(f)?'secondPhase':''} ${fastMode?'accelerate':''} ${f.awake?'awakened':''}">
 <header class="head17">${s.simple?'':`<button class="home56" onclick="arenaExit56()" aria-label="예루살렘 로비">${icon20('back')}</button>`}<div><small>${exhibition56?'전장 체험':region(f)}　 /　 TURN ${String(end?f.turn:f.turn+1).padStart(2,'0')}</small><h2>${exhibition56&&!end&&!eden82(f)?theatres56[scene][1]:title}</h2></div>
 ${exhibition56&&eden82(f)?'<button class="setupButton56" onclick="rehearsal56()">처음부터</button>':exhibition56?'<button class="setupButton56" onclick="showSetup56()">전장 · 편성</button>':''}
 ${end?'':stageDepth?'<div class="stageTools52">'+fightTools(f)+stageCameraButton52()+compare81()+bgm+`<button onclick="sound57(this)" aria-pressed="${!!s.fx}">${s.fx?'소리 켬':'소리 끔'}</button>`+'</div>':fightTools(f)+bgm}</header>
 ${typeof mosesBattleToggle144==='function'?mosesBattleToggle144(f,end):''}${end?outcomeBanner39(f):''}${siegeBanner43(f)}${waveTrack44(f)}${eden82(f)?edenGuide82(f):''}${!end&&edenV84(f)&&typeof aimAffinityHtml253==='function'?'<div class="edenGuide82 affinityHud252"><b>상성</b><span>'+aimAffinityHtml253(f,chosenActor43(f),targetIndex(f))+'</span></div>':''}
 ${edenReplayControls95(f)}
 ${isBoss(f)&&!edenV84(f)?bossBar27(f)+(end||eden82(f)?'':giant47(f)?giantCue47(f):telegraph35(f)):''}${tower27(f)?'<div class="law27">'+rules27[law27(f.floor)]+'</div>':''}
 <div class="stage56" data-place="${theatres56[scene][0]}">
 <div class="duel crew25 ${edenV84(f)?'edenBoard85':''} ${edenSwarm83(f)?'edenSwarm83':''} ${eden82(f)&&!edenSwarm83(f)&&f.front44.wave===3?'edenFinal83':''} ${edenDusk96(f)?'edenDusk96':''} ${edenFinalSix108(f)?'edenFinalSix108':''} ${f.field.escorts.length>2?'line30':''} size${journey().party.length}">
 ${hasGarden?'':stageDepth?stageScenery52(f):bronzeSky43(f)}${frontVfx44(f)}${edenKit93(f)?'<i class="edenAmbient96" aria-hidden="true">'+edenRoots103()+'</i>':''}${s.simple||hasGarden?"":weather56(scene)}${partyField(f,end)}

 ${dungeon26(f)&&!f.turn?'<aside class="intro26"><small>'+depths26[f.depth][1]+'</small><b>'+region(f)+'</b>'+fightName(f)+'</aside>':''}
 <strong>${end?'✦':`<span>지금 ${allies[chosenActor43(f)][0]} · 반격</span> ${metric('danger',forecast35(f))} <span>${threat==null?'':allies[threat][0]}</span>`}</strong>
 ${(f.field?.escorts||[]).map((_,i)=>fieldEnemy(f,i+1,end)).join('')}${edenSwarm83(f)?'':fieldEnemy(f,0,end)}</div>
 ${end?'':companyMoves25(f,'controls')}</div>
 ${end&&exhibition56?'<button class="gold" onclick="rehearsal56()">다시 대결</button>':''}
 ${end?'':`<div class="turnOrder"><span>${allies[chosenActor43(f)][0]+' 차례'}</span><span>${sigil('blade')} ${tell31(f)} → ${threat==null?'—':allies[threat][0]}${edenV84(f)?' · 반격 예상 '+tone260('negative',forecast35(f),true):''}</span>${(escort||edenV84(f))?`<small>조준 · ${targetIndex(f)?rank36(f,targetIndex(f)):fightName(f)}${typeof aimAffinityHtml253==='function'&&edenV84(f)?' · '+aimAffinityHtml253(f,chosenActor43(f),targetIndex(f)):''}　표적 선택 후 평타 또는 스킬</small>`:''}</div>`}
 ${end?'':arenaPower43(f)+aimBar32(f)+(edenV84(f)?'':badges35(f,'team'))}${!end&&dungeon26(f)?status26(f):''}${f.legion&&!end&&!preBoss43(f)?enemyBar19(f):''}${f.tactics&&!end?warning18(f):''}<p role="status">${turnSummary(f)}</p>
 ${!end&&f.mode==='story'&&!prepStage110(f)&&chapters[f.chapter]?'<details><summary>별 조건 · '+turnGoal37(f.chapter,f)+'턴 이내</summary>'+objectives37(f.chapter,f)+'</details>':''}
 ${end?recap(f)+storyEnding(f):companyMoves25(f,"notes")}${end?'':'<details class="battleExtra43"><summary>전투 보조 효과</summary>'+terrain22(f)+bonus24(f)+eliteWarn36(f)+'</details>'}
 ${linkStrip(f)}
 ${tower27(f)&&!f.enemy&&f.floor<100?`<button class="gold" onclick="nextFloor27()">다음 층　·　${f.floor+1}층 →</button>`:''}
 <button class="${end?'gold':'caution'}" onclick="requestBattleExit105('origin')">${tower27(f)?'시련의 탑으로 돌아가기':dungeon26(f)?(end?'던전으로 돌아가기':'전투 포기'):f.practice?'연습 종료':f.mode?(end?'여정으로 돌아가기':'전투 포기'):(end?'지도로 돌아가기':'전투를 끝내고 지도로')}</button></section>`
}
