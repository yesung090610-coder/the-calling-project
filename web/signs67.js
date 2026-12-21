// t=1 is the authoritative combat hit, independent of playback speed.
let signsGPU67
const beasts67=typeof Image==='function'?new Image():null
if(beasts67)beasts67.src='beasts67.webp'
const fragment67=fragment66.slice(0,fragment66.indexOf('void main'))+`
uniform float signId;
float halo(float d,float w){return w/(w+abs(d));}
void main(){
 float k=signId;
 vec2 scale=vec2(aspect,1.),p=(uv-aim)*scale;
 float r=length(p),a=atan(p.y,p.x+.00001),y=uv.y,x=p.x;
 float surge=smoothstep(.28,1.,t),age=max(t-1.,0.),hit=exp(-age*11.)*step(1.,t);
 float m=sea(p*3.+vec2(.4*t,-t*1.7));
 float n=sea(p*7.+m*2.-vec2(t,t*.3));
 vec3 gold=vec3(1.,.64,.22),ice=vec3(.23,.76,1.),red=vec3(1.,.09,.04);
 vec3 col=vec3(.012,.014,.052),ink=gold;
 float alpha=.68;
 if(k<.5){
  float level=.14+.54*surge+.16*(m-.5)+.045*sin(x*10.-t*12.);
  float d=level-y;
  float waves=sea(vec2(x*4.-t*2.,d*29.)+n*2.);
  col+=red*(.14*m+halo(d,.012)+.32*halo(x,.035)*m);
  if(d>0.){
   col+=vec3(.25,.0,.04)+red*(waves*.62)+vec3(1.,.52,.38)*pow(waves,7.)*6.;
   alpha=.94;
  }
  col+=vec3(1.,.45,.25)*halo(length(vec2(x,y-.78))-.095,.006);
  ink=red;
 }else if(k<1.5){
  vec2 lake=vec2(x,(y-.24)*3.);
  float ripples=sin(length(lake)*42.-t*24.+m*3.);
  ink=vec3(.48,1.,.33);
  col+=mix(vec3(.01,.48,.38),ink,n)*(.33*m+.9*pow(n,3.)+smoothstep(.7,1.,ripples)*max(0.,.48-y));
 }else if(k<2.5){
  float fissure=abs(sin(10.*a+4.*n+3.*r));
  col+=gold*(.48*m+halo(fissure,.037)*smoothstep(.0,.6,1.-r)*surge+pow(n,4.));
 }else if(k<3.5){
  ink=vec3(.34,.73,.89);
  float spiral=sin(a*5.+r*18.+n*4.+t*12.);
  col+=ink*(.35*m+pow(n,3.)+.27*spiral)*halo(r-.31,.23);
 }else if(k<4.5){
  ink=vec3(.59,1.,.48);
  col+=ink*(m*.32+smoothstep(.45,.85,n)*(.95-y)+halo(y-.13-m*.27,.035)*.52);
 }else if(k<5.5){
  ink=vec3(1.,.14,.53);
  float veins=abs(sin(n*9.+m*8.-t*6.+r*8.));
  col+=ink*(pow(n,3.)+.7*halo(veins,.06)+halo(r-.23-.05*sin(a*7.+t*6.),.009))*halo(r,.4);
 }else if(k<6.5){
  float bolt=abs(x+(noise(vec2(y*12.,floor(t*17.)))-.5)*.23+(.5-n)*.13);
  ink=mix(ice,gold,surge);
  col+=ice*(m*.65+halo(bolt,.009)*smoothstep(.19,.45,y)*1.9);
  col+=mix(red,gold,n)*smoothstep(.27,.69,n-y*.8+surge*.31)*1.55;
 }else if(k<7.5){
  float wind=sea(vec2(x*1.6-t*4.,y*16.+m*4.));
  col+=gold*(wind*wind*1.6+halo(y-.46-.21*x,.12)*m);
 }else if(k<8.5){
  float radius=.07+.26*surge;
  float d=r-radius;
  ink=vec3(.68,.48,1.);
  col+=step(0.,d)*(ink*(halo(d,.028)+pow(n,4.))+gold*halo(d,.005)*2.3+ink*pow(noise(vec2(a*37.,t)),4.)*halo(d,.15));
  alpha=.97;
 }else if(k<9.5){
  float beam=abs(x)+.06*(n-.5);
  col+=gold*(halo(beam,.011+surge*.035)*1.8+halo(r-.32,.006)+halo(r-.36,.003)+.25*m);
  col+=vec3(1.,.89,.65)*pow(noise(vec2(x*28.,t)),4.)*surge;
 }else{
  ink=vec3(.09,1.,.61);
  float coil=abs(sin(3.*a+20.*r+t*9.+m*3.));
  col+=ink*(.4*n*n+.72*halo(coil,.065)*halo(r-.28,.23));
  alpha=.55;
 }
 col+=(ink+.32)*hit*(halo(r-age*2.5,.019)+.23/(r+.13));
 gl_FragColor=vec4(col,alpha*smoothstep(.0,.32,t)*(1.-smoothstep(1.04,1.34,t)));
}`

function score67(k,hit,pace){
 if(!s.fx||!window.AudioContext)return
 const bus=audioBus??=new AudioContext(),out=bus.createGain(),start=bus.currentTime
 if(bus.state==='suspended')bus.resume()
 out.connect(typeof battleSoundOut105==='function'?battleSoundOut105(bus):bus.destination)
 function sweep(offset,hz,to,len,amp,wave='sine'){
  const osc=bus.createOscillator(),gain=bus.createGain(),at=start+offset*hit/pace,end=at+len/pace
  osc.type=wave;osc.frequency.setValueAtTime(hz,at);osc.frequency.exponentialRampToValueAtTime(to,end)
  gain.gain.setValueAtTime(.0001,at);gain.gain.linearRampToValueAtTime(amp,at+.022)
  gain.gain.exponentialRampToValueAtTime(.0001,end)
  osc.connect(gain);gain.connect(out);osc.start(at);osc.stop(end)
 }
 const root=[98,196,247,153,73,117,196,110,55,147,330][k]
 sweep(.06,root,root*.5,hit,.084,'triangle')
 if([1,2,3,7].includes(k))for(let i=0;i<13;i++)sweep(.27+i*.054,root*(1+i%3),k===1?65:root*1.6,.22,.014,'sawtooth')
 else if(k===6||k===10)for(let i=0;i<7;i++)sweep(.52+i*.067,1600+i*110,83,.25,.028,'triangle')
 else for(let i=0;i<4;i++)sweep(.22+i*.16,root*[1,1.5,2,3][i],root*2,.78,.046)
 sweep(1,k===10?420:145,k===10?68:32,k===10?.18:.62,k===8?.07:.16)
 if(k===6)for(let j=0;j<3;j++)sweep(.93+j*.05,690+j*230,116,.16,.04,'triangle')
 if(k===9)sweep(.86,294,293,.83,.062)
 if(k===10)sweep(.74,2200,590,.39,.018,'sawtooth')
 return ()=>out.disconnect()
}

function signs67(host,actor,target,c,k,pace,timing){
 const {g,w,h,ax,ay,bx,by,aw}=c,[,hit,end]=timing
 const low=localStorage.getItem('sea66')==='low'
 const gpu=low?null:(signsGPU67??=surface66(fragment67,()=>{signsGPU67=null}))
 const root=document.createElement('div');root.className='sea66'
 root.setAttribute('aria-hidden','true')
 if(gpu){
  const d=Math.min(1.5,Math.sqrt(610000/(w*h)))
  gpu.canvas.width=Math.round(w*d);gpu.canvas.height=Math.round(h*d)
  root.append(gpu.canvas)
 }
 host.append(root)
 const tone=k===10?'#71ffb8':calamities45[k][1]
 const title=document.createElement('div')
 title.className='cut66 moses139 '+(k===10?'serpent139':'plague139');title.style.fontSize=Math.min(h*.123,w*.047)+'px'
 title.style.setProperty('--aura',tone)
 title.innerHTML='<div><small>MOSES　✦　'+(k===10?'EXODUS 04':'열 가지 재앙 · '+(k+1))+'</small><strong>'+(k===10?mosesName45(0,aw):calamities45[k][0])+'</strong><span>'+(k===10?'출애굽기 4장':'출애굽기 7–12장')+'</span></div>'
 root.append(title)
 const cam=host.animate?.([{scale:'1'},{scale:'1.045',offset:.57},{scale:'1.092',offset:.714},{scale:'1.092',offset:.75},{scale:'1.04',translate:'-.65% .8%',offset:.79},{scale:'1.02',translate:'.42% -.5%',offset:.83},{scale:'1',translate:'0 0'}],{duration:hit*1.4/pace})
 const strike=target.animate?.([{offset:.713,filter:'brightness(1)'},{offset:.73,filter:'brightness(3)',rotate:'9deg'},{offset:.78,filter:'brightness(2)',rotate:'9deg'},{filter:'brightness(1)',rotate:'0deg'}],{duration:hit*1.4/pace})
 let stop
 try{stop=score67(k,hit/1000,pace)}catch{}
 function sprite(i,x,y,size,angle=0){
  g.save();g.translate(x,y);g.rotate(angle)
  g.drawImage(beasts67,i%3*512,Math.floor(i/3)*512,512,512,-size/2,-size/2,size,size);g.restore()
 }
 function ring(x,y,r,color,width){
  g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.strokeStyle=color;g.lineWidth=width;g.stroke()
 }
 const gem=actor.querySelector?.(".spark71")
 const start=performance.now()
 function frame(now){
  const ms=(now-start)*pace,t=ms/hit
  if(ms>=end||!host.isConnected||host.closest('dialog:not([open])')||gpu&&gpu.canvas.parentNode!==root){
   root.remove();g.canvas.remove();cam?.cancel();strike?.cancel();stop?.();return
  }
  title.style.opacity=smooth45(t/.14)*(1-smooth45((t-.33)/.19))
  title.style.clipPath='inset('+((1-smooth45(t/.13))*49)+'% '+(smooth45((t-.38)/.14)*100)+'% 0 0)'
  g.clearRect(0,0,w,h);g.save()
  const fade=1-smooth45((t-1.04)/.33),grow=smooth45((t-.17)/.56),rush=smooth45((t-.73)/.27)
  g.globalAlpha=fade
  if(gpu)gpu.draw(t,bx/w,by/h,aw,k)
  else{g.fillStyle='#03091db5';g.fillRect(0,0,w,h)}
  let sx=ax,sy=ay
  if(gem||actor.tip143){
   const r=actor.tip143?.()||gem?.getBoundingClientRect(),box=g.canvas.getBoundingClientRect()
   if(box.width&&box.height&&r?.width){
    sx=(r.left+r.width/2-box.left)*w/box.width
    sy=(r.top+r.height/2-box.top)*h/box.height
    mistM45(g,sx,sy,h*.14*grow*(1-rush),tone)
   }
  }
  const ready=beasts67?.naturalWidth>0
  if(!ready||(!gpu&&[0,5,6,8,9].includes(k))){
   if(k===10)snakeDraw45(c,t*.41)
   else calamityDraw45(c,t*.55,k)
  }else if(k===10){
   const size=h*(.36+.1*rush)*grow,x=sx+(bx-sx-size*.31)*rush,y=sy-h*.14*grow+(by-sy+h*.16)*rush
   for(let i=65;i>=0;i--){
    const u=i/65,px=x-size*.12-u*(x-sx)+Math.sin(u*10+t*8)*size*.19*u*(1-u),py=y+size*.31*(1-u)+(sy-y)*u+Math.sin(u*5)*size*.18
    const r=size*(.101-.072*u)
    ellipseM45(g,px,py,r,r,i%5?'#065040':'#d7ae43')
    ellipseM45(g,px-r*.28,py-r*.41,r*.45,r*.23,'#8beaa883')
   }
   sprite(0,x,y,size,-.16+.45*rush)
  }else if(k===4){
   g.globalAlpha=fade*grow;sprite(4,bx,by-h*.09,h*(.55+.28*rush),Math.sin(t*6)*.045)
  }else if([1,2,3,7].includes(k)){
   const count=[0,24,85,68,0,0,0,55][k]
   for(let i=0;i<(low?count*.5:count);i++){
    const u=rng45(i,2),v=rng45(i,4),a=i*2.4+t*(5+u*7),p=clamp45((t-.16-v*.35)*1.65)
    const z=h*(.046+u*u*.13)*smooth45(p*6)
    if(k===1)sprite(1,w*(p*.85+u*.4-.2),h*(.91-v*.18-(.28+.27*u)*Math.abs(Math.sin(p*8))),z*1.38,.65*Math.sin(p*16-1.57))
    if(k===2)sprite(2,bx+(u-.5)*w*(1-p*.88),h+(by-h)*p+Math.sin(a)*h*.16,z*.45,a*.13)
    if(k===3)sprite(3,bx+Math.cos(a)*w*(.14+.45*v)*(1-.78*p),by+Math.sin(a)*h*(.16+v*.46)*(1-.5*p),z*.85,Math.sin(a)*.62)
    if(k===7)sprite(5,w*(t*1.52+u-.99),h*(v+.11*Math.sin(a)),z*1.35,-.25+.22*Math.sin(a))
   }
  }
  g.globalCompositeOperation='lighter'
  if(k===6)for(let i=0;i<46;i++){
   const q=(t*2+rng45(i))%1,x=i? w*(rng45(i,2)+.16-.34*q):bx+(1-rush)*h*.29,y=i?q*h:by-(1-rush)*h
   const r=h*(i?.006+.013*rng45(i,5):.081)
   lineM45(g,[[x+r,y-r*4],[x,y]],i%3?'#7ccfff96':'#ff711e',r)
   mistM45(g,x,y,3*r,i%3?'#80cfff':'#ff6900');ellipseM45(g,x,y,r,r,'#fff7dd')
  }
  if(k===5||k===9)for(let i=0;i<12;i++){
   const a=i*.524+t,r=h*(.34-.21*rush),x=bx+Math.cos(a)*r,y=by+Math.sin(a)*r
   if(k===5)mistM45(g,x,y,h*.084*grow,'#f63378')
   else lineM45(g,[[x,y],[bx+Math.cos(a)*r*.82,by+Math.sin(a)*r*.82]],'#ffe490',2)
  }
  if(k===9){ring(bx,by,h*.34,'#ffe89c',2);ring(bx,by,h*.36,'#ffd580',1)}
  if(t>=1){
   const u=clamp45((t-1)*2.9)
   verdict138(c,k,u,tone,low)
  }
  g.restore();requestAnimationFrame(frame)
 }
 requestAnimationFrame(frame)
}
function picker67(kind,k){
 return '<div class="pick67">'+['지팡이의 뱀','갈라진 홍해',...calamities45.map(row=>row[0])].map((name,i)=>
  '<button style="--gem:'+(i<2?['#69dbc4','#76cfff'][i]:calamities45[i-2][1])+'" aria-pressed="'+(i<2?kind===i:kind===2&&k===i-2)+'" onclick="watchMoses45('+(i<2?i:'2,'+(i-2))+')">'+(i<2?'':(i-1)+' ')+name+'</button>').join('')+'</div>'
}
function verdict138(c,k,p,tone,low){
 const {g,h,bx,by}=c,R=h*.37,e=1-(1-p)**3
 g.save();g.translate(bx,by);g.globalAlpha*=1-p
 const oval=(x,y,a,b,color,width)=>{
  g.beginPath();g.ellipse(x,y,a,b,0,0,Math.PI*2);g.strokeStyle=color;g.lineWidth=width;g.stroke()
 }
 if(k===10){
  for(const s of [-1,1])lineM45(g,[[s*R*.22,-R*.4],[s*R*.13,R*.18*e],[s*R*.1,R*.23*e]],'#fff7c3',4*(1-p))
  mistM45(g,0,0,R*.63,'#72ffaa')
 }else if(k===8){
  g.globalCompositeOperation='source-over'
  ellipseM45(g,0,0,R*(1-e),R*(1-e),'#09051e')
  oval(0,0,R*(1-e),R*(1-e),'#dfccff',2)
 }else if(k===9){
  for(const s of [-1,1])lineM45(g,[[s*R*.3*(1-e),-h],[0,0],[s*R*.06,h]],'#fff2bb',R*.085*(1-p))
  mistM45(g,0,0,R,'#ffbc64')
 }else for(let i=0;i<(low?12:24);i++){
  const a=i*2.4,v=rng45(i,17),x=Math.cos(a)*R*e,y=Math.sin(a)*R*e
  if(k===0)ellipseM45(g,x*1.4,y*.5-R*p*(1-p)*2,2+v*4,3+v*6,'#dd2445')
  if(k===1&&i<5)oval(Math.cos(a)*R*.66,v*R*.46,R*e*.55,R*e*.12,'#aaffba',2)
  if(k===2)lineM45(g,[[x*.22,y*.22],[x*v,y*v]],tone,1.2)
  if(k===3)ellipseM45(g,Math.sin(a+e*3)*R*v,y*.7,3,1.5,'#d4ff91')
  if(k===4&&i<7)mistM45(g,x*.92,-v*R*e,R*.38,'#dbb4888a')
  if(k===5&&i<9)oval(x*.57,y*.57,R*v*.21,R*v*.21,'#ff7979',2)
  if(k===6)lineM45(g,[[x*.58,y*.58],[x,y+R*p*p]],i%2?'#d3ffff':'#ff922d',2+v*4)
  if(k===7)lineM45(g,[[x-R*e,y],[x-R*e+R*.27,y-R*.08]],'#ffdd86',2.5)
 }
 g.restore()
}
