const places=[
 ['예루살렘',46,73,'묵상','제자들이 함께 모여 기도하던 성이야.','사도행전 1:12–14',1],
 ['베들레헴',45,84,'여정의 시작','예수님이 태어나신 마을이야.','누가복음 2:4–7',7],
 ['나사렛',51,28,'성장의 마을','예수님이 어린 시절을 보내며 자라신 곳이야.','누가복음 2:51–52',7],
 ['가버나움',72,17,'퀘스트 길드','예수님이 갈릴리 호숫가에 자리 잡고 사역하셨어.','마태복음 4:13–17',0],
 ['여리고',69,65,'던전','이스라엘 백성이 성을 돌고 외치자 성벽이 무너졌어.','여호수아 6:15–20',3],
 ['헤브론',34,94,'명예의 전당','다윗이 이스라엘의 왕으로 기름 부음을 받은 곳이야.','사무엘하 5:1–3',5],
 ['세겜',54,49,'언약의 광장','여호수아가 백성을 모아 하나님과의 언약을 새롭게 했어.','여호수아 24:1–25',0],
 ['가이사랴',32,38,'항구 시장','베드로가 고넬료의 집에서 복음을 전한 항구 도시야.','사도행전 10:24–48',4],
 ['욥바',19,59,'장비 공방','솔로몬의 성전을 지을 목재가 뗏목에 실려 이곳에 도착하도록 정해졌어.','역대하 2:16',4],
 ['가나',48,16,'기적의 마을','예수님이 혼인 잔치에서 물을 포도주로 바꾸셨어.','요한복음 2:1–11',2]
]
let chosen=0
function visit(i){
 chosen=i
 document.querySelector(".quickPlace select").value=i
 document.querySelectorAll('.pin').forEach((b,k)=>b.setAttribute('aria-pressed',k===i))
 document.getElementById('placeInfo').innerHTML=placeCard()
 const info=document.getElementById('placeInfo');info.scrollIntoView({block:'nearest'});info.querySelector('.encounter').classList.add('arrive')
}
function placeCard(){
 const [name,,,role,line,ref,dest]=places[chosen]
 return `<small>${role} · ${journey().wins.includes(chosen)?'시련 완료':'미도전'}</small><h2>${name}</h2>${encounter(chosen)}
 <details><summary>이곳의 이야기</summary>${line} <strong>${ref}</strong></details>
 <button onclick="${dest===3?'gate26=1;':''}openPage(${dest})">${pages[dest]} 열기 →</button>`
}
function atlas(){
 if(journey().fight)return arena()
 const terrain=Array.from({length:100},(_,i)=>{
 const x=6+i*31%89,y=3+i*17%94
 return x<48-y*.53||Math.abs(x-77)<8?'':'<use href="#'+(i%4?'pine':'peak')+'" x="'+x+'" y="'+y+'"/>'
 }).join('')
 return teamBar()+routeHistory()+`<section class="atlas"><div class="land">
 <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" shape-rendering="crispEdges">
 <defs><pattern id="waves" width="9" height="6" patternUnits="userSpaceOnUse"><path d="M1 2h3v-.4h1" stroke="#6297ad" opacity=".4" stroke-width=".35" fill="none"/></pattern>
 <g id="pine"><path fill="#183e40" d="M0 4l1.6-4 1.6 4H2v1H1V4z"/><path fill="#739263" d="M0 3l1.6-3v3z"/></g>
 <g id="peak"><path fill="#35494c" d="M0 5L3 0l3 5z"/><path fill="#a18f71" d="M0 5L3 0v5z"/><path fill="#f1dab4" d="M1.7 2L3 0l1.4 2L3 1.5z"/></g></defs>
 <rect width="100" height="100" fill="#174360"/><rect width="100" height="100" fill="url(#waves)"/>
 <path stroke="#dec493" stroke-width="1" fill="#486850" d="M45 -1v9l-5 9-7 4 3 5-7 12-4 11-7 8-5 12L-2 89v13h104V-1Z"/>
 <path fill="#937952" d="M101 36L85 44 70 56 56 81 14 101H101Z"/>
 ${terrain}
 <path fill="none" stroke="#83cbd2" stroke-width="1.4" d="M80 0L76 21 79 33 74 43 77 50 73 61 75 76"/>
 <path stroke="#a8ced1" stroke-width=".5" fill="#23668b" d="M71 20l5-3 5 4-1 6-4 4-4-4ZM69 73l8-2 2 7-5 8 1 6-6 6-1-10 3-5Z"/>
 <path d="M19 59L32 38 51 28 48 16 72 17 51 28 54 49 69 65 46 73 45 84 34 94M19 59L46 73 54 49" fill="none" stroke="#ffdc91" stroke-width=".65" stroke-dasharray="1.3 1"/>
 </svg><b class="north">↑ N</b><i style="left:6%;top:31%">지중해</i><i style="left:80%;top:27%">갈릴리호</i><i style="left:79%;top:48%">요단강</i><i style="left:79%;top:83%">사해</i>
 ${places.map(([n,x,y],i)=>`<button class="pin ${journey().wins.includes(i)?"known":""}" style="--a:${allies[i][7]};left:${x}%;top:${y}%" aria-pressed="${chosen===i}" onclick="visit(${i})">${mapWarrior40(i)}<span>${n}<b>${enemies[i][0]}</b></span>${journey().wins.includes(i)?" ✓":""}</button>`).join('')}</div>
 <div class="legend"><small>THE CALLING　/　JOURNEY</small><h2>성경 지도</h2><div id="placeInfo" aria-live="polite">${placeCard()}</div><footer>구약과 신약의 장소를 함께 담은 게임 지도야. 적의 등장 장소, 기술은 게임용 설정이야.</footer></div></section>`
}
