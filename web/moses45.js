// Moses' normal skills share the existing meter; Exodus has its own meter.
const moses45=13,exodusMax45=6
// Name, palette, play pattern, status, primary damage factor, targeting, splash share.
const calamities45=[
 ['피로 변한 물','#b73747','광역 약공','taint',1.15,'enemies',.67],
 ['개구리 떼','#88c274','광역 교란','scatter',1.06,'enemies',.83],
 ['이 떼','#dea86a','단일 지속 피해','itch',1.25,'single',0],
 ['파리 떼','#9fb576','광역 방해','buzz',1.08,'enemies',.63],
 ['가축의 역병','#bbae97','광역 약화','fatigue',.98,'enemies',.66],
 ['악성 종기','#da8272','단일 지속 피해','sores',1.31,'single',0],
 ['우박과 불','#c9eaf6','광역 강타','frost',1.48,'enemies',.73],
 ['메뚜기 떼','#d4c481','광역 지속 피해','locust',1.14,'enemies',.80],
 ['깊은 흑암','#a8a4d1','광역 제어','dark',.91,'enemies',.65],
 ['장자의 재앙','#f0c9a5','최고 위력 단일 타격','',1.86,'single',0]
]
const calamityNote46=k=>{
 const [,,label,fx,power,scope,splash]=calamities45[k]
 return `${label} · 기준 위력 ${Math.round(power*100)}%${scope==='enemies'?' · 주변 '+Math.round(splash*100)+'%':''}${fx?' · '+ailText46(fx):''}`
}
const mosesSkills45=[
 ['지팡이의 뱀','단일 집중 · 물린 적은 다음 3턴 동안 턴마다 독 피해 2. 다시 물면 지속 시간 갱신.','출애굽기 4:2–5'],
 ['갈라진 홍해','광역 · 조준 가능한 적을 덮쳐. 젖은 적은 다음 1턴에 받는 피해 +20%.','출애굽기 14:21–31'],
 ['열 가지 재앙','궁극기 · 재앙 하나를 무작위로 내려.','출애굽기 7–12장']
]
const exodus45=f=>f.exodus45??0
const exodusReady45=f=>exodus45(f)===exodusMax45
const plague45=()=>Math.floor(Math.random()*calamities45.length)
const mosesScope45=(kind,plague)=>kind===2?calamities45[plague][5]:kind===0?'single':'enemies'
const mosesName45=(kind,awake=false)=>kind===2?mosesSkills45[2][0]:awake?(kind?'각성 · 바다의 심판':'각성 · 청동빛 매복'):mosesSkills45[kind][0]
function mosesStats45(i,kind,plague){
 const [d,h,b]=battleStats(i)
 return kind===0?[Math.ceil(d*1.04)+2,0,Math.floor(b*.6)]:kind===1?[d,0,b]:[Math.ceil(d*calamities45[plague][4])+4,0,b+2]
}
function addExodus45(f,n){f.exodus45=Math.min(exodusMax45,exodus45(f)+n)}
function mosesControls45(f,hp,wait){
 const m=meter25(f,moses45),n=exodus45(f),seal=sealed(f),ready=m===2,awake=charged25(f,moses45)
 const disabled=!hp||wait||seal
 return `<div class="mosesBtns45"><div class="mosesNormal45"><span>일반 스킬 <b>${m} / 2</b></span><progress max="2" value="${m}" aria-label="모세 일반 스킬 게이지"></progress></div>
 ${[0,1].map(k=>`<button class="magic25 action45 action45-${k}" onclick="act(13,true,-1,${k})" ${disabled||!ready?'disabled':''}><b>${mosesName45(k,awake)}</b><small>${k?'광역 · 젖음 1턴':'단일 · 출혈 3턴'}</small></button>`).join('')}
 <button class="action45 exodus45" onclick="act(13,true,-1,2)" ${disabled||!exodusReady45(f)?'disabled':''}><span><b>열 가지 재앙</b><small>${seal?'봉인':exodusReady45(f)?'궁극기 사용 가능':'궁극기 · 무작위 재앙'}</small></span><span><b>${n} / 6</b><progress max="6" value="${n}" aria-label="모세 궁극기 게이지"></progress></span></button></div>`
}
function mosesDetails45(){
 return `<div class="spellList42 mosesDetails45">${mosesSkills45.map(([name,note,ref],k)=>`<div><div><small>${k===2?'궁극기 · 별도 게이지 6칸':'일반 스킬 · 공용 게이지 2칸'}</small><h3>${name}</h3><p>${note}</p><small>${ref}</small></div><button onclick="watchMoses45(${k})">연출 보기</button></div>`).join('')}</div>
 <p class="mosesRule45">모세의 평타는 궁극기 +1, 일반 스킬이나 합동기는 +2. 웨이브가 바뀌어도 게이지는 유지돼.</p>
 <details class="extra42"><summary>재앙 10종 · 하나씩 연출 보기</summary><div class="plagueList45">${calamities45.map(([name,color],k)=>`<button style="--plague45:${color}" onclick="watchMoses45(2,${k})"><b>${String(k+1).padStart(2,'0')} ${name}</b><span class="plaguePower46">${calamityNote46(k)}</span></button>`).join('')}</div></details>`
}
const mosesTiming45=[[540,1580,2240],[960,2850,3600],[760,2320,3220]]
const clamp45=x=>Math.max(0,Math.min(1,x))
const smooth45=x=>{const z=clamp45(x);return z*z*(3-2*z)}
const rng45=(i,s=0)=>{const z=Math.sin(i*178.43+s*47.719+26.33)*43758.54;return z-Math.floor(z)}
function stampMoses45(kind,plague,awake){
 const name=kind===2?calamities45[plague][0]:mosesName45(kind,awake)
 const tone=kind===2?calamities45[plague][1]:kind?'#a5e6f8':'#d3d387'
 return `<aside class="mosesStamp45" style="--tone45:${tone}"><small>${kind===2?'열 가지 재앙 · '+(plague+1)+'번째 재앙':awake?'모세 · 각성':'모세 · '+(kind?'광역':'단일')}</small><b>${name}</b></aside>`
}
function watchMoses45(kind=0,plague=null,awake=false){
 if(!mosesSkills45[kind]||kind===2&&plague!=null&&!calamities45[plague])return
 if(kind===2&&plague==null)plague=plague45()
 const box=byId('skillRoom40'),[name,note,ref]=mosesSkills45[kind]
 const use3=typeof modeMoses143==='function'&&modeMoses143(box)
 box.disposeMoses143?.();box.disposeMoses143=null
 box.className='skillRoom40 mosesRoom45 showSea66'
 box.style.setProperty('--spell','#ae8057');box.style.setProperty('--rim40','#ffe2ba')
 box.innerHTML=`<header><div><small>모세 스킬 시연 · 재화 소모 없음</small><h2 id="skillTitle40">${name}</h2><p>${note}</p><small>${ref}</small></div><button onclick="this.closest('dialog').close()" aria-label="닫기">×</button></header>
 ${typeof choicesMoses143==='function'?choicesMoses143(use3,kind,plague,awake):''}
 <div class="sample40 mosesSample45${use3?' mosesView143':''}"><div class="sampleActor40">${previewActor136(13,awake)}</div><div class="sampleTarget40">${warrior(0)}</div></div>
 <div role="status" class="demoResult45">${kind===2?'재앙 결과: '+calamities45[plague][0]+' · '+calamityNote46(plague):mosesName45(kind,awake)}</div>
 <footer> <button onclick="watchMoses45(${kind},${kind===2?plague:'null'},${awake})">다시 재생</button>${kind===2?'<button onclick="watchMoses45(2)">다른 재앙 뽑기</button>':`<button onclick="watchMoses45(${kind},null,${!awake})">${awake?'기본':'각성'} 보기</button>`}</footer>
 ${picker67(kind,plague)}`
 box.scrollTop=0
 back69(box)
 if(!box.open)box.showModal()
 const stage=box.querySelector('.mosesSample45'),actor=stage?.querySelector('.sampleActor40'),target=stage?.querySelector('.sampleTarget40')
 if(!actor||!target)return
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 const plan=typeof judgment165==="function"&&judgment165(kind,plague,fastMode?2:1,reduced)
 const play=()=>{
  if(reduced)stage.insertAdjacentHTML('beforeend',stampMoses45(kind,plague,awake))
 renderMoses45(stage,actor,target,kind,plague,awake,fastMode?2:1,reduced,plan)
 if(!reduced&&s.fx){const a=mosesTiming45[kind];setTimeout(()=>{if(box.open&&stage.isConnected)mosesSound45(kind,plague)},plan?plan.hit/plan.pace:a[1]/(fastMode?2:1)+(actor.introDelay161||0))}
 }
 if(use3)mountMoses143(box,stage,actor,kind,fastMode?2:1,reduced,play,plan);else play()
}
function mosesSound45(kind,plague){
 if(!s.fx)return
 const base=kind===0?146:kind===1?53:plague===6?70:62+plague*11
 noteHz(base,.29,.045);noteHz(base*1.505,.38,.025);if(kind!==0)noteHz(base*.76,.48,.045)
}
// A small procedural renderer composites into the game's existing battlefield. No external art or asset requests.
function renderMoses45(host,actor,target,kind,plague,awake,pace,reduced,plan){
 if(kind===0&&!reduced&&typeof snakeFloor158==='function'&&actor.cue158?.()){snakeFloor158(host,actor,target);return}
 const box=host.getBoundingClientRect(),a=actor.getBoundingClientRect(),b=target.getBoundingClientRect()
 if(!box.width||!box.height)return
 const layer=document.createElement('canvas')
 layer.className='mosesLayer45';layer.setAttribute('aria-hidden','true')
 const w=box.width,h=box.height
 let low=plan?.low===true
 if(!plan)try{low=localStorage.getItem('sea66')==='low'}catch{}
 const dpr=!reduced&&typeof arenaCanvasDpr170==='function'?arenaCanvasDpr170(w,h,1550000,low):Math.min(2,window.devicePixelRatio||1,Math.sqrt(1550000/(w*h)))
 layer.width=Math.round(w*dpr);layer.height=Math.round(h*dpr);host.append(layer)
 const g=layer.getContext('2d')
 if(!g){layer.remove();return}
 g.scale(dpr,dpr)
 if(!reduced&&typeof staff71==='function')staff71(actor,kind,plan?.hit||mosesTiming45[kind][1],pace)
 const ctx={g,w,h,target,ax:a.left-box.left+a.width*.59,ay:a.top-box.top+a.height*.59,
  bx:b.left-box.left+b.width*.51,by:b.top-box.top+b.height*.56,aw:awake}
 if(plan)return drawJudgment165(host,actor,ctx,plan)
 if(kind===1&&!reduced&&typeof partSea66==='function'){
  partSea66(host,actor,target,ctx,pace);return
 }
 if(kind!==1&&!reduced&&typeof signs67==='function'){
  signs67(host,actor,target,ctx,kind===0?10:plague,pace,mosesTiming45[kind]);return
 }
 const end=mosesTiming45[kind][2]
 const finish=!reduced&&typeof prepareImpact56==='function'&&prepareImpact56(host,actor,
  {g,w,h,a:aimXY47(box,actor),b:aimXY47(box,target)},
  {i:13,skill:true,hit:mosesTiming45[kind][1],end,pace,awake:awake||kind===2,
   color:kind===2?calamities45[plague][1]:kind?'#5be7ff':'#d4df70',motif:kind===0?'green':kind===1?'water':'storm'})
 const now=performance.now()
 function draw(ms){
  const t=clamp45(ms/end),alpha=reduced?1:Math.min(1,(1-t)*7)
  g.clearRect(0,0,w,h)
  g.save();g.globalAlpha=alpha
  if(kind===0)snakeDraw45(ctx,t)
  else if(kind===1)seaDraw45(ctx,t)
  else calamityDraw45(ctx,t,plague)
  g.restore()
  if(finish)finish(ms)
 }
 if(reduced){draw(end*.67);return}
 function frame(ms){
  if(!layer.isConnected)return
  const elapsed=(ms-now)*pace
  if(elapsed>=end){layer.remove();return}
  draw(elapsed);requestAnimationFrame(frame)
 }
 if(typeof actor.animate==='function')actor.animate([
  {transform:'translate(0,0) rotate(0)'},{transform:'translate(-8px,3px) rotate(-5deg)',offset:.21},
  {transform:'translate(7px,-4px) rotate(3deg)',offset:.4},{transform:'translate(0,0) rotate(0)'}
 ],{duration:Math.min(end,1300)/pace})
 requestAnimationFrame(frame)
}
function lineM45(g,points,color,width){
 if(points.length<2)return
 g.beginPath();g.moveTo(...points[0]);for(const p of points.slice(1))g.lineTo(...p)
 g.strokeStyle=color;g.lineWidth=width;g.stroke()
}
function ellipseM45(g,x,y,rx,ry,color){
 if(rx<=0||ry<=0)return
 g.beginPath();g.ellipse(x,y,rx,ry,0,0,2*Math.PI);g.fillStyle=color;g.fill()
}
function mistM45(g,x,y,r,color){
 const grd=g.createRadialGradient(x,y,0,x,y,Math.max(1,r));grd.addColorStop(0,color);grd.addColorStop(1,'transparent')
 ellipseM45(g,x,y,r,r,grd)
}
function snakeDraw45(c,t){
 const {g,ax,ay,bx,by,w,aw}=c,dir=bx>=ax?1:-1
 const launch=smooth45((t-.15)/.29),coil=smooth45(t/.22),impact=smooth45((t-.42)/.24)
 const x=ax+(bx-ax)*launch,y=ay+(by-ay)*launch-Math.sin(launch*Math.PI)*c.h*.11+5*(1-impact)
 const length=Math.min(142,w*.23)*(coil*.83+.17),wave=Math.min(17,w*.035)
 const points=Array.from({length:33},(_,i)=>{
  const u=i/32,k=i*.46-t*28
  return [x-dir*length*u,y+Math.sin(k)*wave*u*(1-.3*impact)+u*11]
 })
 g.lineJoin='round';g.lineCap='round'
 const scale=aw?'#dec975':'#9a9d59',belly=aw?'#93824f':'#5a6240'
 const wood=1-smooth45((t-.08)/.15)
 if(wood>.01){
  g.save();g.globalAlpha*=wood
  lineM45(g,[[ax-10,ay+44],[ax+7,ay-37],[ax+14,ay-60],[ax+28,ay-64],[ax+33,ay-56]],'#27201d',10)
  lineM45(g,[[ax-11,ay+43],[ax+5,ay-33],[ax+13,ay-60],[ax+28,ay-64]],'#ae835a',4)
  g.restore()
 }
 g.save();g.globalAlpha*=coil
 for(let i=points.length-1;i>0;i--){
  const [x1,y1]=points[i],p=points[i-1],n=1-i/points.length,thick=2+10*n
  lineM45(g,[[x1,y1+7],p.map((v,k)=>k?v+7:v)],'#10121088',thick+2)
  lineM45(g,[[x1,y1],p],'#202724',thick+2)
  lineM45(g,[[x1,y1],p],i%3?belly:scale,thick)
  ellipseM45(g,x1,y1-1.8,thick*.27,thick*.30,i%3===0?'#c4b578':'#77824d')
  if(i%2===0)lineM45(g,[[x1-1,y1-thick*.20],[x1+1,y1+1]],'#e1d5a270',.8)
 }
 g.translate(...points[0]);g.scale(dir,1)
 g.beginPath();g.moveTo(-7,-6);g.quadraticCurveTo(2,-12,13,-4);g.lineTo(18,1);g.lineTo(10,7);g.quadraticCurveTo(0,8,-8,5);g.closePath();g.fillStyle=scale;g.fill();g.strokeStyle='#18201a';g.lineWidth=2;g.stroke()
 ellipseM45(g,7,-3,2.7,2.4,'#ffdf8b');ellipseM45(g,7.7,-3,.9,2,'#1d1513')
 if(launch>.68&&!impact){lineM45(g,[[13,4],[28,5],[33,2]],'#b24b54',1.4);lineM45(g,[[28,5],[32,9]],'#b24b54',1.3)}
 g.restore()
 for(let i=0;i<28;i++){const v=clamp45((t-.37)*4),p=rng45(i,2)*6.28,r=v*(14+rng45(i,1)*53);ellipseM45(g,bx+Math.cos(p)*r,by+Math.sin(p)*r+v*v*18,1.1+rng45(i)*2,1.1,'hsla(53,58%,68%,'+(v*(1-v)*1.8)+')')}
}
function seaDraw45(c,t){
 const {g,w,h,by,bx,aw}=c
 const sep=smooth45(t/.31),fall=smooth45((t-.47)/.33),floor=h*.94
 const glow=g.createLinearGradient(0,0,0,h);glow.addColorStop(0,'#091c33b0');glow.addColorStop(1,'#041c2b20');g.fillStyle=glow;g.fillRect(0,0,w,h)
 const endX=w*.52,endY=h*.25,left=-(w*.14)*fall,right=w*(1+.12*fall)
 g.beginPath();g.moveTo(w*.40,floor);g.lineTo(endX,endY);g.lineTo(w*.62,floor);g.closePath();g.fillStyle='#dfc69c68';g.fill()
 for(let i=0;i<27;i++){const u=rng45(i,5),v=rng45(i,2),y=endY+(floor-endY)*u,span=w*.11*u;
  ellipseM45(g,endX+(v-.5)*span*2,y,1+u*4,.75+u,'#c7ac8490')}
 for(const side of [-1,1])for(let k=0;k<7;k++){
  const depth=k/7,pts=[],base=side<0?left:right
  for(let i=0;i<40;i++){
   const u=i/39,z=Math.pow(u,.82),y=endY+(floor-endY)*z
   const corridor=sep*w*(.033+z*.16)
   const surge=fall*Math.max(0,Math.min(1,(y/h-.26)*3))*w*.24
   const x=endX+side*(corridor-surge+depth*w*.48*z)+Math.sin(i*.6+t*19+k*.82)*(.9+z*10)
   const y2=y-h*(.21+.15*z)*sep+z*(fall*h*.2)+Math.sin(i*.34-t*20+k)*5
   pts.push([x,y2])
  }
  const grad=g.createLinearGradient(0,h*.1,0,h*.99)
  grad.addColorStop(0,aw?'#acdedd':'#89cfe1');grad.addColorStop(.25,'#2d8899af');grad.addColorStop(.65,'#113b57fa');grad.addColorStop(1,'#071b38')
  g.beginPath();g.moveTo(base,0);for(const p of pts)g.lineTo(...p);g.lineTo(base,h);g.closePath();g.fillStyle=grad;g.fill()
  lineM45(g,pts,k%3?'#9be2ecc0':'#dcffffd8',k%3?1.2:2.2)
 }
 for(let i=0;i<115;i++){
  const birth=rng45(i,9)*.67,life=clamp45((t-birth)*3),y=h*(.12+rng45(i,3)*.6),side=i%2?1:-1
  if(!life||life===1)continue
  const rx=(rng45(i,5)*.32+.10)*w*(1-fall*.72)
  const x=endX+side*(rx+life*w*.14)-fall*(endX-bx)*.46
  ellipseM45(g,x,y-life*28+life*life*67,1+rng45(i)*3.8,1+life*.9,'rgba(219,251,255,'+((1-life)*.72)+')')
 }
 if(fall>.18)mistM45(g,bx,by,w*.22,'#dcf9fcb8')
}
function calamityDraw45(c,t,k){
 const {g,w,h,bx,by}=c,[,tone]=calamities45[k]
 const enter=smooth45(t/.35),pulse=smooth45((t-.33)/.38)
 const veil=g.createLinearGradient(0,0,0,h);veil.addColorStop(0,'#130d1de9');veil.addColorStop(1,k===0?'#60162a82':'#15122285')
 g.save();g.globalAlpha*=enter;g.fillStyle=veil;g.fillRect(0,0,w,h);g.restore()
 if(k===0){
  for(let band=0;band<8;band++){
   const y=h*(.52+band*.067),amp=7+band*1.6
   const ps=Array.from({length:41},(_,i)=>[i*w/40,y+Math.sin(i*.51+band-t*23)*amp+(1-enter)*h*.6])
   const grd=g.createLinearGradient(0,y-amp,0,y+amp+24);grd.addColorStop(0,'#f68f927e');grd.addColorStop(.2,'#9d324bde');grd.addColorStop(1,'#310f20ef')
   g.beginPath();g.moveTo(...ps[0]);for(const p of ps.slice(1))g.lineTo(...p);g.lineTo(w,h);g.lineTo(0,h);g.closePath();g.fillStyle=grd;g.fill()
   lineM45(g,ps,'#ffadb260',1.1)
  }
  for(let i=0;i<35;i++){const u=rng45(i,2),v=Math.sin(i+t*13);ellipseM45(g,u*w,h*(.64+rng45(i,4)*.36)+v*4,2+u*4,1.3,'#e4a0a89a')}
 }else if(k===1){
  for(let i=0;i<19;i++){
   const lag=rng45(i,4)*.39,age=clamp45((t-lag)*2.1),hop=Math.abs(Math.sin(age*Math.PI*3))
   if(!age)continue
   const x=(rng45(i,2)*.48+age*.54)*w,y=(.68+rng45(i,3)*.30)*h-hop*h*.17,sz=6+rng45(i,0)*12
   ellipseM45(g,x,y+8,sz*1.35,3,'#162117a0');ellipseM45(g,x,y,sz,sz*.5,'#6d8950')
   ellipseM45(g,x+sz*.41,y-sz*.29,sz*.48,sz*.36,'#96b267')
   ellipseM45(g,x+sz*.64,y-sz*.47,2,2,'#dfe5a4');ellipseM45(g,x+sz*.69,y-sz*.47,.9,1.4,'#221c21');
   lineM45(g,[[x-sz*.8,y],[x-sz*1.3,y+5],[x-sz*.97,y+10]],'#b7ba65',2.4)
   lineM45(g,[[x+sz*.2,y+4],[x+sz*.6,y+9],[x+sz,y+8]],'#9fb16d',1.6)
  }
 }else if([2,3,7].includes(k)){
  const n=k===2?144:k===3?74:64
  for(let i=0;i<n;i++){
   const v=rng45(i,8),speed=k===7?.95:k===3?.52:.23
   const x=((rng45(i,3)+t*speed+Math.sin(t*13+i)*.065)%1.18+.07)*w
   const y=k===2?h*(.63+.31*v)-enter*Math.sin(4*t+i)*h*.24:h*(.15+.7*v)+Math.cos(t*19+i*.42)*h*.14
   const sz=(k===7?4.7:k===3?2.3:1.2)+v*(k===7?5:1.8)
   g.save();g.translate(x,y);g.rotate(k===7?-.32:Math.sin(t*16+i)*1.05)
   ellipseM45(g,0,0,sz,sz*.47,k===7?'#6a532f':k===2?'#ccac7b':'#272225')
   const wing=1.3+Math.abs(Math.cos(t*70+i))*sz
   if(k!==2){ellipseM45(g,-1,-wing*.43,sz*.95,wing*.43,k===7?'#d8bd7286':'#ddd4b27e');ellipseM45(g,-1,wing*.4,sz*.90,wing*.4,'#c5c2ae69')}
   if(k===7){lineM45(g,[[-1,1],[-sz*.7,sz],[-sz*1.35,sz*.6]],'#d4bd77',1);lineM45(g,[[sz*.6,0],[sz*1.4,-4]],'#e9db9a',1)}
   g.restore()
  }
 }else if(k===4||k===5){
  for(let i=0;i<56;i++){
   const u=rng45(i,2),v=rng45(i,3),r=6+rng45(i,4)*38,xx=u*w+(t-.6)*70
   const yy=h*(.81+.2*v)-enter*(k===4?15+v*70:35+v*130)
   if(i%4===0)mistM45(g,xx,yy,r,k===4?'#aa9b656e':'#b4545277')
   else ellipseM45(g,xx+Math.sin(t*17+i)*16,yy,1+i%3,1+v*2,k===4?'#d4ba8775':'#e6a2838c')
  }
  if(k===5)for(let i=0;i<17;i++){const r=3+rng45(i)*6,x=bx+(rng45(i,1)-.5)*w*.19,y=by+(rng45(i,2)-.5)*h*.62;mistM45(g,x,y,r*2,'#a6534aab');ellipseM45(g,x,y,r*pulse,r*pulse*.7,'#e294727f')}
  else for(let i=0;i<6;i++)lineM45(g,[[w*(.05+i*.13),h*.83],[w*(.10+i*.13),h*.80],[w*(.15+i*.13),h*.83]],'#c4b08d5c',2.4)
 }else if(k===6){
  for(let i=0;i<72;i++){
   const u=rng45(i,1),v=(rng45(i,2)+t*(1+rng45(i,3)*1.8))%1,x=w*(u+.14-v*.26),y=v*h,sz=1+rng45(i,5)*4
   const char=i%9===0
   lineM45(g,[[x+13,y-33],[x,y]],char?'#ffac7a90':'#a6d8ed99',char?2.1:1.2)
   ellipseM45(g,x,y,sz,sz*.8,char?'#ffd597':'#eefbff');if(char)mistM45(g,x,y,17,'#ff7f49a4')
  }
  if(t>.27&&t<.65){
   const x=w*.75,p=[[x+h*.12,0],[x-h*.03,h*.22],[x+h*.06,h*.31],[x-h*.16,h*.53]]
   lineM45(g,p,'#dce9ff69',11);lineM45(g,p,'#f3faff',2.3)
  }
 }else if(k===8){
  const darkness=g.createRadialGradient(bx,by,8,bx,by,w*.72);darkness.addColorStop(0,'#2d24366e');darkness.addColorStop(.33,'#100d20d8');darkness.addColorStop(1,'#03030dfc')
  g.fillStyle=darkness;g.fillRect(0,0,w,h)
  for(let i=0;i<11;i++){const x=rng45(i,4)*w,y=(.13+rng45(i,1)*.53)*h;ellipseM45(g,x,y,1.2,1.3,'#afadc489')}
 }else{
  for(let i=0;i<9;i++){
   const x=w*(.13+i*.095),y=h*(.73+rng45(i,4)*.18),burn=Math.max(0,1-smooth45((t-.28-i*.04)*10))
   ellipseM45(g,x,y+13,10,3,'#2a181a')
   g.fillStyle='#9f7755';g.fillRect(x-2,y-1,4,14)
   if(burn>.03){mistM45(g,x,y-6,26*burn,'#f5a65d91');ellipseM45(g,x+Math.sin(i+t*25),y-6,2.4*burn,6.8*burn,'#ffe3a8')}
   else for(let j=0;j<6;j++)mistM45(g,x+Math.sin(t*12+j)*j,y-j*7,4+j*2,'#afbac62d')
  }
  const gate=Math.max(14,h*.18),x=bx-gate*.46,y=by-gate*.7
  g.strokeStyle='#89607c93';g.lineWidth=2;g.beginPath();g.moveTo(x,y+gate*2);g.lineTo(x,y);g.lineTo(x+gate,y);g.lineTo(x+gate,y+gate*2);g.stroke()
 }
 if(k!==8&&k!==9&&pulse>.01)mistM45(g,bx,by,h*.32,tone+(k===6?'70':'42'))
}
