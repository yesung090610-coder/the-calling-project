const $=id=>document.getElementById(id),canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d')
const {sin,cos,PI,max,min,hypot}=Math,add=(a,b)=>a.map((v,i)=>v+b[i]),mul=(a,s)=>a.map(v=>v*s),sub=(a,b)=>add(a,mul(b,-1)),mix=(a,b,t)=>add(a,mul(sub(b,a),t))
const cross=([x,y,z],[u,v,w])=>[y*w-z*v,z*u-x*w,x*v-y*u],norm=a=>mul(a,1/(hypot(...a)||1))
const clamp=x=>min(1,max(0,x)),ease=x=>clamp(x)**2*(3-2*clamp(x)),pulse=(t,a,b,c)=>ease((t-a)/(b-a))-ease((t-b)/(c-b))
let release,W,H,zoom,yaw,tilt,center,faces=[],clock=0,angle=0,fx=true,sound=false,audio,game
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const c=ctx,ink='#201421',gold='#ffd57a'
const images=['comic-david52','comic-goliath52','lands'].map(name=>{const i=new Image();i.src='/'+name+'.webp';return i})
function local(x,y,a,f,s=1,h=s){c.save();c.translate(x,y);c.rotate(a);c.scale(s,h);f();c.restore()}
function line(x,y,u,v,w,col){c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.lineWidth=w;c.strokeStyle=col;c.stroke()}
function oval(x,y,w,h,col){c.beginPath();c.ellipse(x,y,w,h,0,0,PI*2);c.fillStyle=col;c.fill()}
function cloth(path,col){c.beginPath();path.forEach(([x,y])=>c.lineTo(x,y));c.closePath();c.fillStyle=col;c.fill();c.strokeStyle=ink;c.lineWidth=3;c.stroke()}
function piece(i,x,y,points){c.save();c.beginPath();points.forEach(([u,v])=>c.lineTo(u-x,v-y));c.closePath();c.clip();c.drawImage(images[i],-x,-y,255,i?334:425);c.restore()}
function limb2(x,y,u,v,w,col){
 line(x,y,u,v,w+5,ink);line(x,y,u,v,w,col);line(x,y-w*.25,u,v-w*.25,w*.32,'#ffcc854d')
}
function hero(t,pow,ev){
 const wind=ev?0:pulse(t,0,.5,.79),cast=ev?0:pulse(t,.51,.8,1.53),hit=ev?0:pulse(t,2.05,2.16,2.75),duck=ev?pulse(t,1.49,2,2.86):0
 const down=game.a?0:ease((t-2.11)/.65),b=sin(clock*3),dx=43*cast-24*wind-31*hit-35*duck,dy=4*b+19*wind+12*cast+85*duck+96*down
 for(let j of [1,-1]){
  let x=70*j,y=-8,k=58*j+dx*.65+dy*.45,l=-96+dy*.6
  limb2(dx+25*j,dy-166,k,l,33,'#d77b4a');limb2(k,l,x,y-10,23,'#f89b63')
  for(let i=0;i<4;i++)line(k+(x-k)*i/4-11,l+(y-10-l)*i/4-5,k+(x-k)*i/4+11,l+(y-10-l)*i/4+6,7,'#673329')
  limb2(x-8,y,x+27,y,16,'#844328');line(x-13,y+9,x+36,y+9,5,ink)
 }
 local(dx,dy-197,.33*cast-.21*wind-.27*hit+.68*duck+down,()=>{
  let flap=16*sin(clock*5)+cast*48
  cloth([[0,-115],[-72,-98],[-160,-74-flap],[-128,-66-flap],[-155,-40-flap],[-64,-68],[-6,-77]],'#ad3020')
  line(-50,-93,-130,-69-flap,5,'#f96632')
  let ex=85+wind*30-cast*49,ey=-43-45*wind
  limb2(26,-90,ex,ey,24,'#b66743');limb2(ex,ey,ex+42+wind*20,ey+26-40*wind,20,'#dc8050');oval(ex+42+wind*20,ey+26-40*wind,12,12,"#ffa669")
  local(0,-57,-.13*cast+.04*b,()=>piece(0,132,166,[[107,151],[157,151],[200,287],[62,286]]))
  piece(0,132,225,[[85,101],[120,85],[159,76],[184,88],[165,128],[154,161],[190,209],[178,226],[139,177],[98,174],[104,145]])
  local(-4,-130,-.32*cast+.22*wind-.04*b,()=>piece(0,128,94,[[78,0],[173,0],[166,76],[140,82],[118,94],[80,81]]))
  cloth([[-43,-119],[33,-144],[4,-112],[-27,-88]],'#b23221')
  line(-36,-115,6,-124,5,'#ff9352')
  const lift=ev?0:pulse(t,0,.4,.84),u=-62-43*lift+113*cast,v=-43-101*lift-63*cast,handX=-75-8*lift+204*cast,handY=15-222*lift-165*cast
  limb2(-30,-91,u,v,28,'#df7948');limb2(-30,-91,-33+(u+30)*.45,-91+(v+91)*.45,36,'#24505b')
  limb2(u,v,handX,handY,21,'#ffab70');limb2(u*.43+handX*.57,v*.43+handY*.57,handX,handY,25,'#763724')
  oval(handX,handY,14,15,ink);oval(handX,handY,11,12,'#ffae70')
  let a=1.77+(ev?0:(pow?6:4)*PI*ease(t/.76)-3.34*ease(t/.76)+3.34*ease((t-.76)/.66))+.11*b
  local(handX,handY,a,()=>{
   let r=96+lift*38
   for(let j of [-1,1])line(0,0,r,j*6,4,'#502519')
   oval(r,0,15,10,ink);oval(r,-2,12,7,'#ae7241')
   if(fx&&lift>.2){c.beginPath();c.arc(0,0,r,-1.8,0);c.strokeStyle=pow?'#fff3aa':'#ffedc487';c.lineWidth=pow?9:4;c.stroke()}
  })
 })
}
function giant(t,ev){
 const hurt=ev?0:pulse(t,1.1,1.22,1.62),fall=game.b?0:ease((t-1.18)/.85),attack=game.b?pulse(t,1.59,2.05,2.83):0
 local(0,0,-.18*hurt+.18*attack-.95*fall,()=>{
  const y=4*sin(2.2*clock)+16*attack+80*fall
  for(let j of [-1,1])local(60*j,-4,j*.08*attack,()=>piece(1,128+j*60,330,j<0?[[0,180],[87,171],[113,228],[85,334],[0,334]]:[[139,178],[191,170],[255,334],[158,334]]))
  local(0,y-155,.14*attack-.16*hurt,()=>{
   piece(1,128,179,[[0,0],[255,0],[255,242],[179,210],[137,232],[90,200],[48,245],[0,297]])
   local(-82+50*attack,11,-2.03+1.91*attack+(game.n%3?0:-.59*pulse(t,1.42,1.79,2.05)),()=>{
    limb2(-84,0,335,0,7,'#9e5936');cloth([[328,-15],[384,0],[328,15]],'#fce8b7');line(330,0,377,0,3,'#926847')
   })
   limb2(-82,11,-82+50*attack,11,20,"#a45531");oval(-82+50*attack,11,17,16,'#de8447')
  })
 },-1,1)
}
function draw(t){
 c.lineCap='round'
 const ev=game.action==='dodge',pow=game.action==='power',move=fx&&!reduced,fly=ease((t-.76)/.34),hit=ev?0:pulse(t,1.08,1.12,1.42),rush=game.b?pulse(t,1.51,2.05,2.88):0
 const cam=move&&!ev?pulse(t,.04,.72,1.65)*(pow?1:.48):0
 const S=min(W/1070,H/765)*[1,1.12,.85][angle]*(1+.42*cam),shift=cam*(160-350*fly)+(move?hit*9*sin(127*t):0)
 const back=images[2]
 c.fillStyle='#39223a';c.fillRect(0,0,W,H)
 if(!images.every(i=>i.naturalWidth))return
 const w=max(W*1.15,H*1.95)*(1+.1*cam)
 c.drawImage(back,1000,7,480,234,(W-w)/2+shift*S*.2,(H-w*.52)/2,w,w*.52)
 const shade=c.createLinearGradient(0,0,0,H);['#100e2e99','#87442811','#180e24de'].forEach((v,i)=>shade.addColorStop(i/2,v));c.fillStyle=shade;c.fillRect(0,0,W,H)
 local(W/2+shift*S,H*.5+185*S,0,()=>{
  const gx=265-148*rush,hx=-265+(ev?-85*pulse(t,1.5,2,2.84):0)
  for(let x of [gx,hx])oval(x,0,126,16,'#170d20aa')
  local(gx,0,0,()=>giant(t,ev),1.29)
  local(hx,0,0,()=>hero(t,pow,ev),.77)
  if(fx)for(let i=0;i<52;i++)oval((i*319+clock*27)%1500-750,-(i*157+clock*18)%590,3,1.6,'#ffda8999')
  if(!ev&&t>=.76&&t<1.1){
   let x=-116+fly*413,y=-278-115*fly-29*sin(PI*fly)
   if(fx)for(let j=-3;j<=3;j++)line(x,y+j*2,x-95+12*Math.abs(j),y+j*6+14,4,pow?gold:'#fff9d9aa')
   oval(x,y,16,13,ink);oval(x,y-4,13,8,gold)
  }
  if(fx&&!ev&&(hit||t>1.1&&t<1.58))local(281,-374,0,()=>{
   const d=clamp((t-1.1)/.48)
   c.globalAlpha=1-d
   for(let i=0;i<24;i++)local(0,0,i*2.4,()=>line(145*d,0,145*d+hit*(pow?130:74)*(1+.5*sin(i)),0,2+i%6,i%2?gold:'white'))
   oval(0,0,hit*52,hit*37,'#fffbdc')
  })
  if(pow&&t<.73&&fx){c.fillStyle='#180f22bb';c.fillRect(-900,-70,1800,73);c.fillStyle=gold;c.font='bold 38px serif';c.textAlign='center';c.fillText('✦   믿음의 일격   ✦',0,-20)}
 },S)
}

function resize(){
 W=canvas.width=innerWidth;H=canvas.height=innerHeight
}
function update(){
 const g=game,done=!g.a||!g.b
 $('life').textContent=$('hp').value=g.a;$('foe').textContent=$('boss').value=g.b
 $('turn').textContent=g.n+'턴'
 $('charge').textContent='집중 '+g.focus+' / 2 · 피해 68'
 for(const id of ['shoot','dodge','power'])$(id).disabled=done||!!g.action||id==='power'&&g.focus<2
 $('hint').textContent=done?'체험전 종료 · 재화와 기록 유지':g.action?g.message:g.n%3?'다음 공격 · 창 찌르기 19':'강공격 예고 · 내려찍기 46 · 회피 추천'
}
function reset(){game={a:100,b:180,n:1,focus:0,action:'',time:0};$('result').hidden=true;update()}
function tone(hz){
 if(!sound||!audio)return
 const o=audio.createOscillator(),m=audio.createGain()
 o.frequency.value=hz;o.frequency.exponentialRampToValueAtTime(hz*.32,audio.currentTime+.23)
 m.gain.value=.09;m.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.32)
 o.connect(m);m.connect(audio.destination);o.start();o.stop(audio.currentTime+.35)
}
function advance(dt){
 const g=game
 if(!g.action)return
 const old=g.time,t=g.time+=dt*(g.action==='power'&&old>.98&&old<1.19&&!reduced?.46:1)
 if(old<1.1&&t>=1.1){
  const damage=g.action==='power'?68:g.action==='shoot'?24:0
  g.b=max(0,g.b-damage);g.message=damage?'골리앗 −'+damage:'공격을 살피는 중'
  if(damage)tone(180);update()
 }
 if(g.b&&old<2.05&&t>=2.05){
  const hit=g.action==='dodge'?0:g.n%3?19:46
  g.a=max(0,g.a-hit);g.message=hit?'다윗 −'+hit:'회피 성공';tone(hit?120:670);update()
 }
 if(t>=3){
  if(!g.a||!g.b){
   $('result').hidden=false;$('result').querySelector('span').textContent=g.b?'패배 · 강공격 전에 회피해 봐':'승리 · 거인을 쓰러뜨렸다'
  }else{g.n++;g.action='';g.time=0;update()}
 }
}
for(const id of ['shoot','dodge','power'])$(id).onclick=()=>{
 if($(id).disabled)return
 game.action=id;game.focus=id==='power'?0:min(2,game.focus+1)
 game.message=$(id).firstChild.textContent;tone(430);update()
}
$('camera').onclick=()=>angle=(angle+1)%3
$('fx').onclick=()=>{$('fx').textContent=(fx=!fx)?'효과 켬':'효과 끔'}
$('audio').onclick=()=>{audio??=new AudioContext();audio.resume();$('audio').textContent=(sound=!sound)?'소리 켬':'소리 끔'}
$('again').onclick=reset
let last=0
function frame(ms){
 const dt=min(.05,(ms-last)/1000);last=ms;clock+=dt
 if(game.time<3)advance(dt)
 draw(game.time);requestAnimationFrame(frame)
}
window.addEventListener('resize',resize);resize();reset();requestAnimationFrame(frame)
