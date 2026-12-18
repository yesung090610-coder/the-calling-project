// Limestone, patinated copper and reed cloth mark Joshua apart from the trio.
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
