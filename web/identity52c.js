// Staging for the final nine companions: silhouettes, physical props and timing authored per action.
const clampC52=x=>Math.max(0,Math.min(1,x))
const mixC52=(a,b,t)=>a+(b-a)*t
const easeC52=t=>t*t*(3-2*t)
const beamsC52=(g,x,y,r,n,c,p=0)=>{
 for(let j=0;j<n;j++){const a=j*2.39996+p,l=r*(.45+(j%7)*.077)
  lineM45(g,[[x+Math.cos(a)*l*.34,y+Math.sin(a)*l*.24],[x+Math.cos(a)*l,y+Math.sin(a)*l*.63]],j%3?c:'#fff1bf',j%5===0?2.1:.8)
 }
}
const shellC52=(g,q,x,y,color,fade)=>{
 g.save();g.globalAlpha*=fade;g.fillStyle=color+'26';g.strokeStyle=color
 g.lineWidth=1.5;g.beginPath();g.ellipse(q.x,q.foot,x,y,0,0,Math.PI*2);g.fill();g.stroke();g.restore()
}
const dustC52=(g,x,y,r,kind,color,t,n=20)=>{
 if(t>=1)return
 g.save();g.globalAlpha*=(1-t)**.8
 for(let j=0;j<n;j++){
  const a=j*2.399,d=r*(.22+rng45(j,8)*.78)*t
  materialParticle51(g,kind,x+Math.cos(a)*d,y+Math.sin(a)*d*.61-r*t*(1-t)*.42,Math.max(.55,(1.5+rng45(j,41)*3.2)*(1-t*.76)),a+t*5,color,t)
 }
 g.restore()
}
function pathC52(g,draw,fill,stroke,width=1){
 g.beginPath();draw(g)
 if(fill){g.fillStyle=fill;g.fill()}
 if(stroke){g.strokeStyle=stroke;g.lineWidth=width;g.stroke()}
}
function tableauC52(scene,ms,hit,end,draw){
 const {g,a,b,spread,team,w,h,awake}=scene
 const t=clampC52(ms/hit),p=clampC52((ms-hit)/(end-hit))
 const qs=[b,...spread],ts=team.length?team:[a,b],r=Math.max(13,Math.min(w*.11,h*.21,48))
 g.save();g.lineJoin='round';g.lineCap='round'
 draw({g,a,b,w,h,t,p,qs,ts,r,awake,impact:ms>=hit})
 g.restore()
}
function jarC52(g,x,y,s,t){
 g.save();g.translate(x,y);g.scale(s,s)
 if(t<.65)pathC52(g,c=>{c.moveTo(-8,-14);c.lineTo(8,-14);c.lineTo(7,-9);c.bezierCurveTo(25,6,15,21,0,21);c.bezierCurveTo(-15,21,-25,6,-7,-9);c.closePath()},'#995b42','#ffd799',2)
 else{
  pathC52(g,c=>{c.moveTo(-18,17);c.lineTo(19,17);c.lineTo(11,6);c.lineTo(1,11);c.lineTo(-4,4);c.lineTo(-15,10);c.closePath()},'#a86e58','#ffc589',1.5)
  pathC52(g,c=>{c.moveTo(-6,12);c.bezierCurveTo(-22,-4,-1,-10,-2,-34);c.bezierCurveTo(16,-22,12,-11,16,-15);c.bezierCurveTo(27,1,9,14,-6,12);c.closePath()},'#ff9b48','#fff0a5',2)
 }
 g.restore()
}
const jawC52=(g,x,y,r,ang)=>{
 g.save();g.translate(x,y);g.rotate(ang)
 pathC52(g,c=>{c.moveTo(-r*.8,r*.32);c.quadraticCurveTo(0,r*.3,r*.45,-r*.2);c.lineTo(r*.53,-r*.54);c.lineTo(r*.84,-r*.59);c.quadraticCurveTo(r*1.06,r*.1,r*.46,r*.45);c.quadraticCurveTo(-r*.37,r*.69,-r*.91,r*.46);c.closePath()},'#cfad7e','#ffedb9',2)
 for(let j=0;j<5;j++)pathC52(g,c=>{const u=-r*.53+j*r*.19,v=r*(.37-j*.079);c.moveTo(u,v);c.lineTo(u+r*.045,v-r*.16);c.lineTo(u+r*.13,v-r*.042);c.closePath()},'#f9e3ba','#735844',1)
 g.restore()
}
function fishC52(g,x,y,r,flip,angle,t){
 g.save();g.translate(x,y);g.scale(flip,1);g.rotate(angle)
 const g0=g.createLinearGradient(0,-r*.7,0,r*.52);g0.addColorStop(0,'#1a416a');g0.addColorStop(.52,'#377d98');g0.addColorStop(1,'#b9efea')
 const wig=Math.sin(t*13)*r*.16
 pathC52(g,c=>{
  c.moveTo(-r*.75,0);c.quadraticCurveTo(-r*1.14,-r*.04,-r*1.39,-r*.31+wig)
  c.quadraticCurveTo(-r*1.48,-r*.13,-r*1.22,r*.15+wig)
  c.quadraticCurveTo(-r*1.45,r*.34+wig,-r*1.42,r*.49+wig)
  c.quadraticCurveTo(-r*1.12,r*.47+wig,-r*.68,r*.22)
  c.bezierCurveTo(-r*.36,r*.50,r*.30,r*.69,r*.78,r*.36)
  c.bezierCurveTo(r*1.16,r*.16,r*1.04,-r*.27,r*.80,-r*.39)
  c.bezierCurveTo(r*.31,-r*.69,-r*.31,-r*.46,-r*.75,0);c.closePath()
 },g0,'#83d5e6',Math.max(1,r*.035))
 pathC52(g,c=>{c.moveTo(-r*.29,-r*.36);c.quadraticCurveTo(-r*.16,-r*.7,r*.09,-r*.73);c.quadraticCurveTo(-r*.01,-r*.53,r*.20,-r*.46);c.closePath()},'#214990','#6bbaca',r*.025)
 pathC52(g,c=>{c.moveTo(r*.34,r*.08);c.quadraticCurveTo(r*.33,r*.35,-r*.22,r*.56);c.quadraticCurveTo(r*.13,r*.64,r*.50,r*.38);c.lineTo(r*.59,r*.08);c.closePath()},'#367b92','#b0e7e5',r*.027)
 for(let j=0;j<4;j++)pathC52(g,c=>{c.moveTo(r*.52+j*r*.078,r*.20+j*r*.015);c.quadraticCurveTo(r*.71+j*r*.072,r*.23+j*r*.021,r*.99,r*.055+j*r*.044)},null,'#254f70',r*.014)
 ellipseM45(g,r*.66,-r*.13,r*.048,r*.055,'#071d33')
 ellipseM45(g,r*.674,-r*.15,r*.014,r*.014,'#e7fcff')
 g.restore()
}
function surfC52({g,x,y,r,color,p,awake=false}){
 g.save();g.globalAlpha*=Math.max(0,1-p)
 const w=r*(.72+p*1.3),h=r*(1-.71*p)
 for(const side of [-1,1])
  pathC52(g,c=>{c.moveTo(x,y);c.bezierCurveTo(x+side*w*.25,y-h*.05,x+side*w*.55,y-h,x+side*w*.88,y-h*.75);c.quadraticCurveTo(x+side*w*.44,y-h*.36,x+side*w,y+2);c.quadraticCurveTo(x+side*w*.55,y+h*.22,x,y);c.closePath()},color+'70',p<.22?'#e1fbff':color,awake?2.6:1.5)
 g.restore()
}
function fishShowC52({g,a,b,w,h,t,p,qs,r,impact,awake}){
 const dir=b.x>=a.x?1:-1,low=Math.min(h-18,Math.max(...qs.map(q=>q.foot))+4)
 const lo=Math.min(...qs.map(q=>q.x)),hi=Math.max(...qs.map(q=>q.x)),middle=(lo+hi)/2
 const x0=mixC52(a.x,middle,.28),x1=clampC52((middle+dir*r*.8)/w)*w
 const flight=impact?.82+p*.27:easeC52(clampC52((t-.21)/.79))*.82
 const far=Math.min(r*2.2,w*.19)*(awake?1.12:1)
 const depth=Math.sin(Math.PI*Math.min(1,flight))*Math.min(h*.54,far*1.42)
 const x=mixC52(x0,x1,flight),y=low+far*.45-depth
 const swell=clampC52(t*2)
 g.save();g.globalAlpha*=impact?Math.max(0,1-p*1.67):swell
 const trench=g.createLinearGradient(0,low-far*.48,0,low+20);trench.addColorStop(0,'#3f94c400');trench.addColorStop(.65,'#367fac90');trench.addColorStop(1,'#132e5960')
 g.fillStyle=trench;g.fillRect(0,low-far*.48,w,far*.48+20);g.restore()
 if(flight>.09&&flight<1.02){
  for(let j=0;j<4;j++){const u=j/4
   surfC52({g,x:x-dir*(.36+u)*far,y:low+u*4,r:far*.61,color:'#5ccee0',p:u*.42+(impact?p*.45:0),awake})
  }
  g.save();g.globalAlpha*=impact?clampC52(1-p*2.8):clampC52(flight*5)
  fishC52(g,x,y,far,dir,(flight-.48)*.9,flight)
  dustC52(g,x-dir*far*.73,y+far*.26,far, 'water','#a4ecfa',.31+flight*.4,16)
  g.restore()
 }
 if(impact){
  for(const [j,q] of qs.entries()){
   const kick=clampC52(p*1.45-j*.035)
   surfC52({g,x:q.x,y:q.foot,r:r*1.22,color:'#79ddf4',p:kick,awake})
   dustC52(g,q.x,q.y,r*1.7,'water','#b5f8fc',kick,awake?26:20)
   shellC52(g,q,r*(.38+kick),r*(.11+kick*.17),'#76d5ec',(1-kick)*.84)
  }
 }
}
const cuesC52=[
 // Gideon: pottery, surprise illumination; then dew collected into a bowl.
 ({g,t,p,qs,r,impact,awake})=>{
  for(const [j,q] of qs.entries()){
   const w=easeC52(clampC52(t*1.2-j*.08)),x=q.x+Math.cos(j*2.8)*r*.37,y=q.foot-r*(.32+1.18*w)
   g.save();g.globalAlpha*=impact?Math.max(0,1-p*1.5):Math.min(1,w*2)
   jarC52(g,x,y,r/27,impact?1:t*.62)
   if(impact){beamsC52(g,x,y,r*(.75+p),awake?28:18,'#ffd485',p);dustC52(g,x,y,r*1.41,'stone','#ffc09a',p,12);dustC52(g,x,y,r,'fire','#ffaa46',p,20)}
   g.restore()
  }
 },
 ({g,a,t,p,r,ts,impact})=>{
  const y=a.y-r*.26,r1=r*.64
  g.save();g.translate(a.x,y);g.globalAlpha*=1-p
  pathC52(g,c=>{c.ellipse(0,r*.48,r*.66,r*.22,0,0,7)},'#23485e','#a0e5e8',1.8)
  for(let j=0;j<8;j++){
   const ang=j*2.399,x=Math.cos(ang)*r1*.65,Y=Math.sin(ang)*r1*.37
   ellipseM45(g,x,Y,r1*.33,r1*.25,'#e9e6d8')
   if(t>.21)materialParticle51(g,'water',x,Y+r*clampC52((t-.5)*2),r*.079,.7,'#74d0e6',p)
  }
  g.restore()
  if(impact)ts.forEach(q=>{shellC52(g,q,r*(.4+p*.5),r*.16,'#baf4f4',1-p);dustC52(g,q.x,q.foot,r*.91,'water','#a1eef2',p,14)})
 },
 // Jonah: faint silhouette encircles the kneeling prophet, then a breach for the enemy-facing action.
 ({g,a,t,p,r,ts,impact})=>{
  const x=a.x+r*.16,y=a.y+r*.39
  g.save();g.globalAlpha*=Math.min(.80,t*2)*(1-p)
  fishC52(g,x,y,r*1.2,-1,-.19,t+p)
  pathC52(g,c=>{c.ellipse(x-r*.2,y-r*.28,r*.57,r*.62,0,0,7)},'#102342dd','#71bbda',1.5)
  for(let j=0;j<13;j++){const v=(j*.163+t*.61+p*.34)%1;ellipseM45(g,x+Math.cos(j*2)*r*.45,y-r*1.1*v,r*(.03+.025*v),r*(.04+.017*v),'#91d8f5')}
  g.restore()
  if(impact)ts.forEach(q=>surfC52({g,x:q.x,y:q.foot,r:r*.55,p,color:'#8adbea'}))
 },
 fishShowC52,
 // Hannah: private prayer at the doorway; a confident sung response in raised waves.
 ({g,a,t,p,r,ts,impact})=>{
  const h=r*(.93+Math.sin(t*Math.PI/2)*.97)
  g.save();g.globalAlpha*=Math.min(1,t*2)*(1-p)*.85
  pathC52(g,c=>{c.moveTo(a.x-r*.66,a.foot);c.lineTo(a.x-r*.66,a.foot-h*.8);c.quadraticCurveTo(a.x,a.foot-h*1.22,a.x+r*.66,a.foot-h*.8);c.lineTo(a.x+r*.66,a.foot)},'#f8c6e823','#e6bae4',r*.052)
  for(let j=0;j<7;j++){const z=(t+j/7+p*.95)%1;ellipseM45(g,a.x+Math.sin(j*3+z)*r*.49,a.foot-h*z,1.4+z,1.8+z,'#ffe2e7')}
  g.restore()
  if(impact)ts.forEach(q=>{shellC52(g,q,r*(.19+p*.58),r*.15,'#eebadf',1-p);dustC52(g,q.x,q.foot,r*.8,'light','#ffe6db',p,12)})
 },
 ({g,a,t,p,r,ts,impact})=>{
  const sweep=easeC52(t),x=a.x,y=a.y-r*.57
  g.save();g.globalAlpha*=Math.min(1,t*3)*(1-p)
  for(let j=0;j<6;j++){
   const u=r*(j*.11+.16+sweep*.69+p*.81)
   pathC52(g,c=>{c.moveTo(x-u,y+j*4);c.quadraticCurveTo(x,y-r*.82-u*.42,x+u,y+j*4)},null,j%2?'#e9a97f':'#ffe6a0',Math.max(.8,2.8-j*.3))
  }
  g.restore()
  if(impact)ts.forEach((q,j)=>{const u=clampC52(p*1.32-j*.072);for(let k=0;k<4;k++)ellipseM45(g,q.x+(k-1.5)*r*.14,q.y-r*(u+k*.15),r*.047,r*.041,'#ffe7a2');dustC52(g,q.x,q.y,r*.72,'sound','#eebb7b',u,12)})
 },
 // Samson: rotating jaw bone, then an entire gate dragged up and dropped.
 ({g,a,b,t,p,r,qs,impact})=>{
  if(!impact){const z=easeC52(t),x=mixC52(a.x,b.x,z),y=mixC52(a.y,b.y,z)-Math.sin(Math.PI*z)*r*.42
   for(let j=5;j>=0;j--){const u=Math.max(0,z-j*.064);g.save();g.globalAlpha*=j?.12:.98;jawC52(g,mixC52(a.x,x,u/(z||1)),y,r*(.76+j*.03),(b.x>=a.x?1:-1)*(z*5.4-j*.21));g.restore()}
  } else qs.forEach((q,j)=>{
    const k=clampC52(p*1.6-j*.05)
    g.save();g.globalAlpha*=1-k
    pathC52(g,c=>{c.moveTo(q.x-r,q.y+r*.39);c.quadraticCurveTo(q.x+r*.88,q.y+r*.57,q.x+r*.72,q.y-r*.76)},null,'#ffe0a6',3.5)
    g.restore();dustC52(g,q.x,q.y,r*1.21,'stone','#eab180',k,22)
  })
 },
 ({g,a,b,t,p,r,impact})=>{
  const j=easeC52(t),x=mixC52(a.x,b.x,j),y=mixC52(a.foot,b.foot,j)-Math.sin(j*Math.PI*.94)*r*.96
  g.save();g.translate(x,y+(impact?r*p*.11:0));g.rotate((-1+t)*.31+(impact?p*.17:0));g.globalAlpha*=1-p
  const R=r*(impact?1:.86+Math.sin(j*2)*.21)
  pathC52(g,c=>{c.moveTo(-R*.74,0);c.lineTo(-R*.74,-R*1.62);c.lineTo(R*.74,-R*1.62);c.lineTo(R*.74,0);c.closePath()},'#6e4438','#b99268',r*.085)
  for(let i=0;i<7;i++)lineM45(g,[[-R*.6+i*R*.2,0],[-R*.6+i*R*.2,-R*1.57]],i%2?'#c89860':'#87523b',r*.048)
  for(const z of [-.34,-1.28]){lineM45(g,[[-R*.75,R*z],[R*.77,R*z]],'#c4ab81',r*.12);for(let i=0;i<4;i++)ellipseM45(g,(-.54+i*.36)*R,R*z,r*.037,r*.037,'#ffe4a9')}
  g.restore();if(impact){dustC52(g,x,y,r*2.1,'stone','#dcbd8c',p,32);dustC52(g,x,y,r*1.5,'cloth','#b37d58',p,12)}
 },
 // Miriam: tambourine strikes lead a dance; a curtained camp waits outside.
 ({g,a,t,p,r,ts,impact})=>{
  const dx=r*.34*Math.sin(t*Math.PI*3),x=a.x+dx,y=a.y-r*.6,rad=r*.66
  g.save();g.translate(x,y);g.rotate(.45*Math.sin(t*Math.PI*3));g.globalAlpha*=1-p
  pathC52(g,c=>{c.ellipse(0,0,rad,rad*.70,0,0,7)},'#e3ce8e60','#e9bd71',r*.075)
  for(let j=0;j<9;j++){const u=j*2*Math.PI/9,x=Math.cos(u)*rad,y=Math.sin(u)*rad*.7;ellipseM45(g,x,y,r*.071,r*.05,'#ffe3a0')}
  g.restore()
  if(impact)ts.forEach((q,j)=>{const z=clampC52(p*1.4-j*.09);shellC52(g,q,r*(.4+z*.67),r*(.15+z*.05),'#7debd4',1-z);dustC52(g,q.x,q.y,r,'sound','#91e5d3',z,14)})
 },
 ({g,t,p,r,ts,impact})=>{
  for(const [j,q] of ts.entries()){
   const a=t*r*(.94+Math.sin(j)*.2)
   g.save();g.globalAlpha*=t*(1-p)*.88
   pathC52(g,c=>{c.moveTo(q.x-a,q.foot);c.lineTo(q.x-r*.21,q.foot-r*1.49*t);c.lineTo(q.x+r*.40,q.foot-r*1.49*t);c.lineTo(q.x+a,q.foot);c.closePath()},'#b6c2ee30','#b6c2ee',1.3)
   pathC52(g,c=>{c.moveTo(q.x-r*.13,q.foot);c.lineTo(q.x+r*.05,q.foot-r*t*1.39);c.lineTo(q.x+r*.32,q.foot);c.closePath()},'#11172aad','#e0ddf2',1.1)
   for(let k=0;k<7;k++)ellipseM45(g,q.x+(k-3)*r*.15,q.foot+r*.15,1.35+1.2*t,1.2,k<=Math.floor(t*7)?'#eef5ff':'#7181ab')
   g.restore()
   if(impact)dustC52(g,q.x,q.foot,r*.72,'cloth','#a9bce5',p,12)
  }
 },
 // Aaron: twin arms bear a falling staff; a living branch grows from the ground and blooms.
 ({g,a,t,p,r,ts,impact})=>{
  const v=easeC52(t),y=a.y-r*v
  for(const d of [-1,1])pathC52(g,c=>{c.moveTo(a.x+d*r*1.18,a.foot);c.lineTo(a.x+d*r*.56,a.foot-r*.52*v);c.lineTo(a.x+d*r*.26,y);c.lineTo(a.x+d*r*.37,y-r*.18);c.lineTo(a.x+d*r*.72,a.foot-r*.68*v);c.lineTo(a.x+d*r*1.29,a.foot-r*.17);c.closePath()},'#b87855','#ffc897',1.5)
  lineM45(g,[[a.x-r*.92,y],[a.x+r*.9,y-r*.15]],'#efd09b',r*.115)
  if(impact)ts.forEach(q=>{shellC52(g,q,r*(.46+p*.75),r*(.15+p*.15),'#efc18a',1-p);dustC52(g,q.x,q.foot,r,'stone','#b99b77',p,10)})
 },
 ({g,a,t,p,r,ts,impact})=>{
  const len=r*2.25*easeC52(t),y=a.foot
  g.save();g.globalAlpha*=1-p
  pathC52(g,c=>{c.moveTo(a.x,y);c.quadraticCurveTo(a.x-r*.31,y-len*.42,a.x+r*.13,y-len)},null,'#c69970',r*.11)
  for(let j=0;j<8;j++){
   const d=j%2?1:-1,Y=y-len*((j+2)/11),l=r*clampC52((t-j*.06)*.8),X=a.x+d*l
   lineM45(g,[[a.x,Y],[a.x+d*l*.65,Y-l*.33],[X,Y-l*.68]],'#a5c797',r*.044)
   if(t>.42+j*.044)for(let n=0;n<5;n++){const ang=n*1.2566;ellipseM45(g,X+Math.cos(ang)*r*.091,Y-l*.68+Math.sin(ang)*r*.091,r*.061,r*.051,n%2?'#f8cfa5':'#f3ded0')}
  }
  g.restore()
  if(impact)ts.forEach(q=>dustC52(g,q.x,q.foot-r*.21,r*1.15,'green','#b9ec86',p,18))
 },
 // Jonathan: three staggered warning shots; two ascending silhouettes flank the outpost.
 ({g,a,b,t,p,r,qs,impact})=>{
  for(let j=0;j<3;j++){
   const q=qs[j%qs.length],z=clampC52((t-j*.15)/(.66+j*.075)),dir=b.x>a.x?1:-1
   if(z<=0)continue
   const x=mixC52(a.x,q.x,z),y=mixC52(a.y,q.y+j*r*.16,z)-Math.sin(z*Math.PI)*r*(.78+j*.21)
   g.save();g.globalAlpha*=t<1?1:1-p
   lineM45(g,[[x-dir*r*.6,y+r*.14],[x,y]],j===1?'#b8d4ff':'#ffe6b0',r*.054)
   rasterShape51(g,[[x,y],[x-dir*r*.22,y-r*.055],[x-dir*r*.19,y+r*.16]],'#d8e9ef')
   g.restore()
   if(impact){shellC52(g,q,r*(.35+p),r*.16,'#9aceed',(1-p)*.9);dustC52(g,x,y,r*.94,'stone','#ddc59f',p,14)}
  }
 },
 ({g,a,b,t,p,r,impact})=>{
  const y=b.foot-r*.78
  g.save();g.globalAlpha*=(1-p)*Math.min(1,3*t)
  pathC52(g,c=>{c.moveTo(b.x-r*1.3,b.foot);c.lineTo(b.x-r*.59,y);c.lineTo(b.x-r*.08,y-r*.5);c.lineTo(b.x+r*.44,y-r*.54);c.lineTo(b.x+r*.68,b.foot);c.closePath()},'#27273ba0','#9f9bb9',1.7)
  for(let j=0;j<2;j++){
   const v=easeC52(clampC52(t*1.19-j*.19)),px=mixC52(a.x,b.x,v)-j*r*.2,py=mixC52(a.y,y-r*.42,v)+j*r*.4
   ellipseM45(g,px,py-r*.19,r*.12,r*.12,j?'#9caadc':'#e6dbbc')
   lineM45(g,[[px,py],[px-r*.15,py+r*.24],[px-r*.41,py+r*.31]],'#d7cbbb',r*.095)
   lineM45(g,[[px,py+r*.02],[px+r*.19,py-r*.07],[px+r*.31,py-r*.37]],'#f2e2ac',r*.055)
  }
  g.restore()
  if(impact)dustC52(g,b.x,b.y,r*1.44,'stone','#b7bded',p,29)
 },
 // John: temple gate and a ground-level hand that lifts; paired lit palms for Samaria.
 ({g,a,b,t,p,r,impact,ts})=>{
  const q=ts.find(x=>x!==a)||b,X=q.x,Y=q.foot+1,R=r*(.8+t*.29)
  g.save();g.globalAlpha*=Math.min(1,t*2)*(1-p)
  pathC52(g,c=>{c.moveTo(X-R,Y);c.lineTo(X-R,Y-R*1.52);c.lineTo(X-R*.67,Y-R*1.52);c.quadraticCurveTo(X,Y-R*2.18,X+R*.67,Y-R*1.52);c.lineTo(X+R,Y-R*1.52);c.lineTo(X+R,Y);c.closePath()},'#dfd2a128','#eed7a3',2)
  const v=easeC52(t),x=mixC52(a.x,X,v),y=mixC52(a.foot-r*.32,Y-r*.62,v)
  lineM45(g,[[x-r*.27,y+r*.2],[x,y],[x+r*.32,y-r*.16]],'#f6e5bb',r*.12)
  lineM45(g,[[x+r*.08,y-r*.03],[x+r*.01,y-r*.17],[x+r*.23,y-r*.32]],'#fcdfb5',r*.061)
  g.restore()
  if(impact){beamsC52(g,q.x,q.y,r*(.4+p*.5),15,'#d0f6d4',p);dustC52(g,q.x,q.y,r*1.12,'light','#cdeec1',p,18)}
 },
 ({g,t,p,r,ts,impact})=>{
  for(const [j,q] of ts.entries()){
   const u=clampC52(t*1.25-j*.07),y=q.head-r*(1.08-.76*u)
   g.save();g.globalAlpha*=u*(1-p)
   for(const d of [-1,1]){
    const x=q.x+d*r*(.38-.14*u)
    pathC52(g,c=>{c.moveTo(x+d*r*.2,y-r*.32);c.lineTo(x+d*r*.34,y-r*.06);c.lineTo(x+d*r*.18,y+r*.05);c.lineTo(x,y+r*.29);c.lineTo(x-d*r*.17,y+r*.25);c.lineTo(x-d*r*.24,y+r*.14);c.lineTo(x-d*r*.1,y-r*.02);c.lineTo(x+d*r*.01,y-r*.29);c.closePath()},'#b8dbfb40','#d7f1ff',r*.038)
   }
   g.restore()
   if(impact){shellC52(g,q,r*(.25+p*.54),r*.12,'#b8dbfb',1-p);dustC52(g,q.x,q.head,r*.8,'light','#bfe1ff',p,14)}
  }
 },
 // Silas: paired melody in the cell; separate doors fall open with the earthquake.
 ({g,a,t,p,r,ts,impact})=>{
  const x=a.x,y=a.foot,r0=r*(.7+.2*t)
  g.save();g.globalAlpha*=(1-p)*Math.min(1,t*2)
  for(let j=0;j<6;j++)lineM45(g,[[x+(j-2.5)*r0*.29,y],[x+(j-2.5)*r0*.29,y-r0*2.12]],'#9c95c7',r0*.039)
  for(let j=0;j<12;j++){const v=(j*.2+t+p)%1,d=j%2===0?-1:1;materialParticle51(g,'sound',x+d*(.37+v*.43)*r0,y-r0*(.58+v*1.67),2.2+3*v,d*v*2,j%2?'#cab4ff':'#ffd896',p)}
  g.restore()
  if(impact)ts.forEach(q=>dustC52(g,q.x,q.y,r*1.06,'sound','#dccaee',p,15))
 },
 ({g,t,p,r,qs,impact})=>{
  for(const [j,q] of qs.entries()){
   const y=q.foot,x=q.x+Math.sin(t*48+j)*r*.065*p
   const open=impact?easeC52(Math.min(1,p*3)):0
   g.save();g.globalAlpha*=t*(1-p)
   for(const d of [-1,1]){
    g.save();g.translate(x+d*r*.13,y)
    g.rotate(d*open*.77)
    for(let k=0;k<4;k++)lineM45(g,[[d*(.08+k*.15)*r,0],[d*(.08+k*.15)*r,-r*1.53]],'#c4c9e4',r*.057)
    for(const h of [-.3,-1.17])lineM45(g,[[d*r*.05,h*r],[d*r*.60,h*r]],'#7682ad',r*.071)
    g.restore()
   }
   g.restore()
   if(impact){dustC52(g,x,y,r*1.54,'chain','#b5c6f3',p,22);dustC52(g,x,y,r*1.67,'stone','#a59dbb',p,14)}
  }
 }
]
const aliveC52=()=>journey().party.filter(standing)
const lifeC52=(f,n)=>n==null?1:(f.field.hp[n]??0)/Math.max(1,unitMax(n))
const hurtC52=(f,ratio)=>aliveC52().filter(n=>lifeC52(f,n)<ratio)
function rosterGuardC52(tags,tag,n){tags.push(tag+' · 방어 +'+n);return {b:n}}
function rosterHealC52(tags,tag,n){tags.push(tag+' · 회복력 +'+n);return {h:n}}
const stageC52=[
 [820,1890,'횃불에 2명 이상 맞으면 다음 반격 피해 20% 감소. 전용기가 예고되면 병사의 갑옷 40% 관통.',{
  armor:({planned,f,k})=>k&&planned?.special?Math.ceil(hitArmor35(f,k)*.4):0,
  after:({strikes,tags})=>{if(strikes.filter(v=>v.damage).length>=2){tags.push('횃불 매복 · 반격 피해 −20%');return {reply:.80}}}
 },[[-9,4,-17],[13,-2,22],-82]],
 [935,1880,'반격 공격력이 12 이상이면 이슬을 더 모아 이번 반격 방어 +5.',{
  after:({tags,attack})=>{if(attack>=12)return rosterGuardC52(tags,'이슬 응축',5)}
 },[[3,10,7],[5,-2,-17],-34]],
 [1180,2150,'요나 자신이 체력 40% 이하일 때 기도가 깊어져 아군 회복력 +6.',{
  after:({f,i,tags})=>{if(lifeC52(f,i)<=.40)return rosterHealC52(tags,'깊은 곳의 기도',6)}
 },[[0,11,13],[-2,2,-6],-14]],
 [1150,2290,'큰 물고기가 적진을 덮쳐 광역 피해. 주변 적 피해가 중심의 약 80%, 2명 이상 적중 시 이번 반격 피해 20% 감소.',{
  force:({force,k,primary})=>k===primary?force:Math.ceil(force*1.45),
  after:({strikes,tags})=>{if(strikes.filter(v=>v.damage).length>=2){tags.push('깊음의 물결 · 반격 피해 −20%');return {reply:.80}}}
 },[[-9,7,-14],[11,-6,12],-97]],
 [1030,2030,'가장 다친 동료가 체력 25% 이하일 때 집중 위로로 회복력 +7.',{
  after:({f,patient,tags})=>{if(lifeC52(f,patient)<=.25)return rosterHealC52(tags,'한나의 간구',7)}
 },[[2,10,11],[1,5,-4],-15]],
 [805,1840,'팀원이 둘 이상 체력 60% 미만이면 노래의 회복력 +4, 이번 반격 방어 +2.',{
  after:({f,tags})=>{if(hurtC52(f,.60).length>=2){tags.push('함께 일으키는 노래 · 회복력 +4 · 방어 +2');return {h:4,b:2}}}
 },[[-3,5,4],[3,-9,-12],-69]],
 [670,1640,'병사를 쓰러뜨리면 휘두르기를 끝까지 이어 방어 +5.',{
  after:({strikes,tags})=>{if(strikes.some(v=>v.k&&v.down))return rosterGuardC52(tags,'턱뼈의 쓸어내기',5)}
 },[[-9,-6,-23],[22,4,23],-111]],
 [960,2035,'병사에게 성문을 내리쳐 갑옷 65% 관통 및 피해 +12%.',{
  armor:({f,k})=>k?Math.ceil(hitArmor35(f,k)*.65):0,
  force:({force,k})=>k?Math.ceil(force*1.12):force
 },[[-11,10,-18],[21,-7,28],-79]],
 [740,1925,'여럿이 박자를 맞추면 생존 동료 3명부터 반격 방어 +3, 5명이면 +5.',{
  after:({tags})=>{const n=aliveC52().length;if(n>=3)return rosterGuardC52(tags,'함께 춤추는 행렬',n===5?5:3)}
 },[[-2,-5,-15],[9,-10,13],-105]],
 [1080,2080,'대장의 강한 기술이 예고되면 진영을 멈추고 이번 반격을 추가로 20% 줄여.',{
  after:({planned,tags})=>{if(planned?.special){tags.push('진영 대기 · 반격 추가 감소');return {reply:.80}}}
 },[[-4,5,-5],[0,2,4],32]],
 [920,1940,'공격을 받을 앞줄 동료의 체력이 45% 이하라면 두 사람이 받쳐 방어 +7.',{
  after:({f,tags})=>{if(lifeC52(f,frontTarget(f))<=.45)return rosterGuardC52(tags,'두 손으로 떠받침',7)}
 },[[-5,7,11],[4,-8,-9],-45]],
 [1060,2100,'지팡이가 활짝 피면 이번 반격의 공격력이 10 이하일 때 회복력 +5.',{
  after:({attack,tags})=>{if(attack<=10)return rosterHealC52(tags,'열매 맺은 지팡이',5)}
 },[[2,4,7],[7,-7,-9],-80]],
 [725,1660,'세 화살을 같은 곳에 모으면 닿는 적이 1명일 때 피해 +24%. 여럿이면 빗겨 맞은 병사의 갑옷 30% 관통.',{
  force:({f,k,force,mark})=>enemyTargets35(f,mark,'row').length===1?Math.ceil(force*1.24):force,
  armor:({f,k,primary})=>k&&k!==primary?Math.ceil(hitArmor35(f,k)*.30):0
 },[[-10,2,-18],[11,-7,15],-91]],
 [815,1810,'다른 생존 동료가 함께하면 협공 피해 +14%. 혼자 남았다면 대신 방어 +6.',{
  force:({force})=>aliveC52().length>=2?Math.ceil(force*1.14):force,
  after:({tags})=>{if(aliveC52().length===1)return rosterGuardC52(tags,'홀로 버티는 초소',6)}
 },[[-12,8,-12],[25,-11,-17],-73]],
 [1120,2030,'체력 절반 미만인 아군이 3명 이상이면 성전 문 앞에서 함께 일어서며 회복력 +6.',{
  after:({f,tags})=>{if(hurtC52(f,.50).length>=3)return rosterHealC52(tags,'함께 일어서다',6)}
 },[[5,10,17],[7,-5,-12],-42]],
 [780,1700,'동료 셋 이상이 살아 있고 모두 체력 75% 이상이면, 기도와 함께 방어 +5.',{
  after:({f,tags})=>{const team=aliveC52();if(team.length>=3&&team.every(n=>lifeC52(f,n)>=.75))return rosterGuardC52(tags,'안수의 은혜',5)}
 },[[-3,3,-11],[3,-4,4],-61]],
 [990,1990,'바울과 실라처럼 자신을 포함해 동료가 둘만 남으면 희망을 모아 회복력 +5.',{
  after:({tags})=>{if(aliveC52().length===2)return rosterHealC52(tags,'둘이 드리는 찬송',5)}
 },[[1,7,11],[1,3,-8],-24]],
 [870,1830,'옥문 지진은 병사의 갑옷을 35% 관통. 병사를 쓰러뜨리면 반격 피해 추가 15% 감소.',{
  armor:({f,k})=>k?Math.ceil(hitArmor35(f,k)*.35):0,
  after:({strikes,tags})=>{if(strikes.some(v=>v.k&&v.down)){tags.push('옥문 개방 · 반격 피해 −15%');return {reply:.85}}}
 },[[-8,5,9],[5,6,-12],12]]
]
for(let j=0;j<stageC52.length;j++){
 const [hit,end,note,hooks,pose]=stageC52[j],i=23+Math.floor(j/2),k=j%2
 ident52('r'+i+'-'+k,{...hooks,hit,end,note,pose,frame:(scene,ms,h,e)=>tableauC52(scene,ms,h,e,cuesC52[j])})
}
