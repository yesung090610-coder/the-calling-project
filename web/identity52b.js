// Narrative boards: each entry owns its silhouette, path, beats and combat payoff.
const B52gold='#fff0c0'
const B52clip=x=>Math.max(0,Math.min(1,x))
const B52lerp=(a,b,p)=>a+(b-a)*p
const B52poly=(g,pts,c,s=B52gold,v=1)=>rasterShape51(g,pts,c,s,v)
const B52line=(g,pts,c=B52gold,v=1)=>lineM45(g,pts,c,v)
function B52stroke(g,c,width,fn){
 g.beginPath();fn(g);g.strokeStyle=c;g.lineWidth=width;g.stroke()
}
function B52props(sc,x,y,sx,sy,alpha,fn){
 const {g}=sc
 g.save();g.globalAlpha*=B52clip(alpha);g.translate(x,y);g.scale(sx,sy);fn(g);g.restore()
}
function B52star(g,x,y,r,col){
 B52poly(g,Array.from({length:8},(_,j)=>{const t=j*Math.PI/4,R=j%2?r*.24:r;return [x+Math.cos(t)*R,y+Math.sin(t)*R]}),col,null)
}
function B52burst(sc,x,y,p,tone,seed,vertical=.75,n=33){
 pop47(sc,x,y,p,{n,palette:[B52gold,tone,'#e6b48c','#7c506b'],radius:Math.min(sc.w*.20,83),seed,vertical})
}
const B52center=sc=>([sc.a,...sc.team].reduce((s,q)=>s+q.x,0)/(sc.team.length+1))
const B52front=sc=>[sc.b,...sc.spread]
const B52clock=(ms,hit,end)=>[B52clip(ms/hit),B52clip((ms-hit)/(end-hit)),ms<hit]
const B52scale=sc=>Math.min(1.15,Math.max(.58,sc.w/470))
const B52living=()=>journey().party.filter(standing)
const B52hurt=(f,n)=>1-(f.field.hp[n]||0)/unitMax(n)
function B52charge(f,id,k,tags){
 if(id==null||full25(f,id))return
 f.meters[id]=Math.min(2,meter25(f,id)+k)
 tags.push(allies[id][0]+' 게이지 +'+k)
}
const B52injured=(f,minimum)=>B52living().filter(id=>B52hurt(f,id)>=minimum)
function B52wave(g,x,y,r,color,p,width=2){
 B52stroke(g,color,width,g=>{g.moveTo(x-r,y);for(let j=1;j<=24;j++)g.lineTo(x-r+2*r*j/24,y+Math.sin(j/24*14+p*10)*5+Math.sin(j*.85)*1.5)})
}
// Abraham: a horizon resolves into separate marks, versus the shelter of an appeal.
ident52('r12-0',{note:'별자리가 주 대상 외의 적을 더 강하게 타격',hit:850,end:1760,
 pose:[[-3,3,-4],[4,-10,-10],-78],
 force:({force,k,primary,isPrimary,mark})=>(isPrimary||primary===true||k===(typeof primary==='number'?primary:mark))?force:Math.ceil(force*1.38),
 frame(sc,ms,hit,end){
  const {g,w,h,b,awake}=sc,t='#d4bcff',[u,p,pre]=B52clock(ms,hit,end),stars=[[.14,.22],[.23,.32],[.35,.23],[.45,.35],[.56,.20],[.69,.25],[.82,.17],[.90,.30]]
  g.save();g.globalAlpha*=pre?u*.58:(1-p)*.58
  const sky=g.createLinearGradient(0,0,0,h*.75);sky.addColorStop(0,'#19173c');sky.addColorStop(1,'#19173c00');g.fillStyle=sky;g.fillRect(0,0,w,h*.76);g.restore()
  stars.forEach(([a,y],j)=>{
   const rise=B52clip(u*2-j*.115),q=B52front(sc)[j%B52front(sc).length],v=pre?0:B52clip(p*3.1-j*.08),x=B52lerp(w*a,q.x,v),Y=B52lerp(h*y,q.y,v*v)
   if(rise<=0)return
   B52props(sc,x,Y,1,1,rise*(pre?1:(1-v)*.65),ctx=>B52star(ctx,0,0,(awake?11:8)*(j%3?.58:1),j%2?t:B52gold))
   if(j&&pre)B52line(g,[[w*stars[j-1][0],h*stars[j-1][1]],[x,Y]],'#b9a8fe65',rise*1.1)
  })
  if(!pre) B52front(sc).forEach((q,j)=>{flashGrad47(g,q.x,q.y,51,'#c4a3ff'+(p<.2?'81':'29'));B52burst(sc,q.x,q.y,B52clip(p-j*.036),t,120+j,1.15,27)})
 }})
ident52('r12-1',{note:'대장 전용기를 예고했으면 이번 반격 추가 감소',hit:810,end:1640,pose:[[-2,9,12],[2,4,3],-28],
 after:({planned,tags})=>{if(planned.special){tags.push('간구 · 전용기 피해 감소');return {reply:.82}}},
 frame(sc,ms,hit,end){
  const {g,a,b,w}=sc,[u,p,pre]=B52clock(ms,hit,end),s=B52scale(sc),x=B52center(sc),y=(a.foot+b.foot)*.5
  B52props(sc,x,y,s,s,pre?u:1-p,ctx=>{
   for(const [i,X] of [-51,-27,5,30,55].entries()){
    const h=20+(i*27)%34,top=-h*B52clip(u*2-i*.10)
    B52poly(ctx,[[X-9,0],[X-9,top+4],[X-3,top+4],[X-3,top],[X+3,top],[X+3,top+4],[X+9,top+4],[X+9,0]],'#30233f','#af8a80',1.2)
    for(let j=0;j<3;j++)if(-9-j*9>top)ellipseM45(ctx,X+3,-9-j*9,1.6,2.4,i%2?'#ffe3a3':'#d2ab84')
   }
   B52stroke(ctx,'#ffd58dc7',2,ctx=>{ctx.moveTo(-67,7);ctx.quadraticCurveTo(-65,-86,0,-83);ctx.quadraticCurveTo(65,-86,67,7)})
   if(!pre)for(let j=0;j<14;j++){const t=j*.47;ellipseM45(ctx,Math.cos(t)*(45+33*p),-43+Math.sin(t)*(30+23*p),1.5*(1-p)+.3,1.1,B52gold)}
  })
  if(!pre)flashGrad47(g,x,y-25,Math.min(w*.24,105),'#ffb87249')
 }})
// Paul: ship bracing during a storm; wax seal opens and the two sides meet.
ident52('r15-0',{note:'대장 전용기를 예고했으면 폭풍을 버텨 이번 반격 −30%',hit:735,end:1730,
 pose:[[-12,5,-12],[8,7,13],21],after:({planned,tags})=>{if(planned.special){tags.push('풍랑 버티기');return {reply:.70}}},
 frame(sc,ms,hit,end){
  const {g,a,w,h}=sc,[u,p,pre]=B52clock(ms,hit,end),s=B52scale(sc),x=B52lerp(a.x,w*.50,Math.min(u,.87)),y=a.foot-12+Math.sin(u*Math.PI*3)*6
  B52props(sc,x,y,s,s,pre?u:1-p,ctx=>{
   ctx.rotate(Math.sin(u*Math.PI*3)*.15)
   B52poly(ctx,[[-57,-9],[56,-9],[44,10],[-39,14]],'#714b3c','#ecc79b',1.9)
   B52line(ctx,[[-43,1],[46,-1]],'#e8b978',1);B52line(ctx,[[0,-10],[0,-71]],'#d9b292',2.7)
   B52poly(ctx,[[3,-68],[42,-22],[5,-17]],'#b4cbe7','#f5f0d5',1.4)
   B52poly(ctx,[[-2,-63],[-35,-22],[-4,-20]],'#7691b8','#bce7fc',1.2)
  })
  g.save();g.globalAlpha*=pre?u*.78:1-p
  for(let i=0;i<3;i++)B52wave(g,w*.5,Math.min(h-7,a.foot+7+i*8),w*.49,i%2?'#a2e9fa':'#6da7de',u+p+i*.3,3-i*.5)
  for(let i=0;i<24;i++){const x=(rng45(i,32)*w+u*81)%w,y=(rng45(i,35)*h+u*55)%h;B52line(g,[[x+9,y-13],[x,y]],'#b5d8ff63',1.1)}
  g.restore()
  if(!pre)B52front(sc).forEach((q,i)=>B52burst(sc,q.x,q.foot,p,'#8ed7f7',330+i,.55,30))
 }})
ident52('r15-1',{note:'아군이 둘 이상 부상 중이면 편지 회복량 +5',hit:680,end:1550,pose:[[-4,2,-4],[5,-3,5],-24],
 after:({f,tags})=>{if(B52injured(f,.18).length>=2){tags.push('형제의 손길 · 회복 +5');return {h:5}}},
 frame(sc,ms,hit,end){
  const {g,a,b}=sc,[u,p,pre]=B52clock(ms,hit,end),s=B52scale(sc),x=B52lerp(a.x,B52center(sc),u),y=B52lerp(a.y-10,b.y-12,u)-Math.sin(u*Math.PI)*30
  B52props(sc,x,y,s,s,pre?u:1-p,ctx=>{
   ctx.rotate((1-u)*-.49)
   const unfold=pre?B52clip((u-.47)*2):1,W=23+22*unfold,H=14+12*unfold
   const corners=[[-W,-H],[-W*.73,-H+4],[W*.73,-H+4],[W,-H],[W*.86,H],[-W*.86,H]]
   B52poly(ctx,corners,'#ecd4a5','#fff2c9',1.6);B52line(ctx,[[-W*.70,-H*.77],[-W*.64,H*.5]],'#ae8068',1.1)
   for(let j=0;j<4;j++)B52line(ctx,[[-W*.54,-H*.44+j*H*.31],[0,-H*.44+j*H*.31],[W*(.57-.16*(j%2)),-H*.44+j*H*.31]],'#976f64',1)
   ellipseM45(ctx,W*.72,H*.32,7.3,7.3,'#9d4657');ellipseM45(ctx,W*.71,H*.29,4.5,4.5,'#c76d72')
  })
  if(!pre)for(const q of sc.team.length?sc.team:[a,b]){
   g.save();g.globalAlpha*=1-p
   B52stroke(g,'#e9c097',1.7,ctx=>{ctx.moveTo(x,y+10);ctx.quadraticCurveTo(q.x,y-34,q.x,q.foot-8)})
   flashGrad47(g,q.x,q.foot-14,39,'#d48b5336')
   g.restore()
  }
 }})
// Esther: a personal risk rewarded by hospitality and a deliberate accusation.
ident52('r16-0',{note:'체력 35% 이하 아군이 있으면 이번 방어 +6',hit:795,end:1690,pose:[[-3,10,7],[6,2,-4],-39],
 after:({f,tags})=>{if(B52injured(f,.65).length){tags.push('왕의 허락 · 방어 +6');return {b:6}}},
 frame(sc,ms,hit,end){
  const {g,a,b,w,h}=sc,[u,p,pre]=B52clock(ms,hit,end),s=B52scale(sc),x=B52lerp(w*.68,a.x+13,u),y=B52lerp(h*.33,a.y-2,u)
  B52props(sc,w*.49,h*.7,s,s,pre?u*.86:1-p,ctx=>{
   for(const j of [-1,1]){const X=j*88;B52poly(ctx,[[X-8,5],[X-11,-84],[X-5,-88],[X+5,-88],[X+11,-84],[X+8,5]],'#704050','#d4a480',1.35);B52line(ctx,[[X-5,-82],[X-4,3]],'#e2b189',1)}
  })
  B52props(sc,x,y,s,s,pre?u:1-p,ctx=>{
   ctx.rotate(-.34+u*.73)
   B52line(ctx,[[-60,0],[24,0]],'#714735',6);B52line(ctx,[[-60,-1],[24,-1]],'#ffcc70',2.8)
   B52poly(ctx,[[22,0],[29,-10],[40,0],[29,10]],'#ffd087','#fff3c4',2);ellipseM45(ctx,29,0,3.9,3.9,'#ac526b')
  })
  if(!pre){flashGrad47(g,x+28*s,y,61,'#ffdb9477');B52burst(sc,x+28*s,y,p,'#ffd58c',160,.65,37)}
  if(!pre)for(const q of sc.team.length?sc.team:[a,b])B52props(sc,q.x,q.foot,s,s,1-p,ctx=>B52stroke(ctx,'#ffca77',2,ctx=>{ctx.moveTo(-21,-2);ctx.quadraticCurveTo(-16,-41,0,-46);ctx.quadraticCurveTo(16,-41,21,-2)}))
 }})
ident52('r16-1',{note:'지목한 적 한 명에 피해 +25% (나머지는 보통 피해)',hit:930,end:1770,pose:[[-4,1,-5],[10,-6,11],-52],
 force:({force,k,mark})=>k===mark?Math.ceil(force*1.25):force,
 frame(sc,ms,hit,end){
  const {g,a,b,w}=sc,[u,p,pre]=B52clock(ms,hit,end),s=B52scale(sc),x=(a.x+b.x)*.5,y=(a.foot+b.foot)*.5-13
  B52props(sc,x,y,s,s,pre?u:1-p,ctx=>{
   ellipseM45(ctx,0,8,69,15,'#371e3a');ellipseM45(ctx,0,4,66,12,'#aa6377')
   B52poly(ctx,[[-66,4],[66,4],[59,25],[-59,25]],'#7a304e','#eaa5b1')
   for(const k of [-1,1]){
    const X=38*k
    B52poly(ctx,[[X-7,-22],[X+7,-22],[X+4,-11],[X+1,-10],[X+1,-1],[X+5,0],[X-5,0],[X-1,-1],[X-1,-10],[X-4,-11]],'#d99b68','#f7d7a0')
   }
   ellipseM45(ctx,0,1,13,4,'#ffdec5');ellipseM45(ctx,0,0,10,2.5,'#9f684a')
  })
  const sweep=pre?B52clip((u-.56)*2.3):1-p
  g.save();g.globalAlpha*=sweep
  B52stroke(g,'#ffc9b2',2.6,ctx=>{ctx.moveTo(x,y-16);ctx.quadraticCurveTo(x+w*.12,y-52,b.x,b.y)})
  B52poly(g,[[b.x,b.y-11],[b.x+9,b.y],[b.x,b.y+11],[b.x-9,b.y]],'#f783af','#ffdbb4',1.5)
  g.restore()
  if(!pre)B52burst(sc,b.x,b.y,p,'#fd83b6',161,.8,42)
 }})
// Samuel: three spaced calls in the sanctuary and a single lightning-split battlefield.
ident52('r17-0',{note:'체력이 절반 이하인 동료가 있으면 한밤의 위로로 회복 +5',hit:830,end:1710,pose:[[2,12,8],[0,-6,-8],-71],
 after:({f,tags})=>{if(B52injured(f,.50).length){tags.push('한밤의 위로 · 회복 +5');return {h:5}}},
 frame(sc,ms,hit,end){
  const {g,a,w,h}=sc,[u,p,pre]=B52clock(ms,hit,end),s=B52scale(sc),x=a.x-15,y=a.y-4
  B52props(sc,x,y,s,s,pre?u:1-p,ctx=>{
   B52poly(ctx,[[-16,46],[16,46],[12,40],[-12,40]],'#8c5363','#dfc7a8')
   B52poly(ctx,[[-2,39],[-9,5],[9,5],[2,39]],'#b87d4f',B52gold)
   B52stroke(ctx,'#bdbdff',1.4,ctx=>{ctx.moveTo(-20,46);ctx.lineTo(-20,-12);ctx.quadraticCurveTo(0,-41,20,-12);ctx.lineTo(20,46)})
   const v=5*Math.sin(u*18)
   B52poly(ctx,[[0,6],[-7,-3],[v,-18],[8,-5]],'#ffcf77','#fff1b9',1.15)
  })
  g.save()
  for(let i=0;i<3;i++){
   const r=B52clip((u-i*.19)*1.45),X=B52lerp(x,w*.61,r),Y=B52lerp(y-8,h*.30,r)
   g.globalAlpha=(pre?1:p<.6?1-p*1.6:0)*r*.67
   B52stroke(g,'#c8d7ff',2.1-i*.35,ctx=>{ctx.moveTo(X,Y-12-r*15);ctx.quadraticCurveTo(X+25+r*20,Y,X,Y+12+r*15)})
  }g.restore()
  if(!pre)for(const q of sc.team.length?sc.team:[a,sc.b])flashGrad47(g,q.x,q.y,52*(1-p*.5),'#96e0ff4f')
 }})
ident52('r17-1',{note:'예고된 전용기 직전에 명중시키면 대장 피해 +35%',hit:880,end:1810,pose:[[0,7,4],[2,-14,-10],-87],
 force:({force,k,planned})=>!k&&planned.special?Math.ceil(force*1.35):force,
 frame(sc,ms,hit,end){
  const {g,w,h}=sc,[u,p,pre]=B52clock(ms,hit,end)
  g.save();g.globalAlpha*=pre?u*.8:(1-p)*.8
  for(let k=0;k<6;k++)ellipseM45(g,w*(.18+k*.133),h*.18+Math.sin(k*2)*9,w*.12,15+k%3*6,k%2?'#2c2d51':'#424465')
  const targets=B52front(sc)
  targets.forEach((q,j)=>{
   const v=pre?B52clip((u-.68-j*.025)*3.7):1-p
   const pts=[[q.x+22,0],[q.x-13,h*.34],[q.x+11,h*.40],[q.x-11,q.y-12],[q.x,q.y]]
   const bolt=pts.slice(0,Math.max(2,Math.ceil(v*5)))
   if(v>0){B52line(g,bolt,'#9aa7f484',10*v+2);B52line(g,bolt,'#f2efff',2.2+v)}
   if(!pre){flashGrad47(g,q.x,q.y,57,'#c1c6ff76');B52burst(sc,q.x,q.y,p,'#d5ddff',172+j,1.4,32)}
  })
  g.restore()
 }})
// Elijah: downward fire catches the outer stones; the second skill makes rest tangible.
ident52('r18-0',{note:'선택한 적은 본타, 주변 적은 불길에 갑옷 일부 관통',hit:885,end:1910,pose:[[0,8,5],[4,-12,-10],-91],
 armor:({f,k,mark})=>k&&mark!==k?Math.ceil(hitArmor35(f,k)*.50):0,
 frame(sc,ms,hit,end){
  const {g,b,h}=sc,[u,p,pre]=B52clock(ms,hit,end),s=B52scale(sc),y=b.foot
  B52props(sc,b.x,y,s,s,pre?u:1-p,ctx=>{
   for(let j=0;j<12;j++){const x=(j%6-2.5)*15+(j>5?6:0),Y=j>5?-10:-1;B52poly(ctx,[[x-10,Y],[x-9,Y-8],[x-4,Y-10],[x+5,Y-9],[x+10,Y-4],[x+8,Y+1]],j%2?'#9d634c':'#71545c','#f1af78',1)}
   B52line(ctx,[[-34,-14],[31,-14]],'#fff0c6',2.1)
  })
  const f=pre?B52clip((u-.62)*2.65):1-p
  if(f>0)B52props(sc,b.x,y-13,s,s,f,ctx=>{
   const d=pre?(1-f)*h*.62:0
   for(let k=0;k<(sc.awake?5:4);k++){
    const X=k*12-19,v=(1-f)*13+11
    B52poly(ctx,[[X-19,-d],[X-9,-43-d],[X-3,-h*.83-d],[X+8,-37-d],[X+25,-v-d],[X+9,3-d]],k%2?'#ed7a3caf':'#ffb452ad',k===2?'#fff5bd':'#fa915b',1.15)
   }
  })
  if(!pre)B52front(sc).forEach((q,j)=>{flashGrad47(g,q.x,q.foot-13,81,'#ff783981');B52burst(sc,q.x,q.foot,p,'#ff8560',182+j,1.1,38)})
 }})
ident52('r18-1',{note:'아군 체력이 25% 이하이면 깊은 쉼으로 회복 +8',hit:960,end:1820,pose:[[-3,13,11],[0,8,4],-11],
 after:({f,tags})=>{if(B52injured(f,.75).length){tags.push('깊은 쉼 · 회복 +8');return {h:8}}},
 frame(sc,ms,hit,end){
  const {g,a,b}=sc,[u,p,pre]=B52clock(ms,hit,end),s=B52scale(sc),x=B52center(sc),y=(a.foot+b.foot)*.5
  B52props(sc,x,y,s,s,pre?u:1-p,ctx=>{
   B52stroke(ctx,'#92745d',5.4,ctx=>{ctx.moveTo(-29,7);ctx.quadraticCurveTo(-18,-52,-22,-59);ctx.moveTo(-26,-33);ctx.lineTo(23,-61);ctx.moveTo(-23,-44);ctx.lineTo(-59,-58)})
   for(let j=0;j<20;j++){const X=rng45(j,183)*93-50,Y=-50-rng45(j,190)*17;ellipseM45(ctx,X,Y,6+j%6,2+j%4,j%2?'#829073':'#a6b18a')}
   B52poly(ctx,[[2,0],[9,-5],[9,-18],[13,-20],[13,-27],[23,-27],[23,-20],[27,-18],[27,-5],[33,0]],'#7898aa','#c8d7c8',1.2)
   ellipseM45(ctx,-5,-6,14,5,'#a36d48');ellipseM45(ctx,-5,-8,13,5,'#deaf6c')
   B52line(ctx,[[-12,-8],[-8,-10],[-3,-8],[3,-11]],'#ffe3ad',1)
  })
  if(!pre)for(const q of sc.team.length?sc.team:[a,b]){flashGrad47(g,q.x,q.foot-6,52,'#ffc88d50');B52burst(sc,q.x,q.foot-7,p,'#e7cb83',184+Math.round(q.x),.28,16)}
 }})
// Andrew: the one offering branches to everyone; the introduction links two allies.
ident52('r19-0',{note:'서 있는 동료 수만큼 회복 증가 (최대 +5)',hit:765,end:1690,pose:[[0,5,2],[5,-10,-8],-67],
 after:({tags})=>{const h=Math.min(5,B52living().length);tags.push('나눔 · 회복 +'+h);return {h}},
 frame(sc,ms,hit,end){
  const {g,a,b}=sc,[u,p,pre]=B52clock(ms,hit,end),s=B52scale(sc),x=a.x,y=a.y-18-u*12
  B52props(sc,x,y,s,s,pre?u:1-p,ctx=>{
   B52poly(ctx,[[-25,-3],[25,-3],[17,16],[-17,16]],'#9a6845','#eac48a',1.4)
   B52stroke(ctx,'#d2a16d',2.3,ctx=>{ctx.moveTo(-22,-4);ctx.quadraticCurveTo(-12,-39,6,-34);ctx.quadraticCurveTo(20,-25,22,-4)})
   for(let j=0;j<5;j++){const X=(j-2)*9;ellipseM45(ctx,X,-6-(j%2)*6,8,5,'#ddaa64');B52line(ctx,[[X-4,-7],[X,-9],[X+4,-7]],B52gold,1)}
   for(let j=0;j<2;j++)B52poly(ctx,[[-6,2+j*4],[4,-1+j*4],[12,2+j*4],[17,0+j*4],[17,6+j*4],[12,4+j*4],[4,7+j*4]],'#b2c7cc','#e5e7d4',.7)
  })
  if(!pre)for(const [j,q] of (sc.team.length?sc.team:[a,b]).entries()){
   const v=B52clip(p*3-j*.07),X=B52lerp(x,q.x,v),Y=B52lerp(y,q.y,v)-Math.sin(v*Math.PI)*36
   B52props(sc,X,Y,s,s,1-p,ctx=>{ctx.rotate(v*2.1);ellipseM45(ctx,0,0,8.5,5.2,j%2?'#e4ad5d':'#ecc88c');B52line(ctx,[[-4,-1],[1,-2],[5,0]],B52gold,1.3)})
   if(v>.8)flashGrad47(g,q.x,q.y,39,'#ffe5a84c')
  }
 }})
ident52('r19-1',{note:'충전 가능한 두 번째 동료에게도 게이지 +1',hit:650,end:1500,pose:[[-8,2,-11],[21,-5,12],-31],
 after:({f,i,tags,rosterCharge})=>{if(rosterCharge==null)return;const other=B52living().filter(n=>n!==i&&n!==rosterCharge&&!full25(f,n)).sort((a,b)=>meter25(f,b)-meter25(f,a)||B52hurt(f,b)-B52hurt(f,a))[0];B52charge(f,other,1,tags)},
 frame(sc,ms,hit,end){
  const {g,a,b}=sc,[u,p,pre]=B52clock(ms,hit,end),s=B52scale(sc),q=sc.team.find(v=>v.x!==a.x)||b
  const dx=Math.sign(q.x-a.x)||1,x=B52lerp(a.x,q.x,u*.56),y=B52lerp(a.y,q.y,u*.56)
  B52props(sc,x,y,s,s,pre?u:1-p,ctx=>{
   const closing=pre?(1-u)*28:0
   B52poly(ctx,[[-closing*dx-45,13],[-closing*dx-17,-2],[-closing*dx-6,-3],[-closing*dx+4,2],[-closing*dx+6,7],[-closing*dx-14,9],[-closing*dx-35,23]],'#ad7b54',B52gold,1.8)
   B52poly(ctx,[[closing*dx+47,-21],[closing*dx+19,-4],[closing*dx+11,5],[closing*dx+4,7],[closing*dx-3,4],[closing*dx+6,-2],[closing*dx+12,-12],[closing*dx+36,-31]],'#d48e67',B52gold,1.8)
  })
  if(!pre){flashGrad47(g,x,y+4,46,'#ffce877a');B52burst(sc,x,y,p,'#efd0a0',197,.41,25)}
 }})
// Rahab: an escape line wraps the threatened team; the rooftop cover blunts a counter.
ident52('r20-0',{note:'최전열 아군 체력이 절반 이하이면 보호 방어 +5',hit:870,end:1830,pose:[[-3,-5,-9],[4,4,5],-67],
 after:({f,tags})=>{const id=frontTarget(f);if(id!=null&&B52hurt(f,id)>=.50){tags.push('붉은 줄 대피 · 방어 +5');return {b:5}}},
 frame(sc,ms,hit,end){
  const {g,a,w,h,b}=sc,[u,p,pre]=B52clock(ms,hit,end),x=Math.max(36,Math.min(w-36,a.x+10)),top=h*.18,s=B52scale(sc)
  B52props(sc,x,top,s,s,pre?u:1-p,ctx=>{
   B52poly(ctx,[[-29,29],[-29,-17],[-21,-29],[21,-29],[29,-17],[29,29]],'#5a3447','#d29c93',1.3)
   B52poly(ctx,[[-17,29],[-17,-13],[-12,-20],[12,-20],[17,-13],[17,29]],'#221c32','#f6b3a0',1.2)
   for(let j=0;j<4;j++)B52line(ctx,[[-29,-10+j*10],[-18,-10+j*10]],'#c08984',.9)
  })
  const Y=B52lerp(top+23,b.foot,u)
  g.save();g.globalAlpha*=pre?u:1-p
  for(const [col,wide] of [['#5d242f',6],['#fe6386',3.8],['#ffb1a9',1]])B52stroke(g,col,wide,ctx=>{ctx.moveTo(x,top+11);ctx.bezierCurveTo(x+36,top+42,x-26,Y-24,x+5,Y)})
  g.restore()
  if(!pre)for(const q of sc.team.length?sc.team:[a,b])B52props(sc,q.x,q.foot,s,s,1-p,ctx=>B52stroke(ctx,'#ff97a4',2.9,ctx=>{ctx.moveTo(-26,0);ctx.bezierCurveTo(-15,-22,13,12,22,-2);ctx.bezierCurveTo(41,-28,-25,-34,-26,0)}))
 }})
ident52('r20-1',{note:'아군이 다치면 아마 더미에 숨겨 이번 반격 추가 감소',hit:680,end:1690,pose:[[-5,-2,-12],[13,4,16],-58],
 after:({f,tags})=>{if(B52injured(f,.34).length){tags.push('지붕 아래 은신');return {reply:.78}}},
 frame(sc,ms,hit,end){
  const {g,a,b,w}=sc,[u,p,pre]=B52clock(ms,hit,end),s=B52scale(sc),x=B52lerp(a.x,(a.x+b.x)*.5,u),y=(a.foot+b.foot)*.5
  B52props(sc,x,y,s,s,pre?u:1-p,ctx=>{
   B52poly(ctx,[[-55,9],[-15,-37],[47,-37],[73,9]],'#693f43','#e3b18f',1.3)
   for(let j=0;j<34;j++){const X=rng45(j,201)*93-43,Y=-2-rng45(j,204)*28;B52line(ctx,[[X-12,Y+7],[X+1,Y],[X+16,Y-3]],['#99794f','#d1ab69','#dfba7b'][j%3],1.3+j%3*.2)}
   B52line(ctx,[[-53,10],[71,10]],'#ffcca1',2)
  })
  if(!pre)B52front(sc).forEach((q,i)=>{B52burst(sc,q.x,q.foot,p,'#d9ac6a',203+i,.40,28);B52wave(g,q.x,q.foot-9,Math.min(w*.12,48), '#bd815164',p)})
 }})
// Caleb takes the hardest path, and turns his ascent into a shared route.
ident52('r21-0',{note:'갑옷병에게 오르막 돌파 · 갑옷의 75% 관통',hit:785,end:1710,pose:[[-14,-5,-16],[26,-18,20],-85],
 armor:({f,k})=>k?Math.ceil(hitArmor35(f,k)*.75):0,
 frame(sc,ms,hit,end){
  const {g,a,b}=sc,[u,p,pre]=B52clock(ms,hit,end),dx=Math.sign(b.x-a.x)||1,X=B52lerp(a.x,b.x,u),s=B52scale(sc)
  g.save();g.globalAlpha*=pre?u:1-p
  B52poly(g,[[a.x-dx*8,a.foot],[a.x+dx*11,a.foot-6],[B52lerp(a.x,b.x,.62),b.foot-30],[b.x+dx*19,b.foot-36],[b.x+dx*37,b.foot+5],[a.x,a.foot+5]],'#5c424c','#c9946b',1.4)
  for(let j=0;j<5;j++){const x=B52lerp(a.x,b.x,j*.15+.10),y=B52lerp(a.foot,b.foot-24,j*.15+.10);B52line(g,[[x-11,y+4],[x,y],[x+8,y]],'#d6a978',1.1)}
  const Y=B52lerp(a.y,b.y,u)-Math.sin(u*Math.PI)*26
  B52props(sc,X,Y,s,s,pre?u:1-p,ctx=>{ctx.rotate(dx*(u-.4));B52poly(ctx,[[-19,14],[-8,-3],[21,-17],[9,1],[-14,16]],'#d3b2a0',B52gold,1.2);B52line(ctx,[[-14,12],[15,-12]],'#fff2c7',1.2)})
  g.restore()
  if(!pre){flashGrad47(g,b.x,b.y,73,'#f6a67a84');B52burst(sc,b.x,b.y,p,'#dda36c',210,1.05,48);dust47(sc,b.x,b.foot,p,24)}
 }})
ident52('r21-1',{note:'서 있는 아군이 3명 이상이면 함께 올라 이번 방어 +4',hit:780,end:1610,pose:[[-8,6,-10],[10,-7,6],-51],
 after:({tags})=>{if(B52living().length>=3){tags.push('함께 오르기 · 방어 +4');return {b:4}}},
 frame(sc,ms,hit,end){
  const {g,a,b}=sc,[u,p,pre]=B52clock(ms,hit,end),s=B52scale(sc),x=B52center(sc),y=(a.foot+b.foot)*.5
  B52props(sc,x,y,s,s,pre?u:1-p,ctx=>{
   B52poly(ctx,[[-53,10],[-40,-4],[-19,-4],[-11,-17],[13,-17],[25,-33],[48,-33],[52,10]],'#89624b','#eeb57d',2)
   for(let j=0;j<3;j++){
    const T=B52clip(u*1.6-j*.26),X=-49+83*T,py=3-39*T
    B52line(ctx,[[X,py],[X,py-18]],'#ffd890',1.7);B52poly(ctx,[[X,py-18],[X+13,py-15],[X,py-11]],'#cf845f','#ffcf91')
    if(!pre)ellipseM45(ctx,X-9,py+2,8+p*7,2.5,'#e5b88399')
   }
  })
  if(!pre)for(const q of sc.team.length?sc.team:[a,b])flashGrad47(g,q.x,q.foot,49,'#ffd59256')
 }})
// Deborah: a judgment beneath palm fronds, and a victory song that becomes a rising river.
ident52('r22-0',{note:'예고된 대장 전용기를 읽으면 이번 반격 피해 −22%',hit:825,end:1650,pose:[[-5,3,-6],[7,-3,8],-44],
 after:({planned,tags})=>{if(planned.special){tags.push('종려나무 아래 조언');return {reply:.78}}},
 frame(sc,ms,hit,end){
  const {g,a,b}=sc,[u,p,pre]=B52clock(ms,hit,end),x=a.x+10,y=a.foot,s=B52scale(sc)
  B52props(sc,x,y,s,s,pre?u:1-p,ctx=>{
   B52stroke(ctx,'#bf9279',7,ctx=>{ctx.moveTo(-10,8);ctx.quadraticCurveTo(-42,-38,-25,-71)})
   for(let j=0;j<8;j++){
    const vx=(j-3.5)*13,vy=-43-7*(j%3)
    B52stroke(ctx,j%2?'#94c89d':'#c2d49d',2.4,ctx=>{ctx.moveTo(-25,-72);ctx.quadraticCurveTo(-25+vx*.57,-93+Math.abs(vx)*.12,-25+vx,vy)})
    for(let k=1;k<=4;k++){const T=k*.175,X=-25+vx*T,Y=B52lerp(-71,vy,T)-Math.sin(T*Math.PI)*14;B52line(ctx,[[X-7,Y+5],[X,Y],[X+7,Y-2]],'#a0be8b',1)}
   }
   B52poly(ctx,[[1,-2],[27,-2],[22,-25],[6,-25]],'#a47155','#f2d29c',1.4)
   B52poly(ctx,[[7,-25],[22,-25],[27,-37],[2,-37]],'#e4bf8e',B52gold,1.1)
  })
  if(!pre){flashGrad47(g,x+18*s,y-24*s,50,'#dfefad55');for(const q of sc.team.length?sc.team:[a,b])B52burst(sc,q.x,q.foot,p,'#a6d394',226+Math.round(q.x),.6,16)}
 }})
ident52('r22-1',{note:'갑옷병은 기손의 급류에 휘말려 피해 +25%',hit:750,end:1830,pose:[[-10,2,-13],[14,-4,12],-73],
 force:({force,k})=>k?Math.ceil(force*1.25):force,
 frame(sc,ms,hit,end){
  const {g,w,h,a,b}=sc,[u,p,pre]=B52clock(ms,hit,end),x=B52lerp(a.x-15,b.x,u),y=Math.max(h*.57,b.foot-14)
  g.save();g.globalAlpha*=pre?u:1-p
  for(let k=0;k<4;k++){
   const z=B52clip(u*1.38-k*.10),X=B52lerp(x,w*.84,z),Y=y+k*9
   B52stroke(g,k%2?'#73bbd4a0':'#abc9ffa0',7+k*2,ctx=>{ctx.moveTo(-4,Y);ctx.bezierCurveTo(w*.16,Y+28,w*.38,Y-31,X,Y-3);ctx.quadraticCurveTo(X+33,Y-13,X+22,Y-27)})
   B52wave(g,X,Y-6,Math.min(w*.21,70),k%2?'#d5edff':'#92c6ee',u+p+k*.27,2)
  }
  for(let j=0;j<5;j++){
   const X=B52lerp(a.x,b.x,Math.max(0,u-j*.08)),Y=y-36-Math.sin(u*4+j*.9)*15
   ellipseM45(g,X,Y,4.2,2.7,'#f4d8c4');B52line(g,[[X+4,Y],[X+4,Y-13],[X+9,Y-10]],'#e8e1ff',1.45)
  }
  g.restore()
  if(!pre)B52front(sc).forEach((q,i)=>{flashGrad47(g,q.x,q.foot-8,54,'#84c9ff73');B52burst(sc,q.x,q.foot,p,'#a6ccff',234+i,.58,41)})
 }})
