const art165={}
function loadArt165(name,version=165){
 if(typeof Image==='undefined')return
 if(!art165[name]){
  const img=new Image()
  img.src=name+version+'.webp';art165[name]=img
 }
 return art165[name]
}
// The battle owns damage. This clock only remaps the existing plague clip and its contact cue.
function judgment165(kind,k,pace,reduced){
 if(reduced||kind!==2||k!==6&&k!==8&&k!==9)return null
 const finalSign=k===9,dark=k===8,cut=typeof cutEnabled160==='undefined'||cutEnabled160
 const skip=cut?0:900,hit=(finalSign?3400:dark?3200:3300)-skip
 let low=false
 try{low=localStorage.getItem('sea66')==='low'}catch{}
 const scene=dark||finalSign?'dark':'hail'
 const sky=cut&&loadArt165(scene+'Sky'),moses=cut&&loadArt165(scene+'Moses'),sheet=!dark&&!finalSign&&loadArt165('ice')
 const mist=(dark||finalSign)&&loadArt165('smoke',166)
 const effects=dark||finalSign?[]:['trail','crater','smoke','fire'].map(name=>loadArt165(name,166))
 return {finalSign,mist,effects,sky,moses,sheet,dark,cut,skip,low,hit,pace,end:hit+900,clock:{
  clipMs(ms){const t=ms*pace;return t<hit?t*2320/hit:Math.min(3220,2320+t-hit)}
 }}
}

function drawJudgment165(host,actor,c,plan){
 const {g,w,h,ax,ay,bx,by}=c,{finalSign,dark,cut,skip,low,hit,pace,end}=plan
 const start=performance.now(),u=Math.min(w/2,h),tau=2*Math.PI
 const clamp=x=>Math.max(0,Math.min(1,x))
 const ease=x=>{x=clamp(x);return x*x*(3-2*x)}
 const rand=i=>{const a=Math.sin(i*71.43+14)*9725;return a-Math.floor(a)}
 let root,title,last=-100,previous=-1
 if(cut){
  root=document.createElement('div');root.className='sea66';root.setAttribute('aria-hidden','true')
  title=document.createElement('div');title.className='cut66 moses139 plague139'
  root.style.zIndex='23'
  title.style.background='linear-gradient(90deg,transparent 45%,#020a1a72 72%,#030818ad)'
  title.style.boxShadow='none'
  if(finalSign){title.style.alignItems='end';title.style.paddingBottom='5%';title.style.boxSizing='border-box'}
  title.style.fontSize=Math.min(h*.12,w*.047)+'px'
  title.style.setProperty('--aura',finalSign?'#ff7054':dark?'#ffce78':'#b4eaff')
  title.innerHTML='<div><small>모세　✦　'+(finalSign?'열 번째':dark?'아홉 번째':'일곱 번째')+' 재앙</small><strong>'+(finalSign?'장자의 재앙':dark?'깊은 흑암':'우박과 불')+'</strong><span>출애굽기 '+(finalSign?'12:29–30':dark?'10:21–23':'9:22–26')+'</span></div>'
  root.append(title);host.append(root)
 }
 function disk(x,y,r,color){
  g.fillStyle=color;g.beginPath();g.arc(x,y,r,0,tau);g.fill()
 }
 function glow(x,y,r,color){
  const fill=g.createRadialGradient(x,y,0,x,y,r)
  fill.addColorStop(0,color);fill.addColorStop(1,color.slice(0,7)+'00')
  g.fillStyle=fill;g.fillRect(x-r,y-r,2*r,2*r)
 }
 function line(x,y,X,Y,color,width){
  g.strokeStyle=color;g.lineWidth=width;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()
 }
 function bolt(x,y,X,Y,seed,color,width){
  g.beginPath();g.moveTo(x,y)
  for(let i=1;i<=18;i++){
   const t=i/18,q=Math.sin(Math.PI*t)*(rand(seed+i)-.5)*.16
   const a=x+(X-x)*t+(Y-y)*q,b=y+(Y-y)*t-(X-x)*q
   g.lineTo(a,b)
   if(i%5===0&&!low){g.lineTo(a+(Y-y)*q*2,b+(Y-y)*.09);g.lineTo(a,b)}
  }
  g.strokeStyle=color;g.lineWidth=width*4;g.save();g.globalAlpha*=.21;g.stroke();g.restore()
  g.strokeStyle=color;g.lineWidth=width;g.stroke()
 }
 // Cache six irregular ice silhouettes and their internal facets once per cast.
 const ice=finalSign||dark||plan.sheet?.naturalWidth?[]:Array.from({length:6},(_,n)=>{
  const tile=document.createElement('canvas');tile.width=tile.height=112
  const p=tile.getContext('2d'),points=[]
  for(let i=0;i<9;i++){
   const a=i*tau/9,r=38+rand(i+9*n)*15
   points.push([56+r*Math.cos(a)*(n===1?.56:1),56+r*Math.sin(a)])
  }
  for(let i=0;i<9;i++){
   const a=points[i],b=points[(i+1)%9],mid=[(a[0]+b[0]+38)/3,(a[1]+b[1]+35)/3]
   for(const [j,v] of [[0,[a,b,mid]],[1,[a,mid,[47,47]]],[2,[mid,b,[47,47]]]]){
    p.beginPath();for(const pt of v)p.lineTo(...pt);p.closePath()
    p.fillStyle=['#275582','#4387b2','#65b7da','#bcedff','#eeffff'][Math.min(4,Math.floor(rand(i*3+j+21*n)*3)+(a[1]<56?2:0))]
    p.fill();p.strokeStyle='#d9faffbb';p.lineWidth=1.6;p.stroke()
   }
  }
  return tile
 })
 function crystal(i,r){
  const img=plan.sheet
  if(img?.naturalWidth){
   const side=img.naturalWidth/3
   g.drawImage(img,i%3*side,Math.floor(i/3)*side,side,side,-r,-r,2*r,2*r)
  }else if(ice.length)g.drawImage(ice[i%6],-r,-r,r*2,r*2)
 }
 const [trail,crater,smoke,fire]=plan.effects
 const floor=Math.min(h*.91,by+u*.105)
 function tail(r,t,main){
  if(!trail?.naturalWidth)return false
  const length=r*(main?6.3:5.2)*(1+.055*Math.sin(t/46))
  const bands=main&&!low?16:1
  for(let j=0;j<bands;j++){
   const q=j/bands,dx=r*(1-q)*.23*Math.sin(q*7+t/73)
   g.drawImage(trail,0,trail.naturalHeight*q,trail.naturalWidth,trail.naturalHeight/bands,
    dx-r*1.62,(q-.805)*length,r*3.24,length/bands+.55)
  }
  return true
 }
 function debris(d){
  const p=clamp(d/800),radius=u*.39
  g.save();g.translate(bx,floor)
  if(crater?.naturalWidth){
   g.save();g.scale(1,.42);g.beginPath();g.arc(0,0,radius*ease((d+35)/250),0,tau);g.clip()
   g.globalAlpha*=.84;g.drawImage(crater,-radius,-radius,radius*2,radius*2);g.restore()
  }
  for(let j=0;j<(low?4:8);j++){
   const side=j%2?1:-1,x=side*u*(.046+rand(j)*.12)
   if(smoke?.naturalWidth&&d>60){
    const size=u*(.11+p*.29)*(.6+rand(j)*.4)
    g.save();g.globalAlpha*=.46*ease((d-60)/160)*(1-p)
    g.translate(x*(1+p*3),-u*p*(.08+.13*rand(j+3)));g.rotate(side*p)
    g.drawImage(smoke,-size/2,-size/2,size,size);g.restore()
   }
   if(fire?.naturalWidth&&d<610){
    const size=u*(.11+rand(j+15)*.2)*(1-ease(d/610))
    g.save();g.translate(x*(.7+p),0);g.rotate(side*(.24+.73*p+.11*Math.sin(d/57+j)))
    if(size>0)g.drawImage(fire,-size*.5,-size,size,size)
    g.restore()
   }
  }
  g.restore()
  for(let i=0;i<(low?12:40);i++){
   const a=i*2.4,v=u*(.16+.44*rand(i)),x=bx+Math.cos(a)*p*v,y=floor+u*p*p*.55-v*p
   line(x,y,x+Math.cos(a)*v*.034,y+(u*p-v)*.034,'#ffdc79',1.6)
  }
 }
 function hail(t,d,sx,sy){
  const charge=ease((t-1570)/330)*(1-ease((t-2160)/320))
  if(charge){
   g.save();g.globalAlpha*=charge
   glow(sx,sy,u*.31,'#79dfffcc');glow(sx,sy,u*.1,'#fff8ceff')
   if(t>1820)bolt(w*.54,0,sx,sy,Math.floor(t/85),'#ecffff',u*.006)
   if(t>2060)bolt(sx,sy,bx,.04*h,Math.floor(t/110),'#bdeaff',u*.004)
   g.restore()
  }
  for(let i=0;i<(low?18:58);i++){
   const x=rand(i)*w,y=((rand(i+78)+t/530)%1)*h
   line(x,y,x-u*.025,y+u*.055,'#b8e6ff50',1)
  }
  if(d<0&&d>-900){
   const approach=ease(1+d/900)
   g.save();g.translate(bx,floor);g.scale(1,.35);g.globalAlpha*=approach
   glow(0,0,u*(.05+.26*approach),'#090b18ed');g.restore()
  }
  for(let i=low?5:11;i>=0;i--){
   const f=(d+(i?120+rand(i)*420:0))/(i?610:920)+1
   if(f<=0||f>=1.33)continue
   if(f>=1){
    if(i){
     const p=(f-1)*3,x=bx+(rand(i+42)-.5)*w*.36,y=by+(rand(i+31)-.5)*h*.28
     g.save();g.globalAlpha*=1-p;glow(x,y,u*.14,'#99ddffff')
     for(let j=-1;j<=1;j++){
      g.save();g.translate(x+j*u*.105*p,y-u*.32*p*(1-p));g.rotate(j+p*6);crystal(5,u*.027);g.restore()
     }
     g.restore()
    }
    continue
   }
   const fall=i?f*f:f<.89?f*f*1.11:.879231+(f-.89)*1.0979
   const r=u*(i?.023+rand(i)*.035:.095+.061*fall),x=bx+(i?(rand(i+42)-.5)*w*.36:0)+(1-fall)*u*.33
   const y=-r+(by+r+(i?(rand(i+31)-.5)*h*.28:0))*fall
   g.save();g.translate(x,y);g.rotate(.43)
   glow(0,-r,r*3,'#ff6934d9')
   if(!tail(r,t+i*79,!i))for(let j=0;j<3;j++){
    const l=r*(5-j*1.28+.46*Math.sin(t/47+i+j))
    g.fillStyle=['#ff552ab8','#ffaf32ec','#fff6bb'][j]
    g.beginPath();g.moveTo(-r*.83,0);g.quadraticCurveTo(-r,-l*.45,r*.22,-l)
    g.bezierCurveTo(-r*.35,-l*.41,r*1.4,-l*.6,r*.77,0);g.fill()
   }
   const mesh=!i&&!low&&typeof crystal166==='function'&&crystal166()
   if(mesh)g.drawImage(mesh(f*3),-r,-r,r*2,r*2)
   else{g.rotate(f*3+i);crystal(i===0?0:i%5,r)}
   g.restore()
  }
  if(d<0)return
  const p=clamp(d/800)
  debris(d)
  g.save();g.globalAlpha*=1-ease(d/290)
  glow(bx,by,u*.48,'#aff3ffff');glow(bx,by,u*.25,'#fff6dbff');g.restore()
  g.save();g.translate(bx,floor);g.scale(1,.36)
  g.beginPath();g.arc(0,0,u*(.04+.67*ease(d/490)),0,tau);g.strokeStyle='#d8ffff';g.lineWidth=5*(1-p)+.2;g.stroke()
  if(!crater?.naturalWidth)for(let i=0;i<8;i++)bolt(0,0,u*.45*Math.cos(i),u*.46*Math.sin(i),i,'#abe5ff',1.5)
  g.restore()
  for(let i=0;i<(low?12:30);i++){
   const a=i*2.4,r=u*(.008+rand(i)*.028)*(1-p)
   g.save();g.translate(bx+Math.cos(a)*p*u*1.1,by+u*(p*p*.82-p*(.52+rand(i+29))))
   g.rotate(a+p*9);crystal(i%2?5:1,r);g.restore()
  }
 }
 // Shadow only the artwork; keep the HUD and score lanes readable.
 const shadows=[]
 if(dark){
  const foes=Array.from(host.querySelectorAll?.('.enemy17[data-enemy]:not([hidden]),.sampleTarget40')||[])
   .map(node=>({art:node.firstElementChild,x:node.getBoundingClientRect().left}))
   .sort((a,b)=>b.x-a.x)
  foes.forEach(({art},i)=>{
   const delay=1730-skip+720*i/Math.max(1,foes.length-1),span=hit+360-delay
   const anim=art?.animate?.([
    {filter:'brightness(1)',offset:0},
    {filter:'brightness(.05) saturate(0) drop-shadow(0 0 2px #c4a2ff)',offset:190/span},
    {filter:'brightness(.02)',offset:(hit-delay)/span},
    {filter:'brightness(2.4) sepia(.6)',offset:(hit-delay+75)/span},
    {filter:'brightness(1)',offset:1}
   ],{duration:span/pace,delay:delay/pace})
   if(anim)shadows.push(anim)
  })
 }
 function eclipse(t,d,opening=false){
  const x=w*.68,y=h*.23,r=u*.127,phase=cut?ease((t-320)/1740):ease((t-1300)/1430)
  const pull=ease((t-1540)/1320),black=ease((t-2730)/200)*(1-ease((t-3110)/90))
  g.save();g.globalAlpha*=opening?1:ease((t-1120)/400)
  if(plan.mist?.naturalWidth){
   const count=low?7:16
   for(let j=0;j<count;j++){
    const a=j*2.4+t*(.00038+rand(j)*.00032)+pull*.68
    const radius=r*(1.65+rand(j+19)*2.25-pull*.59),size=r*(2.1+rand(j+32)*1.7)
    g.save();g.globalAlpha*=.46
    g.translate(x+Math.cos(a)*radius*1.42,y+Math.sin(a)*radius*.83)
    g.rotate(a+1.32);g.drawImage(plan.mist,-size*.62,-size*.33,size*1.24,size*.66);g.restore()
   }
  }
  if(!opening&&d<0){
   // Golden motes follow curved paths into the corona, accelerating near totality.
   for(let i=0;i<(low?26:76);i++){
    const q=((t+rand(i)*1080)%1080)/1080
    const a=i*2.4+q*q*1.86+pull*.77
    const radius=r+u*(1-q*q)*(.36+rand(i+1)*1.03)*(1-pull*.91)
    const X=x+Math.cos(a)*radius,Y=y+Math.sin(a)*radius*.74
    const length=u*(.007+.056*q)
    g.save();g.globalAlpha*=Math.sin(q*Math.PI)
    line(X,Y,X+length*Math.cos(a-.72),Y+length*Math.sin(a-.72),'#ffda8eb0',u*.003)
    disk(X,Y,u*(.002+.003*rand(i)),'#fff2bf');g.restore()
   }
  }
  g.globalAlpha*=1-ease((d+45)/205)
  glow(x,y,r*3.25,'#ffad44cf')
  for(let j=0;j<(low?24:68);j++){
   const a=j*2.4+t*.00034,l=r*(1.06+rand(j)*.78+.1*Math.sin(j+t/175))
   line(x,y,x+Math.cos(a)*l,y+Math.sin(a)*l,'#ffcc753a',1.2)
   if(j%3===0)glow(x+r*Math.cos(a),y+r*Math.sin(a),r*(.38+rand(j)*.48),'#ffb8426a')
  }
  disk(x,y,r*1.032,'#ffdf99')
  g.save();g.clip();disk(x+r*2.1*(1-phase),y,r,'#03040b');g.restore()
  const diamond=1-ease((phase-.94)/.06)
  glow(x-r*.72,y-r*.69,r*(.24+.54*diamond),'#fff4c6ed')
  g.restore()
  if(opening)return
  if(black){
   g.save();g.globalAlpha=black;g.fillStyle='#010107';g.fillRect(0,0,w,h);g.restore()
  }
  if(d<-90)return
  // Collapse into a hairline, then open the sky at the damage frame.
  const flash=1-ease(d/310),burst=ease(d/240)
  g.save();g.globalAlpha*=ease((d+90)/88)
  const flare=g.createLinearGradient(bx-u*.48,0,bx+u*.48,0)
  for(const [at,color] of [[0,'#ffa32300'],[.44,'#ffc4543a'],[.5,'#fffcd2ec'],[.56,'#ffc4543a'],[1,'#ffa32300']])flare.addColorStop(at,color)
  g.save();g.globalAlpha*=flash;g.fillStyle=flare;g.fillRect(0,0,w,h);g.restore()
  g.save();g.globalAlpha*=1-ease(d/460)
  bolt(x,y,bx,by,71,'#fff1b4',u*(.004+.013*flash))
  bolt(bx,by,bx-.08*u,h,61,'#ffdf87',u*.007)
  g.restore()
  if(d>=0){
   glow(bx,by,u*(.2+.54*flash),'#ffb538dc')
   for(let i=0;i<(low?9:17);i++){
    const a=i*2.4,L=u*(.17+.54*rand(i))*(.22+.78*burst)
    const X=bx+Math.cos(a)*L,Y=by+Math.sin(a)*L
    g.save();g.globalAlpha*=1-ease((d-90)/385)
    bolt(bx,by,X,Y,i,'#ffe497',u*(.002+.004*rand(i+2)));g.restore()
   }
   for(let i=0;i<(low?16:50);i++){
    const a=i*2.4,L=u*(.14+rand(i)*.8)*(1-Math.exp(-d/250)),size=u*(.004+.018*rand(i+40))
    g.save();g.translate(bx+Math.cos(a)*L,by+Math.sin(a)*L+.21*u*(d/800)**2)
    g.rotate(a+d*.003);g.fillStyle=i%3?'#ffc451':'#fffce2'
    g.beginPath();g.moveTo(-size,0);g.lineTo(0,-size*.32);g.lineTo(size,0);g.lineTo(0,size*.32);g.fill();g.restore()
   }
   glow(bx,by,u*(.1+.25*flash),'#ffffeaff')
  }
  g.restore()
 }
 function midnight(t,d,opening=false){
  const mx=w*.632,my=h*.238,r=u*.153
  const descent=ease((t-850)/1850),release=ease(d/540)
  g.save()
  if(!opening)g.globalAlpha*=ease((t-950)/540)
  const night=g.createLinearGradient(0,0,0,h)
  night.addColorStop(0,'#12071eef');night.addColorStop(.54,'#660c2a80');night.addColorStop(1,'#140419ad')
  g.fillStyle=night;g.fillRect(0,0,w,h)
  g.save();g.globalAlpha*=1-release
  glow(mx,my,r*3.6,'#f93b20ea')
  const moon=g.createRadialGradient(mx-r*.26,my-r*.32,0,mx,my,r)
  moon.addColorStop(0,'#992036');moon.addColorStop(.78,'#e0472c');moon.addColorStop(.97,'#ff9860');moon.addColorStop(1,'#ffdb90')
  disk(mx,my,r,moon)
  g.save();g.clip()
  for(let i=0;i<34;i++)glow(mx+r*(rand(i)-.5)*2,my+r*(rand(i+54)-.5)*2,r*(.14+rand(i+22)*.4),'#52093268')
  g.restore()
  // Two trailing banks of shadow fold across the moon, then descend toward the mark.
  const cx=mx+(bx-mx)*descent,cy=my+r*.38+(by-my-r*.38)*descent
  const span=w*(.14+.35*Math.sin(descent*Math.PI))*(1-.72*ease((t-2660)/580))
  g.globalAlpha*=1-ease((t-2610)/440)
  g.translate(cx,cy)
  for(const sign of [-1,1]){
   g.save();g.scale(sign,1)
   for(let j=0;j<(low?9:17);j++){
    const q=j/(low?9:17),length=span*(1-.64*q),lift=u*(.23-.52*q+.04*Math.sin(t/340+j*.3))
    g.fillStyle=j%3?'#0f061acc':'#21091ecc'
    g.beginPath();g.moveTo(-2,0)
    g.bezierCurveTo(length*.23,-u*.25,length*.62,-lift*.4,length,-lift)
    g.bezierCurveTo(length*.63,-lift*.24+u*.1,length*.21,-u*.14,0,u*.16);g.fill()
    if(plan.mist?.naturalWidth&&j%3===0){
     g.save();g.globalAlpha*=.21;g.drawImage(plan.mist,length*.44,-lift*.7-u*.12,length*.6,u*.26);g.restore()
    }
   }
   g.restore()
  }
  glow(0,0,u*.24,'#080416ff')
  g.restore()
  for(let i=0;i<(low?14:44);i++){
   const q=(t/1950+rand(i))%1,x=w*rand(i+8)+u*.06*Math.sin(i+6*q),y=h*(1-q)
   line(x,y,x+1,y+u*.018,'#ffab65b0',1.1)
  }
  if(!opening){
   const ground=Math.min(h*.92,by+u*.108),charge=ease((t-2120)/900)
   g.save();g.globalAlpha*=charge*(1-release)
   g.translate(bx,ground);g.scale(1,.39)
   glow(0,0,u*.46,'#ff1222ef')
   for(let i=0;i<13;i++){
    const a=i*2.4,l=u*(.21+rand(i)*.23)*charge
    bolt(0,0,l*Math.cos(a),l*Math.sin(a),i+88,'#ff5239',u*.007)
   }
   g.restore()
   if(d>=0){
    const climb=ease(d/480),flash=1-ease(d/320)
    g.save();g.globalAlpha*=1-ease((d-300)/420)
    glow(bx,by,u*(.16+.44*flash),'#ffb452ff')
    const top=ground-(ground+u*.27)*ease((d+65)/380)
    for(let j=0;j<(low?5:11);j++){
     const a=j*2.4+d/124,dx=Math.sin(a)*u*.17,dy=ground-top
     g.beginPath();g.moveTo(bx,ground)
     g.bezierCurveTo(bx+dx*1.7,ground-dy*.35,bx-dx,top+dy*.38,bx+dx*.74,top)
     g.bezierCurveTo(bx-dx*.3,top+dy*.43,bx+dx*2,ground-dy*.44,bx,ground)
     g.fillStyle=['#360521ee','#ac092be0','#ff492aa8'][j%3];g.fill()
     g.strokeStyle='#ffbb665e';g.lineWidth=1;g.stroke()
    }
    line(bx,ground,bx,top,'#fff6cb',u*(.004+.03*flash))
    for(let i=0;i<28;i++){
     const x=bx+(rand(i)-.5)*u*(.14+.55*climb),y=ground-u*climb*(.17+rand(i+71))
     line(x,y,x+2,y+u*.043,'#ffcc75',1.5)
    }
    g.restore()
    g.save();g.globalAlpha*=ease((d-220)/330)
    const dawn=g.createLinearGradient(0,0,0,h)
    dawn.addColorStop(0,'#ffc37b00');dawn.addColorStop(.6,'#ffd48abb');dawn.addColorStop(1,'#ff805021')
    g.fillStyle=dawn;g.fillRect(0,0,w,h);g.restore()
   }
  }
  g.restore()
 }
 function frame(now){
  const elapsed=Math.max(0,(now-start)*pace),t=elapsed+skip,d=elapsed-hit
  if(elapsed>=end||!g.canvas.isConnected||host.closest?.('dialog:not([open])')){
   for(const anim of shadows)anim.cancel()
   root?.remove();g.canvas.remove();return
  }
  requestAnimationFrame(frame)
  if(now-last<(low?32:15)&&!(previous<hit&&elapsed>=hit))return
  last=now
  if(title){
   title.style.opacity=ease((t-230)/240)*(1-ease((t-1360)/370))
   title.style.clipPath='inset(0 '+ease((t-1370)/360)*100+'% 0 0)'
  }
  if(typeof s!=='undefined'&&s.fx){
   const cues=finalSign?[[1040,98,.7],[1490,73,.68],[2260,49,.46],[3400,55,.6],[3600,294,.43]]:dark?[[1550,114,.38],[2120,72,.35],[2520,44,.28],[3200,220,.52]]:[[1830,112,.25],[2080,47,.58],[2520,440,.24],[3300,1120,.16],[3340,1730,.19],[3400,743,.21]]
   for(const [at,hz,len] of cues)if(previous<at-skip&&t>=at&&t-at<155)noteHz(hz,len/pace,.026)
  }
  const thunderAt=(finalSign?3400:dark?3200:2080)-skip
  if(previous<thunderAt&&elapsed>=thunderAt&&elapsed-thunderAt<160&&typeof s!=='undefined'&&s.fx&&typeof audioBus!=='undefined'&&audioBus){
   const bus=audioBus,noise=bus.createBufferSource(),bass=bus.createBiquadFilter(),amp=bus.createGain()
   const duration=(dark?.46:.93)/pace,now=bus.currentTime
   const buf=bus.createBuffer(1,Math.floor(bus.sampleRate*duration),bus.sampleRate),data=buf.getChannelData(0)
   for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
   noise.buffer=buf;bass.type='lowpass';bass.frequency.setValueAtTime(dark?520:2300,now)
   bass.frequency.exponentialRampToValueAtTime(94,now+duration*.75)
   amp.gain.setValueAtTime(.21,now);amp.gain.exponentialRampToValueAtTime(.001,now+duration)
   noise.connect(bass);bass.connect(amp);amp.connect(typeof battleSoundOut105==='function'?battleSoundOut105(bus):bus.destination)
   noise.start()
  }
  previous=elapsed
  g.clearRect(0,0,w,h);g.save()
  const reveal=ease(elapsed/330)*(1-ease((d-120)/735))
  g.globalAlpha=reveal*(cut?.42+.58*ease((t-1360)/370):1)
  const sky=g.createLinearGradient(0,0,0,h)
  sky.addColorStop(0,'#030922ec');sky.addColorStop(1,dark?'#14143545':'#1040691a')
  g.fillStyle=sky;g.fillRect(0,0,w,h)
  if(finalSign)midnight(t,d)
  else if(dark){
   const front=w*(1.2-1.6*ease((t-1560)/1320)),veil=g.createLinearGradient(front,0,front+w*.4,0)
   veil.addColorStop(0,'#03051500');veil.addColorStop(1,'#030515a1')
   g.fillStyle=veil;g.fillRect(0,0,w,h)
   for(let i=0;i<(low?4:10);i++)glow(w*(1.4+rand(i)-t/1800),h*rand(i+17),u*.53,'#60648a32')
   eclipse(t,d)
  }else{
   const tip=actor.tip143?.(),box=tip&&g.canvas.getBoundingClientRect()
   hail(t,d,box?.width?(tip.left-box.left)*w/box.width:ax,box?.height?(tip.top-box.top)*h/box.height:ay)
  }
  g.restore()
  if(title&&t<1740){
   g.save();g.globalAlpha=ease((t-230)/240)*(1-ease((t-1360)/370))
   const {sky,moses}=plan
   if(sky?.naturalWidth&&moses?.naturalWidth){
    const W=Math.max(w,h*16/9),H=W*9/16
    g.drawImage(sky,(w-W)/2,(h-H)/2,W,H)
    const mw=Math.min(w,h*16/9),mh=mw*9/16,ox=(w-mw)*.23,oy=h-mh
    if(finalSign)midnight(t,d,true)
    else if(dark)eclipse(t,d,true)
    else{
     const x=ox+mw*.5,y=oy+mh*.113
     glow(x,y,u*.24,'#fff4c5ff')
     for(let i=0;i<5;i++)bolt(x,y,w*(i*.24+.08),h*(i%2?.4:.02),i+Math.floor(t/160),'#d6faff',u*.004)
     for(let i=0;i<8;i++){
      const f=(t/930+rand(i))%1
      g.save();g.translate(w*(.61+.46*rand(i+13)-.24*f),h*f);g.rotate(.49)
      const r=u*(.026+rand(i)*.048)
      glow(0,-r,2*r,'#ff8426ff')
      if(!tail(r,t+i*79,false)){g.beginPath();g.moveTo(-r*.68,0);g.quadraticCurveTo(-r,-r*1.4,r*.24,-r*3.4);g.bezierCurveTo(-r*.2,-r*2,r,-r*1.4,r*.68,0);g.fillStyle='#ffb239dc';g.fill()}
      crystal(i%5,r);g.restore()
     }
    }
    g.drawImage(moses,0,0,moses.naturalWidth*.54,moses.naturalHeight,ox,oy,mw*.54,mh)
   }else{g.fillStyle='#081931';g.fillRect(0,0,w,h)}
   g.restore()
  }
 }
 requestAnimationFrame(frame)
}
