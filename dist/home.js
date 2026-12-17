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
 if(musicLoop){clearInterval(musicLoop);musicLoop=null}
 else{
  let step=0
  const play=()=>{if(!document.hidden)noteHz([293.66,440,554,659,587,440,370,494,330,440,554,494,392,370,330,220][step++%16],1.35,.024)}
  play();musicLoop=setInterval(play,690)
 }
 go(9)
}
document.addEventListener('click',e=>{if(s.fx&&e.target.closest('button'))noteHz(e.target.closest('.gold')?740:440)})
function village(){
 const hour=new Date().getHours(),skyColor=hour<6||hour>=20?['#181c4e','#785998','#fff6cb']:hour<9||hour>=17?['#6a528f','#ffaf77','#fff6be']:['#397ebe','#c1eef5','#ffe8a2']
 const homes=[25,73,112,172,375,423,474,520,561].map((x,i)=>`<g transform="translate(${x} ${150-i%3*12})"><path fill="#dbaf84" d="M0 0h40v40H0z"/><path fill="#714553" d="M-5 3l24-24L45 3z"/><path fill="#4c3854" d="M14 18h10v22H14zM27 8h9v12h-9Z"/><path fill="#ffe9a3" d="M28 9h6v9h-6z"/></g>`).join('')
 return `<div class="panorama"><svg viewBox="0 0 600 234" preserveAspectRatio="xMidYMid slice" shape-rendering="crispEdges" aria-hidden="true">
 <defs><linearGradient id="dawn" x2="0" y2="1"><stop stop-color="${skyColor[0]}"/><stop offset="1" stop-color="${skyColor[1]}"/></linearGradient></defs>
 <path fill="url(#dawn)" d="M0 0h600v234H0z"/><circle cx="383" cy="63" r="29" fill="${skyColor[2]}"/>
 <path class="clouds" opacity=".46" fill="#fff" d="M45 49h26V37h31v-9h40v14h19v9H45zM415 74h22V62h42v-9h40v15h27v8H415z"/>
 <path fill="#514b7b" d="M0 105L80 50l70 58 66-39 84 71 37-30 32 14 105-51 39 26 87-36v148H0Z"/>
 <path fill="#313e5c" d="M0 106l140 28 62-12 111 35 122-27 115 17 50-25v88H0Z"/>
 ${homes}<path fill="#426858" d="M0 180h600v54H0z"/><path fill="#aa8764" d="M280 180h40l108 54H145Z"/>
 ${[11,62,135,464,530,582].map((x,i)=>`<g transform="translate(${x} ${195+i%2*14})"><path fill="#533e46" d="M-5 0v-60H5V0z"/><path class="treetop" fill="#244856" d="M-36-32v-29h11v-18h13v-21h25v17h14v22h9v29z"/><path fill="#598079" d="M-26-60v-18h13v-23h26v17H0v12h-13v12z"/></g>`).join('')}
 </svg>${petArt()}<div class="companions">${journey().party.length?face(journey().party[0]):''}${avatar()}${journey().party.length>1?face(journey().party[1]):''}</div>
 <div class="homeName">${esc(s.title||'THE CALLING')} · Lv. ${levelAt(s.xp)}　${esc(s.role||'순례자')}　◆ ${s.g} G</div></div>`
}
function home(){
 const [ref,line]=verses[day.v].split('|'),p=progression()
 return `${village()}<div class="homeGrid"><section><small>${stamp(date)} · ${date===todayNum()?'오늘의 목표':'테스트 날짜'}</small><h2>${esc(s.school||'도시샤대학교 심리학부')} ${countdown()}</h2>
 <p>퀘스트 ${doneCount()} / ${activeCount()}　·　${progressXP()} / ${need()} XP</p><progress max="${activeCount()}" value="${doneCount()}"></progress>
 <div class="actions"><button class="gold" onclick="openPage(0)">공부 시작하기</button><button onclick="openPage(10)">여정 이어가기</button></div></section>
 <section><small>오늘의 말씀 · 의역</small><blockquote>${line}</blockquote><button onclick="openPage(1)">${ref}　묵상하기</button></section></div>
 ${rewardsPanel()}<section class="actions"><button onclick="soundSwitch()">배경음악 ${musicLoop?'켜짐':'꺼짐'}</button><button onclick="s.fx=!s.fx;go(9)">효과음 ${s.fx?'켜짐':'꺼짐'}</button><button onclick="openPage(11)">업적 · 칭호</button></section>${backupPanel()}`
}
function countdown(){
 if(!s.exam)return ''
 const left=Date.parse(s.exam)/86400000-todayNum()
 return Number.isFinite(left)?(left<0?'D+'+(-left):left?'D−'+left:'D-DAY'):''
}
