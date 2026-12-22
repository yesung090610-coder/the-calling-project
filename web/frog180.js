// Art is packed on white. Key it once at decode time, keeping the cream belly.
const frogSheets180=new WeakMap()
function frogSheet180(img){
 if(!img?.naturalWidth)return
 if(frogSheets180.has(img))return frogSheets180.get(img)
 const c=document.createElement('canvas')
 c.width=img.naturalWidth;c.height=img.naturalHeight
 const g=c.getContext('2d')
 g.drawImage(img,0,0)
 const pixels=g.getImageData(0,0,c.width,c.height),p=pixels.data
 for(let i=0;i<p.length;i+=4){
  const white=Math.min(p[i],p[i+1],p[i+2])
  if(white>217)p[i+3]=Math.min(p[i+3],(248-white)*8)
 }
 g.putImageData(pixels,0,0);frogSheets180.set(img,c)
 return c
}
function frogPlan180(pace){
 const cut=typeof cutEnabled160==='undefined'||cutEnabled160
 let low=false
 try{low=localStorage.getItem('sea66')==='low'}catch{}
 const hit=cut?4100:2080,images={}
 for(const key of cut?['hop','crown','bank','prophet','views']:['hop','crown']){
  const img=images[key]=loadArt165('frog'+key,180)
  if(key==='hop'||key==='views')img?.decode?.().then(()=>frogSheet180(img)).catch(()=>{})
 }
 const rig=!low&&typeof frogLayer181==='function'
 return {frog:true,hit,cut,low,images,rig,pace,end:hit+900,clock:{clipMs(ms){
  const t=ms*pace
  return t<hit?2320*t/hit:Math.min(3220,2320+t-hit)
 }}}
}
function frogVoice180(pace,land){
 if(typeof audioBus==='undefined'||!audioBus)return
 const b=audioBus,t=b.currentTime,out=typeof battleSoundOut105==='function'?battleSoundOut105(b):b.destination
 for(let i=0;i<(land?1:4);i++){
  const a=t+i*.052/pace,span=(land?.24:.068)/pace,o=b.createOscillator(),g=b.createGain()
  o.type=land?'sine':'triangle'
  o.frequency.setValueAtTime(land?176:450-34*i,a)
  o.frequency.exponentialRampToValueAtTime(land?51:170,a+span)
  g.gain.setValueAtTime(.0001,a);g.gain.linearRampToValueAtTime(land?.1:.035,a+span*.1)
  g.gain.exponentialRampToValueAtTime(.0001,a+span)
  o.connect(g);g.connect(out);o.start(a);o.stop(a+span)
 }
 if(!land)return
 const n=b.createBufferSource(),g=b.createGain(),f=b.createBiquadFilter()
 n.buffer=b.createBuffer(1,Math.ceil(b.sampleRate*.36/pace),b.sampleRate)
 const data=n.buffer.getChannelData(0)
 for(let i=0;i<data.length;i++)data[i]=(Math.random()*2-1)*(1-i/data.length)**3
 f.type='bandpass';f.frequency.setValueAtTime(800,t);f.frequency.exponentialRampToValueAtTime(4600,t+.32/pace)
 g.gain.value=.18;n.connect(f);f.connect(g);g.connect(out);n.start()
}
function frogDraw180(host,c,plan){
 const {g,w,h,ax,ay,bx,by,target}=c,{hit,end,pace,low,cut,images:I}=plan
 const rig=plan.rig?frogLayer181(host,c):null
 const start=performance.now(),u=Math.min(w*.56,h),tau=Math.PI*2
 const clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)}
 const box=host.getBoundingClientRect(),marks=[]
 for(const el of [target,...(plan.others||[]).map(k=>host.querySelector('[data-enemy="'+k+'"]'))]){
  if(!el||el.hidden)continue
  const b=(el.firstElementChild||el).getBoundingClientRect()
  if(b.width&&box.width)marks.push([(b.left+b.width*.5-box.left)*w/box.width,Math.min(.91*h,(b.top+b.height*.93-box.top)*h/box.height)])
 }
 if(!marks.length)marks.push([bx,Math.min(.9*h,by+.13*u)])
 const rear=g.canvas.cloneNode(false)
 rear.style.zIndex='3';host.append(rear)
 const back=rear.getContext('2d')||g
 if(back!==g)back.scale(rear.width/w,rear.height/h)
 function oval(ctx,x,y,r,alpha){
  ctx.save();ctx.globalAlpha*=alpha;ctx.fillStyle='#0d2424'
  ctx.beginPath();ctx.ellipse(x,y,r,r*.22,0,0,tau);ctx.fill();ctx.restore()
 }
 function water(ctx,x,y,size,age,seed){
  if(age<0||age>=620)return
  const t=age/620,R=size*(.22+.78*Math.sqrt(t))
  ctx.save();ctx.globalAlpha*=1-ease((t-.32)/.68)
  ctx.strokeStyle='#afffff';ctx.lineWidth=Math.max(1,size*.012)
  for(const s of [1,.78]){
   ctx.beginPath();ctx.ellipse(x,y,R*s,R*.24*s,0,0,tau);ctx.stroke()
  }
  const H=size*(.15+.78*Math.sin(Math.PI*Math.sqrt(t)))
  if(I.crown?.naturalWidth)ctx.drawImage(I.crown,x-R,y-H*.61,R*2,H)
  ctx.fillStyle='#c8ffff'
  for(let j=0;j<(low?6:16);j++){
   const a=seed+j*2.4,dy=t*(1.8*t-1.4-.8*Math.sin(j*13))
   if(dy>0)continue
   ctx.beginPath();ctx.ellipse(x+Math.cos(a)*R,y+size*dy,size*.012,size*.026,Math.cos(a),0,tau);ctx.fill()
  }
  ctx.restore()
 }
 // Per-pose registration points in the 320-square cells, measured at the feet.
 const feet=[276,274,272,292,303,261,266,287,274,271,274,272]
 function hop(ctx,x0,y0,x1,y1,size,alt,age,flight,seed,key=null,sceneSpace=null){
  if(age< -200||age>flight+490)return
  const p=clamp(age/flight),arc=4*p*(1-p),land=age-flight
  const x=x0+(x1-x0)*p,y=y0+(y1-y0)*p
  // Keep the head inside the frame even on the back row.
  alt=Math.min(alt,Math.max(0,(y0+y1)*.5-size*.84))
  const frame=age<0?Math.floor(clamp((age+200)/200)*2.99):land>=0?Math.min(11,8+Math.floor(land/68)):Math.min(7,3+Math.floor(p*5))
  const sheet=frogSheet180(I.hop),alpha=ease((age+200)/105)*(1-ease((land-225)/265))
  ctx.save();ctx.globalAlpha*=alpha
  const scale=size*(1+.13*arc)
  oval(ctx,x,y,size*(.39-.20*arc),.56-.34*arc)
  const S=sceneSpace||[1,0,0,1],head=y-arc*alt
  const drawn=key!==null&&rig?.add(ctx,key,x,head,scale,age,flight,alpha,x1-x0,seed,y,S)
  if(!drawn&&sheet){
   ctx.save();ctx.translate(x,head);ctx.scale(x1<x0?-1:1,1)
   const cell=sheet.width/4
   ctx.drawImage(sheet,frame%4*cell,Math.floor(frame/4)*cell,cell,cell,-scale*.5,-scale*feet[frame]/320,scale,scale)
   ctx.restore()
  }
  ctx.restore()
  water(ctx,x0,y0,size*.48,age,seed)
  water(ctx,x1,y1,size*.89,land,seed)
 }
 function scene(t){
  if(!I.bank?.naturalWidth)return
  g.save();g.globalAlpha=ease(t/230)*(1-ease((t-2100)/460))
  const k=Math.min(w/1120,h/660),W=1280*k,H=720*k,space=[k,(w-W)/2,(h-H)/2,g.globalAlpha]
  g.fillStyle="#142225";g.fillRect(0,0,w,h)
  g.fillStyle='rgba(9,22,29,.74)';g.fillRect(0,0,w,h)
  g.translate((w-W)/2,(h-H)/2);g.scale(k,k)
  g.beginPath();g.rect(0,0,1280,720);g.clip()
  g.drawImage(I.bank,0,0,1280,720)
  oval(g,258,560,155,.6)
  if(I.prophet?.naturalWidth)g.drawImage(I.prophet,64+24*ease(t/800),62,940,529)
  const views=frogSheet180(I.views)
  for(let i=0;i<6;i++){
   const x=570+i*115,y=392+Math.sin(i*3)*46,q=ease((t-530-i*70)/290)
   if(views&&q){
    g.save();g.globalAlpha*=q
    g.drawImage(views,0,0,views.width/3,views.height/2,x-38,y-34*q,76,58*q);g.restore()
   }
   hop(g,x,y,x+75+i*10,y+110+i*19,95+i*12,105+i*14,t-1040-i*107,515,i,(i===1||i===4||(!rig?.narrow&&i===2))?'scene'+i:null,space)
  }
  g.textAlign='center';g.shadowColor='#091c22';g.shadowBlur=9;g.fillStyle='#fff1bc'
  g.font='bold 68px Ink31,serif';g.fillText('개구리 떼',962,148)
  g.font='bold 26px Guild65,sans-serif';g.fillText('두 번째 재앙  ·  출애굽기 8:6',962,195)
  g.restore()
 }
 let last=-100,previous=-1
 function frame(now){
  const t=(now-start)*pace,d=t-hit
  if(t>=end||!g.canvas.isConnected||host.closest?.('dialog:not([open])')){
   rig?.dispose();rear.remove();g.canvas.remove();return
  }
  requestAnimationFrame(frame)
  if(now-last<(low?32:16)&&!(previous<hit&&d>=0))return
  last=now
  if(typeof s!=='undefined'&&s.fx){
   for(const at of [...(cut?[880]:[]),hit-1370,hit-590,hit]){
    if(previous<at&&t>=at&&t-at<150)frogVoice180(pace,at>=hit-590)
   }
  }
  previous=t;g.clearRect(0,0,w,h);back.clearRect(0,0,w,h)
  const isScene=cut&&t<2560;rig?.begin(isScene)
  if(isScene)scene(t)
  if(d< -1800){rig?.flush(now);return}
  const count=Math.max(marks.length,low?5:10)
  for(let i=0;i<count;i++){
   const [x,y]=marks[i%marks.length],a=i*2.4
   const delay=922-i*56,duration=490+i%3*67
   hop(i%2?back:g,ax+u*(.13+.1*Math.cos(a)),ay+u*.16*Math.sin(a),
    Math.min(w-u*.1,x+Math.cos(a)*u*.19),y+Math.sin(a)*u*.065,u*(.135+i%4*.025),u*(.19+i%3*.064),d+delay+duration,duration,i,i===3&&!isScene?'rush':null)
  }
  for(const [i,[x,y]] of marks.entries()){
   const size=u*(i?.245:.435),flight=i?610:810
   hop(g,ax+u*(i?.24+.13*Math.cos(i*2):.025),ay+u*(i?.18*Math.sin(i*2):.2),x,y,size,Math.min(u*(i?.21:.36),y*.68),d+flight,flight,i,i<(rig?.cap||0)-1&&!isScene?'target'+i:null)
   water(g,x,y,size*1.24,d-85,i)
  }
  rig?.flush(now)
 }
 requestAnimationFrame(frame)
}
