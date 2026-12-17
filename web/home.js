let audioBus,musicLoop
function noteHz(hz,len=.22,volume=.045){
 if(!window.AudioContext)return
 audioBus??=new AudioContext()
 if(audioBus.state==='suspended')audioBus.resume()
 const o=audioBus.createOscillator(),amp=audioBus.createGain(),t=audioBus.currentTime
 o.frequency.value=hz;o.type='triangle'
 amp.gain.setValueAtTime(.0001,t);amp.gain.exponentialRampToValueAtTime(volume,t+.025);amp.gain.exponentialRampToValueAtTime(.0001,t+len)
 o.connect(amp);amp.connect(audioBus.destination);o.start();o.stop(t+len+.02)
}
function soundSwitch(){
 const host=document.getElementById('praisePlayer')
 musicLoop=!musicLoop
 host.hidden=!musicLoop
 host.innerHTML=musicLoop?`<div><strong>베드로의 고백 · 송승현</strong> <button onclick="soundSwitch()">재생 종료 ×</button></div>
 <iframe title="베드로의 고백 · 송승현 · 비컴퍼니" src="https://www.youtube-nocookie.com/embed/c_KRFOS32Ao?autoplay=1&amp;loop=1&amp;playlist=c_KRFOS32Ao&amp;playsinline=1" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin"></iframe>
 <a target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=c_KRFOS32Ao">재생이 안 되면 YouTube에서 열기 ↗</a>`:''
 const btn=document.getElementById('musicToggle')
 if(btn)btn.textContent=musicLoop?'음악 끄기':'♪ 베드로의 고백 재생'
 const music=byId('song20')
 if(music)music.setAttribute('aria-pressed',String(musicLoop))
 if(musicLoop)host.scrollIntoView({block:'nearest'})
}
document.addEventListener('click',e=>{if(s.fx&&e.target.closest('button'))noteHz(e.target.closest('.gold')?740:440)})
function village(){
 const hour=new Date().getHours(),skyColor=hour<6||hour>=20?['#181c4e','#785998','#fff6cb']:hour<9||hour>=17?['#6a528f','#ffaf77','#fff6be']:['#397ebe','#c1eef5','#ffe8a2']
 const homes=[25,73,112,172,375,423,474,520,561].map((x,i)=>`<g transform="translate(${x} ${150-i%3*12})"><path fill="#dbaf84" d="M0 0h40v40H0z"/><path fill="#714553" d="M-5 3l24-24L45 3z"/><path fill="#4c3854" d="M14 18h10v22H14zM27 8h9v12h-9Z"/><path fill="#ffe9a3" d="M28 9h6v9h-6z"/></g>`).join('')
 return `<div class="panorama ${hour<6||hour>=20?'nightfall':hour<9||hour>=17?'dusk':'daylight'} ${progression().halo?'laureate':''}"><svg viewBox="0 0 600 234" preserveAspectRatio="xMidYMid slice" shape-rendering="crispEdges" aria-hidden="true">
 <defs><linearGradient id="dawn" x2="0" y2="1"><stop stop-color="${skyColor[0]}"/><stop offset="1" stop-color="${skyColor[1]}"/></linearGradient></defs>
 <path fill="url(#dawn)" d="M0 0h600v234H0z"/><circle cx="383" cy="63" r="29" fill="${skyColor[2]}"/>
 <path class="clouds" opacity=".46" fill="#fff" d="M45 49h26V37h31v-9h40v14h19v9H45zM415 74h22V62h42v-9h40v15h27v8H415z"/>
 <path fill="#514b7b" d="M0 105L80 50l70 58 66-39 84 71 37-30 32 14 105-51 39 26 87-36v148H0Z"/>
 <path fill="#313e5c" d="M0 106l140 28 62-12 111 35 122-27 115 17 50-25v88H0Z"/>
 ${city19()}${homes}<path fill="#426858" d="M0 180h600v54H0z"/><path fill="#aa8764" d="M280 180h40l108 54H145Z"/>
 ${[11,62,135,464,530,582].map((x,i)=>`<g transform="translate(${x} ${195+i%2*14})"><path fill="#533e46" d="M-5 0v-60H5V0z"/><path class="treetop" fill="#244856" d="M-36-32v-29h11v-18h13v-21h25v17h14v22h9v29z"/><path fill="#598079" d="M-26-60v-18h13v-23h26v17H0v12h-13v12z"/></g>`).join('')}
 </svg><div id="air19" aria-hidden="true">${weather19()}</div>${petArt()}${lobbyGroup()}
 <div class="homeName">${esc(s.title||'THE CALLING')} · Lv. ${levelAt(s.xp)}　${esc(s.role||'순례자')}　◆ ${s.g} G</div></div>`
}
function home(){
 const [ref,line]=verses[day.v].split('|'),p=progression()
 return `${village()}${lobbyBar19()}${linkStrip()}${priorityCard()}<div class="homeGrid"><section class="todayGoal"><small>${stamp(date)} · ${date===todayNum()?'오늘의 목표':'테스트 날짜'}</small><h2>${esc(s.school||'도시샤대학교 심리학부')} ${countdown()}</h2>
 <p>퀘스트 ${doneCount()} / ${activeCount()}　·　${progressXP()} / ${need()} XP</p><progress max="${activeCount()}" value="${doneCount()}"></progress>
 <div class="actions"><button onclick="openPage(0)">오늘의 퀘스트 →</button><button class="goStory" onclick="openPage(10)">스토리 →</button></div></section>
 <section class="verseCard"><small>오늘의 말씀 · 의역</small><blockquote>${line}</blockquote><button onclick="openPage(1)">${ref}　묵상하기</button></section></div>
 ${rewardsPanel()}<section class="actions"><button id="musicToggle" onclick="soundSwitch()">${musicLoop?'음악 끄기':'♪ 베드로의 고백 재생'}</button><button onclick="openPage(11)">업적 · 칭호</button></section>`
}
function countdown(){
 if(!s.exam)return ''
 const left=Date.parse(s.exam)/86400000-todayNum()
 return Number.isFinite(left)?(left<0?'D+'+(-left):left?'D−'+left:'D-DAY'):''
}
