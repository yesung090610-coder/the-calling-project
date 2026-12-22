// Single-target plague. The battle owns both the initial hit and subsequent itch ticks.
function licePlan183(pace){
 const cut=typeof cutEnabled160==='undefined'||cutEnabled160
 let low=false
 try{low=localStorage.getItem('sea66')==='low'}catch{}
 const hit=cut?3750:1930
 return {lice:true,hit,cut,low,pace,end:hit+900,sky:cut&&loadArt165('hailSky'),
  prophet:cut&&loadArt165('nileprophet',176),crack:loadArt165('crater',166),
  clock:{clipMs(ms){const t=ms*pace;return t<hit?2320*t/hit:Math.min(3220,2320+t-hit)}}}
}
function grit183(pace,impact){
 if(typeof audioBus==='undefined'||!audioBus)return
 const b=audioBus,d=(impact?.35:.7)/pace,at=b.currentTime
 const src=b.createBufferSource(),filter=b.createBiquadFilter(),amp=b.createGain()
 src.buffer=b.createBuffer(1,Math.ceil(b.sampleRate*d),b.sampleRate)
 const a=src.buffer.getChannelData(0)
 for(let j=0;j<a.length;j++){
  const p=j/a.length
  a[j]=(Math.random()*2-1)*(.28+.72*Math.pow(Math.sin(61*p+3*Math.sin(24*p)),6))
 }
 filter.type='bandpass';filter.frequency.setValueAtTime(impact?1800:460,at)
 filter.frequency.exponentialRampToValueAtTime(impact?140:3800,at+d)
 amp.gain.setValueAtTime(.001,at);amp.gain.linearRampToValueAtTime(impact?.28:.12,at+d*(impact?.06:.7))
 amp.gain.exponentialRampToValueAtTime(.001,at+d)
 src.connect(filter);filter.connect(amp);amp.connect(typeof battleSoundOut105==='function'?battleSoundOut105(b):b.destination)
 src.start()
}
function liceDraw183(host,actor,c,plan){
 const {g,w,h,ax,ay,bx,by,target}=c,{pace,cut,low,hit,end,sky,prophet,crack}=plan
 const start=performance.now(),u=Math.min(w*.54,h),tau=2*Math.PI
 const clamp=v=>Math.min(1,Math.max(0,v)),ease=v=>{v=clamp(v);return v*v*(3-2*v)}
 const box=host.getBoundingClientRect(),art=target?.firstElementChild,b=art?.getBoundingClientRect()
 const X=b?.width?(b.left+b.width*.5-box.left)*w/box.width:bx
 const floor=Math.min(h*.94,b?.height?(b.top+b.height*.96-box.top)*h/box.height:by+u*.16)
 const size=Math.max(u*.23,Math.min(u*.43,b?.height?b.height*h/box.height:u*.32))
 const Y=floor-size*.47
 let last=-100,prev=-1,recoil,rear,back
 function rearLayer(){
  rear=g.canvas.cloneNode(false);rear.style.zIndex='3';rear.style.pointerEvents='none'
  back=rear.getContext('2d')
  if(back){back.scale(rear.width/w,rear.height/h);host.append(rear)}
 }
 // Stable grain positions keep the plume coherent at 30 and 60 fps.
 const grains=Array.from({length:low?74:170},(_,i)=>[i*2.39996,(i*.754877)%1,(i*.56984)%1])
 function glow(x,y,r,alpha){
  if(alpha<=0||r<=0)return
  g.save();g.globalAlpha*=alpha
  const f=g.createRadialGradient(x,y,0,x,y,r)
  f.addColorStop(0,'#fff5b9');f.addColorStop(.24,'#ffab32c4');f.addColorStop(1,'#bd591100')
  g.fillStyle=f;g.fillRect(x-r,y-r,2*r,2*r);g.restore()
 }
 function bug(x,y,a,r,phase){
  g.save();g.translate(x,y);g.rotate(a);g.scale(r,r)
  g.lineWidth=.18;g.strokeStyle='#2b160f';g.beginPath()
  for(let j=-1;j<2;j++)for(const side of [-1,1]){
   const step=.29*Math.sin(phase+side*1.57+j*3)
   g.moveTo(.21+j*.36,0);g.lineTo(.35+j*.51+step,side*.68);g.lineTo(.18+j*.78+step,side*.96)
  }
  g.stroke()
  g.fillStyle='#321913';g.beginPath();g.ellipse(-.17,0,.98,.58,0,0,tau);g.fill()
  g.beginPath();g.arc(.86,0,.36,0,tau);g.fill()
  g.fillStyle='#aa5922'
  for(let j=0;j<3;j++)g.fillRect(-.78+j*.32,-.35,.21,.61)
  g.fillStyle='#ffe196';g.fillRect(.56,-.26,.37,.14)
  g.restore()
 }
 // Perspective projection of articulated legs and overlapping shell segments.
 function insect(ctx,x,y,heading,r,phase,yaw){
  const roll=.45*Math.sin(phase*.19),cy=Math.cos(yaw),sy=Math.sin(yaw)
  const cr=Math.cos(roll),sr=Math.sin(roll)
  function point(a,b,c){
   const v=b*cr-c*sr,z=b*sr+c*cr,depth=a*sy+z*cy,k=1/(1-depth*.19)
   return [(a*cy-z*sy)*k,v*k,k]
  }
  ctx.save();ctx.translate(x,y);ctx.rotate(heading);ctx.scale(r,r)
  ctx.lineCap='round'
  function leg(j,side){
   const step=Math.sin(phase+j*Math.PI+side*1.57)
   const root=point(.25+j*.29,side*.16,0)
   const knee=point(.36+j*.55+step*.19,side*.66,.1)
   const claw=point(.17+j*.89+step*.27,side*.93,-.29+.18*step)
   ctx.beginPath();ctx.moveTo(root[0],root[1]);ctx.lineTo(knee[0],knee[1]);ctx.lineTo(claw[0],claw[1])
   ctx.strokeStyle='#27150e';ctx.lineWidth=.14*claw[2];ctx.stroke()
   ctx.strokeStyle='#ce8542';ctx.lineWidth=.045;ctx.stroke()
  }
  const near=sr>0?1:-1
  for(let j=-1;j<=1;j++)leg(j,-near)
  for(let n=0;n<6;n++){
   const i=sy>0?n:5-n,[px,py,k]=point(-.83+.35*i,0,.02)
   const R=[.34,.49,.53,.45,.36,.285][i]*k
   const f=ctx.createRadialGradient(px-R*.26,py-R*.51,0,px,py,R)
   f.addColorStop(0,'#fff6bd');f.addColorStop(.21,i===5?'#865124':'#db8b36')
   f.addColorStop(.68,'#713119');f.addColorStop(1,'#190f0b')
   ctx.fillStyle=f;ctx.beginPath();ctx.ellipse(px,py,R*(.76+.24*Math.abs(sy)),R,0,0,tau);ctx.fill()
  }
  for(let j=-1;j<=1;j++)leg(j,near)
  ctx.restore()
 }
 function burst(x,y,r,p){
  if(p<0||p>=1)return
  g.save();g.globalAlpha*=1-ease((p-.38)/.62)
  const R=r*(.1+.9*Math.sqrt(p))
  if(crack?.naturalWidth)g.drawImage(crack,x-R,y-R*.33,R*2,R*.66)
  g.strokeStyle='#ffe3a1';g.lineWidth=r*.023*(1-p);g.beginPath()
  g.ellipse(x,y,R,R*.29,0,0,tau);g.stroke()
  glow(x,y,R*.94,1-p)
  for(const [a,q,k] of grains){
   const dx=R*Math.cos(a)*(.24+q),dy=R*.23*Math.sin(a)-r*Math.max(0,p*(1.5+2.7*k-4.2*p))
   const s=r*(.008+.026*q)
   g.fillStyle=k>.72?'#ffe39b':q>.42?'#85401e':'#d2893f'
   g.fillRect(x+dx,y+dy,s,s*(1+k))
  }
  g.restore()
 }
 function scene(t){
  const alpha=ease(t/230)*(1-ease((t-1820)/440))
  if(!alpha)return
  g.save();g.globalAlpha=alpha
  g.fillStyle='#241912';g.fillRect(0,0,w,h)
  if(sky?.naturalWidth)g.drawImage(sky,0,0,w,h)
  g.fillStyle='#aa4f123e';g.fillRect(0,0,w,h)
  const scale=Math.min(w/1100,h/690)
  g.translate(w*.5,h*.95);g.scale(scale,scale)
  const p=(t-730)/1370
  glow(-20,-92,280,.39)
  if(prophet?.naturalWidth){
   g.save();g.translate(0,-42);g.rotate(-.24*(1-ease((t-450)/280)))
   g.drawImage(prophet,-614,-570,1280,720);g.restore()
  }
  burst(0,-42,235,p)
  if(p>0){
   for(let j=0;j<(low?14:29);j++){
    const q=clamp((p-j*.009)*1.37),a=j*2.4
    if(q>0){
     const x=q*(435+95*Math.sin(a)),y=-42-q*(165+95*Math.cos(a))-63*Math.sin(q*6+a)*q
     const angle=-.6+.55*Math.sin(q*9+a)
     if(!low&&j%4===0)insect(g,x,y,angle,q*(14+j%5*4),t*.035+j,.91*Math.sin(a+t*.006))
     else bug(x,y,angle,q*(6+j%5*2.4),t*.035+j)
    }
   }
  }
  g.textAlign='center';g.shadowColor='#210f08';g.shadowBlur=12;g.fillStyle='#fff0bd'
  g.font='bold 79px Ink31,serif';g.fillText('이 떼',298,-465)
  g.font='bold 28px Guild65,sans-serif';g.fillText('세 번째 재앙  ·  출애굽기 8:17',298,-410)
  g.restore()
 }
 function frame(now){
  const t=(now-start)*pace,d=t-hit
  if(t>=end||!g.canvas.isConnected||host.closest?.('dialog:not([open])')){
   recoil?.cancel();rear?.remove();g.canvas.remove();return
  }
  requestAnimationFrame(frame)
  if(now-last<(low?32:16)&&!(prev<hit&&d>=0))return
  last=now
  if(typeof s!=='undefined'&&s.fx){
   for(const at of [...(cut?[730]:[]),hit-1550,hit-720,hit]){
    if(prev<at&&t>=at&&t-at<130)grit183(pace,at!==hit-720)
   }
  }
  if(prev<hit&&d>=0&&art?.animate){
   recoil=art.animate([0,1,-.55,.4,-.25,0].map(v=>({transform:'translateX('+size*v*.09+'px) rotate('+v*6+'deg)'})),{duration:410/pace,composite:'add'})
  }
  prev=t;g.clearRect(0,0,w,h)
  if(cut&&t<2260)scene(t)
  if(d< -1630)return
  if(!low&&!rear&&g.canvas.cloneNode)rearLayer()
  back?.clearRect(0,0,w,h)
  const sx=ax+u*.095,sy=Math.min(h*.91,ay+u*.18)
  burst(sx,sy,u*.29,(d+1550)/1110)
  const fade=1-ease((d-410)/460)
  g.save();g.globalAlpha=fade
  // A low, travelling dust front follows the ground before climbing.
  for(let j=0;j<(low?7:14);j++){
   const v=(d+1510-j*41)/1030
   if(v<=0||v>=1.26)continue
   const t1=clamp(v),dx=sx+(X-sx)*t1,dy=sy+(floor-sy)*t1
   const R=u*(.064+.038*Math.sin(j*2.4+v*7)+.055*v)
   g.save();g.translate(dx,dy-.46*R);g.scale(1,.62)
   g.globalAlpha*=ease(v*6)*(1-ease((v-.83)/.43))
   const puff=g.createRadialGradient(0,0,0,0,0,R)
   puff.addColorStop(0,'#673019b0');puff.addColorStop(.54,'#e49847a0');puff.addColorStop(1,'#ffdb9300')
   g.fillStyle=puff;g.fillRect(-R,-R,R*2,R*2);g.restore()
  }
  for(const [i,[a,q,k]] of grains.entries()){
   const p=clamp((d+1480-475*q)/990)
   if(!p)continue
   const path=Math.sin(p*Math.PI),crawl=ease((p-.68)/.32)
   const spin=a+t*.006,rad=size*(.22+.41*q)*(1-.62*ease((d+260)/260)+.56*ease(d/200))
   const x=sx+(X-sx)*p+path*u*.055*Math.sin(spin)+crawl*rad*Math.cos(spin)
   const y=sy+(floor-sy)*p+path*u*(.072*Math.cos(spin)-.053)-size*crawl*(.12+.74*k+.13*Math.sin(spin)+.15*Math.sin(d*.011+a))
   if(i%4===0&&p>.2){
    if(!low&&i%12===0){
     const depth=Math.sin(spin)*crawl,k=1/(1-.25*depth)
     const layer=depth<0&&back?back:g
     layer.save();layer.globalAlpha=fade
     insect(layer,x,y,-1.4*crawl+Math.cos(spin),size*(.085+.063*q)*ease(p*3)*k,t*.042+a,.86*Math.cos(spin))
     layer.restore()
    }else bug(x,y,-1.4*crawl+Math.cos(spin),size*(.049+.054*q)*ease(p*3),t*.042+a)
   }else{
    g.fillStyle=k>.62?'#ffe2a0':q>.5?'#865124':'#30190e'
    g.fillRect(x,y,size*.025,size*.031)
   }
  }
  g.restore()
  if(d<0){glow(X,Y,size*.85,ease((d+330)/330)*.52);return}
  burst(X,floor,size*.96,d/820)
  const z=clamp(d/440)
  glow(X,Y,size*1.23,1-ease(d/207))
  if(z<1){
   g.save();g.globalAlpha=1-z;g.lineCap='round'
   for(let i=0;i<16;i++){
    const a=tau*i/16,R=size*(.58+.49*Math.sqrt(z)),L=R+size*(.14+.32*(i%3))*(1-z)
    g.strokeStyle=i%2?'#72301a':'#fff6ae';g.lineWidth=size*.033
    g.beginPath();g.moveTo(X+R*Math.cos(a),Y+R*Math.sin(a));g.lineTo(X+L*Math.cos(a),Y+L*Math.sin(a))
    g.lineTo(X+R*Math.cos(a+.097),Y+R*Math.sin(a+.097));g.closePath()
    g.fillStyle=g.strokeStyle;g.fill()
    g.save();g.translate(X+L*Math.cos(a),Y+L*Math.sin(a));g.rotate(a+z*7)
    g.fillStyle=i%3?'#672d19':'#edba68';g.fillRect(0,0,size*.08,size*.051);g.restore()
   }
   g.restore()
  }
 }
 requestAnimationFrame(frame)
}
