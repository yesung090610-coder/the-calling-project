// One reusable GPU surface. All time values are in skill seconds at normal speed.
let ocean66
const vertex66=`attribute vec2 p;varying vec2 uv;
void main(){uv=p*.5+.5;gl_Position=vec4(p,0.,1.);}`
const fragment66=`precision highp float;
varying vec2 uv;
uniform float t,aspect,awake,planted;
uniform vec2 aim;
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
 float n=sea(p),foam=sea(p*3.+n*3.);
 float d=min(edge,depth)+.066*(foam-.5);
 float mask=smoothstep(-.012,.012,d);
 float light=exp(-4.*abs(depth))+.5*exp(-9.*abs(edge));
 vec3 gold=mix(vec3(1.,.66,.24),vec3(1.,.88,.57),awake);
 vec3 water=mix(vec3(.008,.04,.16),vec3(.0,.58,.72),clamp(light*.6+n-.38,0.,1.));
 water+=vec3(.12,.65,.85)*(smoothstep(.5,.84,n)*.6+pow(foam,5.)*2.);
 water+=vec3(.74,1.,1.)*smoothstep(.57,.94,foam+.8*exp(-19.*abs(d))+.25*light);
 float ray=abs(x)/(.15+abs(y-.49));
 float shaft=pow(noise(vec2(ray*24.,t*.5)),4.)*.62;
 float star=.018/(.014+length(vec2(x,y-.49)));
 vec3 sky=vec3(.018,.055,.14)+vec3(.04,.24,.32)*f+gold*(shaft+star+exp(-abs(x)*45.)*.75);
 float road=smoothstep(.46,.49,1.-y);
 sky+=road*gold*(.3+noise(vec2(x*16.,y*110.+t*4.))*.38)*exp(-abs(x)*6.);
 vec3 col=mix(sky,water,mask);
 float alpha=mix(mix(.58,.99,mask),mix(.13,.93,mask),planted);
 float blast=step(2.85,t)*exp(-age*6.);
 col+=blast*(vec3(.56,.9,1.)*(ring+1.5*exp(-r*1.5))+gold*.38);
 col+=gold*exp(-abs(t-1.28)*9.)*exp(-abs(x)*13.);
 gl_FragColor=vec4(col,alpha*smoothstep(.55,1.15,t)*(1.-smoothstep(2.91,3.5,t)));
}`
function surface66(source=fragment66,onLoss=()=>{ocean66=null}){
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
 return {canvas,draw(t,x,y,aw,k,rgb,usePlant=false){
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
 voice(.78,2.14,110,4200,.23,true,.7)
 voice(2.22,.64,360,7100,.14,true,.91)
 voice(2.85,.72,164,31,.24);voice(2.85,.82,6200,270,.28,true)
 return ()=>out.disconnect()
}
function partSea66(host,actor,target,c,pace){
 const {g,w,h,bx,by,aw}=c
 const low=localStorage.getItem('sea66')==='low'
 const groundModel=typeof stagePoint158==='function'&&!!actor.cue158?.()
 const gpu=low?null:(ocean66??=surface66())
 const root=document.createElement('div');root.className='sea66'
 root.setAttribute('aria-hidden','true')
 const cut=document.createElement('div');cut.className='cut66 moses139'
 cut.style.fontSize=Math.min(w*.052,h*.16)+'px'
 cut.innerHTML='<div><small>MOSES　·　EXODUS 14</small><strong>'+(aw?'바다의 심판':'갈라진 홍해')+'</strong><span>모세　✦　출애굽기 14:21</span></div>'
 if(gpu){
  const d=Math.min(1.5,Math.sqrt(660000/(w*h)))
  gpu.canvas.width=Math.round(w*d);gpu.canvas.height=Math.round(h*d)
  root.append(gpu.canvas)
 }
 root.append(cut);host.append(root)
 const dur=3600/pace
 const motion=(el,frames)=>el.animate?.(frames,{duration:dur,easing:'linear'})
 const camera=motion(host,[
  {scale:'1'},{scale:'1.035',offset:.26},{scale:'1',offset:.47},
  {scale:'1.048',offset:.765},{scale:'1.048',offset:.792},
  {scale:'1.085',translate:'-1% 1%',offset:.813},{scale:'1.06',translate:'.8% -1%',offset:.84},
  {scale:'1.04',translate:'-.5% .3%',offset:.866},{scale:'1',translate:'0 0'}])
 motion(cut,[{clipPath:'inset(50% 0)',opacity:0},{clipPath:'inset(0 0)',opacity:1,offset:.045},
  {clipPath:'inset(0 0)',opacity:1,offset:groundModel?.205:.238},{clipPath:'inset(0 100% 0 0)',opacity:0,offset:groundModel?.278:.32},{opacity:0}])
 const recoil=motion(target,[{offset:.791,filter:'brightness(1)',rotate:'0deg'},{offset:.81,filter:'brightness(3)',rotate:'12deg'},
  {offset:.85,filter:'brightness(1.8)',rotate:'12deg'},{offset:.96,filter:'brightness(1)',rotate:'0deg'}])
 // The legacy sprite rocks about its center. The rig already articulates its
 // spine and arms, so only the brightness cue applies to the active 3D actor.
 const planted=actor.classList?.contains('mosesBattleReady144')||!!actor.tip143
 const cast=motion(actor,[{rotate:'0deg'},{rotate:planted?'0deg':'-9deg',offset:.26},{rotate:planted?'0deg':'6deg',filter:'brightness(1.7)',offset:.33},{rotate:'0deg',filter:'brightness(1)',offset:.57}])
 let stop=()=>{}
 try{stop=surfSound66(pace)}catch{}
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
  const wet=groundModel?(wallVis>0?(t<2.22?.78+(2.22-.78)*clamp45((rigTime-wallStart)/Math.max(.15,2.22-wallStart)):t):0):t;
  if(groundModel){
   root.dataset.parting158=wallVis>=.92?'open':wallVis>0?'opening':foot158?'rippling':'ready';
   root.dataset.wallOpacity158=wallVis.toFixed(3);
  }
  if(gpu){
   gpu.canvas.style.opacity=String(wallVis);
   if(wallVis>0)gpu.draw(wet,bx/w,by/h,aw,null,null,groundModel);
  }else if(wallVis>0&&wet>.72){
   g.save();g.globalAlpha=clamp45((3.52-wet)*2.4)*wallVis;
   seaDraw45(c,clamp45((wet-.72)/2.7));g.restore()
  }
  if(wallVis>0)breakers138(c,wet,low||groundModel&&w<480,wallVis);
  if(foot158&&plantAge<.55)waterGround158(g,foot158.p,plantAge,Math.min(w,h));
  g.save();g.globalCompositeOperation="lighter"
  const age=t-2.85
  const count=groundModel?(wallVis>0?(low?40:w<480?90:145):0):(low?65:255);
  for(let i=0;i<count;i++){
   const spark=t<1.15,hit=age>=0
   const life=hit?age*1.6:spark?(rng45(i,1)+t*.76)%1:(t-1.15+rng45(i,1))%1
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
