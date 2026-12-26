// The renderer is given a settled list. It never rolls, charges, or grants rewards.
const tour74=exhibition56?.[0]==='74'
let gear74=0,light74
const examples74=[1,2,24,18,4,13,0]
function book74(){
 return `<div class="stand74" aria-hidden="true"><div class="tome74">
 <div class="leather74"></div>${Array.from({length:9},(_,i)=>'<i class="page74" style="--n:'+i+'"></i>').join('')}
 <div class="leather74 cover74"><svg viewBox="0 0 120 156" fill="none" stroke="#ffda7a">
 <path stroke-width="3" d="M8 8H112V148H8Z M12 28L28 12M92 12L108 28M12 128L28 144M92 144L108 128"/>
 <path d="M14 33L33 14H87L106 33V123L87 142H33L14 123Z"/>
 <circle cx="60" cy="78" r="32"/><circle cx="60" cy="78" r="27"/>
 ${Array.from({length:16},(_,i)=>'<path d="M60 36V48L57 40Z" fill="#f1b954" transform="rotate('+i*22.5+' 60 78)"/>').join('')}
 <path fill="#ffdd85" d="M60 21L65 72 95 78 65 84 60 135 55 84 25 78 55 72Z"/>
 <path fill="#45e9ff" stroke-width="2" d="M60 66L68 78 60 90 52 78Z"/>
 </svg></div></div></div>`
}
function hall25(){
 const l=ledger25(),j=journey(),type=gear74
 const draw=n=>{
  const cost=cost26(type,n)
  return `<button class="draw74" ${j.fight||cost.gold>s.g?'disabled':''} onclick="draw26(${type},${n},'${cost.label}')">${n}회 소환<small>${cost.label}</small></button>`
 }
 return `<div class="sanctuary74">
 <header><button aria-label="닫기" onclick="${tour74?"location.href='/'":"byId('hall25').close()"}">‹</button><div><small>THE CALLING</small><h2 id="hallTitle25">부르심의 성전</h2></div>
 <div class="wallet74">${tour74?'무료 체험':stash32('box')+stash32('g')}</div></header>
 <div class="tabs74">${['동료 소환','장비 소환'].map((name,k)=>`<button aria-pressed="${type===k}" onclick="gear74=${k};summon25()">${emblem75(k?14:1)}${name}</button>`).join('')}</div>
 <div class="altar74">${type?'<div class="chest74">'+chestArt()+'</div>':book74()}</div>
 <div class="base74">
 ${tour74?'<b>연출 미리보기 · 소모 및 지급 없음</b>':`<div class="pity74">${type?'전설':'SSR'} 이상 보장까지 <b>${type?50-s.pity:30-(l.pity||0)}회</b><progress value="${type?s.pity:l.pity||0}" max="${type?50:30}"></progress></div>
 <div class="fees74">${j.fight?'전투를 마치면 소환할 수 있어요':type?'공용 뽑기권 · 골드 사용':'동료 '+j.met.length+' / 32　 SR+권 '+(l.rare||0)+'　 동료권 '+(l.friend||0)}</div>
 <div class="summons74">${draw(1)}${draw(10)}</div>`}
 <div class="links74">${tour74?'':'<button onclick="panel74(1)">무료 미리보기</button><button onclick="panel74(2)">확률과 비용</button>'}
 ${tour74?choices74():[11,12,4].map((id,k)=>`<button onclick="byId('hall25').close();openPage(${id})">${emblem75([0,9,14][k])}${['동료 성장','덱 편성','무기고'][k]}</button>`).join('')}</div></div>
 <div class="sheet74" hidden></div></div>`
}
function choices74(){
 return gear74?'<button onclick="previewDraw28(true)">장비 10연속</button>':examples74.map(i=>`<button onclick="example74(${i})">${tiers26[tier26(i)]} · ${allies[i][0]}</button>`).join('')+'<button onclick="previewSR261()">SR만 10연속</button><button onclick="previewDraw28()">혼합 10연속</button>'
}
function panel74(n){
 const el=byId('hall25').querySelector('.sheet74')
 el.hidden=!n
 if(!n)return
 el.innerHTML=`<div><h3>${n===1?'무료 미리보기':'확률과 비용'}</h3>${n===1?'<p>소모 및 지급 없음</p><div class="links74">'+choices74()+'</div>':gear74?'<p>일반 45% · 고급 30% · 희귀 15% · 영웅 7% · 전설 2.5% · 신화 0.45% · 초월 0.05%</p><p>전설 이상은 최대 50회, 신화 이상은 최대 200회에 보장됩니다. 공용 뽑기권 → 100 G 순으로 사용합니다.</p>':'<p>32명 모두 대상일 때 인물별 확률은 1/32입니다.</p><p>R 31.25% · SR 37.5% · SSR 25% · UR 6.25%</p><p>첫 동료 5명까지 중복 제외 · SR+권은 SR 이상 · 29회 연속 SSR 미만이면 다음은 SSR 이상입니다. 조건에 맞는 인물 중 동일 확률로 뽑습니다.</p><p>SR+권 → 동료권 → 공용 뽑기권 → 100 G 순으로 사용합니다.</p><p>중복 시 말씀 15개와 중복 카드 1장, 6성 이후에는 카드 대신 공용 조각 1개를 받습니다.</p>'}
 <button onclick="panel74(0)">닫기</button></div>`
}
function example74(i){
 const rank=tier26(i)
 const render=typeof summonScene129==='function'?summonScene129:vision28;
 render(byId('moment'),[{title:tiers26[rank]+' · '+allies[i][0],i,rank,art:cardArt24(i),tone:tints26[rank],note:'동료 예시'}],false,true)
}

// Use the same wave field as Exodus. The summon clock opens the path before revealing Moses.
const [noise74,crossing74]=fragment66.split('void main(){')
const gateShader74=noise74+`uniform float signId;
uniform vec3 tint;
void crossing(float time74){`+crossing74.replace(/\bt\b/g,'time74')+`
float glow74(float d,float w){return w/(abs(d)+w);}
void main(){
 if(signId==3.&&t>.32){crossing(.72+(t-.32)*6.35);return;}
 vec2 p=(uv-vec2(.5,.52))*vec2(aspect,1.);
 float r=length(p),a=atan(p.y,p.x+.0001);
 float q=smoothstep(.06,.49,t),n=sea(p*5.+t*3.);
 float dust=pow(noise(p*82.+vec2(0.,-5.*t)),18.);
 float rays=pow(noise(vec2(a*34.,t*2.)),5.);
 float wave=glow74(r-1.8*max(0.,t-.49),.018);
 vec3 gold=vec3(1.,.67,.26);
 vec3 c=tint*(.18*n+2.*dust+.39*rays+.042/(r+.041));
 if(signId==0.) c+=tint*glow74(r-q*.37,.009);
 if(signId==1.) c+=tint*glow74(sin(3.*a+r*19.-t*18.+n*3.),.12)*glow74(r-.27,.24);
 if(signId==2.){
  float wing=abs(p.y-.47*abs(p.x)+.072*sin(32.*abs(p.x)-t*5.));
  c+=gold*(glow74(wing,.038)+glow74(r-.29,.006)+rays);
 }
 if(signId>=3.){
  float seal=glow74(r-.32*q,.006)+glow74(r-.36*q,.004);
  c+=gold*(seal+glow74(r-.25*q-.053*cos(a*8.+t*4.),.007)+rays+glow74(p.x,.02));
  if(signId==4.)c+=gold*pow(abs(cos(p.x*12.+n*.3)),39.)*q;
 }
 c+=vec3(1.,.94,.8)*(wave+.19/(r+.034))*exp(-abs(t-.54)*21.);
 gl_FragColor=vec4(c,smoothstep(.0,.3,t)*(1.-smoothstep(.6,.8,t)));
}`
function crest74(rank,id){
 if(rank<2)return ''
 if(id===13)return '<svg class="herald74" viewBox="0 0 122 140">'+prophet71(true)+'</svg>'
 if(id===0)return '<svg class="herald74" viewBox="0 0 120 100"><path fill="#efb441" stroke="#fff2ba" stroke-width="2" d="M7 24L34 48 42 20 53 38 60 6 67 38 78 20 86 48 113 24 98 79H22Z"/><path fill="#533e97" stroke="#ffebaa" stroke-width="3" d="M21 71H99V83H21Z M60 39L72 55 60 74 48 55Z"/></svg>'
 const feathers=Array.from({length:12},(_,i)=>'<path transform="rotate('+i*4+' 100 73)" d="M100 73Q56 56 4 4Q29 67 100 73Z" fill="#ffe09a" stroke="#fff9ce"/>').join('')
 return '<svg class="herald74 wings74" viewBox="0 0 200 115">'+feathers+'<g transform="translate(200 0) scale(-1 1)">'+feathers+'</g></svg>'
}
function invoke74(el,list,demo,best){
 const rank=best.rank,id=best.i,ur=rank===3,moses=id===13
 const sec=[1.5,2.5,4,7][rank],theme=ur?'#ffbb69':tints26[rank]
 const title=moses?'바다를 가른 인도자':id===0?'지혜를 받은 왕':allies[id][1]
 const ref=moses?'출애굽기 14:21':id===0?'열왕기상 3:12':allies[id][3]
 const art=moses?'exodus66.webp':'throne74.webp'
 const idx=heroes69.indexOf(id)
 const portrait=ur?'background-image:url('+art+')':idx<8?'--portrait:'+portrait69(idx)+';--strip:'+idx%4*100/3+'%':face70(idx-8)
 el.className='film74'
 el.style.setProperty('--tone74',theme)
 el.innerHTML=`<section class="scene74">
 <div class="vision74 ${ur?moses?'water74':'king74':idx<8?'legend74':'face74'}" style="${portrait}"></div>
 ${crest74(rank,id)}<div class="focus74">${book74()}</div>
 <div class="legendText74"><small>${tiers26[rank]}　✦　${title}</small><h2 id="momentTitle">${allies[id][0]}</h2><span>${ref}</span></div>
 <div class="flash74"></div><label>${demo?'무료 미리보기':'부르심의 성전'}</label>
 <button type="button">건너뛰기　›</button></section>`
 if(!el.open)el.showModal()
 const scene=el.querySelector('.scene74'),skip=scene.querySelector('button')
 const book=scene.querySelector('.focus74'),portraitEl=scene.querySelector('.vision74'),caption=scene.querySelector('.legendText74'),flash=scene.querySelector('.flash74')
 const crest=scene.querySelector('.herald74')
 const gpu=light74??=surface66(gateShader74,()=>{light74=null})
 if(gpu){
  const {width,height}=scene.getBoundingClientRect(),d=Math.min(1.5,Math.sqrt(840000/(width*height)))
  gpu.canvas.width=Math.round(width*d);gpu.canvas.height=Math.round(height*d)
  scene.prepend(gpu.canvas)
 }
 const tint=theme.slice(1).match(/../g).map(x=>parseInt(x,16)/255)
 let done=false,frame=0
 const notes=[]
 function clear(){
  done=true;cancelAnimationFrame(frame);notes.forEach(clearTimeout)
  el.oncancel=null;el.onclose=null
 }
 function finish(){
  if(done)return
  clear()
  vision28(el,list,false,demo,true)
 }
 skip.onclick=finish
 el.oncancel=e=>{e.preventDefault();finish()}
 el.onclose=clear
 if(s.fx)for(const [i,hz] of [98,147,220,294,440,moses?55:73,587,880].entries()){
  notes.push(setTimeout(()=>{if(!done&&s.fx&&el.open)noteHz(hz,i===5?.95:.52,i===5?.069:.035)},[0,.12,.21,.28,.36,.55,.61,.67][i]*sec*1000))
 }
 const start=performance.now()
 scene.style.setProperty('--duration',sec+'s')
 function run(now){
  if(done)return
  if(!el.open||!scene.isConnected){clear();return}
  const t=(now-start)/(sec*1000)
  if(t>=1){finish();return}
  const reveal=smooth45((t-.52)/.15)
  if(gpu)gpu.draw(t,.5,.53,true,moses?3:id===0?4:rank,tint)
  if(crest)crest.style.opacity=smooth45((t-.32)/.12)*(1-smooth45((t-.51)/.08))
  book.style.opacity=1-smooth45((t-.26)/.12)
  portraitEl.style.opacity=reveal
  caption.style.opacity=smooth45((t-.61)/.11)
  flash.style.opacity=.95*Math.exp(-Math.abs(t-.565)*42)
  frame=requestAnimationFrame(run)
 }
 frame=requestAnimationFrame(run)
}
