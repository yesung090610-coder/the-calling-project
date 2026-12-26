// v254 presentation only. Transactions remain in draw26, equip59 and armory.js.
const gearScope254=()=>!exhibition56&&(!s.simple||typeof gearEnabled256==='function'&&gearEnabled256(s))
let featured254=13,equipHero254=null,equipSlot254=0,equipItem254=null
const heroImg254={0:'solomonPortrait249.webp',18:'elijahPortrait247.webp',14:'danielPortrait248.webp',24:'jonahPortrait254.webp'}
function heroArt254(i){
 const m=typeof LOBBY_MODELS240!=='undefined'&&LOBBY_MODELS240[i]
 const src=m?'lobby240-'+m[0]+'.webp':heroImg254[i]
 return '<div class="heroArt254">'+cardArt24(i)+(src?'<img src="/'+src+'" alt="" onload="this.parentElement.classList.add(\'ready254\')" onerror="this.remove()">':'')+'</div>'
}
const previousHall254=hall25,previousPanel254=panel74,previousChoices254=choices74
function nextOdds254(){
 const l=ledger25(),j=journey(),floor=(l.pity||0)>=29?2:l.rare>0?1:0
 const pool=allies.map((_,i)=>i).filter(i=>tier26(i)>=floor&&(j.met.length>=5||!j.met.includes(i)))
 return {floor,pool,counts:tiers26.map((_,n)=>pool.filter(i=>tier26(i)===n).length)}
}
function percent254(n,d){return d?(100*n/d).toFixed(3).replace(/\.?0+$/,'')+'%':'0%'}
hall25=function(){
 if(!gearScope254()){if(gear74===2)gear74=0;return previousHall254()}
 const type=gear74,l=ledger25(),j=journey(),i=featured254,newGear=typeof gearEnabled256==='function'&&gearEnabled256(s)
 const draw=n=>{const c=cost26(type,n);return '<button class="draw74" '+(j.fight||c.gold>s.g||type===1&&newGear&&!gearCanGrant256(s,n)?'disabled':'')+' onclick="draw26('+type+','+n+',\''+c.label+'\')">'+n+'회 소환<small>'+tone260(affordability260(s.g,c.gold),c.label,true)+'</small></button>'}
 const p=type?Math.max(0,50-s.pity):Math.max(0,30-(l.pity||0))
 return '<div class="sanctuary74 hall254"><header><button aria-label="닫기" onclick="byId(\'hall25\').close()">‹</button><div><small>THE CALLING · SUMMON</small><h2 id="hallTitle25">부르심의 성전</h2></div><div class="wallet74">'+stash32('box')+stash32('g')+'</div></header>'+
 '<div class="tabs74">'+['동료 소환','일반 장비','전용 무기'].map((name,k)=>'<button aria-pressed="'+(type===k)+'" onclick="gear74='+k+';summon25()">'+emblem75(k?14:1)+name+'</button>').join('')+'</div>'+
 '<div class="altar74 stage254 '+(type===0?'comp254':type===1?'loot254':'sig254')+'"><div class="halo254"></div><div class="feature254">'+
 (type===0?'<small>동료의 전당 · 확률 우대 없음</small><strong>'+classArt253(0,tiers26[tier26(i)])+' '+tiers26[tier26(i)]+'</strong><h2>'+allies[i][0]+'</h2><p>'+allies[i][1]+'<br>'+allies[i][3]+'</p><div class="featureTabs254">'+[13,0,18,14,11,24].map(h=>'<button aria-pressed="'+(h===i)+'" onclick="featured254='+h+';summon25()">'+allies[h][0]+'</button>').join('')+'</div>':type===1?'<small>성물의 무기고</small><h2>일반 장비</h2><p>'+(newGear?'6부위 · 24종<br>R · SR · SSR · UR':'무기와 갑옷<br>7개 등급')+' · 강화 최대 +15</p>':'<small>전용 무기 · 개편 예정</small><h2>사명의 유산</h2><p>동료별 전용 무기<br>현재 영입 시 자동 장착</p>')+
 '</div><div class="stageArt254">'+(type===0?heroArt254(i):type===1?'<div class="lootArt254">'+(newGear?[3,14,19].map(k=>gearArt256(GEAR_CATALOG256[k])).join(''):relic(ranks[5]+' · '+weapons[0])+relic(ranks[4]+' · '+weapons[3])+relic(ranks[6]+' · '+weapons[2]))+'</div>':'<div class="exclusiveArt254"><svg viewBox="-1 -2 20 46" aria-hidden="true">'+sigArt(13)+'</svg></div>')+'</div></div>'+
 '<div class="base74"><div class="pity74">'+(type===2?'전용 무기 소환의 확률·재화·천장 미확정':type===1&&newGear?gearPityHTML256():(type?'전설':'SSR')+' 이상 보장까지 '+tone260('reward',p+'회')+'<progress value="'+(type?s.pity:l.pity||0)+'" max="'+(type?50:30)+'"></progress>')+'</div><div class="fees74">'+(type===2?'별도 소환은 아직 활성화되지 않았습니다.':j.fight?'전투를 마치면 소환할 수 있어요':type?'공용 뽑기권 · 골드 사용':'동료 '+j.met.length+' / '+allies.length+'　 SR+권 '+(l.rare||0)+'　 동료권 '+(l.friend||0))+'</div><div class="summons74">'+(type===2?'<button disabled>1회 소환<small>준비 중</small></button><button disabled>10회 소환<small>준비 중</small></button>':draw(1)+draw(10))+'</div><div class="links74">'+(type===2?'<button onclick="byId(\'hall25\').close();launch59(\'gear\')">보유 전용 무기</button>':'<button onclick="panel74(1)">무료 미리보기</button><button onclick="panel74(2)">확률과 비용</button>')+'<button onclick="byId(\'hall25\').close();openPage(4)">무기고</button></div></div><div class="sheet74" hidden></div></div>'
}
panel74=function(n){
 previousPanel254(n)
 if(n===2&&gear74===1&&typeof gearEnabled256==='function'&&gearEnabled256(s)){const box=byId('hall25').querySelector('.sheet74>div'),ps=box.querySelectorAll('p');ps[0].innerHTML=gearOddsHTML256();ps[1].textContent='공용 뽑기권 → 100 G 순으로 사용. SSR 이상 30회 및 UR 100회 이내 보장. 10연속은 회별 천장 재계산.';return}
 if(n!==2||gear74!==0||!gearScope254())return
 const box=byId('hall25').querySelector('.sheet74>div'),odds=nextOdds254(),base=tiers26.map((_,k)=>allies.filter((a,i)=>tier26(i)===k).length)
 const ps=box.querySelectorAll('p')
 ps[0].innerHTML='전체 '+allies.length+'명 대상 기본 분포<br>'+tiers26.map((t,k)=>t+' '+rate260(percent254(base[k],allies.length))+' ('+base[k]+'명)').join(' · ')
 ps[1].innerHTML='<b>현재 다음 1회 기준 · 대상 '+odds.pool.length+'명</b><br>'+tiers26.map((t,k)=>t+' '+rate260(percent254(odds.counts[k],odds.pool.length))).join(' · ')+'<br><small>각 후보 동일 확률. 10연속에서는 매 회 다시 계산됩니다.</small>'
}
const oldSummary254=summonSummary129
summonSummary129=function(list,best,gear,demo,many,time){
 const html=oldSummary254(list,best,gear,demo,many,time)
 if(!gearScope254()||gear||!Number.isInteger(best.i))return html
 return many?html.replace('<div class="summonLedger129">','<div class="lead254">'+heroArt254(best.i)+'<div><small>이번 소환의 최고 등급</small><b>'+esc(best.title)+'</b></div></div><div class="summonLedger129">'):html.replace('<div class="summonDisplay129" aria-hidden="true">'+summonPortrait129(best.art)+'</div>','<div class="summonDisplay129" aria-hidden="true">'+heroArt254(best.i)+'</div>')
}
// Retain the original player armory HTML and every existing handler.
const oldBag254=bag
bag=function(){let html=oldBag254();if(!gearScope254())return html;return html.replace('flameArmory241 frame240','flameArmory241 frame240 inventory254').replace('flameSceneBanner241 armoryBanner241','flameSceneBanner241 armoryBanner241 bannerGear254')}
// Future art: only a new catalogue item's explicitly set artKey activates artwork.
const gearArtKeys254=Object.freeze(['spirit-sword','faith-shield','wisdom-necklace','gold-chain','service-gloves','strength-gloves','righteous-breastplate','faith-love-breastplate','truth-belt','leather-belt','peace-shoes','exodus-shoes'])
function itemIcon254(a){
 if(a.key&&typeof gearDefinition256==='function'){const d=gearDefinition256(a.key);if(d)return gearArt256(d)}
 if(a.artKey254&&gearArtKeys254.includes(a.artKey254))return '<img class="gearPic254" src="/gear254-'+a.artKey254+'.webp" alt="">'
 return a.id>=0&&s.bag[a.id]?relic(s.bag[a.id].n,a.lv):emblem75([14,3,2,14,8,10][a.slot])
}
function gearSignature254(i){byId('gearDialog254').close();viewSignature(i);const b=byId('compTab42-2');if(b)selectComp42(b,2)}
function gearPick254(slot,id=null){equipSlot254=slot;equipItem254=id;paintCompGear254()}
function gearEquip254(id){
 if(equip59(equipHero254,id)){equipItem254=id;paintCompGear254()}
}
function openCompanionGear254(){
 if(!gearScope254())return false
 if(lockedTab)return false
 if(!byId('gearDialog254')){const d=document.createElement('dialog');d.id='gearDialog254';d.setAttribute('aria-labelledby','gearTitle254');document.body.append(d)}
 const d=byId('gearDialog254'),ids=journey().met
 if(!ids.includes(equipHero254))equipHero254=ids[0]??null
 paintCompGear254();if(!d.open)d.showModal();return true
}
function paintCompGear254(){
 const d=byId('gearDialog254'),i=equipHero254,ids=journey().met
 const head='<header><button aria-label="닫기" onclick="byId(\'gearDialog254\').close()">‹</button><div><small>THE CALLING · ARMORY</small><h2 id="gearTitle254">동료 장비</h2></div><button onclick="byId(\'gearDialog254\').close();openPage(4)">무기고</button></header>'
 if(i==null||!ids.includes(i)){d.innerHTML=head+'<p>영입한 동료가 필요합니다.</p><button onclick="this.closest(\'dialog\').close();summon25()">동료 소환</button>';return}
 const newGear=typeof gearEnabled256==='function'&&gearEnabled256(s),kit=(newGear?s.gear256.owners.companions[i]:s.load59?.[i])||{},items=inventory59(),choices=items.filter(a=>a.slot===equipSlot254),active=choices.find(a=>a.id===equipItem254),current=items.find(a=>a.id===kit[equipSlot254]&&a.slot===equipSlot254),b=bonus59(i),busy=!!journey().fight||lockedTab
 const owner=a=>{const o=owner59(a.id);return o==null?'미장착':o==='player'?'내 캐릭터 장착 중':allies[o][0]+' 장착 중'}
 const row=a=>'<button class="candidate254" aria-pressed="'+(active?.id===a.id)+'" onclick="gearPick254('+a.slot+','+a.id+')" style="--tone:'+(newGear?GEAR_TONE256[a.rank]:colors[a.rank])+'">'+itemIcon254(a)+'<div><b>'+esc(a.name)+'</b><small>'+(newGear?GEAR_TIERS256[a.rank]:ranks[a.rank])+' · +'+a.lv+' · '+owner(a)+'</small></div></button>'
 d.innerHTML=head+'<nav class="heroStrip254" aria-label="동료 선택">'+ids.map(n=>'<button aria-pressed="'+(n===i)+'" onclick="equipHero254='+n+';equipItem254=null;paintCompGear254()">'+esc(allies[n][0])+'</button>').join('')+'</nav><div class="gearBoard254"><section class="heroEquip254">'+heroArt254(i)+'<div><small>'+tiers26[tier26(i)]+' · Lv. '+level25(i)+'</small><h2>'+esc(allies[i][0])+'</h2><p>장비 보너스: 공격 '+tone260('positive','+'+b[0])+' · 방어 '+tone260('shield','+'+b[1])+' · '+(newGear?'스킬':'HP')+' '+tone260('positive','+'+b[2])+'</p></div></section><section class="slots254"><h3>일반 장비 6부위</h3><div class="slotGrid254">'+slots59.map((n,k)=>{const a=items.find(v=>v.id===kit[k]&&v.slot===k);return '<button aria-pressed="'+(equipSlot254===k)+'" onclick="gearPick254('+k+','+(a?a.id:'null')+')"><small>'+n+'</small>'+(a?itemIcon254(a):emblem75(14))+'<b>'+(a?esc(a.name)+' +'+a.lv:'비어 있음')+'</b></button>'}).join('')+'</div><button class="signature254" onclick="gearSignature254('+i+')"><span>전용 무기 · 자동 장착</span><b>'+esc(signatures[i][0])+' +'+signatureRank(i)+'</b><small>초월 '+exalt27(i)+'/3　상세·강화 ›</small></button></section><section class="gearCandidates254"><h3>'+slots59[equipSlot254]+' 선택</h3><p>현재: '+(current?esc(current.name):'비어 있음')+'</p><div class="candidateList254">'+(choices.map(row).join('')||'<p>보유 장비가 없습니다.</p>')+'</div>'+(active?'<div class="action254"><strong>'+esc(active.name)+' · '+owner(active)+(newGear?' · '+gearStatDisplay260(gearItem256(s,active.id)):'')+'</strong>'+(newGear?'<small>'+gearDefinition256(active.key).verse+' · '+gearDefinition256(active.key).kind+'</small>':'')+'<button '+(busy?'disabled':'')+' onclick="gearEquip254('+active.id+')">'+(+owner59(active.id)===i?'장착 해제':owner59(active.id)!=null?'이 동료에게 이전':'장착')+'</button></div>':'')+'</section></div>'
}
