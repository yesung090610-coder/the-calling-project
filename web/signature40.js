// One authored silhouette, palette, gesture and emblem per companion.
// Short paths are drawn in a 48×48 coordinate space; all artwork is original vector art.
const signatures40=[
 ['지혜의 왕관','judge','#ffd479','#fff1bc','M8 17l8 6 8-12 8 12 8-6-4 16H12ZM15 37h18M24 5v5',196,3],
 ['황금 들판의 품','gather','#eac86c','#b8ed92','M24 43V11M24 17Q9 6 13 17l11 7m0-4Q37 6 35 18l-11 8m0 6Q9 20 12 31l12 7m0-5q14-13 13-5l-13 9',247,4],
 ['새벽의 응답','ward','#8ad7ff','#fff0df','M24 9q11-1 16 8L24 37 8 17q5-9 16-8Zm0 3v19m-9-11h18',262,4],
 ['깊은 곳으로','cast','#55e6df','#caffff','M5 14q19-18 38 0L24 40Zm6-4 20 22M21 5l15 19M35 9 17 32M25 6 12 23',175,5],
 ['여리고의 함성','quake','#ff995d','#ffe1a0','M5 38V13h7v8h7v-8h7v8h7v-8h9v25M9 31h28M24 20l-5 8 8 1-6 9',110,6],
 ['믿음의 일격','sling','#ffc267','#fff0b9','M8 31q9 12 20-8L37 8m-12 18 18-3M8 31l3 9 9-2v-7Z',147,6],
 ['풍년을 나누는 손','gather','#d6a4ff','#ffe999','M6 19 24 7l18 12v20H6Zm9 20V24h18v15m-9-11v9m-6-7h12',220,3],
 ['긍휼의 문','ward','#ffa88f','#ffe9b9','M10 40V22q0-15 14-15t14 15v18M15 40V22q0-9 9-9t9 9v18M7 40h34m-21-9h8',196,4],
 ['사랑으로 잇는 옷','weave','#f8a6d8','#ffe6ae','M8 14l9-5 7 5 7-5 9 5-4 8-5-2 2 18H15l2-18-5 2Zm14 5v15m4-15v15',294,5],
 ['무화과 그늘의 약속','judge','#a5f89f','#eaffbd','M24 42C4 31 10 16 22 6c16 8 21 29 2 36ZM24 39V10m0 22-9-9m10 4 8-8',247,4],
 ['동산의 푸른 숨결','gather','#90e99d','#fbe4a1','M24 41V21m0 10Q5 31 7 14q15 0 17 17Zm0-6q1-15 17-16 1 16-17 16ZM10 41h28',220,3],
 ['언약의 무지개','ward','#70dbff','#fbdba2','M5 24a19 19 0 0 1 38 0m-32 0a13 13 0 0 1 26 0M7 28h34l-6 8H12Zm7 1v-7h12v7M7 40q5-5 10 0t10 0t10 0',175,5],
 ['별의 언약','rain','#ffe878','#c2dbff','M24 5l4 14 14 5-14 4-4 14-5-14-14-4 14-5Zm11 2v9m-4-4h8M12 31v10m-5-5h10',196,6],
 ['홍해의 기적','tide','#5ce6ff','#b6fff7','M4 38q3-21 17-25-9 11-8 26m31-1Q41 17 27 13q9 11 8 26M3 44h13m16 0h13M24 10v29',131,6],
 ['기도의 새벽','ward','#c4a0ff','#ffe5a8','M7 34l8-19 9 10 9-10 8 19-8 7-9-4-9 4Zm11-22 6-7 6 7M20 30h1m6 0h1',196,4],
 ['끝까지 달리는 빛','dash','#ffbc78','#fff7d3','M9 38l13-13-6-3L31 8l-5 12 10 3-17 16m10-7h10M21 42h17',165,5],
 ['왕 앞에 선 용기','judge','#ff98c6','#fff0ab','M9 18l7 3 8-11 8 11 7-3-3 14H12ZM16 36h16M24 20l4 5-4 5-4-5Z',233,4],
 ['부르심의 울림','ring','#9abaff','#e4eaff','M14 19a10 10 0 0 1 20 0m-24 2a14 14 0 0 1 28 0M11 36l6-9h14l6 9ZM24 12v7',262,5],
 ['갈멜산의 불','rain','#ff8152','#ffe4a2','M26 5c-1 10 6 13 4 19 4-2 5-5 5-8 11 15 2 25-10 25S8 33 11 24c2 4 4 4 6 5-3-10 5-16 9-24Z',131,7],
 ['넘치는 바구니','gather','#ffd993','#b0f5cb','M7 24h34l-6 13H13Zm7 0q3-22 10-13 7-9 10 13M12 29h24m-21 4h19',294,5],
 ['붉은 줄의 피난처','weave','#ff7188','#ffddbb','M11 6h26v19H11Zm6 0v19m14-19v19M22 25q14 5 1 9t2 9',165,4],
 ['약속의 산지','dash','#ffc56c','#dff09b','M4 38 19 12l7 12 4-7 14 21Zm10-16 5 5 5-6m11 1V8h7l-3 4 3 3h-7',147,5],
 ['종려 아래의 노래','ring','#efa2ff','#a9f3bb','M24 41V16m0 3Q14 6 7 12m17 7q6-15 17-7M24 25Q9 14 5 24m19 1q15-11 19-1M16 40h16',247,4],
 ['삼백 횃불의 진격','rain','#ffad50','#fce9a4','M14 24h10l-3 17h-5Zm4-3Q7 18 20 6q-1 8 5 7 5 7-7 8Zm12-1 11-6v17l-11-7h-4v-4Z',147,6],
 ['깊은 바다의 기도','tide','#6cd7fa','#d0faf0','M5 25q12-16 30-4l8-6v17l-8-6Q18 40 5 25Zm10 0h1M9 39q5-4 10 0t10 0t10 0',175,4],
 ['한나의 기도','ward','#ffb1d5','#fff1ce','M24 12Q11 3 8 17q-1 7 16 20 17-13 16-20-3-14-16-5Zm0 8v14m-6-8h12',294,4],
 ['마지막 힘','quake','#ffe887','#ffad5a','M8 39h32M13 10h22M16 10v11l5 5-4 13m15-29v13l-6 5 4 11m-8-16 3-6 4 7-4 5',110,7],
 ['바다 건넌 자의 노래','ring','#71ffe7','#ffe9a1','M24 8a16 16 0 1 1 0 32 16 16 0 0 1 0-32Zm0 5a11 11 0 1 0 0 22 11 11 0 0 0 0-22ZM7 24h5m24 0h5M24 7v5m0 24v5',262,5],
 ['두 손이 지키는 빛','ward','#ffc879','#a8ffd9','M24 40V10m-11 23V18m-5 5h10m17 10V18m-5 5h10M24 14q-10-5-6-11 6 1 6 10 2-8 7-9 4 7-7 10Z',196,4],
 ['언약의 화살','aim','#99d8ff','#ffeecb','M15 7q29 17 0 34Zm-6 17h31m-7-5 7 5-7 5M15 11l-6 13 6 13',196,5],
 ['함께 올린 기도','weave','#8effda','#fff3bc','M7 14q8-3 17 1 9-4 17-1v21q-8-3-17 1-9-4-17-1Zm17 2v20M13 22l6 2m11 0 6-2m-23 6 6 2m11 0 6-2',247,4],
 ['한밤의 찬송','ring','#c5a8ff','#e9fff6','M16 14l4-4 6 6-4 4m-1 8 6 6 5-5m-15-6 3 2m5-5 2 4m-16 9v8m-4-4h8m20-25v8m-4-4h8M13 11a8 8 0 0 0 7 10',165,6]
]
const spellTime40={judge:[330,410],gather:[410,465],ward:[460,390],cast:[320,525],quake:[395,455],sling:[330,380],weave:[340,590],rain:[470,420],tide:[510,480],dash:[280,350],ring:[360,445],aim:[455,335]}
const name40=(i,awake)=>awake?signatures40[i][0]:allies[i][1]
function glyph40(i){
 const item=signatures40[i]
 return `<svg viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="${item[4]}"/></svg>`
}
function aura40(i,front=false){
 const [title,kind,c,light,path]=signatures40[i]
 const folds={judge:'M18 32 7 38 12 46 4 61 20 59 25 47M47 31l10 7-4 9 5 13-14-1-7-11',gather:'M18 32Q6 34 6 60l14-6 8-13m18-10q13 7 13 23l-13-2-9-12',ward:'M18 31 9 34 3 55l15 5 8-16m20-13 10 5 4 19-16 6-8-16',cast:'M19 33 7 38l-3 16 15 3 8-16m18-7 11 5 3 14-13 7-9-19',quake:'M19 32 8 35 2 47l10-2-7 17 16-8 5-11m20-12 10 6 3 14-12-3 5 12-9-5-7-11',sling:'M18 33Q7 38 3 56l13-3 4 9 9-19m18-10q10 6 12 19l-12 8-9-14',weave:'M18 32 8 37l-4 24 16-7 7-11m18-11 12 7 2 21-14-5-8-12',rain:'M18 32 5 37l7 10-9 14 18-6 8-13m17-10 12 6-4 10 5 12-14-5-8-12',tide:'M18 33Q8 35 3 44q12 8 5 17l14-5 7-13m17-10q13 5 13 16l-8 3 5 9-12-6-8-13',dash:'M18 36 6 41l5 5L2 56l18 1 9-14m17-8 13 6-4 5 4 10-15 3-7-16',ring:'M18 34Q7 37 4 49l8 11 10-7 6-10m18-9q11 4 12 16l-8 10-7-7-8-10',aim:'M18 33 7 37l3 6-6 12 16 4 8-16m17-10 13 5-1 13-12 8-9-14'}[kind]
 if(front){
  return `<g class="regal40" aria-hidden="true"><path d="M18 32l-5 5 7 6 6-7-8-4m28 0 7 5-8 6-7-7Z" fill="${c}" stroke="${light}" stroke-width="1"/><path d="M23 49l-4 9 10 2 3-6 4 6 10-2-4-9-10 4Z" fill="#221d40" stroke="${light}" stroke-width="1.1"/><g transform="translate(${i%2?48:5} ${i%3?8:3}) scale(.22)" fill="none" stroke="${light}" stroke-width="3" stroke-linejoin="round"><path d="${path}"/></g></g>`
 }
 return `<g class="mantle40" aria-hidden="true"><path d="${folds}" fill="${c}" fill-opacity=".46" stroke="${light}" stroke-width="1.25"/><g transform="translate(16 -1) scale(.68)" fill="none" stroke="${c}" stroke-width="1.1" opacity=".76"><path d="${path}"/></g></g>`
}
function castCard40(i,awake,pace){
 const [title,kind,c,light]=signatures40[i]
 return `<aside class="castCard40 ${awake?'ascend40':''} ${kind}40" aria-hidden="true" style="--spell:${c};--rim40:${light};--pace40:${1/pace}"><div class="crest40">${glyph40(i)}</div><div class="duoImage40">${awake?figure(i,false,true):cardArt24(i)}</div><div class="castName40"><small>${allies[i][0]} · ${awake?'각성':'시전'}</small><b>${name40(i,awake)}</b></div></aside>`
}
function pose40(actor,i,awake,pace){
 const graphic=actor.querySelector('svg')||actor,kind=signatures40[i][1]
 const charge={judge:'translateY(-8%) scale(1.04)',gather:'translateY(4%) rotate(-9deg)',ward:'translateY(-6%) scale(1.08)',cast:'translateX(-12%) rotate(-18deg)',quake:'translateY(7%) scale(1.05,.84)',sling:'translateX(-10%) rotate(-22deg)',weave:'translateY(-2%) rotate(-12deg)',rain:'translateY(-15%) scale(1.06)',tide:'translateY(4%) rotate(-12deg)',dash:'translateX(-14%) scale(.92)',ring:'translateY(-8%) rotate(9deg)',aim:'translateX(-9%) rotate(-9deg)'}[kind]
 const release={judge:'translateY(-3%) scale(1.1)',gather:'translateY(-5%) scale(1.09)',ward:'translateY(-8%) scale(1.15)',cast:'translateX(11%) rotate(11deg)',quake:'translateY(4%) scale(1.16,.94)',sling:'translateX(17%) rotate(16deg)',weave:'translateY(-6%) rotate(10deg)',rain:'translateY(5%) scale(1.12)',tide:'translateX(8%) rotate(7deg)',dash:'translateX(34%) scale(1.12)',ring:'translateY(-13%) rotate(-7deg)',aim:'translateX(3%) rotate(3deg)'}[kind]
 const [lead,travel]=spellTime40[kind]
 const duration=(lead+travel+(awake?425:210))/pace
 const releaseAt=lead/(duration*pace)
 graphic.animate?.([{transform:'none'},{transform:charge,offset:releaseAt*.73},{transform:release,offset:releaseAt},{transform:'none'}],{duration,easing:'cubic-bezier(.23,.7,.2,1)'})
 const hand=graphic.querySelector?.('.held')
 if(hand?.animate)hand.animate([{rotate:'0deg'},{rotate:['sling','aim','cast'].includes(kind)?'-44deg':'-20deg',offset:releaseAt*.79},{rotate:['quake','dash'].includes(kind)?'62deg':'23deg',offset:releaseAt},{rotate:'0deg'}],{duration})
}
const point40=(stage,el)=>{
 const a=stage.getBoundingClientRect(),b=el.getBoundingClientRect()
 return [100*((b.left+b.width/2)-a.left)/(a.width||1),100*((b.top+b.height*.45)-a.top)/(a.height||1)]
}
function setpiece40(i,u,v){
 const art={
  1:['harvest',`<path d="M-24 12Q-17-10-8-19m-7 14q-14-2-12-9 9 0 12 9m7-11q-1-10 8-10-1 10-8 10m23 21 8-20m-13 10q-9-3-9-10 8 0 9 10m7-9q2-9 10-10-2 9-10 10"/><path class="bottom40" d="M-29 14Q-2 1 27 14M-23 19Q0 9 22 19"/>`],
  3:['net',`<path d="M-28-14q25-12 56 0L1 22Zm1 0L1 14 26-14M-18-17 7 14m0-34-14 32M-8-19 13 7m3-26-15 37m-23-22q22-9 42 0m-35 8q16-4 30 0"/><path class="bottom40" d="M-26 18q13 6 25 0t25 0"/>`],
  4:['walls',`<path d="M-35 15V-11h7v7h6v-7h7v7h6v-7h7v13l-4 6 4 7ZM2 15l-4-7 5-6v-13h7v7h7v-7h7v7h6v-7h7v26ZM-30 5h19m22 0h20"/><path class="bottom40" d="M-34 19l15-2 9 5 13-5 13 5 17-5"/>`],
  5:['stone',`<path class="bottom40" d="M-29 12Q-13-18 4-10M-19 13Q-9-10 6-9M6-9l12 1m-9 3 15 2m-16 1 11 4"/><path class="meteor40" d="M8-12l6-2 4 4-1 5-7 1-3-4Z"/>`],
  13:['sea',`<path class="shore40" d="M-34 18q2-30 23-36 5-2 9 2-14 3-15 16 7-6 10-2-6 9-4 20Zm68 0q-2-30-23-36-5-2-9 2 14 3 15 16-7-6-10-2 6 9 4 20Z"/><path class="bottom40" d="M-29 13q4-21 15-26m43 26q-4-21-15-26M-13 21q13-4 26 0"/>`],
  18:['flame',`<path d="M-13-27q4 14-2 18 2-9-7-17-2 15-8 24-4 15 7 16 15-5 10-22Zm25 1q-4 15 1 20 2-6 9-12-2 12 4 18 6 17-8 15-10-2-8-13ZM2-32q-3 14 8 24-7 0-7-5-1 8-9 13-5-10 8-32Z"/><path class="bottom40" d="M-18 17q16-7 35 0m-32 5q14-4 30 0"/>`],
  26:['pillars',`<path d="M-34-19h17v5l-3 2-4 14 5 6-6 6h-15l5-8 4-24Zm64 0H13v5l3 2 4 14-5 6 6 6h15l-5-8-4-24ZM-37 14h15m39 0h18"/><path class="bottom40" d="M-34 20l18-1 9 5 8-8 8 8 9-5 17 1"/>`]
 }[i]
 return art?`<g class="setpiece40" data-scene40="${art[0]}"><g transform="translate(${u} ${v})">${art[1]}</g></g>`:''
}
function spellNodes40(stage,actor,aim,i,awake,pace){
 const [,kind,c,light,,beats]=signatures40[i]
 const [x,y]=point40(stage,actor),[u,v]=point40(stage,aim)
 const unit=(awake?1.2:1)*Math.min(1,stage.clientWidth/390||1),dx=u-x,dy=v-y
 const waves=Array.from({length:3},(_,n)=>Math.round((n+1)*5*unit))
 const trail={
  judge:`M${u} -14 V${v+7} M${u-13} ${v-11}H${u+13}m-25 3 7 9m17-9-7 9`,
  gather:`M${u-17} ${v+12}q7-28 17-15 11-14 18 15M${u-18} ${v+12}q18 6 38 0`,
  ward:`M${u} ${v-21}l16 8v12q0 14-16 18-16-4-16-18v-12Z`,
  cast:`M${x} ${y}Q${(x+u)/2} ${Math.min(y,v)-24} ${u} ${v}m-17-11 33 21m-32 0 32-21m-26 1 20 20m-20 0 20-20`,
  quake:`M${u-26} ${v+16}l11-7 7 3 9-8 7 7 8-3 11 7m-23-5 2 7 10 4m-23-13-5 14-11 3`,
  sling:`M${x-5} ${y+3}q-13-14 0-21t15 8Q${(x+u)/2} ${Math.min(y,v)-13} ${u} ${v}`,
  weave:`M${x} ${y}C${x+23} ${y-34} ${u-14} ${v+39} ${u} ${v}m-19 5q18-24 36-2m-31 6q12-16 24 0`,
  rain:`M${u-14} -8l5 ${v+17}m10 ${-(v+17)}v${v+23}m12 ${-(v+17)}l-5 ${v+11}`,
  tide:`M${u-24} ${v+14}q6-33 19-26-10 9-5 26m33 0q-6-33-19-26 10 9 5 26M${x} ${y+11}Q${(x+u)/2} ${v+20} ${u} ${v+7}`,
  dash:`M${x-8} ${y-9}L${u} ${v+2}m-8-16 15 13-13 11M${x} ${y+8}L${u-4} ${v+5}`,
  ring:`M${x-12} ${y+6}q11-12 24 0M${u-18} ${v+8}q18-19 36 0m-40 4q19-19 43 0`,
  aim:`M${x} ${y}L${u} ${v}m-12-10 12 10-12 5m-8-2 20-3`
 }[kind]
 return `<svg class="spell40 ${kind}40" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" fill="none" style="--spell:${c};--rim40:${light};--pace40:${1/pace}">${awake?setpiece40(i,Math.max(27,Math.min(74,u)),Math.max(30,Math.min(75,v))):''}<path pathLength="1" class="trail40" d="${trail}"/><path pathLength="1" class="trace40" d="${trail}"/>${waves.map((r,n)=>`<ellipse class="wave40" style="--n:${n}" cx="${u}" cy="${v+7}" rx="${r}" ry="${r*(kind==='quake'||kind==='tide'?.39:.86)}"/>`).join('')}${Array.from({length:beats},(_,n)=>`<path class="debris40" style="--n:${n};--dx40:${(n-beats/2)*13}px;--dy40:${-14-n%3*12}px" d="M${u+(n-2)*2} ${v+n%2*6}l2-4 1 5-2 2Z"/>`).join('')}</svg>`
}
function ringHit40(i,awake,pace){
 const [,kind,c,light]=signatures40[i]
 return `<span class="hitSeal40 ${kind}40 ${awake?'ascend40':''}" aria-hidden="true" style="--spell:${c};--rim40:${light};--pace40:${1/pace}">${glyph40(i)}</span>`
}
function watchSkill40(i,awake=false){
 if(!signatures40[i])return
 const box=byId('skillRoom40')
 const [,kind,c,light,,beats]=signatures40[i],reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 const key=`${i}-${awake}-${(box.play40||0)+1}`
 box.play40=(box.play40||0)+1
 box.className='skillRoom40'
 box.style.setProperty('--spell',c);box.style.setProperty('--rim40',light)
 box.innerHTML=`<header><div><small>무료 연출 미리보기 · 재화 소모 없음</small><h2 id="skillTitle40">${allies[i][0]} · ${name40(i,awake)}</h2><p>${skillInfo35(i)} · ${allies[i][3]}</p></div><button onclick="this.closest('dialog').close()" aria-label="닫기">×</button></header>
 <div class="sample40" data-play40="${key}"><div class="sampleActor40">${figure(i,false,awake,true)}</div><div class="sampleTarget40">${spellBook35[i][0]==='allies'?figure((i+1)%32,false,false,true):warrior(0)}</div><div class="sampleStamp40">${glyph40(i)}</div></div>
 <div class="compare40"><figure>${figure(i,false,false,true)}<figcaption>기본 외형</figcaption></figure><figure>${figure(i,false,true,true)}<figcaption>각성 외형</figcaption></figure></div>
 <footer><button aria-pressed="${!awake}" onclick="watchSkill40(${i},false)">기본 스킬</button><button aria-pressed="${awake}" onclick="watchSkill40(${i},true)">각성 스킬</button><button onclick="watchSkill40(${i},${awake})">다시 재생</button></footer>`
 if(!box.open)box.showModal()
 const stage=box.querySelector('.sample40'),actor=stage.querySelector('.sampleActor40'),target=stage.querySelector('.sampleTarget40')
 const on=(ms,fn)=>setTimeout(()=>{if(box.open&&stage.isConnected&&stage.dataset.play40===key)fn()},ms)
 const pace=fastMode?2:1,[lead,travel]=spellTime40[kind],prep=awake?500:0,intro=prep+lead
 if(reduced){target.insertAdjacentHTML('beforeend',ringHit40(i,awake,pace));return}
 stage.insertAdjacentHTML('beforeend',castCard40(i,awake,pace))
 on(prep/pace,()=>pose40(actor,i,awake,pace))
 on(intro/pace,()=>{stage.insertAdjacentHTML('beforeend',spellNodes40(stage,actor,target,i,awake,pace));sound40(i,'release',awake)})
 on((intro+travel)/pace,()=>{target.insertAdjacentHTML('beforeend',ringHit40(i,awake,pace));sound40(i,'hit',awake)})
 on((intro+travel+720)/pace,()=>stage.querySelectorAll('.castCard40,.spell40,.hitSeal40').forEach(el=>el.remove()))
}
function sound40(i,part,awake){
 if(!s.fx)return
 const [,kind,,, ,root]=signatures40[i]
 const soft=['ward','weave','gather','ring'].includes(kind)
 if(part==='release')noteHz(root*(soft?1.5:1),soft?.23:.15,.029)
 else{
  noteHz(root*(soft?2:.5),soft?.27:.24,soft?.034:.052)
  if(awake)noteHz(root*2.5,.29,.028)
 }
}
function watchCurrentSkill51(i,awake=false){
 if(i===moses45)return watchMoses45(awake?1:0)
 if(stories47[i])return watchTrio47(i,0,awake)
 if(rosterKits51[i])return watchRoster51(i,0,awake)
 return watchSkill40(i,awake)
}
