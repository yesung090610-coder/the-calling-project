// Companion portrait sheet order, followed by two contact motifs per companion.
const paths70=[
 [2,'dawn','wine'],[3,'net','sea'],[6,'wheat','embrace'],[11,'ark','leaf'],
 [12,'stars','prayer'],[17,'night','thunder'],[21,'ridge','summit'],[22,'palm','river'],
 [23,'torch','dew'],[24,'abyss','tide'],[27,'drum','veil'],[29,'arrow','oath'],
 [1,'wheat','veil'],[7,'dawn','stars'],[8,'thread','prayer'],[9,'leaf','dawn'],
 [10,'palm','drum'],[19,'wheat','embrace'],[20,'thread','ridge'],[25,'night','oath'],
 [30,'summit','dew'],[31,'drum','thunder']
]
const shapes70=['dawn','wine','net','sea','wheat','embrace','ark','leaf','stars','prayer','night','thunder','ridge','summit','palm','river','torch','dew','abyss','tide','drum','veil','arrow','oath','thread']
let pathsGPU70
const fragment70=fragment66.slice(0,fragment66.indexOf('void main'))+`
uniform float signId;
uniform vec3 tint;
float glow(float d,float w){return w/(w+abs(d));}
void main(){
 vec2 p=(uv-aim)*vec2(aspect,1.);
 float x=p.x,y=p.y,r=length(p),a=atan(y,x+.0001),k=signId;
 float q=smoothstep(.25,.98,t),age=max(0.,t-1.),hit=step(1.,t)*exp(-age*8.);
 float f=sea(p*4.+vec2(.2*t,-t)),n=sea(p*8.+f*2.-t);
 vec3 sun=vec3(1.,.74,.29),aqua=vec3(.08,.62,.88),snow=vec3(.9,.97,1.);
 vec3 col=vec3(.01,.02,.063)+tint*(.27*f+.24*n*n);
 float stars=pow(noise(p*64.),24.)*(.8+.45*sin(8.*t+14.*x));
 float ray=pow(noise(vec2(a*31.,t*.6)),5.);
 float beam=pow(noise(vec2((x-.24*y)*27.,t)),4.);
 float ripple=length(vec2(x,3.*y));
 float surf=sea(vec2(x*4.-2.*t,y*25.+n*4.));
 if(k<.5)col+=sun*(ray+glow(r-.23*q,.007)+.043/(r+.035));
 else if(k<1.5)col+=mix(aqua,vec3(.94,.064,.49),smoothstep(.38,.68,q-.4*x))*(surf*.85+pow(surf,5.)*3.);
 else if(k<2.5){
  vec2 mesh=abs(sin(vec2(x+y,x-y)*22.+n*2.-3.*t));
  col+=aqua*n*n+sun*glow(min(mesh.x,mesh.y),.06)*glow(r-.27,.23);
 }else if(k<3.5)col+=aqua*(surf+glow(ripple-q*.6,.017)+pow(surf,6.)*4.);
 else if(k<4.5)col+=sun*(pow(n,3.)+beam+glow(y+.22+.08*sin(9.*x+5.*t),.019));
 else if(k<5.5)col+=sun*glow(abs(x)-(.38-.32*q)-.1*cos(y*8.),.023)+tint*ray;
 else if(k<6.5)col+=mix(aqua*surf,sun*pow(sin(y*58.+n),12.)*.5,step(.1,y+.2*cos(x*3.)));
 else if(k<7.5)col+=vec3(.29,.87,.32)*(pow(n,3.)+glow(r-.3*q-.081*cos(a*5.+t),.015));
 else if(k<8.5)col+=snow*stars*3.+vec3(.49,.21,.9)*pow(f,3.)*2.+sun*glow(r-.34,.004);
 else if(k<9.5)col+=snow*(beam+glow(x,.023)*q)+sun*glow(r-.26*q,.007);
 else if(k<10.5)col+=snow*stars*2.+aqua*glow(length(p-vec2(.12,.24))-.11,.006)+tint*beam*.36;
 else if(k<11.5)col+=snow*glow(x+.29*(n-.5),.009)*q+aqua*n*n;
 else if(k<12.5)col+=sun*(glow(y+.4*abs(x)+.26*f-.22,.019)+pow(n,3.));
 else if(k<13.5)col+=sun*(beam+glow(abs(x)-.22,.018)+glow(y-.2,.008));
 else if(k<14.5)col+=vec3(.36,.8,.24)*pow(n,3.)+sun*pow(abs(cos(a*7.)),11.)*glow(r-.26,.15);
 else if(k<15.5)col+=aqua*(surf*.62+glow(y-.15*sin(5.*x-5.*t),.052));
 else if(k<16.5)col+=vec3(1.,.25,.02)*smoothstep(.25,.68,n+.22*q-abs(x))+sun*pow(f,3.);
 else if(k<17.5)col+=aqua*glow(r-.29*q,.03)+snow*(stars+glow(ripple-.48*q,.012));
 else if(k<18.5)col+=aqua*glow(r-.31,.12)*pow(noise(vec2(a*4.+13.*r+t*3.,t)),3.);
 else if(k<19.5)col+=aqua*(surf*.8+glow(y-.28*sin(x*4.-5.*t)-.15*n,.053));
 else if(k<20.5)col+=tint*glow(sin(25.*r-t*14.),.16)+sun*ray;
 else if(k<21.5)col+=tint*sea(vec2(x*14.+f*3.,y-t))+sun*glow(abs(x)-.42*q,.009);
 else if(k<22.5)col+=sun*(glow(y-.2*x,.012)+glow(abs(y-.2*x)-.12,.008))*q;
 else if(k<23.5)col+=sun*(glow(length(p-vec2(.14,0.))-.26,.011)+glow(length(p+vec2(.14,0.))-.26,.011));
 else col+=tint*(glow(y-.16*sin(6.*x+t*4.),.016)+glow(y+.16*sin(6.*x+t*4.),.012)+beam);
 col+=(tint+snow*.32)*hit*(glow(r-1.6*age,.015)+.082/(r+.08));
 gl_FragColor=vec4(col,(.74+.12*awake)*smoothstep(.18,.42,t)*(1.-smoothstep(1.04,1.45,t)));
}`
function face70(i){
 const tile=i%12
 return '--face:url(paths'+(i<12?'A':'B')+'70.webp);--col:'+tile%3*50+'%;--row:'+Math.floor(tile/3)*100/3+'%'
}
let tab70=2
function hall70(rank=tab70){
 tab70=rank
 const box=byId('skillRoom40')
 box.className='skillRoom40 hall69'
 const rows=rank===3?[13,0]:rank===2?heroes69.slice(0,8):paths70.filter((_,i)=>(i<12)===(rank===1)).map(p=>p[0])
 const cards=rows.map((id,i)=>{
  const j=paths70.findIndex(p=>p[0]===id)
  const style=id===5?'background:linear-gradient(90deg,transparent 40%,#080d24ba),url(/elah135.webp) 35% 46%/cover':rank===3?'--portrait:url('+(id?'exodus66':'king68')+'.webp);--strip:50%':rank===2?'--portrait:'+portrait69(i)+';--strip:'+i%4*100/3+'%':face70(j)
  const names=id===13?mosesSkills45:stories47[id]?.kit||rosterKits51[id]
  const buttons=(stories47[id]?'<button onclick="watchTrio47('+id+',2)">'+stageNames47[storyKey136(id,2)]+'</button>':'')+names.map(([name],k)=>'<button onclick="'+(id===13?'watchMoses45('+k+')':(stories47[id]?'watchTrio47':'watchRoster51')+'('+id+','+k+')')+'">'+name+'</button>').join('')
  return '<section><div class="badge70 rank'+rank+'" style="'+style+'"><b>'+allies[id][0]+'</b></div>'+buttons+'</section>'
 }).join('')
 box.innerHTML='<header><h2 id="skillTitle40">스킬 전시관</h2><button onclick="this.closest(\'dialog\').close()">전장 체험</button></header><nav class="tabs70">'+[3,2,1,0].map(k=>'<button aria-pressed="'+(k===rank)+'" onclick="hall70('+k+')">'+tiers26[k]+'</button>').join('')+'</nav><div class="grid69">'+cards+'</div>'
 box.scrollTop=0
 if(!box.open)box.showModal()
}
