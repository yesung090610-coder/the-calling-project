// One reusable GPU surface. All time values are in skill seconds at normal speed.
let ocean66
const vertex66=`attribute vec2 p;varying vec2 uv;
void main(){uv=p*.5+.5;gl_Position=vec4(p,0.,1.);}`
const fragment66=`precision highp float;
varying vec2 uv;
uniform float t,aspect,awake,planted;
uniform vec2 aim;
uniform float artReady,front173;
uniform vec2 foot173;
uniform sampler2D wallMap,bedMap,curlMap;
float hash(vec2 p){
 vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
 q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);
}
float noise(vec2 p){
 vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
float sea(vec2 p){
 mat2 m=mat2(1.68,1.19,-1.19,1.68);
 float n=.53*noise(p);p=m*p+8.;n+=.27*noise(p);p=m*p+8.;
 return n+.14*noise(p)+.06*noise(m*p);
}
void main(){
 float rise=smoothstep(.78,1.94,t),fall=smoothstep(2.18,2.85,t);
 float age=max(t-2.85,0.);
 vec2 a=vec2(aspect,1.);
 vec2 v=(uv-aim)*a;
 float r=length(v),ring=exp(-32.*abs(r-age*1.65));
 vec2 u=uv+v/(.02+r)*ring*.055*step(2.85,t);
 float focus=mix(.52,aim.x,fall);
 float x=(u.x-focus)*aspect,y=u.y;
 float flow=t*1.15+fall*1.4;
 float z=abs(x)+.035;
 float f=sea(vec2(x*5.,y*3.-flow));
 float crest=.06+rise*(.48+.49*sqrt(z))-.25*fall+.28*(f-.5);
 float depth=crest-y;
 float base=.10+.38*rise;
 float gap=(.055+.87*max(base-y,0.)+.18*pow(max(y-base,0.),.6))*rise*(1.-fall);
 float edge=z-gap-.045+(f-.5)*.09+.17*fall;
 vec2 p=vec2(12.*x/(.48+z)+2.*f,4.*y-flow*2.+2.*f);
 // The column rolls in opposite directions on the two faces.
 vec2 current=vec2((abs(x)-.39)*3.,(y-.5)*3.4);
 float swirl=exp(-dot(current,current)*1.55)*rise*(1.-fall);
 p+=vec2(-current.y,current.x)*swirl*(2.8+sin(flow*3.));
 float n=sea(p);
 vec2 froth=p*3.+n*3.;
 float foam=artReady>.5 ? .65*noise(froth)+.35*noise(froth*2.21) : sea(froth);
 float d=min(edge,depth)+.066*(foam-.5);
 float mask=smoothstep(-.012,.012,d);
 float light=exp(-4.*abs(depth))+.5*exp(-9.*abs(edge));
 vec3 gold=mix(vec3(1.,.66,.24),vec3(1.,.88,.57),awake);
 vec3 water=mix(vec3(.008,.04,.16),vec3(.0,.58,.72),clamp(light*.6+n-.38,0.,1.));
 water+=vec3(.12,.65,.85)*(smoothstep(.5,.84,n)*.6+pow(foam,5.)*2.);
 water+=vec3(.74,1.,1.)*smoothstep(.57,.94,foam+.8*exp(-19.*abs(d))+.25*light);
 // Refract a thin moving network of highlights through deeper water.
 float vein=abs(sin(17.*n+4.*foam+flow)+sin(16.*foam-2.*y-flow));
 float caustic=(1.-smoothstep(.015,.13,vein))*smoothstep(.0,.17,depth);
 water+=vec3(.09,.38,.36)*caustic*(.32+.68*light);
 water+=vec3(.08,.23,.28)*swirl*pow(.5+.5*sin(length(current)*24.-flow*5.+n*4.),4.);
 water*=1.-.33*smoothstep(.12,.54,depth)*(1.-light*.45);
 float ray=abs(x)/(.15+abs(y-.49));
 float shaft=pow(noise(vec2(ray*10.,t*.5)),4.)*.34*(1.-smoothstep(1.,3.,ray));
 float star=.018/(.014+length(vec2(x,y-.49)));
 vec3 sky=vec3(.018,.055,.14)+vec3(.04,.24,.32)*f+gold*(shaft+star+exp(-abs(x)*45.)*.46);
 float road=smoothstep(.46,.49,1.-y);
 float tide=rise*(1.-fall);
 float farEdge=max(.01,.49-y);
 float bed=smoothstep(.0,.04,farEdge)*(1.-smoothstep(.002,.025,abs(x)-.61*farEdge))*road*tide;
 float wetStone=noise(vec2(x*35.,y*102.+t*.52));
 float gleam=pow(max(0.,1.-abs(x)/(.04+farEdge*.45)),2.)*wetStone;
 sky=mix(sky,vec3(.11,.18,.21)+vec3(.19,.11,.05)*wetStone+gold*gleam,bed);
 sky+=gold*tide*shaft*.46;
 sky+=road*gold*(.3+noise(vec2(x*16.,y*110.+t*4.))*.38)*exp(-abs(x)*6.);
 vec3 col=mix(sky,water,mask);
 float alpha=mix(mix(.58,.99,mask),mix(.13+.61*bed+.22*shaft*tide,.93,mask),planted);
 // The camera looks down the corridor. Its near end widens toward the screen.
 if(artReady>.5){
  float side=step(0.,x);
  float lift=smoothstep(.83,1.82,t-side*.065);
  float retreat=smoothstep(2.24,2.85,t);
  float spread=lift*(1.-retreat);
  float nearZ=clamp((.52-y)*2.,0.,1.);
  float lane=(.018+.36*nearZ+.065*smoothstep(.51,.9,y))*spread;
  float width=max(.18,aspect*mix(focus,1.-focus,side)-lane);
  float distanceIn=(abs(x)-lane)/width;
  float phase=flow*2.3+side*3.9;
  float updraft=sin(y*13.-t*9.+side*3.+n*2.);
  float undertow=sin(y*19.+t*5.+distanceIn*6.);
  float height=.18+.78*lift-.42*retreat+.048*sin(phase+distanceIn*5.);
  vec2 ripples=vec2(.043*(f-.5)+.013*sin(y*16.+phase),.033*(foam-.5)+.016*updraft+.009*undertow);
  vec2 face=vec2(.626+.064*sin(y*5.+phase*.41)-.554*distanceIn,.945-y/height*.90+side*.042*sin(y*5.+phase))+ripples;
  face.x+=.023*sin(13.*face.y-flow*3.+side*2.)*(.4+.6*updraft);
  face.y+=.026*(n-.5)*lift+.017*undertow*retreat;
  vec4 wall=texture2D(wallMap,clamp(face,vec2(.036,.005),vec2(.98,.94)));
  float lip=smoothstep(-.06,.04,distanceIn+.13*(f-.5));
  float cover=wall.a*lip*(1.-smoothstep(.91,1.04,y/height));
  // Sample only the coloured core of the JPEG, never its white canvas.
  vec2 curlUV=clamp(vec2(.46-.34*distanceIn,.84-y/height*.61)+ripples,vec2(.105,.22),vec2(.485,.88));
  vec3 curl=texture2D(curlMap,curlUV).rgb;
  vec3 body=mix(curl,wall.rgb,smoothstep(1.15,1.92,t));
  body+=vec3(.08,.29,.33)*caustic+vec3(.28,.51,.53)*smoothstep(.66,.89,foam);
  float sunlight=spread*exp(-abs(x)*2.3)*(.27+.73*shaft);
  float glint=smoothstep(.53,.93,n+.26*foam)*smoothstep(.23,.91,y);
  body+=gold*(.18*shaft+sunlight*(.31+glint*1.8));
  body*=1.-.24*smoothstep(.42,.91,face.y)*(1.-foam);
  body+=vec3(.05,.22,.24)*smoothstep(.72,1.,updraft)*(.5+.5*undertow)*lift;
  body+=vec3(.44,.63,.64)*pow(max(0.,foam),3.)*smoothstep(.48,.94,face.y);
  // Project the channel into the actual battle plane, including diagonal targets.
  vec2 travel=(aim-foot173)*a,offset173=(uv-foot173)*a;
  float len173=max(.001,length(travel));
  vec2 direction=travel/len173;
  float along=dot(offset173,direction)/len173;
  float crossDist=dot(offset173,vec2(-direction.y,direction.x));
  float head=smoothstep(0.,.18,front173-along);
  float span=.128*min(1.,aspect)*spread*(1.-.45*along)*head*(.62+.38*smoothstep(retreat,retreat+.17,along));
  float bank=abs(crossDist)+.029*(f-.5)-span;
  float ends=smoothstep(retreat-.075,retreat+.09,along)*(1.-smoothstep(front173-.06,front173,along));
  float floorMask=(1.-smoothstep(-.024,.014,bank))*ends*spread;
  vec2 floorUV=vec2(.08+.84*along,.5+crossDist/max(.1,span*3.))+ripples*.22;
  vec3 sand=texture2D(bedMap,floorUV).rgb;
  float sparkle=smoothstep(.79,.96,wetStone+.16*updraft);
  sand+=gold*(.13+.46*sparkle)*spread*(1.-smoothstep(.05,.15,abs(crossDist)));
  vec3 path=mix(sky,vec3(.015,.16,.23)+water*.58,road)+gold*.16*shaft;
  float blend=smoothstep(.83,1.23,t)*(1.-smoothstep(2.59,3.16,t));
  col=mix(col,mix(path,body,cover),blend);
  alpha=mix(alpha,mix(.23,.94,cover),blend);
  float shallows=smoothstep(.0,.18,nearZ)*(1.-smoothstep(.12,.52,abs(x)))*spread;
  col=mix(col,vec3(.01,.21,.27)+vec3(.06,.4,.45)*wetStone+vec3(.15,.34,.38)*foam,shallows);
  col=mix(col,sand+gold*.17*exp(-abs(crossDist)*38.),floorMask);
  col+=vec3(.54,.89,1.)*exp(-abs(bank)*108.)*ends*spread*(.45+foam);
  alpha=max(alpha,.96*floorMask);
 }
 float blast=step(2.85,t)*exp(-age*6.);
 col+=blast*(vec3(.56,.9,1.)*(ring+1.18*exp(-r*3.8))+gold*.24*exp(-r*2.));
 col+=gold*exp(-abs(t-1.28)*9.)*exp(-abs(x)*13.);
 gl_FragColor=vec4(col,alpha*smoothstep(.55,1.15,t)*(1.-smoothstep(2.91,3.5,t)));
}`
let artSea172
function preloadSea172(){
 if(typeof Image==='undefined')return
 return artSea172??=['wall','bed','curl','spray'].map(key=>{
  const img=new Image();img.src=key+'172.webp';return img
 })
}
function bindSea172(gl,program){
 const maps=preloadSea172()?.slice(0,3)
 if(!maps)return
 let ready=false
 return ()=>{
  if(ready||!maps.every(m=>m.complete&&m.naturalWidth))return ready
  maps.forEach((img,i)=>{
   gl.activeTexture(gl.TEXTURE0+i)
   gl.bindTexture(gl.TEXTURE_2D,gl.createTexture())
   for(const param of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,param,gl.CLAMP_TO_EDGE)
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR)
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img)
   gl.uniform1i(gl.getUniformLocation(program,['wallMap','bedMap','curlMap'][i]),i)
  })
  gl.uniform1f(gl.getUniformLocation(program,'artReady'),1)
  return ready=true
 }
}
function surface66(source=fragment66,onLoss=()=>{ocean66=null},setup=null){
 const canvas=document.createElement('canvas')
 const gl=canvas.getContext('webgl',{antialias:false,premultipliedAlpha:false,depth:false})
 if(!gl)return null
 const program=gl.createProgram()
 for(const [type,src] of [[gl.VERTEX_SHADER,vertex66],[gl.FRAGMENT_SHADER,source]]){
  const sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh)
  if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))return null
  gl.attachShader(program,sh);gl.deleteShader(sh)
 }
 gl.linkProgram(program)
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))return null
 gl.useProgram(program)
 const pos=gl.getAttribLocation(program,'p')
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer())
 gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW)
 gl.enableVertexAttribArray(pos);gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0)
 const [time,ratio,aim,awake]=['t','aspect','aim','awake'].map(k=>gl.getUniformLocation(program,k))
 canvas.addEventListener('webglcontextlost',onLoss)
 const sign=gl.getUniformLocation(program,'signId'),tint=gl.getUniformLocation(program,'tint'),floorCue=gl.getUniformLocation(program,'planted')
 if(setup)setup(gl,program)
 const footLoc=gl.getUniformLocation(program,'foot173'),frontLoc=gl.getUniformLocation(program,'front173')
 const loadSea=source===fragment66?bindSea172(gl,program):null
 return {canvas,loadSea,draw(t,x,y,aw,k,rgb,usePlant=false,origin=null,front=0){
  if(footLoc&&origin){gl.uniform2f(footLoc,origin[0],origin[1]);gl.uniform1f(frontLoc,front)}
  if(tint)gl.uniform3fv(tint,rgb)
  if(floorCue)gl.uniform1f(floorCue,+!!usePlant)
  if(sign)gl.uniform1f(sign,k)
  gl.viewport(0,0,canvas.width,canvas.height)
  gl.uniform1f(time,t);gl.uniform1f(ratio,canvas.width/canvas.height)
  gl.uniform2f(aim,x,1-y);gl.uniform1f(awake,+!!aw);gl.drawArrays(gl.TRIANGLES,0,3)
 }}
}

function surfSound66(pace){
 if(!s.fx||!window.AudioContext)return ()=>{}
 const bus=audioBus??=new AudioContext()
 if(bus.state==='suspended')bus.resume()
 const out=bus.createGain(),t=bus.currentTime
 out.connect(typeof battleSoundOut105==='function'?battleSoundOut105(bus):bus.destination)
 const buf=bus.createBuffer(1,bus.sampleRate*4,bus.sampleRate),data=buf.getChannelData(0)
 for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
 function voice(start,len,hz,end,vol,noise=false,attack=.04){
  const at=t+start/pace,d=len/pace,g=bus.createGain()
  const src=noise?bus.createBufferSource():bus.createOscillator()
  let filter=src
  if(noise){
   src.buffer=buf;filter=bus.createBiquadFilter();filter.type='lowpass';src.connect(filter)
  }
  filter.frequency.setValueAtTime(hz,at);filter.frequency.exponentialRampToValueAtTime(end,at+d)
  g.gain.setValueAtTime(.0001,at);g.gain.linearRampToValueAtTime(vol,at+d*attack)
  g.gain.exponentialRampToValueAtTime(.0001,at+d)
  filter.connect(g);g.connect(out);src.start(at);src.stop(at+d)
 }
 voice(0,1.3,360,43,.12,true,.3)
 for(const k of [147,220,294,440])voice(.25,2.64,k,k*1.01,.031,false,.45)
 voice(1.08,.15,780,105,.16,true,.035)
 voice(1.08,.29,149,42,.13,false,.018)
 voice(1.17,1.42,49,86,.068,false,.39)
 voice(1.16,1.66,110,3600,.20,true,.74)
 voice(2.43,.43,360,7100,.14,true,.91)
 voice(2.85,.72,164,31,.24);voice(2.85,.82,6200,270,.28,true)
 return ()=>out.disconnect()
}
// Measure real frame gaps independently of combat speed. Downshift at most once per cast.
function seaBudget174(){
 let previous=null,pressure=0,limited=false
 return now=>{
  if(previous!==null&&!limited){
   const dt=now-previous
   pressure=dt>150?0:Math.max(0,pressure+(dt>37?2:dt<29?-1:0))
   if(pressure>=8)limited=true
  }
  previous=now
  return limited
 }
}
function partSea66(host,actor,target,c,pace){
 const {g,w,h,bx,by,aw}=c
 const low=localStorage.getItem('sea66')==='low'
 const groundModel=typeof stagePoint158==='function'&&!!actor.cue158?.()
 const art=preloadSea172()
 const gpu=low?null:(ocean66??=surface66())
 const root=document.createElement('div');root.className='sea66'
 root.setAttribute('aria-hidden','true')
 const cut=document.createElement('div');cut.className='cut66 moses139'
 cut.style.fontSize=Math.min(w*.052,h*.16)+'px'
 cut.innerHTML='<div><small>MOSES　·　EXODUS 14</small><strong>'+(aw?'바다의 심판':'갈라진 홍해')+'</strong><span>모세　✦　출애굽기 14:21</span></div>'
 if(gpu){
  const d=Math.min(1.5,Math.sqrt(660000/(w*h)))
  if(gpu.canvas.width!==Math.round(w*d))gpu.canvas.width=Math.round(w*d)
  if(gpu.canvas.height!==Math.round(h*d))gpu.canvas.height=Math.round(h*d)
  root.append(gpu.canvas)
 }
 root.append(cut);host.append(root)
 const dur=3600/pace
 const motion=(el,frames)=>el.animate?.(frames,{duration:dur,easing:'linear'})
 const camera=motion(host,[
  {scale:'1'},{scale:'1.035',offset:.26},{scale:'.977',offset:.49},{scale:'.977',offset:.595},
  {scale:'1.045',offset:.73},{scale:'1.048',offset:.81},
  {scale:'1.085',translate:'-1% 1%',offset:.827},{scale:'1.06',translate:'.8% -1%',offset:.84},
  {scale:'1.04',translate:'-.5% .3%',offset:.866},{scale:'1',translate:'0 0'}])
 motion(cut,[{clipPath:'inset(50% 0)',opacity:0},{clipPath:'inset(0 0)',opacity:1,offset:.045},
  {clipPath:'inset(0 0)',opacity:1,offset:groundModel?.205:.238},{clipPath:'inset(0 100% 0 0)',opacity:0,offset:groundModel?.278:.32},{opacity:0}])
 const shove=Math.max(0,Math.min(h*.079,(w-bx)*.28))
 const recoil=(target.firstElementChild||target).animate?.([
  {offset:0,filter:'brightness(1)',rotate:'0deg',translate:'0 0'},
  {offset:.792,filter:'brightness(1)',rotate:'0deg',translate:'0 0'},
  {offset:.812,filter:'brightness(2.9)',rotate:'0deg',translate:'0 0'},
  {offset:.848,filter:'brightness(1.6)',rotate:'13deg',translate:shove+'px '+(-shove*.56)+'px'},
  {offset:.892,filter:'brightness(1.1)',rotate:'-4deg',translate:(shove*.41)+'px '+(shove*.13)+'px'},
  {offset:.966,filter:'brightness(1)',rotate:'0deg',translate:'0 0'},
  {offset:1,filter:'brightness(1)',rotate:'0deg',translate:'0 0'}],{duration:dur,easing:'linear',composite:'add'})
 // The legacy sprite rocks about its center. The rig already articulates its
 // spine and arms, so only the brightness cue applies to the active 3D actor.
 const planted=actor.classList?.contains('mosesBattleReady144')||!!actor.tip143
 const cast=motion(actor,[{rotate:'0deg'},{rotate:planted?'0deg':'-9deg',offset:.26},{rotate:planted?'0deg':'6deg',filter:'brightness(1.7)',offset:.33},{rotate:'0deg',filter:'brightness(1)',offset:.57}])
 let stop=()=>{}
 try{stop=surfSound66(pace)}catch{}
 const budget=seaBudget174()
 let reducedSurface=false
 const started=performance.now();let foot158=null
 function tick(now){
  const t=(now-started)*pace/1000
  if(t>=3.6||!host.isConnected||host.closest('dialog:not([open])')||gpu&&gpu.canvas.parentNode!==root){
   root.remove();g.canvas.remove();camera?.cancel();recoil?.cancel();cast?.cancel();stop();return
  }
  g.clearRect(0,0,w,h)
  const cue=groundModel?actor.cue158?.():null;
  const rigTime=cue?.t>0?cue.t:foot158?t:0;
  if(groundModel&&cue?.butt&&rigTime>=1.08&&!foot158){
   foot158={t:rigTime,p:stagePoint158(host,cue.butt,w,h)}
   root.dataset.plant158=rigTime.toFixed(3);
   root.dataset.origin158=foot158.p.map(x=>x.toFixed(1)).join(',');
  }
  // Give the 3D staff-floor strike its own clear beat. In particular the
  // Canvas fallback's first wet frame can cover both sides before its gap
  // opens, so gate the GPU AND software walls independently of the ripple.
  const plantAge=foot158?Math.max(0,rigTime-foot158.t):0;
  const wallVis=groundModel?(foot158?smooth45((plantAge-.23)/.42):0):1;
  const wallStart=foot158?foot158.t+.23:0;
  const authored=groundModel?(wallVis>0?(t<2.22?.78+(2.22-.78)*clamp45((rigTime-wallStart)/Math.max(.15,2.22-wallStart)):t):0):t;
  const wet=surge173(authored)
  if(groundModel){
   root.dataset.parting158=wallVis>=.92?'open':wallVis>0?'opening':foot158?'rippling':'ready';
   root.dataset.wallOpacity158=wallVis.toFixed(3);
  }
  const origin=foot158?.p||[c.ax,c.ay+h*.11]
  const pathAge=groundModel?(foot158?plantAge:-1):t-1.08
  const limited=low||budget(now)
  if(gpu&&limited&&!reducedSurface&&t<2.63){
   gpu.canvas.width=Math.max(1,Math.round(gpu.canvas.width*.75))
   gpu.canvas.height=Math.max(1,Math.round(gpu.canvas.height*.75))
   reducedSurface=true
  }
  const textured=gpu?.loadSea?.()
  if(gpu){
   gpu.canvas.style.opacity=String(wallVis);
   if(wallVis>0)gpu.draw(wet,bx/w,by/h,aw,null,null,groundModel,[origin[0]/w,1-origin[1]/h],frontSea173(pathAge));
  }else if(wallVis>0&&wet>.72){
   g.save();g.globalAlpha=clamp45((3.52-wet)*2.4)*wallVis;
   seaDraw45(c,clamp45((wet-.72)/2.7));g.restore()
  }
  const compact=limited||w<480
  if(wallVis>0&&!textured){
   if(!gpu&&art?.[0].naturalWidth&&art[1].naturalWidth)seaPlanes172(c,art,wet,wallVis)
   else{
    seaPassage164(c,wet,wallVis,compact)
    breakers138(c,wet,compact,wallVis)
   }
  }
  if(!textured&&pathAge>=0&&t<2.85&&art?.[1].naturalWidth)channel173(c,origin,pathAge,wet,art[1],compact)
  if(foot158&&plantAge<.74)seaPulse164(c,foot158.p,plantAge,compact)
  if(art?.[3].naturalWidth){
   if(foot158)foam172(c,art[3],...foot158.p,plantAge,.42)
   if(wallVis>0){
    const crash=smooth45((wet-2.22)/.63)
    if(crash>0&&t<2.85)for(const side of [-1,1]){
     const x=w*(.52+side*.4)*(1-crash)+bx*crash
     foam172(c,art[3],x,h*.78*(1-crash)+(by+h*.13)*crash,.04+crash*.18,.41+.32*crash)
    }
    for(const side of [-1,1])foam172(c,art[3],w*(.52+side*.22),h*.78,wet-1.33-side*.05,.58)
    foam172(c,art[3],bx,by+h*.08,t-2.85,.94)
   }
  }
  if(foot158&&plantAge<.55)waterGround158(g,foot158.p,plantAge,Math.min(w,h));
  if(t>=2.85&&wallVis>0)wetAfter174(c,t-2.85,compact)
  g.save();g.globalCompositeOperation="lighter"
  const age=t-2.85
  if(age>=0&&wallVis>0){
   seaMist164(c,age,compact)
   spray173(c,Math.max(0,age-.07),compact)
  }
  const count=groundModel?(wallVis>0?(limited?40:w<480?90:145):0):(limited?65:255);
  for(let i=0;i<count;i++){
   const spark=t<1.15,hit=age>=0
   const life=hit?clamp45(age*1.6):spark?(rng45(i,1)+t*.76)%1:(t-1.15+rng45(i,1))%1
   const side=i%2?1:-1,speed=rng45(i,5),a=rng45(i,6)*6.283
   const x=hit?bx+Math.cos(a)*life*h*speed:spark?w*(rng45(i,3)-life*.3):w*.52+side*w*(.04+speed*.48)*(1-smooth45((t-2.25)/.6))
   const y=hit?by+h*(Math.sin(a)*speed*life-.52*life+.9*life*life):spark?h*(rng45(i,7)-life*.4):h*(.71-speed*.55-.54*life+.7*life*life)
   g.globalAlpha=wallVis*clamp45(Math.sin(life*Math.PI)*(hit?1.5:.85))
   g.fillStyle=spark||i%7===0?'#ffbb52':'#adefff'
   g.beginPath();g.ellipse(x,y,1+speed*(hit?6:2),.6+speed,hit?a:-.7,0,Math.PI*2);g.fill()
  }
  if(age>=0&&age<.52){
   g.globalAlpha=1-age/.52;g.strokeStyle='#b8faff';g.lineWidth=1+h*.022*g.globalAlpha
   g.beginPath();g.ellipse(bx,by,h*age*2,h*age*.7,0,0,Math.PI*2);g.stroke()
  }
  g.restore();requestAnimationFrame(tick)
 }
 requestAnimationFrame(tick)
}
function waterGround158(g,point,age,size){
 const [x,y]=point,u=clamp45(age/.55),spread=8+size*(.12+.25*u)*u;
 g.save();g.globalAlpha=(1-u)*.92;
 g.strokeStyle='#164e61';g.lineWidth=3.9;
 g.beginPath();g.ellipse(x,y,spread,Math.max(2,spread*.29),-.09,0,Math.PI*2);g.stroke();
 g.globalCompositeOperation='lighter';g.globalAlpha=(1-u)*.98;
 for(const [shift,color,bold] of [[0,'#eaffff',2.3],[.13,'#59d7f1',1.65]]){
  const r=Math.max(1,spread*(1-shift));g.strokeStyle=color;g.lineWidth=bold;
  g.beginPath();g.ellipse(x,y,r,Math.max(1,r*.28),-.09,0,Math.PI*2);g.stroke();
 }
 for(const s of [-1,1]){
  g.strokeStyle='#aaf7ff';g.lineWidth=1.8;g.beginPath();g.moveTo(x+s*spread*.31,y);
  g.quadraticCurveTo(x+s*spread*.56,y-spread*.47,x+s*spread*.87,y-spread*.31);g.stroke();
 }
 // A brief, grounded bead and two restrained sprays precede the walls.
 // Keep them on the staff butt, never on a generic screen-space center.
 if(u<.58){
  const force=(1-u/.58)**2;g.globalAlpha=force*.94;
  g.fillStyle='#e3fbff';g.beginPath();g.ellipse(x,y,Math.max(1.1,size*.011),
   Math.max(.75,size*.0041),-.09,0,6.2832);g.fill();
  const v=u/.58;
  for(let i=0;i<6;i++){
   const sign=i%2?1:-1,dx=sign*(4+(i>>1)*3+v*(4+(i>>1)*6)),dy=(4+(i>>1)*2.3)*Math.sin(Math.PI*v*.86);
   g.globalAlpha=force*(i<4?.77:.55);g.strokeStyle=i%3?'#abf3fe':'#fff6ce';g.lineWidth=i<2?1.3:.9;
   g.beginPath();g.moveTo(x+dx*.68,y-dy*.85);g.quadraticCurveTo(x+dx*.89,y-dy-1.6,x+dx,y-dy);g.stroke();
  }
 }
 g.restore();
}
// Two curling wave fronts converge on the selected enemy at the damage frame.
function breakers138(c,t,low,visible=1){
 const {g,w,h,bx,by}=c
 if(t<.96||t>3.36)return
 const lift=smooth45((t-.96)/.9),rush=smooth45((t-2.22)/.63),age=clamp45((t-2.85)/.51)
 const x=w*.5+(bx-w*.5)*rush,y=h*.73+(by-h*.73)*rush
 for(const side of [-1,1]){
  g.save();g.translate(x,y);g.scale(side,1)
  const gap=w*.31*lift*(1-rush),H=Math.min(h*.57,y*.94)*lift*(1-.94*rush)
  g.globalAlpha=lift*(1-age)*.84*visible
  const water=g.createLinearGradient(0,-H-1,0,h*.2)
  water.addColorStop(0,'#ecffff');water.addColorStop(.13,'#40daec');water.addColorStop(.55,'#1264a6ab');water.addColorStop(1,'#002b6122')
  const n=low?16:36
  if(H>4&&rush<.98){
   // Curl the lip over the inside edge, with a dark hollow and white rim.
   g.save()
   g.translate(gap*.82,-H*.42)
   const R=Math.min(H*.32,w*.12)
   for(let j=0;j<(low?3:6);j++){
    const radius=R*(1-j*.094)
    const points=[]
    for(let i=0;i<=n;i++){
     const u=i/n,a=-.42-u*4.52+Math.sin(t*4+j*.46)*.14
     const r=radius*(1-.76*u)*(1+.042*Math.sin(21*u-t*8+j))
     points.push([Math.cos(a)*r,Math.sin(a)*r*.86])
    }
    lineM45(g,points,j===0?'#e6ffff':j%2?'#03517b99':'#69e4efa6',Math.max(.8,R*(j===0?.052:.083)))
   }
   g.restore()
  }
  g.save();g.globalAlpha*=1-smooth45((t-2.76)/.16)
  for(let j=0;j<3&&age<.15;j++){
   const edge=[]
   for(let i=0;i<=n;i++){
    const u=i/n,r=Math.sin(u*15-t*6+j)*.025+Math.sin(u*39+t*7)*.017
    edge.push([gap*(.75+.32*u)+w*(.045*j+.27*u*u-.095*Math.sin(u*3.14)*rush)*(1-rush),-H*(.36+.69*u+r-j*.085)])
   }
   g.beginPath();for(const p of edge)g.lineTo(...p)
   g.lineTo(w,h);g.lineTo(gap*.86,h*.34);g.closePath();g.fillStyle=water;g.fill()
   lineM45(g,edge,'#c4ffff',1.6+j*.4)
   for(let i=1;i<n;i+=2){
    const [a,b]=edge[i],u=(t*1.4+rng45(i,j+1))%1
    lineM45(g,[[a,b],[a+u*6,b+H*u*u*.52]],'#9efbff73',1.3)
    ellipseM45(g,a-u*13,b-52*u*(1-u),2,1.4,'#ffffffcb')
   }
  }
  g.restore()
  if(age>0)for(let i=0;i<(low?10:23);i++){
   const v=rng45(i,8),a=h*age*(.1+.65*v),b=h*age*(.92*age-.35-rng45(i,9))
   lineM45(g,[[a*.84,b*.84],[a,b]],'#dcffff',1+4*(1-age))
  }
  g.restore()
 }
}

// A single advancing front. The first point is the projected staff butt.
function seaPulse164({g,w,h,bx,by},[x,y],age,compact){
 const u=clamp45(age/.74),front=frontSea173(age),size=Math.min(w,h)
 const dx=bx-x,dy=by-y,theta=Math.atan2(dy,dx)
 g.save()
 g.globalAlpha=(1-smooth45((u-.42)/.58))*.92
 const cracks=compact?4:7
 for(let i=0;i<cracks;i++){
  const a=theta+(i-(cracks-1)*.5)*.49,points=[[x,y]]
  for(let j=1;j<=7;j++){
   const d=size*(.12+.23*rng45(i,10))*Math.min(j/7,front*2.6)
   const turn=a+(rng45(i,j)-.5)*.42
   points.push([x+Math.cos(turn)*d,y+Math.sin(turn)*d*.46])
   if(j/7>=front*2.6)break
  }
  lineM45(g,points,'#2a3b45b8',3)
  lineM45(g,points,'#ffedab',1.15)
 }
 g.translate(x+dx*front,y+dy*front)
 g.rotate(theta)
 const R=size*(.026+.34*front)
 for(let j=0;j<3;j++){
  const p=[]
  for(let i=-12;i<=12;i++){
   const v=i/12
   p.push([-R*(.42*v*v+j*.084)+size*.007*Math.sin(i*2+age*20),R*v])
  }
  lineM45(g,p,['#f7ffff','#77e4ff','#1c93ba'][j],1+size*(.009-j*.003))
 }
 g.restore()
}

function seaPassage164({g,w,h,bx,by},t,visible,compact){
 const rise=smooth45((t-1.08)/.73),rush=smooth45((t-2.22)/.63)
 if(!rise||rush>=1)return
 const cx=w*.52+(bx-w*.52)*rush,cy=h*.51+(by-h*.51)*rush
 const depth=h*.51*(1-rush),span=Math.min(w*.19,h*.32)*rise*(1-rush)
 g.save();g.translate(cx,cy);g.globalAlpha=visible*rise*(1-rush)
 const road=g.createLinearGradient(0,0,0,depth)
 road.addColorStop(0,'#fff5aece');road.addColorStop(.23,'#d09e5866')
 road.addColorStop(.71,'#47627377');road.addColorStop(1,'#081a3811')
 g.beginPath();g.moveTo(0,0);g.lineTo(span,depth);g.lineTo(-span,depth);g.closePath()
 g.fillStyle=road;g.fill()
 for(let i=0;i<(compact?22:54);i++){
  const z=rng45(i,7),u=2*rng45(i,13)-1
  const y=z*depth,x=z*span*u*.91
  const flicker=.5+.5*Math.sin(t*7+i*4.3)
  ellipseM45(g,x,y,span*z*(.018+.10*flicker),.4+z,'#1a415a88')
  lineM45(g,[[x-span*z*.08,y-1],[x+span*z*.077*flicker,y-1]],i%3?'#fff4bcaa':'#acf9ffbf',.45+z)
 }
 g.globalCompositeOperation='lighter'
 const sun=g.createLinearGradient(0,0,0,-h*.54)
 sun.addColorStop(0,'#fff1bca6');sun.addColorStop(.6,'#ffda852b');sun.addColorStop(1,'#fff6d900')
 for(let i=-2;i<=2;i++){
  const x=(i*.105+.038*Math.sin(t*2+i))*w
  g.beginPath();g.moveTo(0,0);g.lineTo(x-w*.035,-h*.54);g.lineTo(x+w*.016,-h*.54);g.closePath();g.fillStyle=sun;g.fill()
 }
 ellipseM45(g,0,0,span*.37,1.6,'#ffffd9')
 g.restore()
}

function seaMist164({g,w,h,bx,by},age,compact){
 const u=clamp45(age/.75),size=Math.min(w,h)
 g.save()
 g.globalCompositeOperation='source-over'
 for(let i=0;i<(compact?10:24);i++){
  const v=rng45(i,9),side=i%2?1:-1
  const x=bx+side*size*(.04+.53*v)*Math.sqrt(u)
  const y=by+size*(.12*rng45(i,7)-.32*u*(.45+v))
  g.globalAlpha=.19*Math.sin(Math.PI*Math.sqrt(u))**2
  ellipseM45(g,x,y,size*(.04+.11*u),size*(.024+.034*v),'#b1e6ef')
  g.globalAlpha=(1-u)**2
  const d=size*(.22+.55*v),sy=by+d*(1.45*u*u-1.33*u)
  const sx=bx+side*u*d
  lineM45(g,[[sx,sy],[sx-side*d*.033,sy-d*(2.9*u-1.33)*.038]],'#f4ffff',1.2+v*2)
 }
 g.restore()
}

// Low-power path projects the floor in strips and keeps each crest on a separate clock.
function seaPlanes172({g,w,h,bx},[wall,bed],t,visible){
 const lift=smooth45((t-.83)/.91),rush=smooth45((t-2.22)/.63)
 if(!lift||rush>=1)return
 const center=w*.52+(bx-w*.52)*rush,gap=Math.min(w*.32,h*.36)*lift*(1-rush)
 g.save();g.globalAlpha=visible*lift*(1-rush)*.94
 for(const side of [-1,1]){
  g.save();g.translate(center,0);g.scale(-side,1)
  const width=side<0?center:w-center
  for(let i=0;i<20;i++){
   const q=i/20,offset=gap*Math.max(0,2*q-1)+h*.016*Math.sin(8*q+t*4+side)
   const H=h*(.32+.75*lift-.73*rush+.04*Math.sin(t*5+side))
   g.drawImage(wall,wall.naturalWidth*.04,q*wall.naturalHeight*.94,wall.naturalWidth*.64,wall.naturalHeight*.047,-width,h-H+q*H,Math.max(1,width-offset),H/20+1)
  }
  g.restore()
 }
 g.restore()
}
function foam172({g,w,h},img,x,y,age,size){
 if(age<0||age>=.57)return
 const p=age/.57,u=Math.min(w,h)*size
 const W=u*(.38+1.04*Math.sqrt(p)),H=u*(.22+.67*Math.sin(Math.PI*Math.sqrt(p)))
 g.save();g.globalAlpha=(1-smooth45((p-.14)/.86))*.89
 g.drawImage(img,x-W*.5,y-H*.86,W,H)
 g.restore()
}

// Slow the hanging crest, accelerate the collapse and hold the contact pose.
function surge173(t){
 if(t<=2.22)return t
 if(t<2.85){const k=(t-2.22)/.63;return 2.22+.63*(.25*k+.75*k*k)}
 if(t<2.92)return 2.85
 return t<3.45?2.85+(t-2.92)*.60/.53:t
}
function frontSea173(age){return 1-(1-clamp45(age/.74))**2}
function channel173({g,w,h,bx,by},[x,y],age,t,bed,compact){
 const dx=bx-x,dy=by-y,len=Math.hypot(dx,dy)
 if(len<1)return
 const front=frontSea173(age)
 const close=smooth45((t-2.22)/.63),start=len*close
 const size=Math.min(w,h),width=size*.138*smooth45(age/.62)*(1-close)
 if(width<1||front*len<=start)return
 g.save();g.translate(x,y);g.rotate(Math.atan2(dy,dx))
 const n=compact?16:32,step=len/n
 const banks=[[],[]]
 for(let i=0;i<n;i++){
  const left=Math.max(start,i*step),right=Math.min(front*len,(i+1)*step)
  if(right<=left)continue
  const q=left/len,head=clamp45((front-q)*7)
  const half=width*(1-.46*q)*Math.sqrt(head)*(.96+.05*Math.sin(i+age*8))
  g.globalAlpha=.92*head*smooth45(age/.24)*(1-close)
  g.drawImage(bed,bed.naturalWidth*(.09+.82*q),bed.naturalHeight*.31,bed.naturalWidth*.82/n,bed.naturalHeight*.4,left,-half,right-left+.65,half*2)
  for(let j=0;j<2;j++)banks[j].push([left,(j?1:-1)*half])
 }
 g.globalAlpha=.89*(1-close)*smooth45(age/.21)
 for(const bank of banks)if(bank.length>1){
  bank.push([front*len,0])
  lineM45(g,bank,'#12bbc488',size*.023)
  lineM45(g,bank,'#edffff',size*.005)
 }
 lineM45(g,[[start,0],[front*len,0]],'#ffecacaa',size*.008)
 g.restore()
}
function spray173({g,w,h,bx,by},age,compact){
 const u=Math.min(w,h),p=age/.68
 if(p>=1)return
 g.save()
 for(let i=0;i<(compact?16:44);i++){
  const v=rng45(i,8),vx=(rng45(i,7)-.5)*1.42,vy=.32+.89*v
  const x=bx+u*vx*p,y=by+u*(1.2*p*p-vy*p)
  g.globalAlpha=(1-smooth45((p-.36)/.64))*.8
  lineM45(g,[[x,y],[x-u*vx*.026,y-u*(2.4*p-vy)*.026]],'#b8f5ff',.85+v*1.8)
 }
 g.restore()
}

function wetAfter174({g,w,h,bx,by},age,compact){
 const u=Math.min(w,h),fade=1-smooth45((age-.18)/.55)
 if(age<=0||fade<=0)return
 g.save()
 g.translate(bx,Math.min(h*.93,by+.119*u));g.scale(1,.26)
 const radius=u*(.1+.38*smooth45(age/.45))
 g.globalAlpha=.46*fade
 ellipseM45(g,0,0,radius,radius,'#196d86a8')
 for(let j=0;j<(compact?6:14);j++){
  const a=rng45(j,5)*6.28,d=radius*(.22+.76*rng45(j,2))
  const x=d*Math.cos(a),y=d*Math.sin(a),width=.038*u*(1+.7*Math.sin(age*21+j))
  lineM45(g,[[x-width,y],[x,y-1],[x+width,y]],j%4?'#c8fcff':'#ffeaad',3)
 }
 for(let j=0;j<2;j++){
  const r=radius*(.92-j*.32)
  g.strokeStyle='#adf7ff';g.lineWidth=2;g.beginPath();g.ellipse(0,0,r,r,0,0,Math.PI*2);g.stroke()
 }
 g.restore()
}
