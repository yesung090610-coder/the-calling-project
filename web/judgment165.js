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
 if(kind===2&&k===2&&!reduced&&typeof licePlan183==="function")return licePlan183(pace)
 if(kind===2&&k===1&&!reduced&&typeof frogPlan180==="function")return frogPlan180(pace)
 if(kind===2&&k===0&&!reduced&&typeof nilePlan176==="function")return nilePlan176(pace)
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
 if(plan.lice)return liceDraw183(host,actor,c,plan)
 if(plan.frog)return frogDraw180(host,c,plan)
 if(plan.nile)return nileDraw176(host,actor,c,plan)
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
 // The tenth sign alone owns this miniature matte and its ground marks. The old
 // moon used 34 gradients each frame; bake its relief and the two roof planes once.
 const nightDetail=finalSign?(()=>{
  const make=(W,H)=>{const c=document.createElement('canvas');c.width=W;c.height=H;return [c,c.getContext('2d')]}
  const [orb,o]=make(low?112:224,low?112:224)
  const D=orb.width/2,R=D-1
  o.translate(D,D);o.scale(R,R);o.beginPath();o.arc(0,0,1,0,tau);o.clip()
  const face=o.createRadialGradient(-.26,-.32,0,0,0,1)
  for(const [a,col] of [[0,'#992036'],[.78,'#e0472c'],[.97,'#ff9860'],[1,'#ffdb90']])face.addColorStop(a,col)
  o.fillStyle=face;o.fillRect(-1,-1,2,2)
  for(let i=0;i<34;i++){
   const x=(rand(i)-.5)*2,y=(rand(i+54)-.5)*2,r=.14+rand(i+22)*.4,ink=o.createRadialGradient(x,y,0,x,y,r)
   ink.addColorStop(0,'#52093268');ink.addColorStop(1,'#52093200');o.fillStyle=ink;o.fillRect(x-r,y-r,r*2,r*2)
  }
  // Uneven maria and a few partial crater lips, not a grid of circles.
  for(let i=0;i<(low?5:9);i++){
   const x=(rand(i+97)-.5)*1.68,y=(rand(i+79)-.5)*1.72,r=.025+.084*rand(i+24)
   o.beginPath();o.ellipse(x,y,r,r*.61,-.42,0,tau);o.fillStyle='#44102c3d';o.fill()
   o.beginPath();o.ellipse(x,y,r,r*.61,-.42,.14,2.45);o.lineWidth=.012;o.strokeStyle='#ffb77e68';o.stroke()
  }
  const planes=[]
  for(let depth=0;depth<2;depth++){
   const [tile,p]=make(low?448:768,low?82:140),W=tile.width,H=tile.height
   p.scale(W/768,H/140)
   const lights=[],shade=depth?'#1d1220':'#492032',wall=depth?'#311925':'#582838',rim=depth?'#ac6858':'#96524b'
   let x=-12,i=0
   // Crooked adjoining mudbrick houses with sunken doors, parapets and tiled eaves.
   while(x<768){
    const n=i+depth*41,b=29+Math.round(rand(n+60)*(depth?80:41)),roof=18+rand(n+16)*(depth?63:50)
    const side=Math.min(15,b*.24),end=x+b
    p.fillStyle=wall;p.fillRect(x,roof,b+1,141-roof)
    p.fillStyle=shade;p.beginPath();p.moveTo(end-side,roof+3);p.lineTo(end,roof-1);p.lineTo(end,140);p.lineTo(end-side,140);p.fill()
    p.fillStyle=rim;p.globalAlpha=.70;p.fillRect(x+1,roof-1,b-side-1,1.8);p.globalAlpha=1
    p.fillStyle=shade;p.fillRect(x-1,roof+2,b-side+2,4)
    if(i%3!==1){p.fillRect(x+4,roof-6,4,7);p.fillRect(end-side-5,roof-7,4,8)}
    if(i%4===2){p.fillRect(x+b*.42,roof-10,8,10);p.fillStyle=rim;p.fillRect(x+b*.42+1,roof-10,6,1.5)}
    // Side alleys, reed shade cloths and worn masonry break up the long silhouette.
    if(depth&&i%4===1){
     const aw=x+b*.14,wide=b*.49
     p.fillStyle='#6b4446';p.beginPath();p.moveTo(aw,roof+9);p.lineTo(aw+wide,roof+8)
     p.lineTo(aw+wide+5,roof+16);p.quadraticCurveTo(aw+wide*.52,roof+19,aw-3,roof+16);p.closePath();p.fill()
     p.fillStyle='#a77760';p.fillRect(aw-3,roof+16,wide+8,1)
     p.fillStyle=shade;p.fillRect(aw-2,roof+17,1.3,13);p.fillRect(aw+wide+3,roof+17,1.3,12)
    }
    if(i%5===3){
     p.fillStyle=shade;p.beginPath();p.ellipse(x+b*.43,roof,b*.21,depth?8:6,0,Math.PI,tau);p.fill()
     p.strokeStyle=rim;p.lineWidth=.95;p.beginPath();p.ellipse(x+b*.43,roof,b*.21,depth?8:6,0,3.6,4.65);p.stroke()
    }
    p.fillStyle=depth?'#6e4244':'#73434b'
    for(let j=0;j<(depth?9:4);j++){
     const dx=rand(n*11+j+811)*(b-side-8),dy=7+rand(n*13+j+615)*43
     p.globalAlpha=.22+.3*rand(n*3+j+997);p.fillRect(x+3+dx,roof+dy,2+rand(n+j+323)*5,1.25)
    }
    p.globalAlpha=1
    if(depth&&i%3===0){
     p.fillStyle='#17101b';p.fillRect(x+7,roof+26,11,26);p.fillStyle='#97554b';p.fillRect(x+5,roof+25,14,2)
     for(let k=0;k<3;k++){p.fillStyle='#59303b';p.fillRect(x+b*.42+k*5,roof+17+k%2*3,4,1.4)}
    }
    if(i%3!==0){const X=x+b*.4,Y=roof+10;p.fillStyle=shade;p.fillRect(X-1,Y-2,8,10);lights.push([X,Y,i])}
    x=end;i++
   }
   // Quiet falloff at the foot keeps both planes in the painted landscape.
   p.globalCompositeOperation='destination-in';const fade=p.createLinearGradient(0,0,0,140)
   fade.addColorStop(0,'#000');fade.addColorStop(.57,'#000');fade.addColorStop(1,'#0000')
   p.fillStyle=fade;p.fillRect(0,0,768,140);p.globalCompositeOperation='source-over'
   planes.push({tile,lights})
  }
  const cracks=Array.from({length:low?5:8},(_,i)=>{
   const a=i*tau/(low?5:8)+(rand(i+110)-.5)*.53,L=.11+.13*rand(i+76),P=[[0,0]]
   for(let j=1;j<=5;j++){
    const v=j/5,off=(rand(i*9+j+51)-.5)*.052*Math.sin(Math.PI*v)
    P.push([(Math.cos(a)*L*v-Math.sin(a)*off)*u,(Math.sin(a)*L*v+Math.cos(a)*off)*u])
   }
   const [x,y]=P[3],side=a+(i%2?-1:1)*.84
   return {P,B:[[x,y],[x+u*.024*Math.cos(side),y+u*.024*Math.sin(side)],[x+u*.061*Math.cos(side+.25),y+u*.061*Math.sin(side+.25)]],delay:(i%3)*.09+rand(i+190)*.10}
  })
  // Exodus 12:22–23: the lintel and both jambs are marked. The oil lamp,
  // red moon and rift are visual motifs, not part of the account of this sign.
  const [door,p]=make(low?96:152,low?112:176)
  p.scale(door.width/88,door.height/100)
  const panel=(pts,color)=>{
   p.beginPath();for(const pt of pts)p.lineTo(...pt);p.closePath();p.fillStyle=color;p.fill()
  }
  const brush=(pts,color,width)=>{
   p.beginPath();for(const pt of pts)p.lineTo(...pt);p.strokeStyle=color;p.lineWidth=width;p.stroke()
  }
  const stone=p.createLinearGradient(4,0,81,94)
  stone.addColorStop(0,'#694952');stone.addColorStop(.5,'#8a6055');stone.addColorStop(1,'#47313a')
  panel([[4,22],[20,13],[66,12],[81,20],[83,91],[5,91]],stone)
  panel([[5,22],[21,23],[20,89],[5,91]],'#50323f')
  panel([[65,18],[81,20],[83,91],[67,89]],'#533641')
  for(let i=0;i<18;i++){
   const right=i%2,x=right?66+rand(i+129)*11:7+rand(i+83)*13,y=28+rand(i+201)*54
   brush([[x,y],[x+2.2+rand(i+177)*5,y-.55]],i%3?'#33283971':'#d3916f4e',.64)
  }
  panel([[19,19],[66,18],[64,87],[21,87]],'#1b1420')
  const wood=p.createLinearGradient(27,70,64,31)
  wood.addColorStop(0,'#7a482d');wood.addColorStop(.44,'#342029');wood.addColorStop(1,'#16101b')
  panel([[27,28],[57,28],[56,87],[28,87]],wood)
  for(let i=0;i<5;i++){
   const x=30+i*5;brush([[x,29],[x+.6,57],[x-.5,86]],i%2?'#af6f443d':'#0e0b1663',.82)
  }
  panel([[13,87],[66,87],[77,91],[14,93],[5,91]],'#896153')
  panel([[18,92],[71,91],[82,94],[11,96]],'#47303b')
  panel([[13,17],[25,15],[25,87],[14,89]],'#b28269')
  panel([[57,17],[69,19],[69,89],[58,87]],'#9d6e5d')
  panel([[13,14],[68,13],[72,24],[12,25]],'#bc8c70')
  brush([[13,14],[41,13],[68,13]],'#edb6869c',1.4)
  brush([[15,25],[15,86]],'#e3a88675',1.0)
  brush([[67,25],[67,86]],'#402a3a88',1.45)
  const [unmarked,plain]=make(door.width,door.height)
  plain.drawImage(door,0,0)
  for(const pts of [[[19,20],[32,19.2],[45,20.1],[55,18.9],[64,20]],[[19,29],[20.6,40],[18.8,49],[19.8,58]],[[63,29],[62.1,38],[63.1,46],[62.5,56]]]){
   brush(pts,'#481724',4.8);brush(pts,'#8a2c32',2.65)
  }
  brush([[17,35],[16.5,42]],'#77333b',1.35)
  brush([[64.5,43],[64.3,49]],'#662433',1.4)
  return {orb,planes,cracks,door,unmarked}
 })():null
 function nightFront(t){return 1.23-1.44*ease((t-460)/1230)}
 function passOver(t){
  // One broad, soft-edged diagonal wash. No silhouette, mirror axis or body.
  const x=w*nightFront(t),a=ease((t-430)/420)*(1-ease((t-1930)/940))
  if(a<=0)return
  const drift=Math.min(h*.19,w*.12),feather=w*.22
  const shade=g.createLinearGradient(x-feather, h*.48+drift,x+feather,h*.48-drift)
  shade.addColorStop(0,'#10091a00');shade.addColorStop(.33,'#10091a17');shade.addColorStop(.53,'#10091a94')
  shade.addColorStop(.76,'#140a1ba3');shade.addColorStop(1,'#1f0d2280')
  g.save();g.globalAlpha*=a;g.fillStyle=shade;g.fillRect(0,0,w,h);g.restore()
  if(plan.mist?.naturalWidth){
   g.save();g.globalAlpha*=a*(low?.06:.095)
   g.drawImage(plan.mist,x-w*.17,h*.54,w*.73,h*.20)
   g.restore()
  }
 }
 function markedDoor(t,scale=1){
  const q=ease((t-410)/280)
  if(q<=0)return
  const H=Math.min(h*.49,u*.64)*scale,W=H*.88,X=w*.449-W*.50-.013*w*ease((t-320)/1700),Y=h*.984-H
  g.save();g.globalAlpha*=q
  const sill=g.createRadialGradient(X+W*.48,Y+H*.88,0,X+W*.48,Y+H*.88,W*.62)
  sill.addColorStop(0,'#221320ca');sill.addColorStop(1,'#22132000')
  g.save();g.translate(X+W*.48,Y+H*.88);g.scale(1,.29);g.translate(-X-W*.48,-Y-H*.88)
  g.fillStyle=sill;g.fillRect(X-W*.18,Y+H*.23,W*1.3,H*1.27);g.restore()
  g.drawImage(nightDetail.door,X,Y,W,H)
  lamp(X+W*.417,Y+H*.69,H,t)
  g.restore()
 }
 function lamp(lx,ly,H,t){
  const flame=H*(.019+.002*Math.sin(t/93)+.001*Math.sin(t/41))
  glow(lx,ly,H*.147,'#ffa35694')
  g.beginPath();g.moveTo(lx-flame*.49,ly+flame*.55)
  g.quadraticCurveTo(lx-flame*.53,ly,lx+flame*.24,ly-flame*1.2)
  g.quadraticCurveTo(lx+flame*.8,ly+flame*.20,lx+flame*.46,ly+flame*.56)
  g.fillStyle='#ffdf95';g.fill()
  line(lx-flame*.8,ly+flame*.71,lx+flame*.8,ly+flame*.71,'#b8764b',Math.max(.8,flame*.29))
 }
 function unmarkedThreshold(t,ground){
  // A game cue at the chosen target's existing contact point; not a second hit.
  const reveal=ease((t-1670)/280)*(1-ease((t-2730)/670))
  if(reveal<=0)return
  const out=ease((t-2030)/145),H=u*.182,W=H*.88,X=bx-W*.50,Y=ground-H*.927
  g.save();g.globalAlpha*=reveal*.91
  g.drawImage(nightDetail.unmarked,X,Y,W,H)
  if(out<1){g.save();g.globalAlpha*=1-out;lamp(X+W*.417,Y+H*.69,H,t);g.restore()}
  if(out>0){
   g.save();g.translate(bx,ground-H*.28);g.scale(1,.55);g.globalAlpha*=out*.79
   glow(0,0,H*.68,'#120b1ae8');g.restore()
  }
  g.restore()
 }
 function roofline(t,opening){
  // Translucent set dressing only: dissolve it well before the combat floor cue.
  const fade=1-ease((t-1740)/730)
  if(fade<=0)return
  const pan=ease((t-320)/2020),sweep=nightFront(t)
  for(let z=0;z<2;z++){
   const {tile,lights}=nightDetail.planes[z],W=w*(z?1.12:1.07),H=h*(z?.29:.275)
   const X=-(W-w)*(.18+(z?.60:.36)*pan),Y=h*(z?.715:.595)
   g.save();g.globalAlpha*=fade*(opening?(z?.78:.66):(z?.47:.54))
   g.drawImage(tile,X,Y,W,H)
   for(const [lx,ly,i] of lights){
    const x=X+W*lx/768,y=Y+H*ly/140,lit=clamp((sweep+.045-x/w)*9)
    if(lit>0){
     g.save();g.globalAlpha*=lit*(.83+.12*Math.sin(t/230+i*1.72))
     g.fillStyle=z?'#f6b16c':'#ec9862';g.fillRect(x,y,Math.max(1,W*(z?.004:.003)),Math.max(1,H*.032))
     g.restore()
    }
   }
   g.restore()
  }
 }
 function traceCrack(points,q,col,weight){
  if(q<=0)return
  const n=points.length-1,at=clamp(q)*n,idx=Math.floor(at)
  g.beginPath();g.moveTo(...points[0])
  for(let j=1;j<=idx;j++)g.lineTo(...points[j])
  if(idx<n){const a=points[idx],b=points[idx+1],f=at-idx;g.lineTo(a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f)}
  g.strokeStyle=col;g.lineWidth=weight;g.stroke()
 }
 function fault(t,d,ground){
  const pre=ease((t-2110)/900),after=d>=0?1-ease((d-50)/540):1
  if(!pre||after<=0)return
  const pulse=d<0?0:1-ease(d/300),weight=Math.max(.8,u*.0047)
  g.save();g.translate(bx,ground);g.scale(1,.52);g.globalAlpha*=pre*after
  glow(0,0,u*(.15+.055*pulse),d>=0?'#ff7038e8':'#d74332dc')
  g.lineCap='round';g.lineJoin='bevel'
  // Sides of the first split open into a taper; its outer hairlines stay dark.
  function tapered(P,q,width){
   const count=Math.ceil(q*(P.length-1)),a=[],b=[]
   if(!count)return
   for(let j=0;j<=count;j++){
    const at=Math.min(j,q*(P.length-1)),i=Math.min(P.length-2,Math.floor(at)),v=at-i
    const dx=P[i+1][0]-P[i][0],dy=P[i+1][1]-P[i][1],len=Math.hypot(dx,dy)||1
    const x=P[i][0]+dx*v,y=P[i][1]+dy*v,ww=width*(1-at/(q*(P.length-1)+.0001))**.72
    a.push([x-dy*ww/len,y+dx*ww/len]);b.push([x+dy*ww/len,y-dx*ww/len])
   }
   g.beginPath();for(const pt of a)g.lineTo(...pt);for(let j=b.length-1;j>=0;j--)g.lineTo(...b[j]);g.closePath()
   g.fillStyle=pulse>.15?'#ffb875':'#ed7959';g.fill()
  }
  for(const {P,B,delay} of nightDetail.cracks){
   const q=ease((t-2160-620*delay)/850),b=ease((q-.55)/.43)
   traceCrack(P,q,'#220e20',weight*3.8);traceCrack(B,b,'#25121d',weight*2.45)
   tapered(P,q,weight*(2.6+1.6*pulse))
   traceCrack(P,q,pulse>.15?'#ffa360':'#cd534b',weight*(1.15+.75*pulse))
   traceCrack(B,b,pulse>.15?'#e68455':'#a14946',weight)
   traceCrack(P,pulse>.09?q*.78:q*.34,pulse>.09?'#ffe5a8':'#ee8e68',weight*1.04)
  }
  g.restore()
 }
 function midnight(t,d,opening=false){
  const mx=w*.632,my=h*.238,r=u*.153
  const release=ease(d/540)
  g.save()
  if(!opening)g.globalAlpha*=ease((t-950)/540)
  const night=g.createLinearGradient(0,0,0,h)
  night.addColorStop(0,'#12071eef');night.addColorStop(.54,'#660c2a80');night.addColorStop(1,'#140419ad')
  g.fillStyle=night;g.fillRect(0,0,w,h)
  g.save();g.globalAlpha*=1-release
  glow(mx,my,r*3.6,'#f93b20ea')
  g.drawImage(nightDetail.orb,mx-r,my-r,r*2,r*2)
  roofline(t,opening)
  passOver(t)
  if(opening)markedDoor(t)
  else if(cut&&t>1360&&t<2120){
   // Leave the sheltered light low in the set for a beat as the arena returns.
   g.save();g.globalAlpha*=.65*ease((t-1360)/360)*(1-ease((t-1790)/330))
   markedDoor(t,1-.30*ease((t-1520)/420));g.restore()
  }
  g.restore()
  for(let i=0;i<(low?14:44);i++){
   const q=(t/1950+rand(i))%1,x=w*rand(i+8)+u*.06*Math.sin(i+6*q),y=h*(1-q)
   line(x,y,x+1,y+u*.018,'#ffab65b0',1.1)
  }
  if(!opening){
   const ground=Math.min(h*.92,by+u*.108)
   unmarkedThreshold(t,ground)
   fault(t,d,ground)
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
    for(let i=0;i<(low?8:15);i++){
     const x=bx+(rand(i)-.5)*u*(.08+.26*climb),y=ground-u*climb*(.17+rand(i+71))
     line(x,y,x+1,y+u*.031,'#ffcc75',Math.max(.7,u*.004))
    }
    // Low, short-lived stone flakes stay inside the chosen target's footprint.
    const jump=clamp(d/390)
    if(jump<1)for(let i=0;i<(low?3:6);i++){
     const side=i%2?1:-1,x=bx+side*u*(.035+rand(i+31)*.12*jump),y=ground-u*Math.sin(Math.PI*jump)*(.028+rand(i+41)*.08)
     const sz=Math.max(.8,u*.008)*(1-.58*jump)
     g.save();g.translate(x,y);g.rotate(side*(.2+jump*2));g.fillStyle='#5a3641'
     g.beginPath();g.moveTo(-sz,0);g.lineTo(-.3*sz,-sz);g.lineTo(1.3*sz,.2*sz);g.closePath();g.fill()
     line(-sz,0,-sz*.3,-sz,'#df9b76',Math.max(.55,sz*.38));g.restore()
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
