// Project a moving celestial court behind the foreground weapon and party.
let courtGPU68
const fragment68=fragment66.slice(0,fragment66.indexOf('void main'))+`
uniform float signId;
float shine(float d,float w){return w/(w+abs(d));}
void main(){
 vec2 p=(uv-aim)*vec2(aspect,1.);
 float r=length(p),a=atan(p.y,p.x+.00001);
 float q=smoothstep(.29,.86,t),age=max(0.,t-1.);
 vec3 gold=vec3(1.,.64,.20),pearl=vec3(1.,.94,.69);
 float blast=step(1.,t)*exp(-age*6.);
 if(signId<.5){
  float lance=shine(r-.46*age*4.,.009);
  gl_FragColor=vec4(gold*(lance+.09/(r+.04))+pearl*pow(abs(cos(a*4.)),17.)*blast,blast);
  return;
 }
 bool grace=signId<1.5;
 vec3 glow=grace?vec3(.18,.96,.87):vec3(.72,.28,1.);
 float f=sea(p*4.+vec2(.0,-t*1.4));
 float n=sea(p*8.+f*2.-t);
 float radius=.06+.29*q+.07*age;
 float band=r-radius;
 float arc=shine(band,.002)+shine(band+.031,.0014)+shine(band-.046,.0016);
 float teeth=pow(abs(cos(a*36.+t*3.)),16.)*step(abs(band+.015),.016);
 float petal=abs(cos(6.*a+t*1.4));
 float filigree=shine(band+.065+.08*petal,.002);
 float edge=shine(band-.022*cos(a*12.-t*2.),.0016);
 float rays=pow(noise(vec2(a*42.,t*.78)),5.)*shine(band,.34);
 float columns=pow(abs(cos(p.x*9.)),44.)*(.16+.75*n)*smoothstep(.05,.87,uv.y);
 vec3 col=vec3(.022,.016,.085)+glow*(.56*f*f+pow(n,4.)+.8*rays);
 col+=gold*(arc+teeth+filigree+edge+columns)*q;
 float pulse=shine(r-age*1.36,.016);
 if(grace){
  float dome=length(p*vec2(.9,1.15));
  col+=glow*(shine(dome-.53*q,.011)+.34*shine(dome-.51*q,.08));
  col+=pearl*pow(noise(vec2(p.x*27.,t)),4.)*q;
 }else{
  float split=abs(p.x+.18*p.y);
  col+=glow*pow(n,2.)*smoothstep(.49,.95,t);
  col+=pearl*shine(split,.003+.036*blast)*smoothstep(.83,1.,t)*1.7;
 }
 col+=(pearl+glow*.4)*blast*(pulse+.12/(r+.063));
 col+=gold*.028/(r+.024)*q;
 gl_FragColor=vec4(col,(.7+.18*awake)*smoothstep(.15,.46,t)*(1.-smoothstep(1.04,1.38,t)));
}`

function royal68(stage,c,key,pace,hit,end){
 const {w,h,g,a,b,team,awake}=c,ward=key==='0b',basic=key==='0a'
 const focus=ward&&team.length?team.reduce((v,q)=>({x:v.x+q.x/team.length,y:v.y+q.y/team.length}),{x:0,y:0}):b
 const {x,y}=focus
 const low=localStorage.getItem('sea66')==='low'
 const gpu=low?null:(courtGPU68??=surface66(fragment68,()=>{courtGPU68=null}))
 const root=document.createElement('div')
 root.className='sea66';root.setAttribute('aria-hidden','true')
 if(gpu){
  const d=Math.min(1.5,Math.sqrt(640000/(w*h)))
  gpu.canvas.width=Math.round(w*d);gpu.canvas.height=Math.round(h*d)
  root.append(gpu.canvas)
 }
 stage.append(root)
 let cut,camera,notes=[]
 if(!basic){
  cut=document.createElement('div');cut.className='cut66 king68'
  cut.style.fontSize=Math.min(w*.046,h*.145)+'px'
  cut.innerHTML='<div><small>UR　·　SOLOMON</small><strong>'+stageNames47[key]+'</strong><span>'+(awake?'각성　✦　':'')+'열왕기상 3:'+ (ward?'9–12':'16–28')+'</span></div>'
  root.append(cut)
  if(s.fx&&window.AudioContext){
   const chord=ward?[392,494,587,784]:[196,147,98,73.42]
   notes=chord.map((hz,i)=>setTimeout(()=>{
    if(root.isConnected&&!stage.closest('dialog:not([open])'))noteHz(hz,.54/pace,.029)
   },hit*(.08+i*.205)/pace))
  }
  camera=stage.animate?.([{scale:'1'},{scale:'1.035',offset:.34},{scale:'1',offset:.48},{scale:ward?'1.04':'1.08',offset:.713},{scale:'1.03',translate:ward?'0 0':'-.7% .7%',offset:.77},{scale:'1',translate:'0 0'}],{duration:hit*1.4/pace})
 }
 const cleanup=()=>{notes.forEach(id=>clearTimeout(id));root.remove();camera?.cancel()}
 const circle=(px,py,r,ry,color,width)=>{
  g.beginPath();g.ellipse(px,py,r,ry,0,0,Math.PI*2);g.strokeStyle=color;g.lineWidth=width;g.stroke()
 }
 function paint(ms){
  const t=ms/hit,age=clamp45((ms-hit)/(end-hit)),grow=smooth45((t-.32)/.45)
  if(gpu&&gpu.canvas.parentNode===root)gpu.draw(t,x/w,y/h,awake,basic?0:ward?1:2)
  if(cut){
   cut.style.opacity=smooth45(t/.06)*(1-smooth45((t-.33)/.13))
   cut.style.clipPath='inset('+48*(1-smooth45(t/.09))+'% 0)'
  }
  g.save();g.globalAlpha*=basic?1:grow*(1-smooth45(age))
  if(!gpu&&!basic){g.fillStyle='#13082c84';g.fillRect(0,0,w,h)}
  if(basic){
   const u=clamp45(t),px=a.x+(b.x-a.x)*u,py=a.y+(b.y-a.y)*u-Math.sin(u*Math.PI)*h*.14
   mistM45(g,px,py,h*.11,'#ffb239c9')
   g.translate(px,py);g.rotate(t*5)
   for(let i=0;i<4;i++){g.rotate(Math.PI/2);lineM45(g,[[0,0],[h*.056,0]],'#fff5bd',2)}
  }else if(ward){
   for(const q of team.length?team:[a,b]){
    const r=h*(.11+.04*age)*grow
    circle(q.x,q.foot,r,r*.24,'#fff0aa',1.8)
    circle(q.x,q.y,r,r*1.31,'#86ffe7',1.3)
    for(const side of [-1,1])for(let i=0;i<10;i++){
     const f=i/10
     g.save();g.translate(q.x+side*r*.52,q.y+r*.56);g.scale(side,1)
     g.rotate(-.76+f*.88-.22*Math.sin(t*6))
     const l=r*(1.55-.74*f)
     g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(l*.65,-r*.16,l,-l*.7)
     g.quadraticCurveTo(l*.71,r*.14,0,0)
     g.fillStyle=i%2?'#fff3bec2':'#98ffe7cb';g.fill();g.restore()
    }
   }
  }else{
   const drop=smooth45((t-.73)/.27),L=h*.72
   g.save();g.translate(x,y);g.rotate(.178)
   g.translate(0,-h*.46*(1-drop)+h*.08*age)
   const facet=(pts,color)=>{g.beginPath();for(const [u,v] of pts)g.lineTo(u*L,v*L);g.closePath();g.fillStyle=color;g.fill()}
   mistM45(g,0,-L*.33,L*.38,'#b277ffd0')
   for(const side of [1,-1]){
    g.save();g.scale(side,1)
    facet([[0,0],[.066,-.17],[.066,-.68],[0,-.76]],side===1?'#e5dcff':'#7353bf')
    facet([[0,0],[.066,-.17],[.066,-.68],[.051,-.66],[.045,-.17]],'#fff6ce')
    facet([[0,-.59],[.15,-.72],[.26,-.78],[.18,-.63],[0,-.54]],'#e79b38')
    facet([[0,-.59],[.26,-.78],[.15,-.61]],'#ffeba2')
    g.restore()
   }
   facet([[0,-.5],[.065,-.61],[0,-.78],[-.065,-.61]],'#ffdc65')
   facet([[0,-.55],[.041,-.61],[0,-.72],[-.041,-.61]],'#7645e8')
   g.restore()
  }
  g.restore()
 }
 return {paint,cleanup}
}
