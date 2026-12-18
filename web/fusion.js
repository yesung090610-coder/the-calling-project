// The old per-companion shard ledger already counts duplicate draws one for one.
const copies29=i=>ledger25().bits?.[i]||0
function settle29(i){
 const l=ledger25(),left=copies29(i)
 if(stars26(i)!==6||!left)return 0
 l.bits[i]=0
 l.wild=(l.wild||0)+left
 return left
}
function duplicate29(i){
 const l=ledger25()
 l.words+=15
 l.bits??={}
 l.bits[i]=copies29(i)+1
 settle29(i)
}
function badge29(i){
 if(stars26(i)===6)return '<strong class="badge29">★ 6성 완성</strong>'
 return copies29(i)?'<strong class="badge29">합성 가능 ×'+copies29(i)+'</strong>':''
}
function starLine29(n){
 return '<span class="stars29" aria-label="'+n+'성">'+Array.from({length:6},(_,k)=>'<i class="'+(k<n?'lit29':'')+'">'+(k<n?'★':'☆')+'</i>').join('')+'</span>'
}
function starPanel26(i){
 const l=ledger25(),n=stars26(i),own=copies29(i),wild=l.wild||0,name=allies[i][0],busy=!!journey().fight
 const action=n===6?'':own?`<button class="gold" ${busy?'disabled':''} onclick="merge29(${i},${n},false)">${busy?'전투 종료 후 합성':name+' 카드 1장 합성　→　'+(n+1)+'성'}</button>`:
 `<small>같은 동료를 한 번 더 뽑으면 ${n+1}성으로 합성할 수 있어.</small><button ${busy||wild<n?'disabled':''} onclick="merge29(${i},${n},true)">공용 조각 ${n}개로 돌파　→　${n+1}성</button>`
 return `<div class="star26 forge29" style="--glow:${tints26[tier26(i)]}"><b>${tiers26[tier26(i)]}　${name}　·　${roleOf(i)}　·　속도 ${speed26(i)}</b>
 ${starLine29(n)}
 ${n===6?'<b>최고 6성 · 이후 중복은 공용 조각으로 전환</b>':`<div class="pair29">${cardArt24(i)}<span>＋</span>${own?cardArt24(i):'<i>?</i>'}<span>→</span><b>${n+1}★</b></div>`}
 <small>중복 카드 ${own}장　·　공용 조각 ${wild}개</small>${action}
 <small>별마다 평타 +1　·　${n>=3?'✓ ':''}3성 피해 차단 +2　·　${n===6?'✓ ':''}6성 황금 후광과 각성 추가 효과 2배</small></div>`
}
function merge29(i,expected,useWild){
 const j=journey(),l=ledger25(),n=stars26(i),own=copies29(i)
 if(lockedTab||j.fight||!j.met.includes(i)||n>=6||n!==expected)return
 if(useWild){
  if(own||(l.wild||0)<n)return
  l.wild-=n
 }else{
  if(!own)return
  l.bits[i]--
 }
 l.stars??={};l.stars[i]=n+1
 const extra=settle29(i)
 go(tab)
 showMerge29(i,n,useWild,extra,false)
}
function showMerge29(i,n=5,wild=false,extra=0,demo=true){
 const box=byId('moment'),name=allies[i][0],top=n===5
 const card=cardArt24(i,n)
 const gain='평타 +1'+(n===2?'　·　피해 차단 +2':top?'　·　각성 추가 효과 2배':'')
 box.className='merge29'+(top?' final29':'')
 box.style.setProperty('--a',top?'#ffda79':allies[i][7])
 box.innerHTML=`<small>${demo?'합성 미리보기 · 소모 및 지급 없음':wild?'공용 조각 돌파':'동료 합성'}</small>
 <div class="ritual29"><div class="wheel29">${seal28()}</div><div class="left29">${card}</div><div class="right29">${wild?'✦':card}</div>
 <div class="joined29">${cardArt24(i,n+1)}${glitter(30)}</div></div>
 <div class="result29"><h2 id="momentTitle">${name}　${n}성 → ${n+1}성</h2>${starLine29(n+1)}<p>${gain}</p>
 ${extra?'<p>남은 카드 '+extra+'장 → 공용 조각 '+extra+'개</p>':''}</div>
 <button class="gold" onclick="inspect24(${i})">${demo?'모세 상세 보기':'동료 상세 보기'}</button>
 <button onclick="this.closest('dialog').close()">닫기</button>`
 box.scrollTop=0
 if(!box.open)box.showModal()
 if(s.fx){
  const target=box.querySelector('.joined29')
  ;[196,294,392,587,784,988].forEach((hz,k)=>setTimeout(()=>{
   if(s.fx&&box.open&&target?.isConnected)noteHz(hz,.46,.04)
  },[0,225,465,800,920,1050][k]))
 }
}
function fusionRoute29(list){
 const ready=list.find(r=>r.i!=null&&r.dup&&copies29(r.i)&&stars26(r.i)<6)
 return ready?`<button class="fuseLink29" onclick="viewSignature(${ready.i})">${allies[ready.i][0]} 합성 보기</button>`:''
}
