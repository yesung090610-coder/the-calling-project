// Each chapter's own silhouette, attack cadence and conditional battle rule.
const earlyParty52=(f)=>journey().party.filter(n=>f.field.hp[n]>0)
const earlyHurt52=(f,t=.5)=>earlyParty52(f).filter(n=>f.field.hp[n]/unitMax(n)<=t)
const earlyForce52=(n,factor)=>n?Math.ceil(n*factor):0
function earlyPip52(f,n,amount,tags,text){
 if(n==null||!standing(n))return
 const current=meter25(f,n),next=Math.min(2,current+amount)
 if(next>current){f.meters[n]=next;tags.push(text+' · '+allies[n][0]+' 게이지 +'+(next-current))}
}
const earlySkill52={
 'r1-0':{hit:790,end:1760,pose:[[-5,8,14],[8,-3,-11],-36],note:'체력이 절반 이하인 생존 동료마다 이삭을 더 거둬 회복량 +3 (최대 +9).',after({f,tags}){const h=3*Math.min(3,earlyHurt52(f).length);if(h)tags.push('남겨 둔 이삭 · 회복량 +'+h);return {h}}},
 'r1-1':{hit:710,end:1650,pose:[[-8,1,-12],[6,7,7],48],note:'보호막과 별개로 대장이 전용기를 예고하면 옷자락을 펼쳐 이번 반격 피해 −18%.',after({planned,tags}){if(planned.special){tags.push('옷자락 아래 · 전용기 피해 −18%');return {reply:.82}}}},
 'r2-0':{hit:1050,end:1990,pose:[[0,7,8],[3,-8,-4],-65],note:'천사의 소식에 응답해 게이지가 가장 빈 생존 동료 한 명을 즉시 완충해.',after({f,i,tags}){const n=earlyParty52(f).filter(n=>n!==i&&!full25(f,n)).sort((a,b)=>meter25(f,a)-meter25(f,b))[0];earlyPip52(f,n,2,tags,'가브리엘의 소식')}},
 'r2-1':{hit:850,end:1820,pose:[[-6,-4,-7],[5,5,8],-55],note:'여섯 물항아리가 차오르면, 아군 과반수가 체력 70% 이하일 때 회복량 +6.',after({f,tags}){const live=earlyParty52(f).length;if(live&&earlyHurt52(f,.7).length*2>=live){tags.push('가득 찬 항아리 · 회복량 +6');return {h:6}}}},
 'r3-0':{hit:840,end:1880,pose:[[-10,-2,-19],[16,4,17],-117],note:'납추 달린 그물이 한 줄을 덮어, 같은 줄의 추가 대상도 선택 대상과 같은 위력을 받아.',force({force,k,primary,isPrimary,baseForce}){return (isPrimary??k===primary)?force:baseForce??Math.max(1,Math.floor(force/.55))}},
 'r3-1':{hit:615,end:1560,pose:[[-13,6,-14],[28,-6,12],-45],note:'물 위를 달려 병사의 방어를 절반 무시하고, 대장의 전용기 직전에는 방어 +6.',armor({f,k}){return k?Math.ceil(hitArmor35(f,k)*.5):0},after({planned,tags}){if(planned.special){tags.push('내민 손 · 방어 +6');return {b:6}}}},
 'r6-0':{hit:935,end:1940,pose:[[-3,3,-8],[2,-11,-4],-84],note:'전투가 6턴에 이르면 기근에 대비해 쌓아 둔 곡식을 풀어 회복량 +7과 방어 +3.',after({f,tags}){if(f.turn>=6){tags.push('비축 곡식 개방 · 회복 +7 / 방어 +3');return {h:7,b:3}}}},
 'r6-1':{hit:900,end:1810,pose:[[-4,1,-7],[10,1,14],-20],note:'쓰러진 동료 한 명당 이번 반격 피해 −10% 추가 (최대 −20%).',after({f,tags}){const n=Math.min(2,journey().party.length-earlyParty52(f).length);if(n){tags.push('멀어진 형제들 · 반격 피해 추가 −'+n*10+'%');return {reply:1-n*.1}}}},
 'r7-0':{hit:680,end:1600,pose:[[-3,6,12],[8,4,-8],23],note:'다음 반격을 받을 동료의 체력이 절반 이하라면 먼저 지원하여 방어 +7.',after({f,tags}){const n=frontTarget(f);if(n!=null&&f.field.hp[n]*2<=unitMax(n)){tags.push('먼저 건넨 구제 · 방어 +7');return {b:7}}}},
 'r7-1':{hit:970,end:1935,pose:[[2,8,11],[1,-9,-7],-72],note:'두 하인과 병사가 소식을 전해 게이지가 이미 1칸 찬 생존 동료를 최대 두 명 완충해.',after({f,i,tags}){for(const n of earlyParty52(f).filter(n=>n!==i&&meter25(f,n)===1).slice(0,2))earlyPip52(f,n,1,tags,'베드로를 부른 전령')}},
 'r8-0':{hit:640,end:1580,pose:[[-5,-3,-13],[10,3,8],-78],note:'은바늘로 보호막을 덧대. 이미 보호막이 남아 있다면 기존 흡수량에 4 추가 (최대 10).',after({f,tags}){const n=f.fx35?.ward||0;ward35(f,16);if(n){f.fx35.ward=Math.max(f.fx35.ward,Math.min(10,n+4));tags.push('이어 꿰매기 · 보호막 보강')}else tags.push('새로 지은 옷 · 보호막')} },
 'r8-1':{hit:1140,end:2150,pose:[[0,12,13],[4,-10,-8],-73],note:'쓰러진 동료 한 명을 최대 체력의 약 20% (최대 15)로 일으켜. 전원이 생존 중이면 가장 상처가 큰 동료의 회복량 +5.',after({f,tags,patient}){const n=journey().party.find(n=>f.field.hp[n]===0);if(n==null)return patient==null?{}:{h:5};const hp=Math.min(15,Math.max(1,Math.ceil(unitMax(n)/5)));f.field.hp[n]=hp;f.meters[n]=0;tags.push('다시 뜬 눈 · '+allies[n][0]+' 부활 HP '+hp)}},
 'r9-0':{hit:820,end:1730,pose:[[-6,9,11],[8,-2,-9],-39],note:'숨어 있던 적을 먼저 알아봐, 전용기를 예고한 노출 대장에게만 위력 ×1.35.',force({force,k,planned}){return earlyForce52(force,!k&&planned.special?1.35:1)}},
 'r9-1':{hit:1010,end:2000,pose:[[-4,-3,-5],[6,-10,2],-89],note:'열린 하늘로부터 빛이 내려와 이미 약화나 균열 등이 걸린 대상에게 위력 ×1.25.',force({f,k,force}){return earlyForce52(force,ailAt46(f,k)&&Object.keys(ailAt46(f,k)).length?1.25:1)}},
 'r10-0':{hit:805,end:1770,pose:[[-3,8,16],[9,1,-13],-58],note:'아군 진형에 후열이 한 명 이상 생존 중이면 회복 +4, 전열이 생존 중이면 방어 +4.',after({f,tags}){const p=earlyParty52(f),h=p.some(n=>rankBonus(n)==='후열')?4:0,b=p.some(n=>rankBonus(n)==='전열')?4:0;if(h||b)tags.push('가꾼 동산'+(h?' · 회복 +4':'')+(b?' · 방어 +4':''));return {h,b}}},
 'r10-1':{hit:900,end:1910,pose:[[-8,2,-8],[11,1,9],-32],note:'이름을 불러 전열을 달리는 발굽 떼. 이미 다친 병사에게 위력 ×1.35.',force({f,k,force}){return earlyForce52(force,k&&foeHP46(f,k)<guardMax36(f,k)?1.35:1)}},
 'r11-0':{hit:975,end:1930,pose:[[-8,9,-8],[2,-4,4],47],note:'방주를 세워 보호막을 얻고, 병사가 둘 이상 살아 있으면 이번 반격 피해 −22%.',after({f,tags}){if(f.field.escorts.filter(Boolean).length>=2){tags.push('방주에 오른 동료들 · 반격 피해 −22%');return {reply:.78}}}},
 'r11-1':{hit:870,end:1890,pose:[[-6,1,-11],[13,-6,9],-102],note:'비둘기가 마지막까지 남아 귀환해 살아 있는 동료가 둘 이하일 때 가장 빈 생존 동료를 즉시 완충해. 평소에는 해당 동료에게 게이지 +1.',after({f,i,tags}){const live=earlyParty52(f),n=live.filter(n=>n!==i&&!full25(f,n)).sort((a,b)=>meter25(f,a)-meter25(f,b))[0];earlyPip52(f,n,live.length<=2?2:1,tags,'감람잎의 소식')}}
}

const a52Gold='#ffcf83',a52Ink='#2c2136',a52Ivory='#fff1cd'
const a52Ease=t=>smooth45(clamp45(t))
const a52Line=(g,points,c=a52Gold,b=1.4)=>lineM45(g,points,c,b)
const a52Poly=(g,points,c,b=a52Gold,w=1.3)=>rasterShape51(g,points,c,b,w)
const a52Dot=(g,x,y,w,h,c)=>ellipseM45(g,x,y,w,h,c)
const a52Ray=(g,p,c,r,y=p.y)=>flashGrad47(g,p.x,y,r,c)
function a52Curve(g,x,y,seq,fill,stroke,width=1.5){
 g.beginPath();g.moveTo(x,y)
 for(const q of seq)g.bezierCurveTo(...q)
 if(fill){g.closePath();g.fillStyle=fill;g.fill()}
 if(stroke){g.strokeStyle=stroke;g.lineWidth=width;g.stroke()}
}
function a52Grain(g,x,y,r,c=a52Gold,angle=0){
 g.save();g.translate(x,y);g.rotate(angle)
 a52Line(g,[[0,r*.7],[0,-r]],c,1.2)
 for(let j=0;j<4;j++)for(const d of [-1,1]){
  g.save();g.translate(d*r*.14,-r*.74+j*r*.23);g.rotate(d*.57)
  a52Dot(g,0,0,r*.08,r*.19,c);g.restore()
 }
 g.restore()
}
function a52Puffs(s,x,y,t,col,r,count,seed,drop=29){
 const {g}=s;const k=a52Ease(t)
 if(t<=0||t>=1)return
 g.save();g.globalAlpha*=1-t
 for(let i=0;i<count;i++){
  const q=rng45(i,seed)*Math.PI*2,m=(.25+.75*rng45(i,seed+1))*r,z=(1.2+rng45(i,seed+2)*3)*(1-t*.5),X=x+Math.cos(q)*m*k,Y=y+Math.sin(q)*m*k*.6+drop*t*t
  if(i%3===0)shard47(g,X,Y,i,q+t*2,z,col[i%col.length])
  else a52Dot(g,X,Y,z,z*.62,col[i%col.length])
 }
 g.restore()
}
function a52Wave(g,x,y,r,p,c,t=0){
 const points=Array.from({length:22},(_,n)=>[x-r+n*r*2/21,y+Math.sin(n*.59+t)*p*Math.sin(n*Math.PI/21)])
 a52Line(g,points,c,1.5)
}
function a52PoseFrame(key,fn){
 const {hit,end,pose,...rules}=earlySkill52[key]
 ident52(key,{...rules,hit,end,pose,frame(s,ms){
  const lead=ms<hit,p=clamp45(ms/hit),q=clamp45((ms-hit)/(end-hit)),all=s.team.length?s.team:[s.a,s.b],foes=[s.b,...s.spread]
  const r=Math.min(59,s.w*.15,s.h*.25)*(s.awake?1.12:1),dir=s.a.x<s.b.x?1:-1
  s.g.save();s.g.globalAlpha*=lead?Math.min(1,.12+p*2):Math.min(1,(1-q)*2.9)
  fn(s,{p,q,lead,all,foes,r,dir});s.g.restore()
 }})
}
a52PoseFrame('r1-0',(s,{p,q,lead,all,r})=>{
 const {g,a}=s,head=a.foot-12,step=lead?p:1
 for(let i=0;i<15;i++){
  const t=clamp45((step-i*.021)*1.51),x=a.x+(i-7)*r*.11,y=head+(i%3)*5
  a52Grain(g,x,y-r*.43*t,r*(.31+i%3*.09)*t,'#d4a750',Math.sin(p*10+i)*.35)
 }
 all.forEach((d,idx)=>{
  for(let n=0;n<7;n++){
   const u=lead?clamp45((p-.34-idx*.036-n*.022)*2.6):1,x=mix47(a.x,d.x,u)+(n-3)*r*.08,y=mix47(head,d.foot-11,u)-Math.sin(u*Math.PI)*r*1.3+q*q*r*.42
   if(u>0)a52Grain(g,x,y,r*.15*(1-q*.7),n%2?a52Gold:'#f9f0b3',u*.6+n)
  }
  if(!lead)a52Puffs(s,d.x,d.foot-10,q,['#f2b95c','#fff0c1','#9cca76'],r*.60,12,11+idx,-18)
 })
})
a52PoseFrame('r1-1',(s,{p,q,lead,all,r,dir})=>{
 const {g,a}=s,u=a52Ease((p-.16)/.84),w=(r*.25+r*1.25*u)*(1+q*.1)
 all.forEach((d,j)=>{
  const x=mix47(a.x,d.x,u),y=mix47(a.y-8,d.head-7,u)+q*8
  a52Curve(g,x-w,y+w*.1,[[x-w*.48,y-w*.83,x+w*.45,y-w*.83,x+w,y+w*.06],[x+w*.70,y+w*.40,x+w*.25,y+w*.48,x,y+w*.24],[x-w*.30,y+w*.45,x-w*.70,y+w*.37,x-w,y+w*.1]],'#8998689f','#f3cf83',2)
  for(let i=-2;i<=2;i++)a52Line(g,[[x+i*w*.26,y-w*.4],[x+i*w*.31,y+w*.20]],i%2?'#aabd88':'#ddbb7f',.8)
  if(!lead)a52Puffs(s,d.x+dir*r*.2,y,q,['#ffde9b','#a0c882'],r*.8,16,12+j,8)
 })
})
a52PoseFrame('r2-0',(s,{p,q,lead,all,r})=>{
 const {g,a}=s,t=a52Ease(p),x=a.x,y=Math.max(14,a.head-r*.8*t)
 a52Ray(g,{x,y},'#e4ecf586',r*1.2)
 for(const d of [-1,1]){
  a52Curve(g,x+d*4,y,[[x+d*r*.39,y-r*.55*t,x+d*r*.68,y-r*.69*t,x+d*r*.93,y-r*.78*t],[x+d*r*.94,y+r*.12,x+d*r*.60,y+r*.35,x+d*4,y+8]],'#b5c9e1a5',a52Ivory)
  for(let n=1;n<=5;n++)a52Line(g,[[x+d*(n*r*.13),y-r*(n*.072)*t],[x+d*(n*r*.12+r*.17),y+r*(.21-.06*n)]],'#ffefcf',1)
 }
 a52Dot(g,x,y-r*.08,5,6,'#fff7de')
 a52Poly(g,[[x-5,y+3],[x+4,y+3],[x+10,y+r*.48],[x,y+r*.35],[x-10,y+r*.48]],'#ffeed4','#b4d0db')
 if(!lead)all.forEach((d,j)=>{
  const u=a52Ease(q*2),xx=mix47(x,d.x,u),yy=mix47(y,d.y,u)-Math.sin(u*Math.PI)*r*.40
  a52Curve(g,x,y,[[x,y-r*.28,xx,yy-r*.46,xx,yy]],null,'#b8dcfb',1.2)
  a52Puffs(s,xx,yy,q,[a52Ivory,'#98bce8'],r*.55,13,20+j,-14)
 })
})
function a52Jar(g,x,y,r,fill,tilt=0){
 g.save();g.translate(x,y);g.rotate(tilt)
 a52Curve(g,-r*.23,-r*.53,[[-r*.07,-r*.22,-r*.62,-r*.22,-r*.58,r*.25],[-r*.55,r*.67,r*.58,r*.65,r*.58,r*.25],[r*.60,-r*.24,r*.12,-r*.26,r*.24,-r*.53]],fill,'#ebc7a4',1.5)
 a52Dot(g,0,-r*.55,r*.27,r*.08,'#281526')
 a52Wave(g,0,r*.4,r*.37,r*.04,'#f4ac83')
 g.restore()
}
a52PoseFrame('r2-1',(s,{p,q,lead,all,r})=>{
 const {g,a}=s
 for(let n=0;n<6;n++){
  const u=a52Ease((p-n*.061)*1.7),x=a.x+(n-2.5)*r*.36,y=a.foot-r*.22+Math.abs(n-2.5)*2
  a52Jar(g,x,y+(1-u)*r*.25,r*.41*u,p>.50+n*.045?'#783457':'#448eaa',q*(n<3?-.66:.66))
  if(p>.50+n*.045)a52Ray(g,{x,y:y-r*.22},'#de8dc54f',r*.45)
 }
 if(!lead)all.forEach((d,j)=>{
  for(let i=0;i<4;i++)a52Wave(g,d.x,d.foot-5-i*r*.23,r*(.37+q*.38),r*.08,['#e9a7df','#9b4291','#ffd6e6'][i%3],q*11+i+j)
  a52Puffs(s,d.x,d.y,q,['#d681ba','#ffd0de','#781c63'],r*1.09,27,j+41,-24)
 })
})
a52PoseFrame('r3-0',(s,{p,q,lead,foes,r})=>{
 const {g,a,b}=s,t=a52Ease((p-.31)/.69),range=Math.max(r,...foes.map(d=>Math.abs(d.x-b.x)))
 const x=lead?mix47(a.x,b.x,t):b.x,y=lead?mix47(a.y-9,b.y,t)-Math.sin(t*Math.PI)*r*1.75:b.y+q*r*.40
 const rx=(10+range*.92*t)*(1+q*.2),ry=r*(.22+t*.51),mesh=(angle,rad)=>[x+Math.cos(angle)*rx*rad,y+Math.sin(angle)*ry*rad]
 for(let j=0;j<12;j++){
  const ang=j*Math.PI/6,lip=mesh(ang,1),middle=mesh(ang+.25,.48)
  a52Line(g,[[x,y-4],middle,lip],j%2?'#b5dcdb':'#ffedc3',.91)
  a52Dot(g,...lip,2.5,2,'#7e8e9d')
 }
 for(let i=1;i<=4;i++)a52Line(g,Array.from({length:13},(_,j)=>mesh(j*Math.PI/6,i/4)),i%2?'#6ea3ae':'#dbffef',1)
 if(!lead)foes.forEach((d,j)=>{
  a52Wave(g,d.x,d.foot,r*(.6+q),r*.09,'#8ce9ee',q*9)
  a52Puffs(s,d.x,d.y,q,['#8ce9ee','#e0ffed','#3c9cb3'],r*1.21,26,j+53)
 })
})
a52PoseFrame('r3-1',(s,{p,q,lead,r,dir})=>{
 const {g,a,b}=s,t=lead?clamp45((p-.18)*1.29):1
 for(let j=0;j<6;j++){
  const z=j/5,x=mix47(a.x,b.x,z),y=mix47(a.foot,b.foot,z)
  if(t>=z){const d=.15+t-z;a52Dot(g,x,y,r*.22*(1+d),r*.063,'#8cdbf7a6');a52Wave(g,x,y,r*(.27+d*.18),r*.06,'#d5f8ff',j)}
 }
 const x=mix47(a.x,b.x,t),y=mix47(a.foot,b.foot,t)-r*.05
 a52Curve(g,x-dir*r*.95,y+5,[[x-dir*r*.22,y-r*.18,x-dir*r*.04,y-r*.60,x+dir*r*.37,y-r*.40],[x+dir*r*.24,y-r*.29,x+dir*r*.22,y-r*.12,x+dir*r*.19,y],[x,y+8,x-dir*r*.40,y+14,x-dir*r*.95,y+5]],'#478eaeae','#d5faff',2.6)
 if(!lead){
  a52Puffs(s,b.x,b.y+r*.20,q,['#c0f4ff','#64cfff','#287d9b'],r*1.20,41,71)
  a52Ray(g,b,'#b2eaff69',r*(.45+q))
 }
})
a52PoseFrame('r6-0',(s,{p,q,lead,all,r})=>{
 const {g,a}=s,t=a52Ease((p-.11)/.89),x=a.x,y=a.foot,R=r*.98
 a52Poly(g,[[x-R,y],[x-R,y-R*.97*t],[x,y-R*1.6*t],[x+R,y-R*.97*t],[x+R,y]],'#65476eaa','#e5b775',2)
 for(let i=0;i<6;i++)a52Line(g,[[x-R,y-i*R*.13*t],[x+R,y-i*R*.13*t]],'#e1b87699',1)
 const gap=Math.min(1,lead?a52Ease((p-.53)*2.15):1),D=R*.31
 a52Poly(g,[[x-D,y],[x-D,y-R*.79*t],[x+D,y-R*.79*t],[x+D,y]],'#211831','#d2af80')
 for(const d of [-1,1])a52Poly(g,[[x+d*D,y],[x+d*D,y-R*.79*t],[x+d*D*gap,y-R*.64*t],[x+d*D*gap,y]],'#a07863','#efc675',1)
 if(!lead)all.forEach((d,k)=>{
  for(let i=0;i<15;i++){
   const u=clamp45((q-i*.017)*2.3),X=mix47(x,d.x,u)+(rng45(i,28)-.5)*r*.41*u,Y=mix47(y-r*.2,d.foot-5,u)-Math.sin(u*Math.PI)*r*1.1
   a52Dot(g,X,Y,2+(i%3)*.45,1.3,['#e5b065','#ffe092','#b58757'][i%3])
  }
  a52Puffs(s,d.x,d.foot,q,[a52Gold,'#edcb84','#f4ecba'],r*.65,14,k+30,5)
 })
})
a52PoseFrame('r6-1',(s,{p,q,lead,all,r})=>{
 const {g,a}=s,v=a52Ease(p)
 all.forEach((d,j)=>{
  const x=mix47(a.x,d.x,v),y=mix47(a.y,d.y,v),R=r*(.33+.57*v)
  // Torn halves cross and close into a royal shawl, tracing an embrace.
  for(const e of [-1,1])a52Curve(g,x+e*R*(1+q),y+R*.58,[[x+e*R,y-R*.48,x+e*R*.44,y-R*.85,x+e*R*.12,y-R*.31],[x-e*R*.06,y-R*.15,x+e*R*.12,y-R*.04,x+e*R*.34,y+R*.02],[x+e*R*.64,y+R*.17,x+e*R*.91,y+R*.4,x+e*R*(1+q),y+R*.58]],e<0?'#7953a3bb':'#a56372bd','#ffeacc',1.4)
  if(!lead)a52Puffs(s,d.x,d.y,q,['#e6cbfd','#ffc9c0','#e2a9ae'],r*.72,16,91+j,-18)
 })
})
a52PoseFrame('r7-0',(s,{p,q,lead,all,r})=>{
 const {g,a}=s
 const hands=(x,y,u)=>{for(const d of [-1,1])a52Poly(g,[[x+d*r*.77,y+14],[x+d*r*.59,y-2],[x+d*r*.27,y-2],[x+d*r*.09,y+7],[x+d*r*.18,y+12],[x+d*r*.47,y+11]],'#ba7559','#ffcf9b')}
 hands(a.x,a.foot-11,a52Ease(p))
 all.forEach((d,j)=>{
  for(let k=0;k<7;k++){
   const u=clamp45((p-.24-j*.044-k*.035)*2.4),x=mix47(a.x,d.x,u)+(k-3)*r*.09*u,y=mix47(a.foot-9,d.foot-5,u)-Math.sin(u*Math.PI)*r*1.2+q*5*Math.sin(k)
   if(u){a52Dot(g,x,y,(2+Math.abs(Math.cos(u*19))*2)*(1-q*.53),3*(1-q*.53),k%2?'#e7b279':'#ffdf8e');a52Line(g,[[x,y-1.5],[x,y+1.5]],'#704133',.9)}
  }
  if(!lead)a52Puffs(s,d.x,d.foot-12,q,['#ffcc84','#ffefd0','#de8d74'],r*.54,13,j+31,-7)
 })
})
a52PoseFrame('r7-1',(s,{p,q,lead,all,r})=>{
 const {g,a,w}=s,t=a52Ease(p),y=Math.max(14,a.head-r*.82)
 a52Curve(g,a.x-r*.70,a.foot,[[a.x-r*.62,y-r*.2,a.x+r*.66,y-r*.35,a.x+r*.72,a.foot]],'#6f41492e','#f8b892',1.6)
 a52Ray(g,{x:a.x,y},'#ffe1b096',r*(.38+t*.44))
 for(let n=0;n<3;n++){
  const d=all[(n+1)%all.length],u=lead?clamp45((p-.22-n*.10)*1.9):1,x=mix47(a.x,d.x,u),Y=mix47(a.foot-12,d.foot-12,u)-(n+1)*r*.13
  a52Line(g,[[x-5,Y+4],[x,Y],[x+4,Y+4]],'#f0b98e',1.6)
  a52Curve(g,x-3,Y+3,[[x-6,Y-r*.29,x+8,Y-r*.29,x+5,Y+3]],'#633a50','#ffc693')
  a52Dot(g,x+1,Y-r*.12,2.9,4,'#ffefb5')
  if(!lead)a52Puffs(s,x,Y,q,['#ffc693','#ffefd6'],r*.70,14,21+n,-16)
 }
})
a52PoseFrame('r8-0',(s,{p,q,lead,all,r})=>{
 const {g,a}=s,t=a52Ease(p)
 all.forEach((d,j)=>{
  const u=a52Ease((p-j*.06)*1.35),x=mix47(a.x,d.x,u),y=mix47(a.y+6,d.y+4,u),W=r*(.27+.69*t)
  a52Poly(g,[[x-W,y-W*.3],[x-W*.41,y-W*.70],[x-W*.16,y-W*.49],[x+W*.16,y-W*.49],[x+W*.41,y-W*.70],[x+W,y-W*.30],[x+W*.69,y+W*.10],[x+W*.43,y-.05*W],[x+W*.47,y+W*.65],[x-W*.47,y+W*.65],[x-W*.43,y-.05*W],[x-W*.69,y+W*.10]],'#9f5778a9','#ffc0d9',1.35)
  for(let n=0;n<=Math.round(t*9);n++){const xx=x-W*.43+n*W*.097;a52Line(g,[[xx,y+W*.51],[xx+W*.052,y+W*.62]],a52Ivory,1.15)}
  const kx=x-W*.44+t*W*.83,ky=y+W*.59+Math.sin(t*22)*6
  a52Line(g,[[kx-9,ky+5],[kx+5,ky-4]],'#f6f5ff',1.7);a52Dot(g,kx-7,ky+5,2,1,'#ead6fb')
  if(!lead)a52Puffs(s,d.x,d.y,q,['#f7aed1','#e6d5f9','#d872a8'],r*.66,16,j+71,-21)
 })
})
a52PoseFrame('r8-1',(s,{p,q,lead,all,r})=>{
 const {g,a}=s,spot=all.find(x=>x!==a)||a,depth=lead?.82-a52Ease((p-.48)*1.92)*.7:q*.21
 const x=spot.x,y=spot.foot-r*(1.25-depth),R=r*.92
 a52Ray(g,{x,y},'#ffe7b68a',R*(.85+q))
 a52Curve(g,x-R,y,[[x-R*.56,y-R*(.7-depth),x+R*.56,y-R*(.7-depth),x+R,y],[x+R*.60,y+R*(.65-depth),x-R*.60,y+R*(.65-depth),x-R,y]],'#8f546580',a52Ivory,2.1)
 a52Dot(g,x,y,R*.21,R*.24*(1-depth),'#f6c2ac');a52Dot(g,x,y,R*.08,R*.12*(1-depth),'#6a344b')
 if(!lead)all.forEach(({x,y,foot},j)=>{
  a52Line(g,[[x-r*.52,foot],[x-r*.20,y-r*.33],[x,y-r*.61],[x+r*.21,y-r*.33],[x+r*.5,foot]],'#f7cca1',2)
  a52Puffs(s,x,y,q,['#fff2c3','#fbb59a','#e898af'],r*.95,33,j+19,-32)
 })
})
a52PoseFrame('r9-0',(s,{p,q,lead,r})=>{
 const {g,a,b}=s,t=a52Ease(p),X=lead?mix47(a.x,b.x,t*.54):mix47(a.x,b.x,.54+q*.46),Y=b.foot,stem=r*(.45+t*.80)
 a52Line(g,[[X-r*.12,Y],[X,Y-r*.6],[X+r*.1,Y-stem]],'#936852',4.2)
 for(let j=0;j<7;j++){
  const d=j%2?1:-1,v=(j+1)/8,y=Y-stem*(.4+v*.62),x=X+d*r*v*.86
  a52Line(g,[[X,Y-stem*.66],[x,y]],'#a67854',2)
  g.save();g.translate(x,y);g.rotate(d*.6)
  a52Curve(g,-6,0,[[ -14,-10,8,-16,11,-3],[16,6,-5,13,-6,0]],j%2?'#5f966c':'#83a965','#d6e9a1')
  a52Dot(g,4,5,2.6,3.2,'#70465f');g.restore()
 }
 if(!lead){
  a52Curve(g,b.x-r*.54,b.head,[[b.x-r*.19,b.head-r*.42,b.x+r*.2,b.head-r*.42,b.x+r*.54,b.head],[b.x+r*.16,b.head+r*.36,b.x-r*.16,b.head+r*.36,b.x-r*.54,b.head]],'#56695cb8','#eeffc1',1.8)
  a52Dot(g,b.x,b.head,4,5,a52Ivory)
  a52Puffs(s,b.x,b.y,q,['#9ac08e','#d8e99d','#a9f0c7'],r*.74,24,53)
 }
})
a52PoseFrame('r9-1',(s,{p,q,lead,foes,r})=>{
 const {g,b}=s,top=Math.max(2,b.head-r*1.12),u=a52Ease(p)
 a52Curve(g,b.x-r*1.2,top+6,[[b.x-r*.7,top-r*.37,b.x+r*.65,top-r*.37,b.x+r*1.2,top+6],[b.x+r*.44,top+18,b.x-r*.44,top+18,b.x-r*1.2,top+6]],'#a48ded9f','#efe3b6',2.6)
 foes.forEach((d,j)=>{
  const y=mix47(top,d.foot,u),X=mix47(b.x,d.x,u),v=lead?u:1
  a52Line(g,[[b.x-r*.19,top],[X-r*.17,y]],'#f4dca5',2);a52Line(g,[[b.x+r*.19,top],[X+r*.17,y]],'#f4dca5',2)
  for(let i=1;i<=8;i++){const k=i/8* v,x=mix47(b.x,X,k),Y=mix47(top,y,k);a52Line(g,[[x-r*.20,Y],[x+r*.20,Y]],'#e2c5b9',1.3)}
  for(const side of [-1,1])a52Poly(g,[[X,y-6],[X+side*r*.36,y-r*.39],[X+side*r*.31,y-r*.03],[X,y+4]],'#e8cef4ba','#fff2d5')
  if(!lead)a52Puffs(s,d.x,d.foot-12,q,['#e0b9ff','#ffe1a5','#fff4df'],r,33,61+j)
 })
})
a52PoseFrame('r10-0',(s,{p,q,lead,all,r})=>{
 const {g,a}=s,t=a52Ease(p)
 all.forEach((d,j)=>{
  const x=mix47(a.x,d.x,t),y=mix47(a.foot,d.foot,t)
  for(let i=0;i<4;i++)a52Curve(g,x-r*.85,y+i*4,[[x-r*.32,y+i*4-r*.16,x+r*.32,y+i*4-r*.16,x+r*.85,y+i*4]],null,i%2?'#e8b884':'#784f41',1.4)
  for(let i=0;i<9;i++){
   const z=(i-4)/4,k=a52Ease((p-i*.027)*1.4),X=x+z*r*.75,Y=y-(5+i%3*6)*k
   a52Line(g,[[X,y],[X-2,Y],[X+r*.08,Y-r*.20*k]],'#81b567',1.3)
   a52Curve(g,X-2,Y,[[X-r*.28,Y-r*.03,X-r*.11,Y-r*.32,X+r*.08,Y-r*.24],[X+r*.12,Y-r*.11,X+r*.08,Y-r*.04,X-2,Y]],i%2?'#b9d868':'#80b27c','#cdf5ad',.75)
  }
  if(!lead)a52Puffs(s,d.x,d.foot-10,q,['#cde48b','#ffe4ac','#78af74'],r*.90,19,j+53,-12)
 })
})
a52PoseFrame('r10-1',(s,{p,q,lead,foes,r,dir})=>{
 const {g,a,b}=s,t=a52Ease((p-.17)/.83),head=mix47(a.x,b.x,t)
 for(let i=0;i<4;i++){
  const x=head-dir*r*(.72+i*.40),y=mix47(a.foot,b.foot,t)+i%2*r*.17,Y=y-r*(.38+i*.012)
  // Hooved silhouettes, not projectiles: shoulders, horn arcs and alternating leg extension.
  a52Poly(g,[[x-dir*r*.42,Y],[x+dir*r*.18,Y-r*.08],[x+dir*r*.29,Y-r*.31],[x+dir*r*.51,Y-r*.4],[x+dir*r*.56,Y-r*.23],[x+dir*r*.37,Y-r*.14],[x+dir*r*.42,Y+r*.11],[x-dir*r*.38,Y+r*.13]],'#625064c3','#e9c78b')
  for(let j=0;j<4;j++){const X=x+dir*r*(j*.19-.29),swing=Math.sin((p+q)*29+j*2+i)*r*.17;a52Line(g,[[X,Y],[X+swing*.52,Y+r*.18],[X+swing,y]],'#d1aa7a',2.1)}
  a52Curve(g,x+dir*r*.31,Y-r*.33,[[x+dir*r*.18,Y-r*.49,x+dir*r*.23,Y-r*.53,x+dir*r*.41,Y-r*.48]],null,'#ffe5aa',1.6)
 }
 if(!lead)foes.forEach((d,j)=>{dust47(s,d.x,d.foot,q,19,'#d3997077');a52Puffs(s,d.x,d.foot-r*.14,q,['#e2ad81','#ffe2a7','#af8280'],r*.91,21,79+j)})
})
a52PoseFrame('r11-0',(s,{p,q,lead,all,r})=>{
 const {g,a}=s,t=a52Ease(p),xs=all.map(d=>d.x),x=(Math.min(...xs)+Math.max(...xs))*.5,y=Math.max(...all.map(d=>d.foot)),R=Math.max(r*1.16,(Math.max(...xs)-Math.min(...xs))*.62)
 const top=y-r*(.34+1.15*t)
 a52Poly(g,[[x-R,y-r*.47],[x-R*.74,y-r*.09],[x+R*.66,y],[x+R,y-r*.46],[x+R*.74,top+r*.61],[x-R*.73,top+r*.61]],'#593b3ed4','#e7b18a',2.6)
 a52Poly(g,[[x-R*.57,top+r*.61],[x-R*.56,top+r*.32],[x-R*.33,top],[x+R*.50,top],[x+R*.71,top+r*.34],[x+R*.64,top+r*.63]],'#88563e','#ffca8c',2)
 for(let i=0;i<5;i++)a52Line(g,[[x-R*(.83-i*.03),top+r*(.64+i*.115)],[x+R*(.85-i*.02),top+r*(.64+i*.115)]],'#e4af748d',1.2)
 for(let i=0;i<3;i++)a52Dot(g,x+(i-1)*r*.62,top+r*.32,3,3.7,a52Ink)
 for(let i=0;i<3;i++)a52Wave(g,x,y+i*r*.11,R*(.89+q*.26),r*.11,'#a4e8e8',p*11+q*9+i*2)
 if(!lead)a52Puffs(s,x,y-r*.12,q,['#8ec9da','#d2f9e8','#ce9d72'],R*.76,28,101,25)
})
a52PoseFrame('r11-1',(s,{p,q,lead,all,r,dir})=>{
 const {g,a}=s,v=lead?a52Ease(p):1-q,d=all.find(x=>x!==a)||a
 const x=mix47(a.x,d.x,v)+dir*Math.sin(v*Math.PI)*r*.55,y=mix47(a.head,d.head,v)-Math.sin(v*Math.PI)*r*1.34,W=r*.48,flap=Math.sin((p+q)*33)
 for(const side of [-1,1])a52Curve(g,x,y,[[x+side*W*.35,y-W*.33,x+side*W*.64,y-W*(.71+.69*flap),x+side*W,y-W*(.8+.83*flap)],[x+side*W*.94,y-W*.1,x+side*W*.63,y+W*.28,x,y+W*.23]],'#e8e9df','#b0cdd0',1.2)
 a52Curve(g,x-dir*W*.38,y+W*.3,[[x-dir*W*.16,y-W*.18,x+dir*W*.49,y-W*.28,x+dir*W*.40,y-W*.07],[x+dir*W*.51,y+W*.18,x+dir*W*.18,y+W*.22,x-dir*W*.38,y+W*.3]],'#fff2d6','#a2c3c3',1)
 a52Line(g,[[x+dir*W*.34,y],[x+dir*W*.67,y+W*.15],[x+dir*W*.94,y+W*.27]],'#92b66b',1.65)
 for(let j=0;j<3;j++)a52Dot(g,x+dir*W*(.65+j*.1),y+W*(.12+j*.043),3,1.1,'#b4cd74')
 if(!lead)all.forEach((d,j)=>a52Puffs(s,d.x,d.head,q,['#fff9d8','#cceaba','#83bfc2'],r*.68,17,j+93,-20))
})
