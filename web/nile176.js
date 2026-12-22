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
 const points=[[bx,by]]
 if(plan.others?.length){
  const box=host.getBoundingClientRect()
  for(const key of plan.others){
   const el=host.querySelector('[data-enemy="'+key+'"]')
   if(!el||el.hidden||!box.width||!box.height)continue
   const b=(el.firstElementChild||el).getBoundingClientRect()
   points.push([(b.left+b.width*.5-box.left)*w/box.width,(b.top+b.height*.55-box.top)*h/box.height])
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
  if(t>=end||!g.canvas.isConnected||host.closest?.('dialog:not([open])')){g.canvas.remove();return}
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
  const p=clamp((d+1070)/1070),fade=1-ease((d-120)/670)
  g.save();g.globalAlpha=fade*ease(p*4)
  const [x,y]=origin
  if(d<0&&p<.6)light(x,y,unit*.18*(1-p/.6),'#ffe9a4')
  for(const [i,[X,Y]] of points.entries()){
   const r=unit*(i?.26:.49)
   if(d<100){
    const n=i||low?7:15
    for(let j=n;j>=0;j--){
     const q=Math.max(0,p-j*.021),a=Math.sin(Math.PI*q)
     const px=x+(X-x)*q,py=y+(Y-y)*q+a*unit*(Math.sin(q*10+i)*.057+.087)
     const size=r*(.35+.56*q)*(1-j/(n+1))
     sprite(j%2?I.eddy:I.ink,px-size*.5,py-size*.27,size,size*.54,.73)
     if(!j)light(px,py,r*.15,'#ffce76')
    }
   }
   if(d>=0){
    const z=clamp(d/810)
    g.save();g.globalAlpha*=1-z
    g.fillStyle='#950e24b0';g.beginPath();g.ellipse(X,Y+r*.15,r*.58*z,r*.17*z,0,0,tau);g.fill()
    g.restore()
    sprite(I.ink,X-r*.68,Y+r*.06,r*1.36,r*.39,.68)
    splash(i?I.wash:I.surge,X,Y+r*.22,r,d/610)
    light(X,Y,r*.47,'rgba(255,216,128,'+(1-ease(d/195))+')')
    g.fillStyle='#9d1324'
    for(let j=0;j<(i||low?7:21);j++){
     g.beginPath();g.arc(X+r*Math.cos(j*2.4)*z,Y+r*(z*z*1.67-z*(.8+(j%6)*.22)),r*.017*(1-z),0,tau);g.fill()
    }
   }
  }
  g.restore()
 }
 requestAnimationFrame(frame)
}
