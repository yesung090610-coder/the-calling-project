function pressure(f){
 if(!f.tactics)return 0
 return 1+Math.min(2,Math.floor(f.turn/5))+(previewDamage(f)>=10?2:0)
}
function enemyArmor(f){
 if(tower27(f)&&law27(f.floor)===1&&!targetIndex(f))return 3
 if(!f.tactics||targetIndex(f)||f.opening)return 0
 return escortPower(f)*(f.army?guardDEF30(f.army.stage):2)
}
function autoMark(f){
 if(fullLine44(f))return targetIndex(f)
 if(shield32(f))return f.field.escorts[0]?1:2
 if(!f.tactics||f.opening||f.enemy<20||f.depth===0&&dungeon26(f))return 0
 return f.field.escorts.findIndex(n=>n>0)+1
}
function warning18(f){
 if(f.army)return tactics30(f)
 return `<div class="warning18">${f.opening?'✧ 빈틈 · 이번 턴 대장 보호 해제':enemyArmor(f)?'대장 보호 · DEF '+enemyArmor(f):targetIndex(f)?'호위병 조준':'호위병 전멸'}　${previewDamage(f)>=10?'강공격 예고 · 다음 턴 반격 기회':'추가 공격 +'+pressure(f)}</div>`
}
function sides18(){
 const host=document.getElementById('sides18')
 if(!host)return
 const wrap=document.getElementById("wings18");wrap.setAttribute("aria-expanded",String(railOpen18));wrap.textContent=tab===8&&journey().fight?"파티 · 적 정보와 전투 기록":"상태 · 빠른 이동"
 const j=journey(),f=tab===8?j.fight:null
 // The cinematic battle rail is display:none while collapsed at all
 // widths. Don't regenerate its separate SVG portraits and enemy art.
 if(f&&!s.simple&&edenV84(f)&&!railOpen18){
  if(host.firstChild)host.replaceChildren()
  return
 }
 const p=progression()
 const slot=(image,name,detail,amount,max,tone='#81e8c2')=>`<div class="row18" style="--tone:${tone}">${image}<div><b>${name}</b><span>${detail}</span>${max?`<progress max="${max}" value="${amount}"></progress>`:''}</div></div>`
 const group=j.party.map(i=>{
  const hp=f?.field?.hp[i]
  return slot(face(i),allies[i][0],hp==null?rankBonus(i)+' · '+roleOf(i):hp?hp+'/'+unitMax(i)+'　'+(full25(f,i)?'READY':meter25(f,i)+'/2'):'OUT',hp,units18(hp,i))
 }).join('')
 const worn=(typeof gearEnabled256==='function'&&gearEnabled256(s))?[0,3].map(k=>gearPlayer256(s,k)).filter(Boolean).map(a=>{const d=gearMeta256(a);return slot(gearArt256(d),d.name,GEAR_TIERS256[d.rank]+" · +"+a.level,null,null,GEAR_TONE256[d.rank])}).join(""):[s.equip,s.armor].map(index=>s.bag[index]).filter(Boolean).map(a=>slot(relic(a.n,a.l),esc(gearName(a)),ranks[a.k]+' · +'+a.l,null,null,colors[a.k])).join('')
 let left=`<small>PARTY　/　${j.party.length} OF 5</small>${f?'':slot(avatar(),esc(s.role||'순례자'),f?'HP '+f.hp+'/24':'Lv. '+levelAt(s.xp)+' · '+progressXP()+' XP',f?f.hp:progressXP(),f?24:need(),'#f4ca80')}${group}`
 let right=''
 if(f){
  const done=!f.hp||!f.enemy
  left+='<small>COMBAT LOG</small>'+((f.events||[]).slice(-4).reverse().map(x=>'<p>'+combatLog260(x)+'</p>').join('')||'<p>첫 행동을 선택해 줘.</p>')
  right=`<small>OPPOSITION</small>${slot(foeArt26(f),fightName(f),f.enemy+' / '+f.max,f.enemy,f.max,'#ff9285')}
  <h4>${tell31(f)}</h4><p>${intent31(f).tip}</p><p>${rival(f)[5]}</p>
  ${done?'':`<div class="intent18">${metric('danger',incoming(f))} 이번 턴</div><p>${f.i===3?'다음 공격은 무작위':('다음 기본 위력　'+(f.army?power30(f,rival(f)[4][(f.turn+1)%rival(f)[4].length]):rival(f)[4][(f.turn+1)%rival(f)[4].length]))}</p>`}
  ${f.tactics&&!done?`<p>병사마다 대장 DEF +${f.army?guardDEF30(f.army.stage):2}<br>강공격 직후 한 턴 무효</p><p>${f.army?'병사마다 반격 +1 · 4턴마다 병사당 추가 +2':'5턴마다 적 공격 +1 · 최대 +2'}</p>`:''}
  ${escortPower(f)&&!done?[...(edenSwarm83(f)?[]:[0]),...f.field.escorts.map((_,i)=>i+1)].map(k=>!k||f.field.escorts[k-1]?`<button aria-pressed="${targetIndex(f)===k}" ${canAim32(f,k)?'':'disabled'} onclick="pickTarget(${k})">${!k?'대장':((edenSwarm83(f)?rank36(f,k):rank30(k))+' · '+f.field.escorts[k-1]+' HP')}</button>`:'').join(''):''}`
 }else if([0,1,2,5].includes(tab)||s.simple){
  left=`<small>STUDY　/　TODAY</small><h3>오늘의 공부</h3><div id="sideClock18"></div><button onclick="focusRoomOpen()">집중 모드</button><button onclick="showStudyLog()">기록 보기</button>`
  right=`<small>GOAL</small><h3>${esc(s.school||'도시샤대학교 심리학부')}</h3><p>${countdown()}</p><p>퀘스트 ${doneCount()} / ${activeCount()}</p><progress max="${activeCount()}" value="${doneCount()}"></progress><button onclick="openPage(0)">퀘스트 보기</button>`
 }else{
  left+=`<button onclick="openPage(12)">덱 편성 →</button>`
  right=`<small>ARMORY</small>${worn||'<p>장착한 장비 없음</p>'}<button onclick="openPage(4)">무기고 →</button><small>RESOURCES</small>
  <p>${icon32('words')}말씀 <b>${ledger25().words}</b></p><p>${icon32('g')}골드 <b>${s.g.toLocaleString()} G</b></p><p>${icon32('ore')}강화석 <b>${p.ore}</b></p><p>${icon32('energy')}행동력 <b>${p.energy}</b></p><p>보스 도전권 <b>${p.tickets}</b></p>`
  if((tab===4||tab===6)&&typeof gearEnabled256==='function'&&gearEnabled256(s))right+='<small>SUMMON</small><p>'+gearPityHTML256()+'</p><button onclick="summon25()">동료 · 장비 뽑기</button>'
  else if(tab===4||tab===6)right+=`<small>SUMMON</small><p>전설 이상까지 최대 ${50-s.pity}회</p><p>신화 이상까지 최대 ${200-s.rare}회</p><button onclick="summon25()">동료 · 장비 뽑기</button>`
  else right+=`<button onclick="openPage(10)">${p.chapter<12?chapters[p.chapter][0]:'스토리'} →</button>`
 }
 host.innerHTML=`<aside class="rail18 left18">${left}</aside><aside class="rail18 right18">${right}</aside>`
 sideTime18()
}
function units18(hp,i){return hp==null?0:unitMax(i)}
function sideTime18(){
 const node=document.getElementById('sideClock18')
 if(!node)return
 const c=accrue(readTimer(),Date.now()),key=localKey(new Date())
 const stamp19=[key,Math.floor((c.days[key]||0)/1000),...(c.subjects?.[key]||[]).map(n=>Math.floor(n/60000)),...studyNames.map((_,i)=>goal(i))].join('/')
 if(node.dataset.stamp19===stamp19)return
 node.dataset.stamp19=stamp19
 node.innerHTML='<strong>'+duration(c.days[key]||0)+'</strong>'+studyNames.map((n,i)=>`<p>${n} <b>${Math.floor((c.subjects?.[key]?.[i]||0)/60000)}분</b></p><progress value="${(c.subjects?.[key]?.[i]||0)/60000}" max="${goal(i)}"></progress>`).join('')
}
let railOpen18=false
function toggleSides18(){
 railOpen18=!railOpen18
 if(tab===8&&!s.simple&&edenV84(journey().fight))sides18()
 else document.getElementById('wings18').setAttribute('aria-expanded',String(railOpen18))
}
let smithId=0
function etch18(i,k,p,hue){
 const uid='metal'+(++smithId)
 const details=[
  'M16 4v16m-2-10 2-3 2 3-2 3zM13 15l3 4 3-4M8 21l3 1m10 0 3-1M14 28l4 2-4 2',
  'M10 6l8 8 4 5-4 5-8 8M7 6l7 13-7 13M9 18h10M16 10l4 3M16 28l4-3',
  'M8 7Q1 20 16 17T24 7M12 4l4-3 4 3M16 17v16m-2-9 4 2-4 2M11 12l5 4 5-4',
  'M6 11l10-4 10 4-2 11-8 8-8-8ZM8 12l4-2v3zm16 0-4-2v3zM9 20l4 5v-5zm14 0-4 5v-5z',
  'M5 10l2 6 9 6 9-6 2-6M8 18l8 6 8-6M9 22l7 5 7-5M11 10l5 6 5-6M6 13H3m23 0h3',
  'M16 15V8M12 10l1 5m7-5-1 5M4 7l5 5-2 2M28 7l-5 5 2 2M8 18l8 7 8-7M8 22l8 6 8-6M9 30l7 3 7-3',
  'M5 7l6 12-7-7m23-5-6 12 7-7M9 16q7 14 14 0M10 23l6 4 6-4M14 13l2 3 2-3M10 29l-3 4m15-4 3 4'
 ][i]
 const anchor=[[16,23],[23,19],[16,8],[16,16],[16,19],[16,19],[16,19]][i]
 const [x,y]=anchor
 const size=i===2?4:2
 const gold=k>=4?'#ffe39b':'#fff2d2'
 const defs=`<defs><linearGradient id="${uid}" x1="0" y1="0" x2=".85" y2="1"><stop stop-color="#ffffff"/><stop offset=".19" stop-color="${hue}"/><stop offset=".38" stop-color="#363353"/><stop offset=".47" stop-color="${hue}"/><stop offset=".53" stop-color="white"/><stop offset=".62" stop-color="${hue}"/><stop offset="1" stop-color="#35304f"/></linearGradient></defs>`
 const crest=`<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${details}" stroke="#151433" stroke-width=".96"/><path d="${details}" stroke="${gold}" stroke-width=".44"/><g transform="translate(${x} ${y}) scale(${size})"><path fill="${hue}" stroke="#1a1223" stroke-width=".22" d="M0-1.45L1 0 0 1.45-1 0Z"/><path fill="#ffffffbb" d="M0-1.45V0H-1Z"/><path fill="#18112c88" d="M1 0H0V1.45Z"/></g></g>`
 const sockets=Array.from({length:k},(_,n)=>{
  const a=(n-(k-1)/2)*.38
  return `<circle cx="${16+Math.sin(a)*10}" cy="${26+Math.cos(a)*10}" r=".72" fill="${hue}" stroke="#ffedba" stroke-width=".24"/>`
 }).join('')
 const shine=`<path class="shine18" transform="translate(${x} ${y})" fill="#fff" d="M0-4L.55-.6 3 0 .55.6 0 4-.55.6-3 0-.55-.6Z"/>`
 return {defs,metal:'url(#'+uid+')',overlay:crest+sockets+(k>=3||p?shine:'')}
}
function sacred18(i,l,path){
 const tint=['#797b92','#76c5ed','#b8a2ff','#ffbc63','#8cfce2'][l]
 const uid='sacredMetal'+(++smithId)
 const patterns=['M8 7h8m-4-3v6','M9 14l3 3 4-4','M6 9l5 2M7 13l5 2','M9 6l3 12 3-12','M8 10l4 3 4-3','M10 17h4M12 15v4','M4 6l5 9M20 6l-5 9','M9 11l3 5 3-5','M8 6l3-3 3 3','M12 5v14m-5-9h10','M12 4v10','M10 12h4','M6 10l6 5 6-5M7 14l5 3 5-3','M7 6L12 9 17 6M12 9V20','M6 18Q17 17 18 7','M8 5l4 4 4-4M12 9v7','M7 15h10M12 10v3']
 return `<svg class="badge18" viewBox="-4 -4 32 32" width="74" aria-hidden="true"><defs><linearGradient id="${uid}" x2=".8" y2="1"><stop stop-color="#fff5cc"/><stop offset=".4" stop-color="${tint}"/><stop offset=".54" stop-color="#464367"/><stop offset=".7" stop-color="${tint}"/><stop offset="1" stop-color="#fff"/></linearGradient></defs><path fill="#111829" stroke="${tint}" stroke-width=".45" d="M12-3L25 4v16l-13 7-13-7V4Z"/><circle cx="12" cy="12" r="12" fill="none" stroke="${tint}" opacity=".55" stroke-dasharray="1 2"/><path fill="url(#${uid})" stroke="${tint}" stroke-width=".4" d="${path}"/><path d="${patterns[i]}" fill="none" stroke="#241934" stroke-width="1.35"/><path d="${patterns[i]}" fill="none" stroke="#fff1ae" stroke-width=".64"/>${Array.from({length:l},(_,n)=>`<path transform="translate(${12+(n-(l-1)/2)*3} 23)" fill="#ffe7a2" d="M0-1.5L1 0 0 1.5-1 0Z"/>`).join('')}</svg>`
}
