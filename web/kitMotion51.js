// Character-specific choreography combines a gesture, a material and an impact beat.
// All coordinates are measured from live sprites, including each actual splash target.
const rosterWhite51='#fff2ce'
const rasterShape51=(g,pts,fill,stroke,width=1)=>{
 g.beginPath()
 g.moveTo(pts[0][0],pts[0][1])
 for(const [x,y] of pts.slice(1))g.lineTo(x,y)
 if(fill){g.closePath();g.fillStyle=fill;g.fill()}
 if(stroke){g.strokeStyle=stroke;g.lineWidth=width;g.stroke()}
}
function materialParticle51(g,m,x,y,r,angle,color,age){
 g.save();g.translate(x,y);g.rotate(angle)
 if(m==='harvest'){
  g.fillStyle=color
  g.beginPath();g.ellipse(0,0,r*1.12,r*.36,0,0,6.29);g.fill()
  lineM45(g,[[-2*r,0],[r,0]],rosterWhite51,r*.12)
 }else if(m==='cloth'){
  rasterShape51(g,[[-2*r,-r*.3],[-.8*r,-r*.66],[.4*r,-r*.14],[2*r,-r*.37],[1*r,r*.4],[-.7*r,r*.2],[-2*r,r*.51]],color,rosterWhite51,.55)
 }else if(m==='green'){
  g.beginPath();g.moveTo(-r,0);g.quadraticCurveTo(-r*.15,-r,r*1.40,-r*.18);g.quadraticCurveTo(r*.29,r*.8,-r,0);g.fillStyle=color;g.fill()
  lineM45(g,[[-r,0],[r,0]],rosterWhite51,.45)
 }else if(m==='water'){
  g.beginPath();g.moveTo(-r,0);g.quadraticCurveTo(0,-r,r*1.7,-r*.4);g.quadraticCurveTo(.2*r,r*.9,-r,0);g.fillStyle=color;g.fill()
  ellipseM45(g,-r*.24,-r*.07,r*.26,r*.14,rosterWhite51)
 }else if(m==='chain'){
  g.beginPath();g.ellipse(0,0,r*1.35,r*.64,0,0,6.29);g.strokeStyle=color;g.lineWidth=Math.max(.7,r*.23);g.stroke()
 }else if(m==='ink'){
  rasterShape51(g,[[-r,-r*.5],[r*1.4,-r*.5],[r,r*.62],[-r*.7,r*.9]],color)
  lineM45(g,[[-r*.58,-r*.08],[r*.72,-r*.08],[-r*.48,r*.30],[r*.53,r*.30]],'#2d2940',r*.12)
 }else if(m==='sound'||m==='wind'){
  g.beginPath();g.moveTo(-2*r,0);g.quadraticCurveTo(-.2*r,-r,2*r,-r*.17);g.strokeStyle=color;g.lineWidth=m==='sound'?r*.32:r*.20;g.stroke()
 }else if(m==='stone'){
  rasterShape51(g,[[-r,r*.05],[-r*.62,-r*.75],[r*.57,-r*.93],[r,r*.02],[r*.42,r*.50],[-r*.76,r*.67]],color,rosterWhite51,.55)
 }else if(m==='fire'){
  rasterShape51(g,[[-r,r*.35],[-r*.5,-r*.72],[r*.1,-r*.37],[r*.75,-r*1.8],[r,r*.12],[r*.1,r*.7]],color)
  ellipseM45(g,.19*r,r*.21,.26*r,.26*r,rosterWhite51)
 }else{
  rasterShape51(g,[[0,-r*1.7],[r*.26,-r*.27],[r,0],[r*.26,r*.27],[0,r*1.7],[-r*.26,r*.27],[-r,0],[-r*.26,-r*.27]],color,null)
  if(m==='light')ellipseM45(g,0,0,r*.20,r*.20,rosterWhite51)
 }
 g.restore()
}
function materialRing51(g,q,p,r,color,m,turn){
 if(p<=0||p>=1)return
 const x=q.x,y=q.foot,radius=r*(.38+p*.68)
 g.save();g.globalAlpha*=Math.min(1,(1-p)*1.45)
 if(m==='chain'){
  const links=12+turn%4
  for(let n=0;n<links;n++){
   const a=n/links*Math.PI*2+p*.63
   materialParticle51(g,m,x+Math.cos(a)*radius,y+Math.sin(a)*radius*.34,2.3,a+1.1,color,p)
  }
 }else if(m==='stone'){
  for(let n=0;n<4;n++){
   const k=radius*(.55+n*.18),side=n%2?-1:1
   lineM45(g,[[x,y],[x+side*k*.36,y-3-n*3],[x+side*k*.69,y+8-n*6],[x+side*k,y+4+n]],color,2-n*.3)
  }
 }else{
  const rings=m==='sound'||m==='water'?3:2
  for(let j=0;j<rings;j++){
   g.beginPath();g.ellipse(x,y-j*4,radius*(1-j*.15),radius*(.31+j*.025),0,0,6.29)
   g.lineWidth=j===0?2.3:1;g.strokeStyle=j===0?color:rosterWhite51;g.stroke()
  }
 }
 g.restore()
}
function rosterFrame51(scene,key,ms,hit,end){
 if(identities52[key])return identities52[key].frame(scene,ms,hit,end)
 const {g,w,h,a,b,spread,team,awake}=scene,{i,k,kit}=rosterCues51[key]
 const [,scope,damage,,,fx,motif,tone,,,glyph,style]=kit
 const support=!damage,sign=b.x>=a.x?1:-1
 const before=ms<hit,wind=clamp45(ms/hit),tail=clamp45((ms-hit)/(end-hit)),radius=Math.min(78,w*.17)
 const acc=awake?'#fff0b1':rosterWhite51,midY=a.y-(style==='kneel'?6:h*.11)
 const seed=i*11+k*41
 const cueRise=style==='raise'||style==='kneel'?1:style==='dash'?.42:.72
 const launch=.47+(seed%7)*.035
 sceneAccent51(scene,i,k,motif,tone,wind,tail,before,launch)
 if(before){
  const build=smooth45(wind)
  flashGrad47(g,a.x,midY,12+build*radius*.73,tone+'58')
  const drum=6+(seed%5)
  for(let n=0;n<drum;n++){
   const a0=n/drum*Math.PI*2+wind*(style==='sweep'?8:3.3)*sign
   const r=(radius*.13+18)*(1-.33*build),j=n%3
   const x=a.x+Math.cos(a0)*r*(style==='brace'?1.3:1)
   const y=midY+Math.sin(a0)*r*.65-build*j*9*cueRise
   materialParticle51(g,motif,x,y,(1.6+build*2)*(awake?1.28:1),a0+wind*2,n%3?tone:acc,0)
  }
  const u=clamp45((wind-launch)/(1-launch))
  const targets=support?(scope==='allies'&&team.length?team:[b]):[b,...spread]
  targets.forEach((q,index)=>{
   const v=clamp45(u-index*.06),x0=a.x,y0=midY,x1=q.x,y1=support?q.foot-9:q.y
   const arc=h*(style==='throw'?.34:style==='raise'?.31:style==='dash'?.02:style==='sweep'?.11:style==='kneel'?.21:.16)
   const track=t=>[mix47(x0,x1,t),mix47(y0,y1,t)-Math.sin(t*Math.PI)*arc+Math.sin(t*12+index)*4*t*(1-t)]
   if(v<=0)return
   const s=Array.from({length:18},(_,n)=>track(Math.max(0,v-n*.024)))
   if(motif==='chain'){
    for(let j=0;j<s.length;j+=2){
     materialParticle51(g,motif,...s[j],2.5+.9*v,(j%2?-.3:.4)+v*3,tone,0)
     if(fx==='stun')materialParticle51(g,motif,s[j][0],s[j][1]+12*Math.sin(j*.4),2.25,-.2,acc,0)
    }
   }else{
    const width=style==='sweep'?11:motif==='light'||motif==='star'?7:5
    lineM45(g,s,tone+'66',width+(awake?3:0))
    lineM45(g,s,acc,style==='dash'?2.6:1.25)
    for(let j=0;j<s.length;j+=3)materialParticle51(g,motif,...s[j],2.3+(s.length-j)*.12,-j*.21+v*.75,j%2?tone:acc,0)
   }
  })
  return
 }
 const post=support?(scope==='allies'&&team.length?team:[b]):[b,...spread]
 for(const [index,q] of post.entries()){
  const p=clamp45(tail-index*.055),r=radius*(index&&!support?.65:1)*(awake?1.20:1)
  if(index&&p===0)continue
  const x=q.x,y=support?q.foot-17:q.y,m=Math.sin(Math.min(1,p*2)*Math.PI)
  flashGrad47(g,x,y,r*(.77+.37*p),tone+(support?'62':'8e'))
  materialRing51(g,q,p,r,tone,motif,seed)
  if(!support&&p<.38){
   const t=1-p/.38,wide=style==='sweep'||scope!=='single'
   g.save();g.globalAlpha*=t
   const spread=wide?.77:.46
   const lines=awake?6:4
   for(let z=0;z<lines;z++){
    const angle=(z+.5)*Math.PI*2/lines+(seed%11)*.15,cos=Math.cos(angle)*sign,sin=Math.sin(angle)
    lineM45(g,[[x+cos*7,y+sin*7],[x+cos*r*(spread+p*.6),y+sin*r*(.38+p*.42)]],z===0?acc:tone,(awake?3.1:2.2)*t)
   }
   g.restore()
  }
  if(support){
   const rise=14+r*p*.57
   g.save();g.globalAlpha*=Math.min(1,(1-p)*1.9)
   if(fx==='ward'){
    const ring=r*(.40+.15*m)
    rasterShape51(g,[[x-ring,y+18],[x-ring*.85,y-rise*.7],[x,y-rise-5],[x+ring*.85,y-rise*.7],[x+ring,y+18]],tone+'18',tone,1.55)
   }else{
    const arc=r*(.25+p*.5)
    for(const side of [-1,1])lineM45(g,[[x+side*arc,y+17],[x+side*arc*.8,y-rise*.25],[x+side*arc*.62,y-rise]],tone,1)
   }
   g.restore()
  }
  const n=Math.max(12,(support?26:49)+(seed%12)+(awake?10:0)-(index?12:0))
  for(let j=0;j<n;j++){
   const size=1.3+rng45(j,seed+9)*4.2,theta=j*2.399963+(seed%17)*.2
   const velocity=(.32+.68*rng45(j,seed+13))*r
   const ease=1-(1-p)**3,pull=style==='dash'?Math.sign(Math.cos(theta))*7:0
   const px=x+Math.cos(theta)*velocity*ease+pull*p*sign
   const py=y+Math.sin(theta)*velocity*ease*(support?.47:.95)+(support?-r*.52*p:32*p*p)
   if(p>=1)continue
   g.save();g.globalAlpha*=(1-p)**1.10
   materialParticle51(g,motif,px,py,size*(1-.58*p),theta+p*(j%2?3:-4),j%4===0?acc:tone,p)
   g.restore()
  }
  if(index===0&&p<.61){
   g.save();g.globalAlpha*=Math.min(1,p*6)*(1-p/.63)*.85
   g.font='600 '+Math.round(14+r*.20)+'px system-ui';g.textAlign='center'
   g.fillStyle=acc;g.shadowBlur=12;g.shadowColor=tone
   g.fillText(glyph,x,y-10-p*26)
   g.restore()
  }
 }
}
function sceneAccent51(scene,i,k,motif,tone,wind,tail,before,launch){
 const {g,a,b,w,h}=scene,alpha=before?Math.sin(wind*Math.PI*.52)*.85:Math.max(0,1-tail*1.6)
 if(alpha<.03)return
 g.save();g.globalAlpha*=alpha
 const c=tone+'cf',r=Math.min(47,w*.1),from=a.x,to=b.x
 if(i===3&&!k){
  // Peter's cast net opens from a thin bundle to a falling mesh.
  const t=before?clamp45((wind-launch)/(1-launch)):1,z=smooth45(t),x=mix47(from,to,z),y=mix47(a.y-14,b.y,z)-Math.sin(t*Math.PI)*h*.26,R=(.14+.86*z)*r
  for(let j=0;j<7;j++){
   const e=(j-3)/3
   g.beginPath();g.moveTo(x+e*9,y-R*.73);g.quadraticCurveTo(x+e*R*.48,y-7,x+e*R,y+R*.58);g.lineWidth=1;g.strokeStyle=c;g.stroke()
  }
  for(let j=0;j<4;j++){const v=j/3;lineM45(g,[[x-R*v,y-R*.73+v*R*1.31],[x,y-R*.67+v*R*1.38],[x+R*v,y-R*.73+v*R*1.31]],rosterWhite51,.73)}
 }else if((i===6||i===19)&&!k){
  // Storehouse and bread reinforce these material spells instead of using a damage flash.
  for(const q of scene.team.length?scene.team:[a,b]){
   const R=r*.43,cy=q.foot-(14+wind*8)-tail*14,x=q.x
   if(i===6){
    rasterShape51(g,[[x-R,cy+R],[x-R,cy-R*.45],[x,cy-R],[x+R,cy-R*.45],[x+R,cy+R]],tone+'34',c,1.3)
    lineM45(g,[[x-R*.3,cy+R],[x-R*.3,cy],[x+R*.3,cy],[x+R*.3,cy+R]],rosterWhite51,.85)
   }else for(let n=0;n<5;n++)materialParticle51(g,'harvest',x+(n-2)*R*.69,cy-9+(n%2)*4,4.6,-.7+n*.21,tone,0)
  }
 }else if((i===17&&k===1)||(i===18&&!k)){
  // Separate divine responses: cold forked light at Mizpah; rising embers at Carmel.
  for(const [idx,q] of [b,...scene.spread].entries()){
   const advance=before?clamp45((wind-.32)/.68):1
   const tall=Math.min(h*.52,99)*advance,x=q.x,y=q.y+14
   if(i===17){
    for(let j=0;j<3;j++)lineM45(g,[[x+(j-1)*r*.42,y-tall],[x+7-j*5,y-tall*.57],[x-6+j*4,y-tall*.56],[x+(j-1)*2,y]],j===1?rosterWhite51:c,j===1?1.9:.8)
   }else{
    for(let j=0;j<7;j++){const sway=Math.sin(wind*9+j+idx),x1=x+(j-3)*r*.22
     g.beginPath();g.moveTo(x1,y);g.bezierCurveTo(x1+r*.16*sway,y-tall*.35,x1-r*.24*sway,y-tall*.55,x1+r*.20*sway,y-tall*(.76+(j%3)*.11));g.strokeStyle=j%2?c:rosterWhite51;g.lineWidth=j%2?2.8:1.05;g.stroke()
    }
   }
  }
 }else if(i===20&&!k){
  const drop=h*.44*wind
  for(const q of scene.team.length?scene.team:[a,b]){
   const x=q.x+r*.35,y=q.y-h*.29
   rasterShape51(g,[[x-12,y],[x-12,y-11],[x+10,y-11],[x+10,y]],null,c,.9)
   g.beginPath();g.moveTo(x,y-2);g.bezierCurveTo(x+14,y+drop*.23,x-9,y+drop*.64,x+5,y+drop);g.lineWidth=2.8;g.strokeStyle=tone;g.stroke()
  }
 }else if((i===23||i===29)&&!k){
  const t=before?clamp45((wind-launch)/(1-launch)):1
  if(t>0){
   for(let j=0;j<3;j++){
    const v=clamp45(t-j*.11),x=mix47(from,to,v),y=mix47(a.y-15,b.y,v)-Math.sin(v*Math.PI)*(22+j*13)+(j-1)*8
    if(i===23){
     if(before)rasterShape51(g,[[x-5,y-9],[x+6,y-9],[x+9,y+6],[x,y+11],[x-8,y+6]],'#6e4437',c,1)
     else for(let p=0;p<3;p++)materialParticle51(g,'fire',x+Math.cos(p*2)*20*tail,y-p*3,4.5,p,tone,tail)
    }else{
     lineM45(g,[[x-31*Math.sign(to-from),y+4],[x,y]],tone,1.5)
     rasterShape51(g,[[x+5*Math.sign(to-from),y],[x-5*Math.sign(to-from),y-3],[x-5*Math.sign(to-from),y+3]],rosterWhite51)
    }
   }
  }
 }else if(i===26&&k===1){
  const R=r*(.36+.29*wind),x=b.x,y=b.foot-tail*15
  rasterShape51(g,[[x-R,y],[x-R,y-1.65*R],[x+R,y-1.65*R],[x+R,y]],tone+'35',c,1.7)
  for(let j=-2;j<=2;j++)lineM45(g,[[x+j*R*.39,y],[x+j*R*.39,y-1.65*R]],rosterWhite51,.75)
 }else if((i===15&&k===1)||(i===31&&k===1)){
  for(let n=0;n<5;n++){
   const t=before?wind:1,x=mix47(from,to,Math.min(1,t*.9+n*.048))+Math.sin(n*6.3+tail*5)*tail*22
   const y=mix47(a.y-18,b.y,t)+Math.cos(n*1.5)*12*(.7+tail)
   materialParticle51(g,motif,x,y,5+n*.37,(n-2)*.5+tail*3,tone,tail)
  }
 }
 g.restore()
}
