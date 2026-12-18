// Limestone, patinated copper and reed cloth mark Joshua apart from the trio.
function joshArt48(mini,awake){
 const id=awake?'joshGold48':'joshReed48',cloth=awake?'#66c2ad':'#377a77',edge=awake?'#f4e4ac':'#ccba80'
 return `<svg class="${mini?'friend':'traveler'} design47 josh48 ${awake?'regal40':''}" role="img" aria-label="여호수아 · 여리고의 나팔" viewBox="${mini?'15 1 78 70':'0 0 105 100'}">
 <defs><linearGradient id="${id}" x2="1" y2="1"><stop stop-color="${edge}"/><stop offset=".37" stop-color="#ae7951"/><stop offset=".64" stop-color="#765644"/><stop offset="1" stop-color="#29403d"/></linearGradient></defs>
 <ellipse cx="52" cy="94" rx="35" ry="4" fill="#151724" opacity=".62"/>
 ${awake?'<path class="mantle40" d="M20 37Q17 10 46 6T78 32M14 54c-8-9 5-40 18-44m52 40c8-13 4-27-6-37" fill="none" stroke="#caffb8" stroke-dasharray="5 3"/><circle cx="49" cy="23" r="16" fill="none" stroke="#fdde97" opacity=".7"/>':''}
 <g class="actorCloth47" stroke-linejoin="round"><path d="M38 29 Q24 35 21 55L7 88 24 83 31 92 42 84 73 93 81 85 70 69 65 39 53 29Z" fill="${cloth}" stroke="#202e37" stroke-width="2"/><path d="M30 42L20 70 12 85M66 47l1 23 11 16M24 82l12-7m20 6 18 7" fill="none" stroke="${edge}" stroke-width="1.4"/>
 ${Array.from({length:11},(_,n)=>`<path d="M${13+6*n} ${84-(n%4)*1.1}l2-4 2 2-1 4Z" fill="${edge}" opacity=".61"/>`).join('')}</g>
 <g class="actorBody47" stroke-linejoin="round" stroke="#292733">
 <path d="M34 62l29-2 3 17 10 13-5 5-15-5-6-14-8 12-8 7H22l1-5 10-7Z" fill="#4e5550"/><path d="M26 90l9-5 4 3-4 6H23Zm37-8 5 3 7 6-3 4-12-6Z" fill="#513b37"/>
 <path d="M31 38l12-5 13 0 13 8-8 22 2 10-12 7-22-8 4-12Z" fill="#55716a"/><path d="M34 42l10-5 17 3 2 6-6 15-18 1-5-11Z" fill="url(#${id})"/>
 <path d="M38 48l20-3m-19 8 18-4m-18 8 15-3m-14 8 13-3" fill="none" stroke="#ecd8a0" stroke-width=".9"/>
 ${Array.from({length:12},(_,n)=>`<circle cx="${38+(n%4)*6}" cy="${44+Math.floor(n/4)*6-(n%4)*.7}" r="1" fill="#f1d490" stroke="none"/>`).join('')}
 <path d="M30 62l34-5 1 6-34 5Z" fill="#432e32"/><path d="M46 61l7-2 2 6-8 2Z" fill="#dac79b"/><path d="M30 39l-7 3-9 15-9 2 1 6 15 2 11-15Z" fill="url(#${id})"/>
 <path d="M36 20l7-9 13 2 6 8-2 12-11 7-10-5-4-7Z" fill="#ba855f"/><path d="M37 31l6 3 7-.5 8-4-3 7-7 4-8-4Z" fill="#483531" stroke="none"/>
 <path d="M33 24l-2-4 3-9 8-5 13 2 7 8 1 7-7-5-12 1-8 8Z" fill="#3d3c3f"/><path d="M33 16q13-6 27-2l3 4q-17-3-30 3Z" fill="${cloth}" stroke="${edge}" stroke-width=".72"/>
 <path d="M41 24l5-1m6 0 4 1m-7 2 1 4-3 1" fill="none" stroke="#523837" stroke-width="1.1"/>
 </g>
 <g class="actorArm47" stroke-linejoin="round" stroke="#343035"><path d="M64 39l10 3 10 17 8-2 2 6-10 4-5-2-13-11Z" fill="url(#${id})"/><path d="M85 57l7-4 5 2 2 4-4 5-6-2Z" fill="#bc8b66"/>
 <path d="M83 60q7-2 10-10 4-11-.5-16-7 7-17 4l-7-7q13 5 22-3 4-8 9-7 2 14-1 25-1 13-14 17Z" fill="#b8a37e"/><path d="M72 33q16 5 23-7m-10 33q11-10 13-29m-10 24 6 1" fill="none" stroke="#ece0aa" stroke-width="1.1"/></g></svg>`
}
function joshFrame48(c,key,ms,hit,end){
 const {g,a,b,w,h,awake,team,spread=[]}=c,peace=key==='4b',horn=key==='4c'
 const natural=clamp45(ms/hit),p=clamp45((ms-hit)/(end-hit)),post=ms>=hit
 const mint=awake?'#cffeae':'#a6ebce',dir=b.x>=a.x?1:-1
 if(peace){
  const members=team.length?team:[a]
  members.forEach(u=>{
   const width=Math.min(61,w*.15)
   const base=u.foot+5
   ellipseM45(g,u.x,base,width*(.30+.70*natural),7+natural*2,'#69c3b74a')
   const build=smooth45(natural)
   for(let n=0;n<12;n++){
    if(n/17>natural)continue
    const ring=n%6,back=n>=6,angle=(ring/6)*Math.PI+Math.PI*.05
    const x=u.x+Math.cos(angle)*width*(back?.63:1)
    const y=base+Math.sin(angle)*(back?-7:6)-(1-smooth45(Math.max(0,build-n*.031)))*(24+n*3.2)
    const side=3.8+rng45(n)*4.7,light=n%3===1?'#e7d4aa':'#a29579'
    g.fillStyle=light;g.strokeStyle='#474747';g.lineWidth=1;g.beginPath()
    g.moveTo(x-side,y+1);g.lineTo(x-side*.68,y-5);g.lineTo(x+side*.48,y-7);g.lineTo(x+side,y-2);g.lineTo(x+side*.75,y+2);g.closePath();g.fill();g.stroke()
    lineM45(g,[[x-side*.49,y-4],[x+side*.42,y-5]],'#fff0c89b',1)
   }
   const rim=post?Math.max(0,1-p):natural*.65
   if(rim){
    g.save();g.globalAlpha*=rim
    for(let j=0;j<3;j++){
     const r=(width+j*3)*(post?1+p*.13:build)
     if(!r)continue
     g.strokeStyle=j===0?mint:j===1?'#e6faf066':'#5a969a79';g.lineWidth=2-j*.55
     g.beginPath();g.ellipse(u.x,base-13-j*9,r,10+j*5,0,Math.PI,Math.PI*2);g.stroke()
    }
    g.restore()
    if(post){flashGrad47(g,u.x,base-17,width*.76,mint+'55');pop47(c,u.x,base,p*1.55,{n:19,palette:[mint,'#eee4ba','#6cc6b4'],radius:width*.76,seed:11,vertical:.52})}
   }
  })
  return
 }
 if(!post){
  if(horn){
   const source={x:a.x+dir*w*.055,y:a.y-h*.135},reach=smooth45(Math.max(0,(natural-.17)/.83))
   flashGrad47(g,source.x,source.y,w*.085*natural,'#f9d0a638')
   for(let n=0;n<7;n++){
    const wave=clamp45((reach-n*.083)*1.18)
    if(!wave)continue
    const x=mix47(source.x,b.x,wave),y=mix47(source.y,b.y,wave)
    const width=(10+w*.11*wave)*(n%2?.92:1),height=h*(.10+wave*.17)
    g.save();g.globalAlpha*=Math.min(1,natural+.07)*(1-n*.11);g.strokeStyle=n%2?mint:'#e7bd88';g.lineWidth=2.25-n*.15
    g.beginPath();g.ellipse(x,y,width,height,0,dir>0?-1.34:Math.PI-1.34,dir>0?1.34:Math.PI+1.34);g.stroke();g.restore()
   }
  }else{
   const x=mix47(a.x,b.x,smooth45(natural)),y=mix47(a.y,b.y,natural)
   const trail=Array.from({length:13},(_,j)=>{const u=j/12;return [x+dir*Math.cos(u*Math.PI+.4)*27*natural,y+(u-.5)*h*.29]})
   lineM45(g,trail,'#8bc8c299',8);lineM45(g,trail,'#effbe5',2)
  }
  return
 }
 if(horn){
  const fall=smooth45(p*2.5),ground=b.foot+11
  flashGrad47(g,b.x,b.y,w*.22*(1-p),'#f1d3a8aa')
  g.save();g.globalAlpha*=1-p
  for(let row=0;row<4;row++)for(let col=0;col<7;col++){
   const width=w*.031+3,n=row*7+col
   const slide=(col-3)*fall*12+dir*fall*(5+rng45(n,6)*8)
   const x=b.x+(col-3)*width+slide+row*5
   const y=ground-38-row*h*.055+fall*fall*(23+row*9)+Math.sin(p*4+n)*fall*6
   g.save();g.translate(x,y);g.rotate((rng45(n)-.5)*fall*2.8)
   g.fillStyle=['#c3ae86','#a69470','#c9b799','#907b64'][n%4];g.strokeStyle='#544746';g.lineWidth=1
   g.fillRect(-width/2,-6,width-1,10);g.strokeRect(-width/2,-6,width-1,10)
   lineM45(g,[[-width/2+1,-5],[width/2-2,-5]],'#f9e0aa9e',1);g.restore()
  }
  g.restore()
  dust47(c,b.x,ground,p,24,'#c9b99d66')
  for(const other of spread){
   flashGrad47(g,other.x,other.y,w*.11*(1-p),'#ddfabf8a')
   pop47(c,other.x,other.y,p,{n:27,palette:[mint,'#d6bc88','#ac9681'],radius:w*.15,vertical:.73,seed:other.x})
  }
  pop47(c,b.x,b.y,p,{n:78,palette:[mint,'#bb976e','#ead2a2','#7f7672'],radius:w*.29,vertical:.84,seed:21})
 }else{
  flashGrad47(g,b.x,b.y,w*.12,'#f1e4b277')
  pop47(c,b.x,b.y,p,{n:30,palette:[mint,'#f5d4a4','#e5ebdf'],radius:w*.19,seed:26})
 }
}
