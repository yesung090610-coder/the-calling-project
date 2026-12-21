// Consecutive pairs follow the companion codex. A normalized time of one is contact.
const heroes69=[4,5,14,15,16,18,26,28,...paths70.map(row=>row[0])]
const keys69=['4b','4c','5b','5c','db','dc',...heroes69.slice(3).flatMap(i=>[0,1].map(k=>rosterKey51(i,k)))]
keys69.forEach((key,n)=>{
 const hit=[1760,2130,1680,1930,1850,2110,1930,1770,1830,1970,2200,1810,1730,2060,1790,1950][n]
 const contact=hit??(n<40?1640:1440)+(n%4)*65
 timing47[key]=[contact,contact+880]
})
let veil69
const fragment69=fragment66.slice(0,fragment66.indexOf('void main'))+`
uniform float signId;
float edge(float d,float w){return w/(w+abs(d));}
void main(){
 float k=signId;
 vec2 p=(uv-aim)*vec2(aspect,1.);
 float x=p.x,y=p.y,r=length(p),a=atan(y,x+.00001);
 float q=smoothstep(.26,.96,t),age=max(0.,t-1.),hit=step(1.,t)*exp(-age*8.);
 float f=sea(p*3.+vec2(.3*t,-t*1.2)),n=sea(p*8.+f*2.-t);
 vec3 gold=vec3(1.,.61,.18),ice=vec3(.13,.78,1.),pearl=vec3(1.,.92,.68);
 vec3 ink=gold,col=vec3(.016,.022,.09);
 if(k<.5){
  ink=vec3(.1,1.,.71);
  float stone=cos(12.*a+3.*t);
  col+=ice*(.34*f+pow(n,4.)+edge(r-.36*q,.01));
  col+=pearl*edge(r-.34*q-.03*stone,.006)+ink*pow(max(0.,stone),14.)*edge(r-.34*q,.05);
 }else if(k<1.5){
  float wave=fract((x-2.6*t)*2.3);
  col+=gold*(f*.46+edge(wave-.5,.05)*n+edge(y-.19*sin(7.*x-t*9.),.024));
  col+=vec3(1.,.29,.02)*pow(n,3.)*q;
 }else if(k<2.5){
  ink=ice;
  float water=sea(vec2(x*6.-4.*t,y*39.+n*3.));
  col+=ice*(water*.44+pow(water,6.)*3.);
  col+=pearl*edge(length(vec2(x,3.*y))-.69*q,.016);
 }else if(k<3.5){
  float dash=pow(noise(vec2(a*71.,r*2.+t*6.)),6.);
  col+=gold*(dash*2.+.37*f+edge(y+.17*x,.009)*q);
  col+=pearl*edge(r-.54*(1.-q),.008);
 }else if(k<4.5){
  ink=vec3(.43,.56,1.);
  vec2 pane=abs(vec2(x+.23*y,y));
  float glass=step(pane.x,.29)*step(pane.y,.42);
  col+=ink*(f*.68+glass*pow(n,2.)+edge(pane.x-.29,.007));
  col+=pearl*(edge(pane.x,.006)+edge(pane.y,.006))*glass+ice*pow(noise(vec2(pane.x*31.,t)),5.);
 }else if(k<5.5){
  float mane=sea(vec2(15.*a,r*5.-t*5.));
  col+=gold*(.23*f+edge(r-.27,.08)*mane*mane*3.+edge(r-.34,.004));
  col+=vec3(.36,.15,.81)*n*n;
 }else if(k<6.5){
  ink=ice;
  float wind=sea(vec2(x*2.+t*3.,y*13.+1.7*f));
  col+=ice*(wind*wind+.25*f+edge(x-.36*y+.21*n,.006));
  col+=pearl*pow(wind,6.)*3.;
 }else if(k<7.5){
  col+=gold*(f*.68+edge(y-.21*sin(x*5.-t*6.),.013));
  col+=pearl*pow(noise(vec2(x*18.-y*3.,t)),5.);
 }else if(k<8.5){
  col+=gold*(pow(n,3.)+edge(r-.3*q,.006)+edge(x,.022)*q);
  col+=vec3(.89,.31,.59)*edge(r-.28*q+.048*cos(a*8.+t*2.),.01);
 }else if(k<9.5){
  ink=vec3(1.,.13,.43);
  float folds=sea(vec2(x*11.+f*3.,y-t));
  col+=ink*(folds*folds+.26*f+edge(abs(x)-q*.62,.023));
  col+=gold*edge(abs(x)-q*.62+.08*n,.011);
 }else if(k<10.5){
  ink=vec3(1.,.16,.018);
  float fire=sea(vec2(8.*x,3.*y-t*6.)+f*2.);
  float flame=fire*.83+.35*q-abs(x)*1.55-.11*y;
  col+=ink*(.44*f+smoothstep(.18,.61,flame)*1.5)+gold*smoothstep(.46,.91,flame)*1.6;
  col+=pearl*edge(x+.11*(n-.5),.012)*q;
 }else if(k<11.5){
  ink=vec3(.42,1.,.38);
  col+=ink*(.43*f+pow(n,4.))+gold*pow(noise(vec2((x-y*.39)*18.,t)),4.);
 }else if(k<12.5){
  float arc=length(vec2(x,y*1.54));
  col+=gold*(.46*f+edge(arc-.42*q,.018)*smoothstep(-2.,1.,a+t*3.-3.));
  col+=vec3(1.,.26,.09)*pow(n,3.);
 }else if(k<13.5){
  float cracks=abs(sin(11.*a+4.*n+3.*r));
  col+=gold*(.43*f+edge(cracks,.047)*q+edge(abs(x)-.22,.009));
  col+=vec3(.9,.29,.12)*n*n;
 }else if(k<14.5){
  col+=gold*(.42*f+edge(abs(x)-.18,.014)+edge(r-.41*q,.009));
  col+=ice*pow(n,4.)+pearl*edge(y-.16,.009)*q;
 }else{
  ink=vec3(.49,1.,.64);
  col+=ink*(.34*f+pow(n,4.));
  col+=vec3(1.,.54,.72)*edge(r-.32*q-.08*cos(a*5.+t),.018);
 }
 col+=(ink+.26)*hit*(edge(r-age*1.94,.017)+.092/(r+.07));
 gl_FragColor=vec4(col,(.75+.12*awake)*smoothstep(.18,.43,t)*(1.-smoothstep(1.05,1.38,t)));
}`
function masonry69(g,x,y,h,t,gate){
 const show=smooth45((t-.32)/.21),fall=Math.max(0,t-.95)
 g.save();g.globalAlpha*=show*(1-smooth45(fall/.38))
 const w=h*.099,d=h*.068
 for(let j=0;j<9;j++)for(let i=-4;i<=4;i++){
  if(j===8&&i%2||gate&&Math.abs(i)<3&&j<6)continue
  const id=i+5+j*10,u=rng45(id,2),v=rng45(id,7)
  const time=Math.max(0,fall-.023*Math.abs(i)-v*.05)
  const dx=(i+(j%2)*.48)*w+time*h*(u-.5)*2.9
  const dy=(4-j)*d+h*(5*time*time-time*v*1.18)-(gate?.14*h*show:0)
  g.save();g.translate(x+dx,y+dy);g.rotate((u-.5)*time*14)
  const grad=g.createLinearGradient(0,-d*.5,0,d*.5)
  grad.addColorStop(0,'#fff1ab');grad.addColorStop(.14,u>.5?'#d4aa72':'#c89767');grad.addColorStop(1,'#674133')
  g.fillStyle=grad;g.strokeStyle='#482c26';g.lineWidth=1
  g.fillRect(-w/2,-d/2,w,d);g.strokeRect(-w/2,-d/2,w,d)
  if(t>.76)lineM45(g,[[-w*.4,0],[0,d*(v-.5)],[w*.22,0],[w*.44,d*.46]],'#ffe8a0',1.3)
  g.restore()
 }
 if(gate)for(const side of [-1,1]){
  g.save();g.translate(x+side*(w*1.24+fall*h*.76),y-h*(.09+.32*Math.sin(fall*8)));g.rotate(side*fall*4)
  g.fillStyle='#532d22';g.fillRect(-w*1.25,-d*3,w*2.5,d*6)
  for(let i=-2;i<=2;i++)lineM45(g,[[i*w*.5,-d*3],[i*w*.5,d*3]],'#98612e',w*.33)
  for(let j=-2;j<=2;j+=2)lineM45(g,[[-w*1.2,j*d],[w*1.2,j*d]],'#ffcb6e',d*.28)
  g.restore()
 }
 g.restore()
}
function legend69(stage,c,n,pace,hit,end){
 const {g,w,h,a,b,team,awake}=c,i=Math.floor(n/2),id=heroes69[i],key=keys69[n]
 const path=paths70[i-8],kit=rosterCues51[key]?.kit
 const motif=path?.[1+n%2],shade=path?shapes70.indexOf(motif):n
 const support=kit?!kit[2]:[0,4].includes(n)
 const rgb=path?kit[7].slice(1).match(/../g).map(v=>parseInt(v,16)/255):null
 const {x,y}=support&&team.length?team.reduce((v,p)=>({x:v.x+p.x/team.length,y:v.y+p.y/team.length}),{x:0,y:0}):b
 const low=localStorage.getItem('sea66')==='low'
 const gpu=low?null:path?(pathsGPU70??=surface66(fragment70,()=>{pathsGPU70=null})):(veil69??=surface66(fragment69,()=>{veil69=null}))
 const root=document.createElement('div');root.className='sea66'
 root.setAttribute('aria-hidden','true')
 if(gpu){
  const d=Math.min(1.5,Math.sqrt(610000/(w*h)))
  gpu.canvas.width=Math.round(w*d);gpu.canvas.height=Math.round(h*d)
  root.append(gpu.canvas)
 }
 const cut=document.createElement('div');cut.className='cut66 reveal69'
 cut.style.fontSize=Math.min(w*.043,h*.13)+'px'
 cut.style.setProperty('--portrait',portrait69(i))
 cut.style.setProperty('--strip',(i%4)*100/3+'%')
 cut.innerHTML='<div><small>SSR　·　'+['JOSHUA','DAVID','DANIEL','PAUL','ESTHER','ELIJAH','SAMSON','AARON'][i]+'</small><strong>'+stageNames47[key]+'</strong><span>'+ (awake?'각성　✦　':'')+['여호수아','다윗','다니엘','바울','에스더','엘리야','삼손','아론'][i]+'</span></div>'
 if(path){
  cut.className+=' path70'
  cut.style.cssText=face70(i-8)+';font-size:'+Math.min(w*.043,h*.13)+'px'
  cut.innerHTML='<div><small>'+(i<20?'SR':'R')+'　·　'+kit[8]+'</small><strong>'+kit[0]+'</strong><span>'+(awake?'각성　✦　':'')+allies[id][0]+'</span></div>'
 }
 if(id===5){
  cut.className+=' elah135'
  cut.innerHTML='<div><small>DAVID　✦　다윗</small><strong>'+stageNames47[key]+'</strong><span>'+(awake?'각성　✦　':'')+(key==='5c'?'사무엘상 17장 49절':'사무엘상 17장 40절')+'</span></div>'
 }
 root.append(cut);stage.append(root)
 const camera=stage.animate?.([{scale:'1'},{scale:'1.025',offset:.25},{scale:'1',offset:.42},
  {scale:support?'1.025':'1.07',offset:.714},{scale:'1.045',translate:support?'0 0':'-.8% .85%',offset:.75},
  {scale:'1.03',translate:support?'0 0':'.5% -.42%',offset:.79},{scale:'1',translate:'0 0'}],{duration:hit*1.4/pace})
 const notes=[]
 if(s.fx&&window.AudioContext){
  const base=[196,146,247,147,294,110,82,330][i%8]
  for(const [j,ratio] of (support?[1,1.25,1.5,2]:[1,1.5,1,.5]).entries()){
   notes.push(setTimeout(()=>{if(s.fx&&root.isConnected&&!stage.closest('dialog:not([open])'))noteHz(base*ratio,.52/pace,.036)},hit*(.06+.21*j)/pace))
  }
 }
 function paint(ms){
  const t=ms/hit,age=clamp45((ms-hit)/(end-hit))
  cut.style.opacity=smooth45(t/.067)*(1-smooth45(key[0]==='5'?(t-.205)/.095:(t-.32)/.13))
  cut.style.clipPath='inset('+45*(1-smooth45(t/.1))+'% 0)'
  if(gpu&&gpu.canvas.parentNode===root)gpu.draw(t,x/w,y/h,awake,shade,rgb)
  if(t<.34)return
  g.save();g.globalAlpha*=smooth45((t-.34)/.17)*(1-smooth45(age))
  if(n===1||n===13)masonry69(g,x,y,h,t,n===13)
  const petals=[8,9,11,15].includes(n)||['leaf','palm','wheat','veil'].includes(motif),fire=n===10||motif==='torch'
  const ink=path?kit[7]:['#90ffeb','#ffe199','#aef5ff','#ffd180','#aacaed','#ffc457','#77d7ff','#fff4bd','#ffd883','#fb629b','#ff8532','#c6ed86','#ffc28a','#d4ac7d','#ffe2a2','#ffdef0'][n]
  for(let j=0;j<(low?24:74);j++){
   const u=rng45(j,i),v=rng45(j,7),z=(v+t*.88)%1,theta=j*2.4+t*3
   const px=fire?x+(u-.5)*h*(.26+z):petals?w*u+h*.085*Math.sin(theta):x+Math.cos(theta)*h*(.08+.58*v)*(1+age)
   const py=fire?h*(1-z):petals?z*h:y+Math.sin(theta)*h*(.08+.42*v)*(1+age)
   const r=h*(.003+.005*u)
   g.save();g.translate(px,py);g.rotate(theta)
   if(petals)ellipseM45(g,0,0,r*2.45,r,ink)
   else if(fire){mistM45(g,0,0,4*r,ink);ellipseM45(g,0,0,r,r,'#fff8bd')}
   else lineM45(g,[[0,0],[r*(1+age*9),0]],ink,1+u)
   g.restore()
  }
  g.restore()
 }
 return {paint,cleanup(){root.remove();camera?.cancel();notes.forEach(id=>clearTimeout(id))}}
}
const portrait69=i=>'url(legends'+(i<4?'A':'B')+'69.webp)'
function back69(box){
 if(typeof exhibition56==='undefined'||!exhibition56)return
 const back=box.querySelector('header button')
 if(back){back.onclick=()=>hall70();back.textContent='목록';back.ariaLabel='스킬 전시관으로 돌아가기'}
 box.scrollTop=0
}

// Keep ordinary attacks short. The leading tip reaches the target on the hit frame.
function trace69({a,b,g,h},id,ms,hit){
 const i=heroes69.indexOf(id)%8
 if(i<0||ms>hit+245)return
 const palette=['#7affdb','#ffbe65','#9ea7ff','#83daff','#ff8dc7','#ff7334','#ffac61','#adff97']
 const u=clamp45(ms/hit),tail=clamp45((ms-hit)/245),color=palette[i]
 const path=p=>{
  const bend=Math.sin(p*Math.PI)
  return [a.x+(b.x-a.x)*p,a.y+(b.y-a.y)*p+h*bend*[-.09,-.24,.09,-.06,.08,-.12,-.18,-.09][i]+(i===3||i===7?h*.07*bend*Math.sin(p*11):0)]
 }
 g.save();g.globalAlpha=1-tail;g.globalCompositeOperation='lighter'
 const trail=Array.from({length:18},(_,j)=>path(Math.max(0,u-(1-tail)*j*.024)))
 lineM45(g,trail,color+'65',h*.035);lineM45(g,trail,color,h*.009)
 const [x,y]=trail[0]
 mistM45(g,x,y,h*.086,color)
 for(let j=0;j<10;j++){
  const angle=j*Math.PI/5+u*2,r=h*(.033+.16*tail)
  const px=x+r*Math.cos(angle),py=y+r*Math.sin(angle)
  if(i===4||i===7)ellipseM45(g,px,py,h*.011,h*.006,color)
  else lineM45(g,[[px,py],[px+r*.44*Math.cos(angle),py+r*.44*Math.sin(angle)]],j%2?color:'#fff0ca',1.5)
 }
 g.restore()
}
