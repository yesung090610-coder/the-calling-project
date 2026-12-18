// World-space meshes, articulated joints and perspective projection.
const $=id=>document.getElementById(id),canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d')
const {sin,cos,PI,max,min,hypot}=Math,add=(a,b)=>a.map((v,i)=>v+b[i]),mul=(a,s)=>a.map(v=>v*s),sub=(a,b)=>add(a,mul(b,-1)),mix=(a,b,t)=>add(a,mul(sub(b,a),t))
const cross=([x,y,z],[u,v,w])=>[y*w-z*v,z*u-x*w,x*v-y*u],norm=a=>mul(a,1/(hypot(...a)||1))
const clamp=x=>min(1,max(0,x)),ease=x=>clamp(x)**2*(3-2*clamp(x)),pulse=(t,a,b,c)=>ease((t-a)/(b-a))-ease((t-b)/(c-b))
let release,W,H,zoom,yaw,tilt,center,faces=[],clock=0,angle=0,fx=true,sound=false,audio,game
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
function project([x,y,z]){
 x-=center;y-=1.55
 const u=x*cos(yaw)+z*sin(yaw),v=z*cos(yaw)-x*sin(yaw),d=12-v*cos(tilt)-y*sin(tilt)
 return [W*.5+u*zoom/d,H*.5-(y*cos(tilt)-v*sin(tilt))*zoom/d,d]
}
function face(points,c,shade=1){
 const p=points.map(project)
 faces.push([p.reduce((a,v)=>a+v[2],0)/p.length,p,shade===1?c:'rgb('+[1,3,5].map(i=>Math.round(parseInt(c.slice(i,i+2),16)*shade)).join(',')+')'])
}
function limb(a,b,r,c,end=r,n=7){
 const axis=norm(sub(b,a)),u=norm(cross(axis,Math.abs(axis[2])>.91?[1,0,0]:[0,0,1])),v=cross(axis,u),lo=[],hi=[]
 for(let j=0;j<n;j++){
  const t=j*2*PI/n,q=add(mul(u,cos(t)),mul(v,sin(t)))
  lo.push(add(a,mul(q,r)));hi.push(add(b,mul(q,end)))
 }
 for(let j=0;j<n;j++){
  const k=(j+1)%n
  face([lo[j],lo[k],hi[k],hi[j]],c,.78+.2*sin(j*2*PI/n+1))
 }
 face(hi,c);face(lo,c,.63)
}
function ball(p,r,c){
 limb(add(p,[0,-r*.85,0]),p,.54*r,c,r)
 limb(p,add(p,[0,r*.85,0]),r,c,.56*r)
}
const gold='#ffcc6c',metal='#916040',hair='#46232a',leather='#5b3026',skin='#f8ad72',linen='#ffeac1'
function fighter(giant,t,action){
 const dir=giant?-1:1,s=giant?1.45:1,heavy=action==='power',dodge=action==='dodge'
 const strike=giant?game.b&&pulse(t,1.42,1.94,2.65):dodge?0:pulse(t,.03,.44,.83)
 const lunge=giant?game.b&&pulse(t,1.45,2.05,2.86):dodge?0:pulse(t,.49,.82,1.41)
 const hurt=giant?!dodge?pulse(t,1.06,1.19,1.65):0:!dodge?pulse(t,2.05,2.17,2.72):0
 const dead=giant?game.b===0:game.a===0,fall=dead?ease((t-(giant?1.14:2.12))/.72):0
 const sidestep=!giant&&dodge?pulse(t,1.51,1.97,2.92):0
 const run=giant?game.b&&pulse(t,1.42,1.95,2.85):0
 const x=dir*(-2.55+run*2.14-hurt*.35-fall*.27),z=giant?-.16:.18+sidestep*1.1
 const P=(a,b,d)=>[x+a*s*dir,b*s,z+d*s]
 const sway=.027*sin(clock*3+(giant?1:0)),lean=.19*lunge-.14*strike-.22*hurt+.48*fall
 const waist=.94+sway-.12*strike-.08*lunge-.26*sidestep-.59*fall
 const hip=P(.15*lunge,waist,0),chest=P(lean+.14*lunge,waist+.54-.28*fall,0)
 const C=(a,b,d)=>add(chest,[a*s*dir,b*s,d*s])
 const rod=(a,b,r,c,e=r)=>limb(a,b,r*s,c,e*s)
 const orb=(a,r,c)=>ball(a,r*s,c)
 const suit=giant?'#a77542':'#438d99',cape=giant?'#962d35':'#cf5433'
 for(const j of [-1,1]){
  const foot=P(j*(.26+.14*lunge)+.12*run,.09+max(0,j*sin(t*16))*.17*run,.16*j)
  const knee=P(j*.18+.16+.19*strike+.38*fall,.52-.33*fall,j*.17)
  rod(hip,knee,.135,leather,.105);rod(knee,foot,.115,giant?metal:skin,.075)
  rod(mix(foot,knee,.1),mix(foot,knee,.48),.1,leather,.11)
  rod(add(foot,[-dir*.08*s,0,0]),add(foot,[dir*.18*s,0,0]),.105,leather,.08)
 }
 for(let j=-1;j<2;j++){
  const edge=C(-.39-.2*lunge+.08*sin(clock*4+j),-.65+.07*cos(clock*4+j),j*.2)
  face([C(-.12,.09,j*.14),C(-.12,.09,(j+1)*.14),add(edge,[0,.04,.21*s]),edge],cape,.82+.08*j)
 }
 rod(hip,chest,.235,suit,.32);rod(add(hip,[0,-.26*s,0]),hip,.31,giant?hair:linen,.23)
 rod(hip,mix(hip,chest,.17),.26,leather);orb(add(hip,[.24*s*dir,.05*s,.07*s]),.068,gold)
 rod(C(0,-.06,0),C(0,.06,0),.32,giant?gold:cape,.28)
 const head=C(.04-.11*hurt,.34-.14*fall,.025)
 orb(head,.275,skin)
 const H=(a,b,d)=>add(head,[a*s*dir,b*s,d*s])
 orb(H(-.07,.095,0),.292,giant?metal:hair)
 if(giant){
  rod(H(0,.072,0),H(0,.14,0),.321,gold)
  rod(H(-.12,.32,0),H(.16,.37,0),.08,cape,.12)
  orb(H(.14,-.16,0),.21,hair)
 }else for(let n=0;n<7;n++)orb(H(.2-.065*n,.18+.055*sin(n*.8),.18),.092,hair)
 for(const j of [-1,1]){
  orb(H(.241,0,j*.135),.035,'#291a20')
  rod(H(.25,.047,j*.085),H(.214,.075,j*.197),.018,hair)
 }
 orb(H(.27,-.065,0),.048,skin)
 let hand
 for(const j of [-1,1]){
  const shoulder=C(j*(.14*lunge-.12*strike),0,j*.29)
  const active=j===1
  const phase=clamp((t-.08)/.64)*PI*3.7
  const elbow=active?C(.04-.29*strike+.35*lunge,-.34+.48*strike+.25*lunge,.39):C(.18+.16*strike,-.31,-.39)
  const fist=active?C(.22-(giant?.62:.37)*strike+.54*lunge,-.59+strike*(giant?1.02:1.22)+.58*lunge,.32+.12*strike*sin(phase)):C(.45+.26*strike-.29*lunge,-.17+.24*strike,-.24)
  rod(shoulder,elbow,.113,skin,.089);orb(shoulder,.158,giant?metal:linen)
  rod(elbow,fist,.094,skin,.068);rod(mix(elbow,fist,.48),mix(elbow,fist,.89),.099,giant?gold:leather,.084);orb(fist,.098,skin)
  if(active)hand=fist
  if(giant&&!active){
   const axis=[-.2,.02,.14]
   limb(fist,add(fist,axis),.56,gold,.55,12)
   limb(add(fist,axis),add(fist,mul(axis,1.45)),.49,'#652d29',.44,12);ball(add(fist,mul(axis,1.52)),.16,gold)
  }
 }
 if(giant){
  const a=1.26-.44*strike-1.28*lunge,v=[-cos(a),sin(a),-.07]
  limb(sub(hand,mul(v,1.04)),add(hand,mul(v,2.35)),.046,leather)
  limb(add(hand,mul(v,2.34)),add(hand,mul(v,2.97)),.14,'#fff1c8',.003)
 }else{
  const a=4.8+phaseAngle(t,heavy),end=add(hand,[.46*cos(a),.41*sin(a),.15*cos(a)])
  limb(hand,end,.018,leather);if(t<=.75)release=end
  if(t<.73||t>2.85||dodge)ball(end,.082,'#8c7967')
 }
 return head
}
function phaseAngle(t,heavy){return (heavy?6:4)*PI*ease((t-.04)/.72)}

function draw(t){
 const a=game.action,heavy=a==='power',impact=pulse(t,1.08,1.13,1.4)+(a!=='dodge'?pulse(t,2.05,2.1,2.36):0)
 const close=reduced?0:pulse(t,.46,1.14,1.75)
 yaw=[.13,-.47,.52][angle]+close*.11;tilt=.155+.033*close
 center=close*.62
 zoom=min(W*1.21,H*1.69)*(1+.19*close)
 const sky=ctx.createLinearGradient(0,0,0,H*.68)
 sky.addColorStop(0,'#485777');sky.addColorStop(.55,'#ffc68b');sky.addColorStop(.78,'#ffde9e');sky.addColorStop(1,'#ce9564')
 ctx.fillStyle=sky;ctx.fillRect(0,0,W,H)
 ctx.save()
 if(fx&&!reduced)ctx.translate(impact*5*sin(clock*95),impact*4*cos(clock*88))
 const sunX=W*(.36-yaw*.27)
 ctx.fillStyle='#fff2bd';ctx.beginPath();ctx.arc(sunX,H*.32,H*.071,0,7);ctx.fill()
 for(let j=0;j<3;j++){
  ctx.beginPath();ctx.moveTo(0,H)
  for(let n=0;n<=100;n++){
   const u=n/100,k=u*13+j*4+yaw*(j+1)
   ctx.lineTo(W*u,H*(.38+j*.061+.052*sin(k)+.022*cos(k*2)+.009*sin(k*13)))
  }
  ctx.lineTo(W,H);ctx.fillStyle=['#c78365','#9e6353','#704951'][j];ctx.fill()
 }
 ctx.fillStyle='#bd8052';ctx.beginPath();ctx.moveTo(0,H*.58);ctx.lineTo(W,H*.58);ctx.lineTo(W,H);ctx.lineTo(0,H);ctx.fill()
 faces=[]
 for(let n=0;n<94;n++){
  const x=sin(n*37)*9,z=cos(n*29)*5-2
  if(Math.abs(z)<1.8&&Math.abs(x)<4)continue
  const r=.07+.16*(1+sin(n*13))
  limb([x,-.04,z],[x+.03,r*.5,z],r,n%2?'#b88763':'#e9ba80',r*.62,5)
 }
 for(let n=-5;n<=5;n++){
  const x=n*1.7,z=-4.4+.45*sin(n*12),h=1.7+cos(n)*.23
  limb([x,0,z],[x,h,z],.023,leather)
  face([[x,h,z],[x+.64,h-.1+.07*sin(clock*3+n),z],[x,h-.61,z]],x<0?'#33657a':'#a53831')
 }
 for(const x of [-2.55,2.55]){
  const [u,v,d]=project([x,0,0])
  ctx.beginPath();ctx.ellipse(u,v,zoom/d*.91,zoom/d*.17,0,0,7);ctx.fillStyle='#49263c60';ctx.fill()
 }
 fighter(false,t,a)
 const head=fighter(true,t,a)
 if(a!=='dodge'&&t>=.73&&t<1.1){
  const u=(t-.73)/.37,p=mix(release,head,u);p[1]+=sin(u*PI)*.56
  ball(p,heavy?.148:.096,heavy?'#ffdf7f':'#64524b')
 }
 faces.sort((a,b)=>b[0]-a[0])
 for(const [,points,c] of faces){
  ctx.beginPath();for(const [u,v] of points)ctx.lineTo(u,v)
  ctx.closePath();ctx.fillStyle=ctx.strokeStyle=c;ctx.lineWidth=.65;ctx.fill();ctx.stroke()
 }
 if(fx&&impact){
  const [x,y]=project(t<1.6?head:[-2.55,1.3,.18])
  ctx.strokeStyle='#fff0a6';ctx.lineWidth=3
  for(let k=0;k<16;k++){
   const m=k*.393,r=H*.07*impact
   ctx.beginPath();ctx.moveTo(x+cos(m)*r,y+sin(m)*r);ctx.lineTo(x+cos(m)*r*2,y+sin(m)*r*2);ctx.stroke()
  }
 }
 ctx.restore()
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
