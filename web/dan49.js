const lionDen49=f=>dungeon26(f)&&f.depth===2&&!beforeFinal44(f)
function chargeMate49(f,i){
 return journey().party.filter(n=>n!==i&&standing(n)&&!full25(f,n)).sort((a,b)=>(f.field.hp[a]/unitMax(a)-f.field.hp[b]/unitMax(b))||meter25(f,b)-meter25(f,a))[0]
}
function danFrame49(c,key,ms,hit,end){
 const {g,a,b,w,h,awake,team}=c,prayer=key==='db',pause=key==='dc'
 const t=clamp45(ms/hit),p=clamp45((ms-hit)/(end-hit)),post=ms>=hit
 const cloud=awake?'#e7d4ff':'#b7caff',dust='#ccc4e7',amber='#e8bc88'
 if(prayer){
  const x=w*.44,y=h*.23,r=Math.min(43,w*.106),s=smooth45(t),fade=post?1-p:s
  g.save();g.globalAlpha*=fade
  const glow=g.createLinearGradient(x,y,x+w*.28,h*.90)
  glow.addColorStop(0,cloud+'ba');glow.addColorStop(1,cloud+'08')
  g.fillStyle=glow;g.beginPath();g.moveTo(x-r,y+24);g.lineTo(x+r,y+24);g.lineTo(w*.91,h*.96);g.lineTo(w*.12,h*.94);g.closePath();g.fill()
  g.lineWidth=1.5;g.strokeStyle=cloud;g.beginPath();g.moveTo(x-r,y+36);g.lineTo(x-r,y);g.quadraticCurveTo(x-r,y-r*.72,x,y-r*.93);g.quadraticCurveTo(x+r,y-r*.72,x+r,y);g.lineTo(x+r,y+36);g.closePath();g.stroke()
  lineM45(g,[[x,y-r*.85],[x,y+35]],cloud+'aa',1.1)
  lineM45(g,[[x-r,y+7],[x+r,y+7]],cloud+'aa',1.1)
  for(let n=0;n<45;n++){
   const f=(rng45(n,6)+t*.38+p*.30)%1,yy=y+19+f*h*.65,xx=x+(rng45(n,9)-.38)*f*w*.89
   ellipseM45(g,xx,yy,1+rng45(n)*1.8,.75,n%5===0?amber:cloud+'93')
  }
  g.restore()
  if(post)for(const u of team.length?team:[a]){
   flashGrad47(g,u.x,u.y,w*.105*(1-p*.5),cloud+'7a')
   const span=w*.13*(.2+p*.8)
   lineM45(g,[[u.x-span,u.foot],[u.x,u.foot-6],[u.x+span,u.foot]],cloud+'99',1.6)
   pop47(c,u.x,u.y,p*1.65,{n:25,palette:[cloud,'#f2e2ff',amber],radius:w*.13,seed:2,vertical:.88})
  }
  return
 }
 if(pause){
  const f=smooth45(t),cx=mix47(a.x,b.x,f),cy=mix47(a.y-h*.20,b.y-h*.12,f),size=Math.min(98,w*.20),s=post?1-p:f
  g.save();g.globalAlpha*=s
  const shell=g.createRadialGradient(cx,cy,0,cx,cy,size);shell.addColorStop(0,'#e4e7ff78');shell.addColorStop(1,'#aaa3ff08')
  ellipseM45(g,cx,cy,size*(.6+.4*s),size*.55,shell)
  for(const dir of [-1,1]){
   for(let n=0;n<8;n++){
    const u=n/7,x=cx+dir*(13+n*7)*s,y=cy-7-u*u*size*(post?.17+p*.3:.62)
    g.beginPath();g.moveTo(cx+dir*5,cy+5);g.quadraticCurveTo(cx+dir*25,cy-17,x,y)
    g.quadraticCurveTo(x-dir*8,y+9,cx+dir*(9+n*2),cy+10+u*18);g.closePath()
    g.fillStyle=n%2?'#93aada48':'#c6ccff52';g.fill();g.strokeStyle=n%3===0?'#f1e0ff91':'#948de075';g.lineWidth=.75;g.stroke()
   }
  }
  g.restore()
  if(post){
   g.save();g.globalAlpha*=1-p
   for(let j=0;j<3;j++){
    const rx=size*(.2+.34*j+1.05*p),ry=rx*.29
    g.strokeStyle=j%2?amber+'a8':cloud+'c2';g.lineWidth=2-j*.36;g.beginPath()
    g.ellipse(b.x,b.y+j*7,rx,ry,-.13,0,Math.PI*2);g.stroke()
   }
   g.restore()
   flashGrad47(g,b.x,b.y,w*.16*(1-p),'#e0d8ff88')
   pop47(c,b.x,b.y,p,{n:58,palette:[cloud,amber,dust,'#636da2'],radius:w*.26,seed:51,vertical:.75})
  }
  return
 }
 if(!post){
  const x=mix47(a.x,b.x,smooth45(t)),y=mix47(a.y,b.y,t)
  lineM45(g,[[x-33,y-9],[x-20,y-12],[x-9,y-9],[x,y]],cloud+'89',3.5)
  lineM45(g,[[x-27,y-9],[x-17,y-12],[x-9,y-8],[x,y]],'#ded5ef',1.25)
 }else{
  flashGrad47(g,b.x,b.y,w*.085,'#eadbc57a')
  pop47(c,b.x,b.y,p,{n:26,palette:[dust,amber,cloud],radius:w*.14,seed:44,vertical:.74})
 }
}
