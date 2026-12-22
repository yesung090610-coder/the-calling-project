// In the original 1280 by 720 composition the staff touches water at (614,570).
// The three textures share this coordinate system. Only the water is shaded.
const nileWater176=`precision highp float;
varying vec2 uv;
uniform float t;
uniform sampler2D river,eddy,ink;
void main(){
 vec2 p=vec2(uv.x,1.-uv.y);
 vec2 delta=(p-vec2(.48,.792))*vec2(1.,1.21);
 float d=length(delta);
 float progress=smoothstep(0.,1.62,t);
 vec2 flow=vec2(.017*sin(67.*p.y+t*4.)+.013*sin(23.*p.y-3.*t),.012*cos(p.x*31.+t*3.));
 float ripple=sin(126.*d-19.*t)*exp(-26.*abs(d-t*.35))*(1.-smoothstep(.35,.95,t));
 vec2 q=delta+flow*progress;
 vec4 a=texture2D(eddy,vec2(.5)+q/(.09+progress*1.46));
 vec4 b=texture2D(ink,vec2(.5)+vec2(q.y,-q.x+flow.x)/(.14+progress*1.19));
 float finger=(a.a*.095+b.a*.125)*smoothstep(0.,.23,t);
 float front=.025+progress*.71+finger-length(q);
 float flood=smoothstep(-.045,.048,front)*smoothstep(0.,.12,t);
 vec3 c=texture2D(river,p+normalize(delta+vec2(.0001))*.008*ripple+flow*.042).rgb;
 float lum=dot(c,vec3(.23,.66,.11));
 vec3 wine=vec3(.16,.004,.032)+vec3(.88,.19,.136)*lum;
 wine*=1.-.14*b.a-.10*a.a;
 wine+=vec3(1.,.93,.66)*smoothstep(.48,.93,lum)*.68;
 vec3 color=mix(c,wine,flood);
 color+=vec3(.24,.17,.054)*max(0.,ripple);
 gl_FragColor=vec4(color,1.);
}`
let nileSurface176
function nileGpu176(images){
 if(nileSurface176!==undefined)return nileSurface176
 if(typeof surface66!=='function')return null
 try{
  nileSurface176=surface66(nileWater176,()=>{nileSurface176=null},(gl,program)=>{
   ;['river','eddy','ink'].forEach((name,i)=>{
    gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture())
    for(const k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR)
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,images[name])
    gl.uniform1i(gl.getUniformLocation(program,name),i)
   })
  })
  if(nileSurface176){nileSurface176.canvas.width=960;nileSurface176.canvas.height=540}
 }catch{nileSurface176=null}
 return nileSurface176
}
function nilePlan176(pace){
 const cut=typeof cutEnabled160==='undefined'||cutEnabled160
 let low=false
 try{low=localStorage.getItem('sea66')==='low'}catch{}
 const hit=cut?3300:1660,images={}
 for(const key of (cut?['river','prophet','strike','wash','eddy','ink','surge']:['wash','eddy','ink','surge']))images[key]=loadArt165('nile'+key,176)
 images.column=loadArt165('nilecolumn',177)
 return {nile:true,images,cut,pace,hit,end:hit+900,low,clock:{clipMs(ms){
  const t=ms*pace
  return t<hit?2320*t/hit:Math.min(3220,2320+t-hit)
 }}}
}
function nileShore176(g){
 g.beginPath()
 for(const [x,y] of [[302,277],[455,270],[422,284],[480,301],[566,307],[640,317],[772,320],[880,343],[1000,353],[1130,381],[1280,388],[1280,720],[496,720],[540,696],[630,684],[600,657],[537,660],[499,620],[478,602],[498,575],[474,530],[391,508],[421,441],[483,441],[506,423],[481,394],[433,394],[413,416],[383,378],[331,353],[314,327],[189,307]])g.lineTo(x,y)
 g.closePath();g.clip()
}
function nileDraw176(host,actor,c,plan){
 const {g,w,h,ax,ay,bx,by}=c,{images:I,low,cut,pace,hit,end}=plan
 const start=performance.now(),unit=Math.min(w*.55,h),tau=2*Math.PI
 const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)}
 const ready=img=>!!img?.naturalWidth
 const reactions=[]
 const primary=c.target?.firstElementChild
 const points=[[bx,by,primary,primary?.getBoundingClientRect().height||unit*.36]]
 if(plan.others?.length){
  const box=host.getBoundingClientRect()
  for(const key of plan.others){
   const el=host.querySelector('[data-enemy="'+key+'"]')
   if(!el||el.hidden||!box.width||!box.height)continue
   const b=(el.firstElementChild||el).getBoundingClientRect()
   points.push([(b.left+b.width*.5-box.left)*w/box.width,(b.top+b.height*.55-box.top)*h/box.height,el.firstElementChild,b.height*h/box.height])
  }
 }
 let rear,back
 function prepareDepth(){
  if(!g.canvas.cloneNode)return
  rear=g.canvas.cloneNode(false)
  rear.style.zIndex='3'
  rear.style.pointerEvents='none'
  back=rear.getContext('2d')
  if(back){
   back.scale(rear.width/w,rear.height/h)
   host.append(rear)
  }
 }
 let last=-100,prev=-1,origin
 function sprite(img,x,y,W,H,alpha){
  if(!ready(img)||alpha<=0||W<=0||H<=0)return
  g.save();g.globalAlpha*=clamp(alpha);g.drawImage(img,x,y,W,H);g.restore()
 }
 function light(x,y,r,color){
  const fill=g.createRadialGradient(x,y,0,x,y,r)
  fill.addColorStop(0,color);fill.addColorStop(1,'#ffbc4600')
  g.fillStyle=fill;g.fillRect(x-r,y-r,2*r,2*r)
 }
 function splash(img,x,y,r,p){
  if(p<0||p>=1)return
  const W=r*(.46+.91*Math.sqrt(p)),H=r*(.26+Math.sin(Math.PI*Math.sqrt(p))*.87)
  sprite(img,x-W*.5,y-H*.86,W,H,1-ease((p-.38)/.62))
 }
 function scene(t){
  const alpha=ease(t/255)*(1-ease((t-2380)/490))
  if(!alpha)return
  if(!ready(I.river)){
   sprite(I.strike,0,0,w,h,alpha)
   return
  }
  const W=Math.min(w*1.23,Math.max(w,h*16/9)),H=W*9/16
  g.save();g.globalAlpha=alpha
  g.fillStyle='#120e15';g.fillRect(0,0,w,h)
  g.translate((w-W)*.32,(h-H)*(H>h?.71:.5));g.scale(W/1280,H/720)
  g.drawImage(I.river,0,0,1280,720)
  const age=(t-900)/1000
  // The foreground shelf exists only in the strike plate. Retain it under both feet.
  if(ready(I.strike)){
   g.save();g.beginPath();g.rect(0,0,510,720);g.clip()
   sprite(I.strike,0,0,1280,720,ease((t-290)/290));g.restore()
   if(t>785&&t<1270){
    g.save();g.beginPath();g.rect(510,0,770,720);g.clip()
    sprite(I.strike,0,0,1280,720,ease((t-785)/115)*(1-ease((t-990)/280)));g.restore()
   }
  }
  if(age>0){
   g.save();nileShore176(g)
   const gpu=!low&&ready(I.eddy)&&ready(I.ink)&&nileGpu176(I)
   if(gpu){
    gpu.draw(age,.48,.792,false)
    g.drawImage(gpu.canvas,0,0,1280,720)
   }else{
    const size=45+ease(age/1.56)*1190
    const dye=g.createRadialGradient(614,570,0,614,570,size)
    dye.addColorStop(0,'#af0b22ee');dye.addColorStop(.76,'#ad0c20ce');dye.addColorStop(1,'#a0122200')
    g.globalCompositeOperation='multiply';g.fillStyle=dye;g.fillRect(0,240,1280,480)
    g.globalCompositeOperation='color';g.globalAlpha*=.62;g.fillRect(0,240,1280,480)
    g.globalCompositeOperation='source-over'
    sprite(I.eddy,614-size,570-size*.72,size*2,size*1.44,.45)
    sprite(I.ink,614-size*.83,570-size*.67,size*1.74,size*1.38,.46)
   }
   g.restore()
  }
  sprite(I.prophet,0,0,1280,720,ease((t-290)/290))
  if(age>=0&&age<1){
   light(614,570,116*(1-age)+1,'#fffbd3')
   g.strokeStyle='#ffde89';g.lineWidth=3;g.save();g.globalAlpha*=1-age
   for(const f of [1,.71]){g.beginPath();g.ellipse(614,577,260*age*f,80*age*f,0,0,tau);g.stroke()}
   g.restore();splash(I.wash,614,590,262,age/.76)
  }
  g.restore()
  g.save();g.globalAlpha=alpha*(1-ease((t-1340)/540))
  g.textAlign='center';g.shadowColor='#24080b';g.shadowBlur=6
  const font=Math.min(h*.119,w*.056)
  g.font='bold '+font+'px Ink31,serif';g.fillStyle='#fff0c1';g.fillText('피로 변한 물',w*.748,h*.34)
  g.font='bold '+Math.max(10,font*.39)+'px Guild65,sans-serif';g.fillText('첫 번째 재앙  ·  출애굽기 7:20',w*.748,h*.34+font*.77)
  g.restore()
 }
 function frame(now){
  const t=Math.max(0,(now-start)*pace),d=t-hit
  if(t>=end||!g.canvas.isConnected||host.closest?.('dialog:not([open])')){for(const a of reactions)a.cancel();rear?.remove();g.canvas.remove();return}
  requestAnimationFrame(frame)
  if(now-last<(low?32:16)&&!(prev<hit&&d>=0))return
  last=now
  if(typeof s!=='undefined'&&s.fx){
   for(const [at,hz] of [[cut?900:210,133],[hit-810,64],[hit,86],[hit+90,344]])if(prev<at&&t>=at&&t-at<155)noteHz(hz,.32/pace,.032)
  }
  prev=t;g.clearRect(0,0,w,h)
  if(cut&&t<2870)scene(t)
  if(d< -1070)return
  if(!origin){
   const tip=actor.tip143?.(),box=tip&&g.canvas.getBoundingClientRect()
   origin=box?.width&&box.height?[(tip.left-box.left)*w/box.width,(tip.top-box.top)*h/box.height]:[ax,ay]
  }
  if(d>=-130&&rear===undefined)prepareDepth()
  back?.clearRect(0,0,w,h)
  const p=ease((d+1070)/740),z=Math.max(0,d-90)
  const [x,y]=origin
  if(d>=0&&!struck){
   struck=true
   if(typeof s!=='undefined'&&s.fx)nileCrash177(pace)
   for(const [i,[,,art]] of points.entries()){
    if(!art?.animate)continue
    const lift=unit*(i?.105:.16)
    reactions.push(art.animate([0,-lift*.74,-lift,-lift*.78,0,-lift*.1,0].map(v=>({transform:'translateY('+v+'px)'})),
     {duration:510/pace,delay:Math.max(0,90-d)/pace,composite:'add'}))
   }
  }
  for(const [i,[X,Y,,height]] of points.entries()){
   const floor=Math.min(h*.94,Y+.44*height),r=unit*(i?.55:.83)
   if(d<0){
    g.save();g.globalAlpha=p*(1-ease((d+390)/390));g.lineCap='round'
    for(const [width,color,offset] of [[.118,'#630520bb',0],[.082,'#be172eee',0],[.012,'#ffaf83',-.027],[.007,'#ffded0',.023]]){
     g.beginPath()
     for(let j=0;j<=24;j++){
      const q=p*j/24
      g.lineTo(x+(X-x)*q,y+(floor-y)*q+unit*Math.sin(Math.PI*q)*(.14+.065*Math.sin(q*10+i)+offset*Math.cos(q*14-d*.016)))
     }
     g.lineWidth=r*width;g.strokeStyle=color;g.stroke()
    }
    g.restore()
   }
   const pool=ease((d+550)/380)*(1-ease((z-415)/365))
   if(!pool)continue
   g.save();g.translate(X,floor);g.scale(1,.29);g.rotate(d*.006)
   const R=r*pool*.73
   sprite(I.eddy,-R,-R,R*2,R*2,.92)
   g.strokeStyle='#ffba77';g.lineWidth=1.6
   for(let j=0;j<3;j++){
    g.beginPath();g.arc(0,0,R*.68,j*tau/3,j*tau/3+1.48);g.stroke()
   }
   g.restore()
   if(d< -100)continue
   const rise=ease((d+100)/130),fall=ease((z-255)/330)
   const H=Math.min(r*1.29,(floor+h*.02)*1.08)*rise*(1-.76*fall)
   const W=r*(.56+.24*rise+.15*fall)
   if(H>0&&fall<1){
    if(back){
     spriteOnBack178(back,I.column,X,floor,W,H,1-fall)
     nileVortex178(back,g,X,floor,W,H*.89,Math.min(100,d+100)+z,1-fall,low||i>0)
    }else sprite(I.column,X-W/2,floor-H*.92,W,H,(1-fall)*(i?.8:.96))
   }
   if(d<0)continue
   light(X,Y,r*.53,'rgba(255,224,152,'+(1-ease(z/125))+')')
   splash(I.surge,X,floor,r*(back?.44:.76),z/445)
   splash(I.wash,X,floor,r*.93,(z-330)/390)
   const u=z/690
   if(u>=1||!z)continue
   for(let j=0;j<(i||low?12:32);j++){
    const dx=Math.cos(j*2.4)*(.15+.68*u),dy=u*u*1.85-u*(.74+j%7*.21)-.06-.19*Math.sin(j*17)**2
    if(dy>0)continue
    g.fillStyle=j%3?'#ae122c':'#ffdab4'
    g.beginPath();g.ellipse(X+r*dx,floor+r*dy,r*.009*(1-u),r*.026*(1-u),dx,0,tau);g.fill()
   }
  }
 }
 let struck=false
 requestAnimationFrame(frame)
}
function nileCrash177(pace){
 if(typeof audioBus==='undefined'||!audioBus)return
 const bus=audioBus,t=bus.currentTime,len=.48/pace
 const source=bus.createBufferSource(),filter=bus.createBiquadFilter(),amp=bus.createGain()
 source.buffer=bus.createBuffer(1,Math.ceil(bus.sampleRate*len),bus.sampleRate)
 const data=source.buffer.getChannelData(0)
 for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
 filter.type='lowpass';filter.frequency.setValueAtTime(3400,t)
 filter.frequency.exponentialRampToValueAtTime(145,t+len)
 amp.gain.setValueAtTime(.14,t);amp.gain.exponentialRampToValueAtTime(.001,t+len)
 source.connect(filter);filter.connect(amp);amp.connect(typeof battleSoundOut105==='function'?battleSoundOut105(bus):bus.destination)
 source.start()
}

// Two helical sheets around the target plane. Split each strip at depth zero
// so the actual combatant can occlude the far half without a duplicate sprite.
function nileVortex178(back,front,x,y,width,height,time,opacity,low){
 const phase=time*.011,steps=low?22:42
 function project(a,v,r){
  const depth=Math.sin(a)*r,k=1/(1-depth/(width*4))
  return [x+Math.cos(a)*r*k,y+(depth*.29-height*v)*k,depth]
 }
 function vertex(u,lane,arm){
  const a=u*8.2-phase+arm*Math.PI+.14*Math.sin(14*u-phase)
  const wave=Math.sin(25*u-phase*1.7+arm)
  const radius=width*(.23+.21*Math.pow(2*u-1,4)+.024*wave+.04*Math.sin(9*u+phase))
  const v=u+lane*(.058+.023*wave)*Math.sin(Math.PI*u)+Math.pow(u,6)*.07*Math.sin(a*3+phase)
  return project(a+lane*.09,v,radius*(1+.086*Math.cos(lane*3+u*17)))
 }
 for(const g of [back,front])g.save()
 for(let arm=0;arm<2;arm++){
  let prev
  const lanes=[-1,-.82,.16,.68,1]
  for(let j=0;j<=steps;j++){
   const u=j/steps,row=lanes.map(l=>vertex(u,l,arm))
   if(prev){
    const depth=(prev[2][2]+row[2][2])*.5
    const near=depth>0,g=near?front:back
    g.globalAlpha=opacity*(near?.89:.73)
    const spec=Math.sin(u*24-phase*2+arm)
    const colors=near?['#ffe3ba','#ba0724',spec>.4?'#ff7055':'#ea2835','#75001d']:['#ff9977','#69021d','#a40926','#48091c']
    for(let k=0;k<4;k++){
     g.fillStyle=colors[k];g.beginPath()
     g.moveTo(prev[k][0],prev[k][1]);g.lineTo(row[k][0],row[k][1])
     g.lineTo(row[k+1][0],row[k+1][1]);g.lineTo(prev[k+1][0],prev[k+1][1]);g.closePath();g.fill()
    }
   }
   prev=row
  }
 }
 // Ballistic droplets leave the lip while it unwinds.
 for(let j=0;j<(low?10:22);j++){
  const t=(time/470+j*.618)%1,a=j*2.4-phase+t*5.17
  const [px,py,z]=project(a,.8+t*(.55+j%4*.14)-1.56*t*t,width*(.29+t*.43))
  const g=z>0?front:back,r=width*(z>0?.012:.008)
  g.globalAlpha=opacity*(1-t*t)
  g.fillStyle=j%3?'#c20e28':'#ffe7cf';g.beginPath()
  g.ellipse(px,py,r,r*1.84,Math.cos(a),0,Math.PI*2);g.fill()
 }
 back.restore();front.restore()
}
function spriteOnBack178(g,img,x,y,w,h,alpha){
 if(!img?.naturalWidth)return
 g.save();g.globalAlpha=alpha*.86
 g.drawImage(img,x-w/2,y-h*.92,w,h)
 g.restore()
}
