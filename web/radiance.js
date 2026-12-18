// Rendering and replay are deliberately independent of currency and inventory.
function stars28(n){
 return Array.from({length:n},(_,i)=>`<i style="--theta:${i*137.5}deg;--far:${24+i*13%47}vmax;--delay:${i*43%390}ms;--size:${1+i%3}px"></i>`).join('')
}
function seal28(){
 return `<svg viewBox="-160 -160 320 320" aria-hidden="true" fill="none" stroke="currentColor">
 <circle r="145"/><circle r="139" stroke-dasharray="1 5" stroke-width="6"/><circle r="127"/><circle r="94"/>
 ${Array.from({length:12},(_,n)=>`<g transform="rotate(${30*n})"><path d="M-32 -122Q0 -95 32 -122L0 -148Z"/><path fill="currentColor" d="M0 -139L4 -127 0 -118 -4 -127Z"/><path d="M0 -121L24 -70 -24 -70Z"/></g>`).join('')}
 <circle r="68" stroke-dasharray="42 12"/><circle r="64"/></svg>`
}
function previewDraw28(gear=false){
 const list=Array.from({length:10},(_,j)=>{
  if(gear){const k=[1,0,3,1,4,0,2,5,1,6][j],name=ranks[k]+' · '+weapons[j%7]
   return {title:name,rank:k,art:relic(name),tone:colors[k],note:'장비 예시'}}
  const i=[7,3,8,6,5,4,19,10,18,13][j],rank=tier26(i)
  return {title:tiers26[rank]+' · '+allies[i][0],i,rank,art:cardArt24(i),tone:tints26[rank],note:'동료 예시'}
 })
 vision28(byId('moment'),list,gear,true)
}
function vision28(el,list,gear,demo=false){
 const best=list.reduce((a,b)=>a.rank>b.rank?a:b),many=list.length>1,peak=best.rank===(gear?6:3),high=best.rank>=(gear?4:2)
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 const reveal=peak?2220:high?1860:1490
 const title=gear?'성전의 무기고':'부르심의 문'
 const cards=list.map((r,j)=>`<div class="leaf28 ${r===best?'prime28':''}" style="--tint:${r.tone};--flip:${reveal+135*j}ms"><div class="back28">✦</div><div class="front28">${r.art}<b>${r.title}</b><small>${r.note}</small></div></div>`).join('')
 const center=gear?chestArt():'<svg viewBox="0 0 80 100" fill="none" stroke="currentColor" stroke-width="2"><path d="M40 3L71 50 40 97 9 50Z" fill="#171531"/><path d="M40 14L60 50 40 86 20 50ZM9 50H71M40 3V97"/><path fill="#fffad3" d="M40 23L44 45 57 50 44 55 40 77 36 55 23 50 36 45Z"/></svg>'
 const note=gear?best.note:peak?'“'+linesComp19[best.i]+'”':allies[best.i][1]+' · '+signatures[best.i][0]
 const delay=reveal+(many?1950:700)
 el.className='vision28'+(peak?' zenith28':'')
 el.style.setProperty('--hue',best.tone)
 el.style.setProperty('--open',reveal+'ms')
 el.innerHTML=`<div class="sky28" aria-hidden="true"><div class="dial28">${seal28()}</div><div class="key28">${center}</div><div class="shaft28"></div><div class="nova28">${stars28(high?72:40)}</div><div class="ring28"></div></div>
 <header>${demo?'연출 미리보기 · 소모 및 지급 없음':title}</header>
 <section class="award28 ${many?'multi28':''}">${many?`<div class="array28 draws28">${cards}</div>`:`<div class="solo28 prize28">${best.art}</div>`}
 <div class="text28" style="--show:${reveal+(many?1550:310)}ms"><small>${many?'✦　10연속　/　최고 등급':best.note}</small><h2 id="momentTitle">${best.title}</h2><p>${note}</p></div></section>
 <footer><button class="gold" type="button" autofocus>건너뛰기</button>${demo||gear?'':fusionRoute29(list)}<button class="again28" type="button">다시 보기</button>${el.id==='moment'&&!demo?'<button class="hall28" type="button">뽑기로</button>':''}</footer>`
 const btn=el.querySelector('button'),timers=[]
 let ready=false
 const clear=()=>timers.forEach(clearTimeout)
 const at=(ms,fn)=>timers.push(setTimeout(()=>{if(el.open&&btn===el.querySelector('button'))fn()},ms))
 function finish(skip){
  clear();ready=true
  if(skip)el.classList.add('skip28')
  el.classList.add('ready28');btn.textContent='확인'
 }
 btn.onclick=()=>{if(ready)el.close();else finish(true)}
 if(el.querySelector('.again28')!==btn)el.querySelector('.again28').onclick=()=>{clear();vision28(el,list,gear,demo)}
 const hall=el.querySelector('.hall28')
 if(hall&&hall!==btn)hall.onclick=()=>{el.close();summon25()}
 el.onclose=()=>{clear();if(!el.open&&btn===el.querySelector('button')){el.replaceChildren();el.className=''}el.onclose=null}
 if(!el.open)el.showModal()
 if(reduced){finish(true);return}
 at(delay,()=>finish(false))
 if(!s.fx)return
 noteHz(98,.6,.055)
 for(const [ms,hz] of [[250,147],[580,220],[reveal-540,294],[reveal-320,440],[reveal,73],[reveal+80,587],[reveal+240,880],[reveal+390,1175]]){
  at(ms,()=>{if(s.fx)noteHz(hz,hz<100?.87:.42,.044)})
 }
 if(many)list.forEach((r,n)=>at(reveal+135*n+220,()=>{if(s.fx)noteHz(329.63*2**((n+r.rank)/12),.22,.028)}))
}

const tint28=['#ffda70','#ffe89b','#8edbff','#56dfff','#ffb85f','#ffc260','#ffb678','#ffce85','#fca9e3','#8fff85','#83ff9b','#68edff','#fff199','#38d8ff','#ce9aff','#ffd77d','#fe8aaa','#8abeff','#ff6b21','#ffdb91','#ff3363','#ffaf51','#ff8ccc','#ff8c32','#54ceff','#bd89ff','#ffe6a4','#71ffe4','#98ffb8','#aadeff','#66ffd2','#b39aff']
const kind28=['beam','leaf','ward','net','quake','stone','leaf','ward','net','leaf','leaf','ward','sky','sea','ward','beam','beam','echo','fire','leaf','net','quake','echo','fire','sea','ward','quake','echo','leaf','arrow','beam','quake']
const clamp28=v=>Math.max(0,Math.min(1,v))
function paint28(c,w,h,t,id,source,dest,burst,pair){
 const [x,y]=source,[u,v]=dest,kind=kind28[id],color=duos27[pair]?.[3]||tint28[id]
 const tau=Math.PI*2,unit=Math.min(w*.43,h),s=unit*(burst?1.12:.88)
 const p=clamp28(t/.46),q=clamp28((t-.46)/.54),fade=clamp28((1-t)*4),pulse=Math.sin(Math.PI*p)
 const line=(pts,tone,width,alpha=1)=>{
  c.globalAlpha=clamp28(alpha)*fade;c.strokeStyle=tone;c.lineWidth=width;c.beginPath()
  pts.forEach(([a,b],i)=>i?c.lineTo(a,b):c.moveTo(a,b));c.stroke()
 }
 const oval=(a,b,r,z,alpha,tone=color,angle=0)=>{
  c.globalAlpha=clamp28(alpha)*fade;c.strokeStyle=tone;c.lineWidth=Math.max(1,s/145);c.beginPath()
  c.ellipse(a,b,r,z,angle,0,tau);c.stroke()
 }
 const glow=(a,b,r,tone,alpha)=>{
  if(r<=0)return
  const g=c.createRadialGradient(a,b,0,a,b,r)
  g.addColorStop(0,'#fffff6');g.addColorStop(.24,tone);g.addColorStop(1,tone+'00')
  c.globalAlpha=clamp28(alpha)*fade;c.fillStyle=g;c.fillRect(a-r,b-r,r*2,r*2)
 }
 c.save();c.globalCompositeOperation='lighter';c.lineCap='round';c.lineJoin='round'
 glow(x,y,s*.39,color,pulse*.9)
 for(let j=0;j<3;j++)oval(x,y+s*.09,s*(.09+.17*p),s*.055,pulse,color,p*3+j*1.047)
 for(let j=0;j<28;j++){
  const a=j*2.4+p*2,r=s*(1-p)*(.15+j%7*.04)
  line([[x+Math.cos(a)*r,y+Math.sin(a)*r],[x+Math.cos(a)*r*.82,y+Math.sin(a)*r*.82]],color,1.6,pulse)
 }
 if(kind==='fire'||kind==='sky'){
  for(let j=-3;j<=3;j++){
   const a=u+j*s*.098,b=v+s*.14,m=clamp28(p-Math.abs(j)*.07)
   const top=-h*.6+(b+h*.6)*m
   line([[a+s*.15,-20],[a,top]],color,kind==='fire'?s*.085:3,.65*(1-q))
   line([[a+s*.15,-20],[a,top]],'#fff7ca',s*.012,1-q)
   glow(a,top,s*.145,color,1-q)
  }
  if(kind==='fire'&&q>0)for(let j=0;j<35;j++){
   const z=(j*.381+q*1.7)%1
   glow(u+s*(Math.sin(j*21)*.24+.03*Math.sin(10*z)),v+s*(.15-z*.64),s*(.12-.08*z),'#ff520b',(1-z)*(1-q))
  }
 }else if(kind==='quake'){
  for(let j=0;j<10;j++){
   const a=j*tau/10,pts=[[u,v+s*.14]]
   for(let n=1;n<9;n++){
    const r=s*n*.095*clamp28((p-.6)*2.5+q)
    pts.push([u+r*Math.cos(a+.13*Math.sin(n*8+j)),v+s*.14+r*.4*Math.sin(a+.18*Math.sin(n*5))])
   }
   line(pts,color,5,1-q);line(pts,'#fff',1.4,.9-q)
  }
  c.globalCompositeOperation='source-over'
  for(let j=0;j<33;j++){
   const z=clamp28((t-.36)*1.8),r=3+j%11
   c.globalAlpha=fade*z*4>1?1:fade*z*4
   c.save();c.translate(u+s*(j%2?1:-1)*z*(.07+j%7*.09),v+s*(.18-z*(1-z)*(1+j%5*.38)+z*z*.38));c.rotate(j+z*7)
   c.fillStyle='#614039';c.fillRect(-r,-r,r*2,r*1.6);c.fillStyle=color;c.fillRect(-r,-r,r*2,2);c.restore()
  }
  c.globalCompositeOperation='lighter'
 }else if(kind==='leaf'||kind==='ward'){
  for(let j=0;j<6;j++){
   const a=j*tau/6+t*2,r=s*(.09+.19*p)
   const at=[u+r*Math.cos(a),v+r*Math.sin(a)]
   if(kind==='ward'){
    line([at,[u+r*Math.cos(a+tau/6),v+r*Math.sin(a+tau/6)]],color,4,p)
    line([at,[u,v]],color,1,.54*p)
   }
   glow(...at,s*.08,color,p)
  }
  for(let j=0;j<25;j++){
   const z=(t+j*.167)%1,a=u+s*.27*Math.sin(j*28+z*2),b=v+s*(.35-.85*z)
   line([[a,b],[a,b+s*.1]],color,1.8,Math.sin(z*Math.PI))
   oval(a,b,s*.018,s*.006,p,color,z*7)
  }
  oval(u,v,s*.29*p,s*.29*p,.8)
 }else if(kind==='net'||kind==='echo'||kind==='sea'){
  for(let n=0;n<7;n++){
   const m=clamp28(p*1.5-n*.09),a=x+(u-x)*m,b=y+(v-y)*m
   if(kind==='net'){
    const r=s*.25*m
    for(const dir of [-1,1])line([[a-r,b+dir*(n-3)*r/3],[a+r,b-dir*(6-n)*r/4]],color,1.6,1-q)
   }else oval(a,b,s*(.05+m*.16+q*.24),s*(.08+m*.23+q*.17),.55*(1-q),color,n*.18)
  }
 }else{
  const paths=kind==='arrow'?3:kind==='stone'?1:5
  for(let j=0;j<paths;j++){
   const m=clamp28(p*1.2-j*.045),trail=[]
   for(let n=0;n<=18;n++){
    const z=clamp28(m-(18-n)*.022)
    trail.push([x+(u-x)*z,y+(v-y)*z+s*Math.sin(z*Math.PI)*(kind==='stone'?-.35:(j-(paths-1)/2)*.145)])
   }
   line(trail,color,9,.42*(1-q));line(trail,'#fff6c4',2.4,1-q)
   const [a,b]=trail[18];glow(a,b,s*.095,color,1-q)
   if(kind==='arrow')line([[a-19,b-8],[a,b],[a-19,b+8]],'#ffffff',3,1-q)
   if(kind==='stone')oval(a,b,s*.034,s*.03,1-q,'#fff')
  }
 }
 if(t>=.46){
  glow(u,v,s*(.19+.38*q),color,1-q*1.9)
  for(let n=0;n<3;n++)oval(u,v,s*(.07+.48*q+n*.03),s*(.06+.39*q),.98-q,n===1?'#fff':color,n*.68)
  for(let j=0;j<(burst?100:54);j++){
   const a=j*2.399,r=s*(.14+j%11*.068),z=1-(1-q)**3
   const point=m=>[u+r*Math.cos(a)*m,v+r*Math.sin(a)*m+s*.33*q*q]
   line([point(z),point(z*(.73+.24*q))],j%4?color:'#fff',1+j%3,1-q)
  }
 }
 c.restore()
}
function launch28(stage,id,actor,target,burst,pair,pace){
 const w=stage.clientWidth,h=stage.clientHeight
 if(!w||!h)return
 const canvas=document.createElement('canvas'),scale=Math.min(1.6,window.devicePixelRatio||1)
 canvas.className='magic28';canvas.width=w*scale;canvas.height=h*scale
 const c=canvas.getContext('2d')
 if(!c)return
 stage.append(canvas);c.scale(scale,scale)
 const point=node=>[node.offsetLeft,node.offsetTop-h*.055]
 const from=point(actor),to=point(target),start=performance.now()
 const frame=now=>{
  const t=Math.max(0,(now-start)*pace/1080)
  if(t>=1||!stage.isConnected||!canvas.isConnected){canvas.remove();return}
  c.clearRect(0,0,w,h);paint28(c,w,h,t,id,from,to,burst,pair)
  requestAnimationFrame(frame)
 }
 requestAnimationFrame(frame)
}
function hit28(stage,burst,pace){
 stage.animate([{transform:'scale(1)'},{transform:'scale('+(burst?1.065:1.028)+') translateX(-.6%)',offset:.17},{transform:'scale(1.024) translateX(.5%)',offset:.54},{transform:'none'}],{duration:330/pace})
}
function trial28(i){
 const box=byId('screen24'),support=!allies[i][4]
 box.innerHTML=`<div class="demoStage28"><div class="ally28">${figure(i,false,true)}</div><div class="rival28">${warrior(0)}</div><b>${allies[i][0]}　·　${allies[i][1]}</b><small>스킬 미리보기　 /　 눌러서 닫기</small></div>`
 if(!box.open)box.showModal()
 const stage=box.querySelector('.demoStage28'),actor=stage.querySelector('.ally28'),foe=stage.querySelector('.rival28')
 const target=support?actor:foe,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
 if(!reduce)launch28(stage,i,actor,target,true,-1,.55)
 castMiracle(stage,i,.55,true,reduce,target,actor)
 if(s.fx)noteHz(164,.45)
 setTimeout(()=>{
  if(!box.open||!stage.isConnected)return
  if(!reduce)hit28(stage,true,.7)
  if(s.fx)noteHz(98,.48)
 },900)
 setTimeout(()=>{if(box.open&&stage.isConnected)box.close()},2300)
}
