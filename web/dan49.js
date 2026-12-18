const lionDen49=f=>dungeon26(f)&&f.depth===2&&!beforeFinal44(f)
function chargeMate49(f,i){
 return journey().party.filter(n=>n!==i&&standing(n)&&!full25(f,n)).sort((a,b)=>(f.field.hp[a]/unitMax(a)-f.field.hp[b]/unitMax(b))||meter25(f,b)-meter25(f,a))[0]
}
function danArt49(mini,awake){
 const cloth=awake?'#7867a5':'#474d76',trim=awake?'#ffe3a1':'#ad9fbd',id=awake?'danMoon49':'danDust49'
 return `<svg class="${mini?'friend':'traveler'} design47 dan49 ${awake?'regal40':''}" role="img" aria-label="다니엘 · 다니엘의 지팡이" viewBox="${mini?'19 1 66 70':'0 0 104 100'}">
 <defs><linearGradient id="${id}" x2=".83" y2="1"><stop stop-color="${trim}"/><stop offset=".28" stop-color="${cloth}"/><stop offset=".71" stop-color="#343353"/><stop offset="1" stop-color="#27283c"/></linearGradient></defs>
 <ellipse cx="51" cy="94" rx="34" ry="4" fill="#111726" opacity=".72"/>
 ${awake?'<path class="mantle40" d="M15 61V34Q26 7 49 4 75 8 84 36v25M22 51V33Q31 13 49 10q19 4 28 23v18" fill="none" stroke="#dad9ff" stroke-width="1.1" stroke-dasharray="1 4"/><path d="m17 22 2-4 2 4-2 4Zm64 0 2-4 2 4-2 4Z" fill="#faeec0"/>':''}
 <g class="actorCloth47" stroke-linejoin="round"><path d="M36 29 24 34l-7 26L8 89l13 6 15-7 16 7 29-4-10-21-4-25-13-14Z" fill="url(#${id})" stroke="#222535" stroke-width="1.5"/>
 <path d="M26 41l-9 38-5 9 13 3 14-6 16 6 21-3-8-18-4-24" fill="none" stroke="${trim}" stroke-width="1.25"/>
 ${Array.from({length:13},(_,n)=>`<path d="m${14+n*4.7} ${89+(n%2)} 2-3 1 1-1 3Z" fill="${trim}" opacity=".63"/>`).join('')}
 <path d="M29 49l-2 21-8 15m43-29 2 16 7 11M44 65l-9 18m19-12 8 13" fill="none" stroke="#8883ab" opacity=".61"/></g>
 <g class="actorBody47" stroke="#242433" stroke-width="1.25" stroke-linejoin="round">
 <path d="M28 93l8-7 12 2v7H27Zm28-5 12-3 6 7-3 3H56Z" fill="#57434b"/>
 <path d="M31 38l13-5 10 1 15 7-8 20 3 17-13 7-23-8 5-19Z" fill="${cloth}"/>
 <path d="M35 40l8-5 13 5 9 3-4 10-10 18-6 6-4-4 2-17-7-10Z" fill="#b4a7b8"/>
 <path d="M42 42l10 5 8-4m-12 9 1 9-5 8m-11 8 16 4 13-5" fill="none" stroke="${trim}" stroke-width="1.15"/>
 <path d="M33 62l31-3 1 5-32 3Z" fill="#493641"/><path d="m46 63 4-3 5 1-1 3-6 2Z" fill="#d9bd91"/>
 <path d="M36 24l6-9 14 1 5 8-2 11-9 8-10-6-5-9Z" fill="#ab7556"/>
 <path d="M35 29l7 6 8-1 9-6-2 9-7 6-10-5Z" fill="#463240"/>
 <path d="M32 23l3-13 12-5 12 4 6 9-3 8-7-6-15 1-6 7Z" fill="#383340"/>
 <path d="M35 14q14-5 25 1l2 3q-17-3-27 1Z" fill="${trim}" stroke="none" opacity=".78"/>
 <path d="M40 25l4-1m8 0 4 1m-7 3 1 3-3 1" fill="none" stroke="#4f3239"/>
 <path d="M33 39l-8 4-6 9-10 2 2 6 13 1 11-10Z" fill="url(#${id})"/><path d="m11 54-6 2 1 5 8 1 4-3-2-4Z" fill="#ac7d62"/>
 </g>
 <g class="actorArm47" stroke-linejoin="round" stroke="#332b3a"><path d="M65 41l9 3 9 10 5-3 4 4-6 8-8-2-11-8Z" fill="url(#${id})"/>
 <path d="M86 55l6-5 6 5-4 6-8-1Z" fill="#b58060"/><path d="M90 90h-3l4-64 4 1Z" fill="#966944"/>
 <path d="M90 28q-6-5-2-11 6-9 11-1 4 6-4 10l-3-3q6-5 2-7-5 1-1 8Z" fill="${trim}"/>
 <path d="m89 63 4-2m-4 5 3-2" fill="none" stroke="#d7c1b7" stroke-width="1.1"/></g></svg>`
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
