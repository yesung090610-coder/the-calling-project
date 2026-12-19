// Each row connects a passage to one optional, once-per-battle game effect.
const lands22=[
 ['생명의 강','동산을 적신 강은 네 줄기로 갈라져. 사람은 물을 공급받는 이 땅을 가꾸고 지키는 일을 맡았어.','창세기 2:10–15','skill',0,4,'오늘 내가 돌볼 수 있는 작은 일은 뭘까?','#8cf0ad'],
 ['물 위의 산마루','본문은 한 봉우리를 특정하지 않고 아라랏 산지를 말해. 방주가 멈춘 뒤에도 노아는 땅이 마르기를 기다렸어.','창세기 8:4–16','guard',0,3,'기다리는 동안 내게 필요한 준비는 뭘까?','#c6dcff'],
 ['모레의 큰 나무','아브람은 고향을 떠나 세겜의 큰 나무에 다다랐어. 아직 자기 땅이 아닌 곳에서 약속을 듣고 제단을 쌓았지.','창세기 12:1–7','strike',3,1,'결과를 다 알 수 없어도 내디딜 한 걸음은?','#dafa87'],
 ['성읍의 곡식 창고','요셉은 각 성읍 주변 밭에서 거둔 곡식을 그 성 안에 모았어. 풍년의 여유가 흉년을 견딜 양식이 됐지.','창세기 41:47–49, 56','guard',0,5,'여유가 있을 때 누구를 위해 무엇을 준비할까?','#ffc473'],
 ['바다 사이의 마른땅','뒤에는 군대가, 앞에는 바다가 있었어. 모세가 손을 내밀자 하나님이 바다에 길을 내셨고 백성은 마른 땅을 걸었어.','출애굽기 14:9–22','skill',5,0,'길이 보이지 않을 때 무엇을 붙들고 싶어?','#6ceaff'],
 ['일곱 번째 행진','여리고 성벽을 돌던 백성은 마지막 날 일곱 번을 돌았어. 나팔이 울리고 함께 외칠 때 성벽이 무너졌지.','여호수아 6:12–20','skill',4,1,'혼자 해내려던 일 중 함께할 수 있는 일은?','#ffad7f'],
 ['시냇가의 다섯 돌','두 군대가 골짜기를 사이에 두고 마주 섰어. 다윗은 익숙하지 않은 갑옷을 벗고 시내에서 매끄러운 돌 다섯 개를 골랐어.','사무엘상 17:2–3, 38–50','strike',5,0,'내 손에 이미 익은 도구나 재능은 뭘까?','#ffce8e'],
 ['왕의 재판 자리','예루살렘으로 돌아온 솔로몬 앞에 두 여인이 찾아왔어. 왕이 구했던 듣는 마음은 한 아이의 생명을 지키는 판단으로 드러났지.','열왕기상 3:9, 15–28','guard',2,2,'결론을 내리기 전에 누구의 말을 더 들어야 할까?','#ffe7a3'],
 ['예루살렘을 향한 창','포로로 끌려온 다니엘은 먼 예루살렘 쪽으로 창을 열고 기도했어. 금지령 뒤에도 하루 세 번 이어 오던 기도를 지켰지.','다니엘 1:1–6, 6:10','guard',0,4,'환경이 달라져도 이어 가고 싶은 습관은?','#c7adff'],
 ['갈릴리 호숫가','베드로와 안드레가 호수에 그물을 던지던 일터에서 예수님을 만났어. 부르심을 들은 두 사람은 그물을 두고 따라갔지.','마태복음 4:18–22','skill',2,3,'익숙한 일상에서 새롭게 들리는 부르심이 있을까?','#96efff'],
 ['다메섹 길의 빛','사울은 성에 가까이 갔을 때 빛에 둘러싸였어. 다른 이들을 잡으러 가던 사람이 이제는 누군가의 손에 이끌려 성으로 들어갔지.','사도행전 9:1–9','strike',2,3,'잠시 멈추고 방향을 바꿔야 할 일은 뭘까?','#fff0bc'],
 ['열린 셋집','로마에 도착한 바울은 감시를 받았지만 셋집에서 찾아오는 사람을 모두 맞았어. 그 작은 방에서도 복음을 전하는 일은 계속됐지.','사도행전 28:16, 30–31','skill',3,3,'지금 내가 있는 곳에서 누구를 환대할 수 있을까?','#ffb697']
]
const landIndex22=f=>f?.mode==='story'?Math.min(11,f.chapter??progression().chapter):-1
const rule22=([,,,kind,atk,hp])=>({skill:'스킬',guard:'평타',strike:'평타'})[kind]+' 시 '+[atk?'피해 +'+atk:'',hp?'HP +'+hp:''].filter(Boolean).join(' · ')
function activate22(f,id){
 const land=lands22[landIndex22(f)]
 if(!land||f.landTurn||(land[3]==='skill')!==(id!==-1&&id!==-2))return
 if(!land[4]&&(f.field?injured(f)==null:f.hp>=24))return
 f.landTurn=f.turn+1
 return land
}
function terrain22(f){
 const l=lands22[landIndex22(f)]
 if(!l)return ''
 const fired=f.landTurn&&f.landTurn===f.turn
 return `<div class="terrain22 ${fired?'lit22':''}" style="--t:${l[6]}"><b>✦ ${l[0]}</b> ${fired?'발동':f.landTurn?'사용 완료':'1회'}　${rule22(l)}${!l[4]&&!f.landTurn?' · HP 부족 시':''}</div>`
}
function vista22(i){
 return 'background-position:'+i%3*50+'% '+Math.floor(i/3)*100/3+'%'
}
function face22(i){
 return `<span class="face22" aria-hidden="true" style="background-position:${i%4*100/3}% ${Math.floor(i/4)*50}%"></span>`
}
function sky22(f){
 const i=tower27(f)?Math.floor((f.floor-1)/10):dungeon26(f)?depths26[f.depth][2]:landIndex22(f)
 return i<0?'<span class="warSky20" aria-hidden="true"></span>':`<span class="warSky20 vista22" style="${vista22(i)}" aria-hidden="true"></span>`
}
function caption22(i){
 const [place,a,theme]=chapters[i],l=lands22[i],k=progression().chapter,j=journey(),f=j.fight
 const status=i<k?'완료':i===k?'현재 여정':'미리 보기'
 const resume=f?`<button onclick="openPage(8)">${f.hp&&f.enemy?'전투 이어하기':'전투 결과 보기'}　→</button>`:''
 const cta=i===0?`${resume}<button onclick="openEdenStages106()">에덴동산 스테이지 선택　✦</button>`:f?resume:i===k?`<button onclick="enterStory106()">${i+1}장 시작하기　✦</button>`:i<k?chapterReplay37(i):k<12?`<button onclick="select22(${k})">현재 여정 · ${chapters[k][0]}　→</button>`:'<button onclick="openPage(11)">열두 장 완주 · 동료 보기</button>'
 return `<div class="view22 vista22" style="${vista22(i)}">${face22(i)}<div><small>${status}　·　${["첫","두 번째","세 번째","네 번째","다섯 번째","여섯 번째","일곱 번째","여덟 번째","아홉 번째","열 번째","열한 번째","마지막"][i]} 장</small><h2>${place}</h2><b>${i===10?'사울 (바울)':allies[a][0]}　·　${theme}</b></div></div>
 <div class="body22"><div class="rune31" aria-hidden="true">✧　◆　✧</div><h3>${l[0]}</h3><p>${l[1]}</p><small>${l[2]}</small>
 ${chapterHint30(i)}${objectives37(i)}<div class="gift22">✦ 지형 효과 · 전투당 1회<br><b>${rule22(l)}${l[4]?'':' (HP 부족 시)'}</b></div>
 ${i<k?`<details><summary>묵상 돌아보기</summary><p>${l[5]}</p><p>${esc(s.reflections?.[i]||'')}</p></details>`:`<small>${i===0?'1-10 첫 승리 보상':'승리 시'} · 말씀 +20 · 출전 동료 친밀도 +1</small>`}
 <div class="play31">${i===k&&!f?'<div class="entrySet36">'+entryRule36('story')+'</div>':''}${cta}</div>${feature24(i)}</div>`
}
function select22(i){
 const host=byId('roads22'),card=byId('caption22')
 if(!host||!card||!lands22[i])return
 host.querySelectorAll('.pin22').forEach((btn,n)=>btn.setAttribute('aria-pressed',n===i))
 card.innerHTML=caption22(i)
 card.style.setProperty('--t',lands22[i][6])
 const plane=host.querySelector('.map22')
 plane.style.transformOrigin=points22[i].join('% ')+'%'
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)plane.animate?.([{scale:1},{scale:1.14,offset:.42},{scale:1}],{duration:650})
 if(s.fx)noteHz([294,330,392,440,494,587][i%6],.45,.035)
}
const points22=Array.from({length:12},(_,i)=>[12.5+25*(Math.floor(i/4)%2?3-i%4:i%4),17+32*Math.floor(i/4)])
function roadMap22(){
 const k=progression().chapter,i=Math.min(11,k),l=lands22[i]
 const routes=points22.slice(1).map(([x,y],n)=>{
  const [u,v]=points22[n]
  return `<path d="M${u} ${v} Q${(x+u)/2+(x===u?(x>50?11:-11):0)} ${(v+y)/2+(y===v?(n%2?10:-10):0)} ${x} ${y}" class="${n<k?'gold22':''}"/>`
 }).join('')
 const pins=points22.map(([x,y],n)=>`<button style="left:${x}%;top:${y}%" class="pin22 ${n<k?'done22':n===k?'now22':''}" aria-pressed="${i===n}" onclick="select22(${n})"><i>${n<k?'✓':n+1}</i><b>${chapters[n][0]}</b>${n<k?'<small class="pinStars37">'+starIcons37(chapterStars37(n))+'</small>':''}</button>`).join('')
 const [x,y]=points22[i],prev=points22[Math.max(0,i-1)]
 const group=journey().party.slice(0,2)
 return `<div id="roads22"><div class="world22"><div class="atlas31">✦　열두 장의 여정　✦ <span>${k} / 12장 · ★ ${totalStars37()} / 36</span></div><div class="map22">
 <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${routes}</svg>${pins}
 <div class="party22" style="left:${x}%;top:${y}%;--x:${prev[0]}%;--y:${prev[1]}%">${group.length?figure(group[0]):''}${avatar()}${group.length>1?figure(group[1]):''}</div>
 </div><small>성경 이야기 순서 · 가상 지도</small></div>
 <div id="caption22" aria-live="polite" style="--t:${l[6]}">${caption22(i)}</div></div>`
}
function portrait22(id,f){
 const n=id===15&&landIndex22(f)!==10?11:chapters.findIndex(c=>c[1]===id)
 return s.simple||f.allyBurst?awakenedArt(id,f):n<0?cardArt24(id):face22(n)
}
function landFlash22(f){
 const i=landIndex22(f)
 return `<span aria-hidden="true" class="flash22 ${i===4?'sea22':''}" style="--t:${lands22[i][6]}"><i></i><i></i></span>`
}
function sound22(i){
 if(!s.fx)return
 const root=[330,196,294,220,165,247,196,392,147,262,370,294][i]
 const f=battleFight105()
 if(!f)return
 ;[1,1.5,2,2.5].forEach((r,k)=>battleLater105(f,k*124,()=>{if(s.fx)noteHz(root*r,.84,.036)}))
}
function streak22(days,today){
 const cursor=new Date(today)
 cursor.setHours(12,0,0,0)
 let n=0
 while(days[localKey(cursor)]>=1800000){
  n++
  cursor.setDate(cursor.getDate()-1)
 }
 return n
}
function lamps22(){
 const n=streak22(accrue(readTimer(),Date.now()).days,new Date())
 return n?`<div class="lamps22" data-level="${Math.min(3,n)}" aria-label="30분 이상 공부 ${n}일 연속">${'<i>✦</i>'.repeat(Math.min(7,n))}　${n}일 연속</div>`:''
}
