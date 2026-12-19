// Level L costs 500 + 100*(L-1). Keep earned levels and partial XP on migration.
const threshold=l=>50*(l-1)*(l+8)
const levelAt=x=>1+Math.floor((Math.sqrt(81+x*.08)-9)/2)
const need=()=>400+100*levelAt(s.xp)
const progressXP=()=>s.xp-threshold(levelAt(s.xp))
function migrateXP(){
 if(s.xpCurve)return
 s.xp=threshold(1+Math.floor(s.xp/500))+s.xp%500
 s.xpCurve=1
}
const phase=l=>Math.floor(l/5)
const stages=['기본','각성','광휘','천상의 날개']
function wingArt(l,c){
 const half='<path fill="'+c+'" stroke="#332749" d="M15 28L4 17v7l-3-2 3 8H2l6 6 7 1Z"/><path fill="#fff4c9" d="M5 20l9 9-8-5zm0 7 9 6-7-2z"/>'+(l===15?'<path fill="#ffe093" d="M12 25L4 12v-5l9 13zm-5 9-6-2 9 8z"/>':'')
 return half+'<g transform="translate(48) scale(-1 1)">'+half+'</g>'
}
function trimArt(l,c){
 return '<path fill="'+c+'" d="M11 26h5v2h-5zm20 0h5v2h-5zM'+(23-l%5)+' 33h'+(2+2*(l%5))+'v1h-'+(2+2*(l%5))+'z"/>'+(l>=5?'<path fill="#ffdd83" d="M9 23l8 5H9zm29 0-8 5h8zM21 29l3-3 3 3-3 3z"/>':'')
}
function relic(name,l=0){
 const [r,w]=name.split(' · '),k=ranks.indexOf(r),i=weapons.indexOf(w),p=phase(l)
 const hue=colors[k],gold=['#c29762','#ffe09a','#fff3c9','#fffbd7'][p],gem=['#ff7459','#94f6ff','#ed91fe','#72cfff','#7abaff','#ff8734','#ba8aff'][i]
 const etched=etch18(i,k,p,hue)
 const path=(d,c=etched.metal,outline=false)=>'<path fill="'+(c===hue?etched.metal:c)+'" '+(outline?'stroke="#141429" stroke-width=".8" stroke-linejoin="round" ':'')+'d="'+d+'"/>'
 const mirror=a=>a+'<g transform="translate(32 0) scale(-1 1)">'+a+'</g>'
 const jewel=(x,y,b)=>'<g transform="translate('+x+' '+y+') scale('+b+')">'+path('M0 -3L3 0 0 3 -3 0Z',gold,true)+path('M0 -2L2 0 0 2 -2 0Z',gem)+path('M0 -2V0H-2Z','#fff')+'</g>'
 const dark='#24213f',light='#fffae9'
 let a=''
 if(i===0)a=path('M16 2L20 9V21L16 25 12 21V9Z',hue,true)+path('M16 3V23L13 20V9Z',light)+path('M16 6L18 11V20L16 23Z','#32275677')+path('M14 23h4v11h-4z',dark,true)+path('M15 26h2v2h-2zm0 4h2v2h-2z')+mirror(path('M16 22H12L6 18 7 23 16 26Z',gold,true))+jewel(16,23,1.1)+jewel(16,34,.7)
 else if(i===1)a=path('M6 3L22 11 25 19 22 27 6 35 14 27 19 24 21 19 19 14 14 11Z',hue,true)+path('M6 3H7V35H6ZM7 5L20 12 14 10ZM7 33L20 26 14 28Z',light)+path('M2 18H25V15L31 19 25 23V20H2Z',gold,true)+path('M2 16L9 19 2 22Z')+jewel(23,19,1)
 else if(i===2)a=path('M14 13H18V32L16 36 14 32Z',hue,true)+path('M15 16H16V33H15Z',light)+mirror(path('M16 18L8 13 6 4 11 10 16 13Z',gold,true))+jewel(16,8,2)+path('M13 20h6v2h-6zm0 8h6v2h-6z',gold)
 else if(i===3)a=path('M3 9L16 3 29 9 27 24 16 35 5 24Z',gold,true)+path('M5 10L16 6 27 10 25 23 16 32 7 23Z',hue,true)+path('M16 7L26 11 24 22 16 30Z','#26184488')+path('M14 9H18V27L16 30 14 27ZM8 14H24V18H8Z',light)+jewel(16,16,1.2)
 else a=mirror(path('M16 13L10 6 3 10 1 17 7 19 9 27 6 31 16 34Z',hue,true)+path('M16 20L8 14 10 25 16 28Z','#20183588')+path(['M10 6L2 12 8 12 16 19 16 16Z','M16 18L2 3 4 12Z','M16 17L5 2 5 10 1 8 4 14Z'][i-4],i===5?gold:light)+path('M7 26L16 28V31L7 28Z',gold))+jewel(16,19,1.4)+jewel(16,29,.72)
 const fins=mirror(path('M11 21L2 13 4 20 2 19 7 24 12 24Z',gold,true)+path('M4 16L10 22 5 20Z',hue))
 const wings=mirror(path('M11 18L1 3 2 12 0 10 3 17 10 21Z',hue,true)+path('M2 6L9 17 3 12Z',light))
 const crown=mirror(path('M14 10L9 1 9 7 5 5 9 12Z',gold,true))
 return '<svg class="relic" data-tier="'+k+'" data-forge="'+p+'" viewBox="0 0 32 38" aria-hidden="true" shape-rendering="geometricPrecision">'+etched.defs+(p>=2?wings:'')+(p>=3?crown:'')+a+(p>=1?fins:'')+etched.overlay+
 Array.from({length:l%5},(_,j)=>mirror(jewel(3,29-5*j,.6))).join('')+
 (k>=4?mirror(path('M4 2L5 5 7 6 5 7 4 10 3 7 1 6 3 5Z',hue)):'')+'</svg>'
}
let selectedGear,gearFilter=0,gearOrder=0,book=false,bookRank=0,previewStep=0
const wearing=a=>a===s.bag[s.equip]||a===s.bag[s.armor]
const gearName=a=>a.summit27?"정복자의 새벽검":a.n.split(' · ')[1]
function repaintGear(){
 const y=scrollY
 go(4);scrollTo(0,y)
}
function switchBook(v){
 book=v;selectedGear=null;gearFilter=0;previewStep=0;repaintGear()
}
function pickGear(i){
 selectedGear=s.bag[i];selectedGear.fresh=false;save();previewStep=selectedGear.l;repaintGear()
}
function pickPage(i){
 const n=ranks[bookRank]+' · '+weapons[i]
 selectedGear={n,k:bookRank,l:0};previewStep=0;repaintGear()
}
function temper(){
 const a=selectedGear
 if(book||!s.bag.includes(a)||a.l>=15)return
 if(!s.free&&s.g<20)return msg('강화에 20 G가 필요해.')
 if(!s.free)s.g-=20
 a.l++;save();repaintGear()
 const el=document.querySelector('.anvil')
 el.classList.add('strike')
 cue34(el,colors[a.k],a.l%5?[196,392]:[196,294,392,587,784],a.l%5===0)
 el.insertAdjacentHTML('beforeend','<b role="status">+'+(a.l-1)+' → +'+a.l+'　'+(a.l%5?'강화 성공':stages[phase(a.l)]+' 해금')+'</b>'+Array.from({length:22},(_,j)=>'<i style="--angle:'+j*360/22+'deg;--dist:'+(68+j%4*15)+'px"></i>').join(''))
 setTimeout(()=>el.querySelectorAll('b,i').forEach(e=>e.remove()),1500)
}
function bag(){
 const found=new Map()
 for(const a of s.bag)if(!found.has(a.n)||found.get(a.n).l<a.l)found.set(a.n,a)
 const items=book?weapons.map(w=>({n:ranks[bookRank]+' · '+w,k:bookRank,l:0})):s.bag.filter(a=>[true,suitNo(a)<0,suitNo(a)>=0,wearing(a)][gearFilter])
 if(!book&&gearOrder)items.sort((a,b)=>gearOrder===1?b.k-a.k:b.l-a.l)
 if(book){selectedGear=items.find(a=>a.n===selectedGear?.n)||items[0]}
 else if(!items.includes(selectedGear))selectedGear=items.find(wearing)||items[0]
 const a=selectedGear,l=book?previewStep:a?.l
 return `<section class="arsenal">
 <div class="bar"><div><small>THE CALLING　/　ARMORY</small><h2>${book?'장비 도감':'내 무기고'} <span>${book?found.size+' / 49종':s.bag.length+'개'}</span></h2></div>
 <div><button class="${book?'':'on'}" onclick="switchBook(false)">무기고</button> <button class="${book?'on':''}" onclick="switchBook(true)">장비 도감</button></div></div>
 <p>최고 등급 무기 + 갑옷　·　${set27()?'✦ 발동':'미완성'}　평타 +2 · 스킬 피해 +5 · DEF +2</p><div class="rack">
 ${a?`<div class="focusGear" style="--tone:${colors[a.k]}">
 <small>${ranks[a.k]}　·　${book?(found.has(a.n)?'수집 완료 · 최고 +'+found.get(a.n).l:'미수집'):(wearing(a)?'장착 중':'보관 중')}</small>
 <div class="anvil ${a.summit27?'summit27':''}">${relic(a.n,l)}</div>
 <h2>${gearName(a)} <em>+${l}</em></h2>
 ${book?`<div>외형 미리보기 · ${stages[phase(l)]}</div><div class="steps">${[0,5,10,15].map(v=>`<button class="${l===v?'on':''}" onclick="previewStep=${v};repaintGear()">+${v}</button>`).join('')}</div>`:
 `${compareGear(a)}<div class="ticks">${Array.from({length:15},(_,j)=>'<i class="'+(j<l?'lit':'')+'"></i>').join('')}</div>
 <div>${stages[phase(l)]}　·　${l===15?'최대 강화':('+'+(phase(l)+1)*5+'에서 '+stages[phase(l)+1])}</div>
 <div class="steps"><button class="${wearing(a)?'release78':'equipAction'}" onclick="equipAt(${s.bag.indexOf(a)})">${wearing(a)?'해제':'장착'}</button>
 <button class="gold" onclick="temper()" ${l===15||(!s.free&&s.g<20)?'disabled':''}>${l===15?'강화 완료':!s.free&&s.g<20?'골드 부족 · 20 G 필요':'강화 · '+(s.free?'무료':'20 G')}</button></div>`}
 </div>`:'<p>선택한 분류에 장비가 없어.</p>'}
 <div class="storeGear"><div class="filters">${(book?ranks:['전체','손 장비','갑옷','장착 중']).map((n,i)=>`<button aria-pressed="${i===(book?bookRank:gearFilter)}" onclick="${book?'bookRank':'gearFilter'}=${i};repaintGear()">${n}</button>`).join('')}
 ${book?'':`<select aria-label="장비 정렬" onchange="gearOrder=this.selectedIndex;repaintGear()">${selectList(['최신순','등급순','강화순'],gearOrder)}</select>`}</div>
 <div class="gearGrid">${items.map((v,j)=>`<button style="--tone:${colors[v.k]}" aria-pressed="${a===v}" onclick="${book?'pickPage('+j+')':'pickGear('+s.bag.indexOf(v)+')'}">
 <span>${!book&&v.fresh?'<b class="newTag">NEW</b> ':''}${ranks[v.k]} ${book?'':('+'+v.l)}</span>${relic(v.n,book?found.get(v.n)?.l||0:v.l)}<b>${gearName(v)}</b>
 <em>${book?(found.has(v.n)?'✓ 수집':'미수집'):wearing(v)?'◆ 장착 중':''}</em></button>`).join('')}</div>
 </div></div>
 <div class="bar bottomGear"><button onclick="go(7)">내 캐릭터 꾸미기</button><button class="claimAction" onclick="summon25()">뽑기</button></div>
 <details><summary>등급별 기본 확률</summary>일반 45% · 고급 30% · 희귀 15% · 영웅 7% · 전설 2.5% · 신화 0.45% · 초월 0.05%<br>전설 이상 50회, 신화 이상 200회 이내 보장</details></section>`
}
