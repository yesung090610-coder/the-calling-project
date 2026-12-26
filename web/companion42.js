// All companion dialogs share a short summary followed by one task at a time.
const tabs42=['성장','스킬·각성','전용 무기']
const material42=(key,label,have,cost)=>`<span class="matNote42">${icon32(key)} ${label} <b data-tone260="reward">${have}</b>${cost==null?'':' 보유 · '+tone260(affordability260(have,cost),cost+' 필요',true)+(have<cost?' '+tone260('negative','부족 '+(cost-have),true):'')}</span>`
function growth42(i,owned){
 const book=ledger25(),lv=level25(i),cost=price25(i),n=stars26(i),own=copies29(i),wild=book.wild||0,busy=!!journey().fight
 if(!owned)return `<div class="unowned42"><h3>아직 영입하지 않은 동료</h3><p>스킬과 각성 외형은 미리 볼 수 있어.</p><button class="gold" onclick="this.closest('dialog').close();summon25()">동료 뽑기</button></div>`
 const possible=n<6&&!busy&&(own>0||wild>=n)

 const label=n===6?'6성 완성':busy?'전투 중':possible?(n+1)+'성 '+(own?'합성':'돌파'):'재료 부족'
 return `<div class="upgrade42">
 <div class="upgradeRow42 train25"><div><h3>레벨 업 <span>Lv. ${lv}${lv<50?' → '+tone260('positive',lv+1):''}</span></h3><p>${lv===50?'최고 레벨':'최대 HP '+tone260('positive','+2')+' · 평타 '+tone260('positive','+1')}</p>${lv<50?material42('words','말씀',book.words,cost):''}</div><button class="gold" ${book.words<cost&&lv<50&&!busy?'data-tone260="negative"':''} onclick="levelUp25(${i})" ${lv>=50||busy||book.words<cost?'disabled':''}>${lv>=50?'최고 레벨':busy?'전투 중':book.words<cost?'말씀 부족':'레벨 업'}</button></div>
 <div class="upgradeRow42"><div><h3>별 올리기 <span>${n}성${n<6?' → '+tone260('positive',(n+1)+'성'):''}</span></h3><p>${n===6?'최고 등급 · 남는 카드는 공용 조각으로 전환':'평타 '+tone260('positive','+1')+(n===2?' · 피해 차단 '+tone260('shield','+2'):n===5?' · 각성 추가 효과 '+tone260('positive','2배'):'')}</p>${n===6?'':own?'<span class="matNote42">중복 카드 <b>'+own+'</b>장 보유 · 1장 필요</span>':material42('wild','공용 조각',wild,n)}</div><button class="gold" ${!possible&&n<6&&!busy?'data-tone260="negative"':''} onclick="merge29(${i},${n},${!own})" ${possible?'':'disabled'}>${label}</button></div>
 </div>${plan31().length&&!busy?'<div class="batchLink42">'+batchButton31()+'</div>':''}
 <details class="extra42"><summary>성장 규칙과 숙련도</summary><p>같은 동료 카드가 있으면 카드 1장을 먼저 사용해. 없으면 현재 별 수만큼 공용 조각을 사용해.</p><p>별마다 평타 ${tone260('positive','+1')} · 3성 피해 차단 ${tone260('shield','+2')} · 6성 황금 후광과 각성 추가 효과 ${tone260('positive','2배')}</p><p>숙련 ${mastery27(i)} / 10 · 스킬 주 능력 ${tone260('positive','+'+mastery27(i))}${mastery27(i)<10?' · 다음 단계까지 보상 전투 '+(5-(ascent27().wins[i]||0)%5)+'승':''}</p></details>`
}
function skills42(i,owned){
 const [name,skill,story,ref]=allies[i],[,event,verse]=signatures[i]
 return `${i===moses45?mosesDetails45():stories47[i]?sourceDetail47(i):rosterKits51[i]?rosterDetails51(i,owned):`<div class="spellList42"><div><div><small>기본 스킬</small><h3>${skill}</h3><p>${skillInfo35(i)}${owned?' · '+statLine(battleStats(i)):''}</p></div><button onclick="watchSkill40(${i},false)">연출 보기</button></div>
 <div><div><small>각성 스킬</small><h3>${name40(i,true)}</h3><p>각성 외형과 전용 연출</p></div><button class="gold" onclick="watchSkill40(${i},true)">각성 보기</button></div></div>`}
 <details class="extra42"><summary>기본·각성 외형 비교</summary><div class="forms42">${[false,true].map(a=>`<figure>${previewActor136(i,a)}<figcaption>${a?'각성':'기본'}</figcaption></figure>`).join('')}</div></details>
 <details class="extra42"><summary>${name}의 이야기와 던전 특기</summary>${bio32(i)}<p>${story} · ${ref}</p><blockquote>“${linesComp19[i]}”<small>창작 대사</small></blockquote><p>${event} · ${verse}</p><small>외형과 무기는 성경 일화에서 영감을 받은 게임 디자인이야.</small></details>`
}
function weapon42(i,owned){
 if(typeof exclusiveSupported257==="function"&&exclusiveSupported257(s,i))return exclusiveDetail257(i,owned)
 const [w]=signatures[i],rank=signatureRank(i),p=progression(),x=exalt27(i),shards=p.shards||0,busy=!!journey().fight
 return `<div class="relicView weaponArt42">${previewActor136(i,false)}<div><small>동료 전용 무기 · 영입 시 자동 장착</small><h3>${w}${owned?' +'+rank:''}</h3>${owned?'<p>'+statLine(signatureBuff(i))+' 추가</p>':''}</div></div>
 ${!owned?'<p class="weaponHint42">영입 후 강화할 수 있어.</p>':`<div class="upgrade42">
 <div class="upgradeRow42"><div><h3>무기 강화 <span>+${rank}${rank<5?' → '+tone260('positive','+'+(rank+1)):''}</span></h3>${rank<5?material42('ore','강화석',p.ore,2):'<p>최대 강화 · 초월 가능</p>'}</div><button class="gold" ${rank<5&&p.ore<2?'data-tone260="negative"':''} onclick="forgeSignature(${i})" ${rank>=5||p.ore<2?'disabled':''}>${rank>=5?'최대 강화':p.ore<2?'강화석 부족':'무기 강화'}</button></div>
 <div class="upgradeRow42"><div><h3>초월 <span>${x}/3</span></h3><p>${rank<5?'전용 무기 +5에서 열림':x>=3?'최종 초월 · 고유 효과 '+tone260('positive','+6'):'다음 단계 · 고유 효과 '+tone260('positive','+2')}</p>${rank>=5&&x<3?material42('shards','각성석',shards,2):''}</div><button onclick="transcend27(${i})" ${busy||rank<5||x>=3||shards<2?'disabled':''}>${busy?'전투 중':rank<5?'잠김':x>=3?'초월 완료':shards<2?'각성석 부족':'초월하기'}</button></div></div>`}`
}
function profile42(i,tab42=0){
 const a=allies[i],owned=journey().met.includes(i),tier=tier26(i),n=stars26(i)
 const statistics=owned?[['최대 HP',unitMax(i)],['평타',basic25(i)],['속도',speed26(i)]]:[['역할',roleOf(i)],['속도',speed26(i)]]
 if(typeof companionKits230!=='undefined'&&companionKits230[i])return companionProfile230(i,owned,tier,n,statistics,tab42)
 return `<header class="compHead42"><div class="compArt42">${figure(i,false,bondLevel(i)===4,false,true)}</div><div><small class="compTier42" style="--tier42:${tints26[tier]}">${classArt253(0,tiers26[tier])}${tiers26[tier]} · ${owned?'Lv. '+level25(i):'미영입'}</small><h2 id="momentTitle">${a[0]}</h2><div class="compRole42">${badges251(i)}${owned?`<span role="img" aria-label="${n}성">${'★'.repeat(n)}<span class="empty42">${'☆'.repeat(6-n)}</span></span>`:''}</div></div><button class="close42" onclick="this.closest('dialog').close()" aria-label="닫기">×</button></header>
 ${classDetail251(i)}
 <dl class="compStats42" style="--count42:${statistics.length}">${statistics.map(([label,value])=>`<div><dt>${label}</dt><dd data-tone260="${statTone260(label)}">${value}</dd></div>`).join('')}</dl>
 <div class="compNav42" role="tablist" aria-label="동료 상세 보기" onkeydown="moveComp42(event)">${tabs42.map((name,k)=>`<button id="compTab42-${k}" role="tab" aria-controls="compPanel42-${k}" aria-selected="${k===tab42}" tabindex="${k===tab42?0:-1}" onclick="selectComp42(this,${k})">${name}</button>`).join('')}</div>
 ${[growth42,skills42,weapon42].map((section,k)=>`<section class="compPanel42" role="tabpanel" id="compPanel42-${k}" aria-labelledby="compTab42-${k}" ${k===tab42?'':'hidden'}>${section(i,owned)}</section>`).join('')}`
}
function selectComp42(button,k){
 const box=button.closest('#moment')
 if(!box||!tabs42[k])return
 box.dataset.compTab42=k
 box.querySelectorAll('[role="tab"]').forEach((b,n)=>{b.setAttribute('aria-selected',n===k);b.tabIndex=n===k?0:-1})
 box.querySelectorAll('.compPanel42').forEach((p,n)=>p.hidden=n!==k)
}
function moveComp42(e){
 const nav=[...e.currentTarget.querySelectorAll('[role="tab"]')],k=nav.indexOf(e.target)
 if(k<0)return
 const n={ArrowRight:(k+1)%3,ArrowLeft:(k+2)%3,Home:0,End:2}[e.key]
 if(n==null)return
 e.preventDefault();nav[n].focus();selectComp42(nav[n],n)
}
