import * as T from 'three'

// Main curl and outward trailing undertow are independently deformed
// closed cross sections, joined in one buffer/draw. The hollow above
// the undertow remains visible between front and rear crests.
const section=[
 [0,0],[.015,.095],[.085,.255],[.23,.43],[.31,.61],[.29,.76],[.10,.89],
 [-.22,.985],[-.49,1.055],[-.68,1.064],[-.77,1.005],[-.75,.936],[-.61,.861],
 [-.37,.784],[-.055,.746],[.32,.728],[.75,.681],[1.17,.617],[1.51,.518],
 [1.78,.369],[1.97,.18],[2.05,0]]
const undertow=[
 [.53,0],[.46,.14],[.52,.308],[.77,.482],[1.02,.579],
 [1.39,.656],[1.77,.675],[2.19,.591],[2.54,.411],[2.69,.190],[2.74,0]]
export function seaBody226(compact=false){
 const pos=[],uv=[],bank=[],cross=[],stratum=[],index=[]
 for(const [layer,profile,columns] of [[0,section,compact?42:56],[1,undertow,compact?17:22]]){
  const len=profile.length
  for(let i=0;i<=columns;i++)for(let j=0;j<=len;j++){
   const at=j%len,[z,h]=profile[at],u=i/columns
   const [z0,h0]=profile[(at+len-1)%len],[z1,h1]=profile[(at+1)%len],d=Math.hypot(z1-z0,h1-h0)||1
   pos.push(u,h,z);uv.push(u,h);bank.push(j/len);cross.push((h1-h0)/d,(z1-z0)/d);stratum.push(layer)
   if(i&&j){const k=pos.length/3-1,r=len+1;index.push(k-r-1,k-1,k,k-r-1,k,k-r)}
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setAttribute('bank',new T.Float32BufferAttribute(bank,1));g.setAttribute('crossSlope',new T.Float32BufferAttribute(cross,2))
 g.setAttribute('stratum',new T.Float32BufferAttribute(stratum,1));g.setIndex(index);return g
}

// CPU witness of the same curled vertex, for droplets peeled off the lip.
// The current visual source is sampled once at the authoritative impact.
export function lipContact226(out,u,h,thick,side,time,gap,wallHeight,extent,travel=.4,span=.2){
 const q=(a,b,t)=>T.MathUtils.smoothstep(t,a,b)
 const near=side>0?1:0,t=time-u*travel-.027*near,caps=q(0,.123,u)*(1-q(.88,1,u))
 const swell=q(-.034,.116,t),crown=q(.058,span,t)
 const roll=crown*(1-q(.17,.39,t))
 const power=(swell*.30+crown*.70)*(.22+.78*caps**.47)
 const peak=Math.sin(17*u-time*5.3+.34*side)+.34*Math.sin(38*u-time*11.1),hood=q(.61,.99,h)
 const pitch=hood*(.12+.29*roll)*Math.sin(14*u-time*6.1)
 const shoulder=hood*hood*(.34+.21*Math.sin(u*22-time*6+side))
 const width=gap+.18*near+.16*Math.sin(u*4.8+.55*side)
 return out.set(extent*u+hood*.16*Math.sin(u*23-time*8)*caps,(h*(wallHeight-.99*near)+.33*peak*hood)*power-.027,
  side*(width+(thick*(.53+1.17*power+.11*Math.sin(u*9.8-time*4))+pitch-hood*.19*roll+shoulder)*caps))
}
export function wallVertex226(travel,span){return `
 attribute float bank,stratum;attribute vec2 crossSlope;
 uniform float time,extent,side,gap,rise,recede,wallHeight;
 varying vec2 sheet;varying vec3 normalView;varying vec3 viewRay;varying float bankV,water,lipRoll,turn,layerV,surfacePitch;
 float front(float u){return u*${travel}+step(0.,side)*.027+stratum*(.081+.047*u);}
 float rim(float u){return smoothstep(.0,.123,u)*(1.-smoothstep(.88,1.,u));}
 vec3 shaped(float u,float h,float thick){
  float t=time-front(u);
  float swell=smoothstep(-.034,.116,t);
  float crown=smoothstep(.058,${span},t);
  float roll=crown*(1.-smoothstep(.17,.39,t))*(1.-recede);
  float caps=rim(u);
  float nearWall=step(0.,side);
  float power=rise*(swell*.30+crown*.70)*(.22+.78*pow(caps,.47));
  float peak=sin(17.*u-time*5.3+.34*side)+.34*sin(38.*u-time*11.1);
  float hood=smoothstep(.61,.99,h);
  float sink=recede*smoothstep(.52,1.03,h)*.39;
  float bankWidth=gap+.18*nearWall+.16*sin(u*4.8+.55*side)+.62*recede;
  float pitch=hood*(.12+.29*roll)*sin(14.*u-time*6.1);
  // The fold gains a rounded shoulder before it spills forwards; the
  // broadening is outward, so it cannot eat into the safe central corridor.
  float shoulder=hood*hood*(.34+.21*sin(u*22.-time*6.+side));
  // The deep base spreads outward while the original leading lip retains
  // its exact position (including the CPU peeled-drop witness). The rear
  // shoulder runs later and slightly forward, then loses height first.
  float outerSpread=smoothstep(.0,1.44,thick)*(1.-smoothstep(.33,.80,h));
  float squeeze=(.34+.27*sin(10.3*u-time*4.7+side*.78))*outerSpread;
  float undertowRoll=stratum*smoothstep(.18,.59,h)*(.32*sin(19.6*u-time*8.8)+.15*sin(35.*u-time*12.));
  float drawDown=1.-stratum*(.185*recede+.10*smoothstep(.41,.68,t));
  float y=(h*(wallHeight-.99*nearWall)*drawDown-sink+.33*peak*hood+undertowRoll)*power-.027;
  float z=bankWidth+(thick*(.53+1.17*power+.11*sin(u*9.8-time*4.)) +pitch
    -hood*.19*roll + shoulder + h*.29*recede+squeeze*power+stratum*(.21*recede+.18*sin(u*13.-time*5.2)))*caps;
  float lag=stratum*(.33*sin(u*5.+side)-.60+.72*smoothstep(.07,.48,t));
  return vec3(extent*u+((hood*.16*sin(u*23.-time*8.))+lag)*caps,y,side*z);
 }
 void main(){
  float u=position.x,h=position.y,z=position.z;float t=time-front(u);
  vec3 p=shaped(u,h,z);
  // Normals follow the actual bent cross section and the traveling crest,
  // not the old undeformed thin wall. Two finite tangents are vertex-only.
  vec3 along=shaped(u+.002,h,z)-shaped(u-.002,h,z);
  vec3 across=shaped(u,h+.008*crossSlope.x,z+.008*crossSlope.y)-p;
  vec3 n=cross(along,across)*side;
  n=normalize(n+vec3(0.,.0000001,0.));
  vec4 v=modelViewMatrix*vec4(p,1.);
  gl_Position=projectionMatrix*v;
  sheet=vec2(u,h);bankV=bank;normalView=normalize(normalMatrix*n);viewRay=-v.xyz;layerV=stratum;surfacePitch=abs(n.y);
  water=rim(u)*smoothstep(-.03,.073,t);
  lipRoll=smoothstep(.06,.21,t)*(1.-smoothstep(.24,.44,t))*(1.-recede);
  turn=smoothstep(.08,.24,t);
 }
`}

export const wallFragment226=`
 uniform float time,fade,side,impact;
 varying vec2 sheet;varying vec3 normalView;varying vec3 viewRay;varying float bankV,water,lipRoll,turn,layerV,surfacePitch;
 float ripple(float a,float b){return sin(a+1.5*sin(b));}
 float speck(vec2 p){p=fract(p*vec2(.1273,.1137));p+=dot(p,p.yx+23.71);return fract(p.x*p.y);}
 float eddy(vec2 p){
  vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(speck(i),speck(i+vec2(1,0)),f.x),mix(speck(i+vec2(0,1)),speck(i+vec2(1,1)),f.x),f.y);
 }
 void main(){
  float x=sheet.x,h=sheet.y,b=bankV;
  float face=abs(dot(normalize(normalView),normalize(viewRay)));
  float skim=pow(1.-clamp(face,0.,1.),2.7);
  float lower=smoothstep(.013,.22,h);
  float shelf=smoothstep(.18,.57,h)*(1.-smoothstep(.79,1.09,h));
  float slope=(.50+.50*ripple(x*27.+h*9.-time*4.30,x*8.-h*14.+time*2.4));
  float surge=pow(.50+.50*ripple(x*44.+h*23.-time*7.,x*17.-h*8.),2.7);
  float trails=pow(max(.0,sin(x*78.+h*15.-time*7.)*sin(x*61.-h*37.+time*3.9)),4.);
  float roil=smoothstep(-.05,.86,ripple(x*22.-h*32.+time*7.,x*11.+h*8.));
  float top=smoothstep(.76,1.04,h);
  float film=1.-smoothstep(.23,.44,b);
  // Several slanted currents refract across the broad upper shoulder.
  // The same alpha ceiling is retained; thickness reads from sky-facing
  // ridges, deep hue on vertical turns and the separated rear shelf.
  float deepTurn=smoothstep(.49,.80,b)*(1.-smoothstep(.945,1.,b));
  float surface=smoothstep(.16,.92,surfacePitch);
  float ebb=smoothstep(.81,.997,.5+.5*ripple(x*39.-h*37.+time*7.7,x*13.+h*19.));
  float lens=smoothstep(.34,.87,.5+.5*ripple(x*28.+h*21.-time*6.5,h*23.-x*12.));
  float longRoll=.52+.48*ripple(x*19.-h*16.-time*4.9,x*22.+h*13.);
  float dens=(.23+.24*shelf+.13*skim+.085*surge+.075*deepTurn*(1.-surface))*lower;
  float backRamp=smoothstep(.068,.25,h)*(1.-smoothstep(.80,.94,h));
  float channel=smoothstep(.09,.39,h)*(1.-smoothstep(.53,.77,h));
  float inlet=channel*(.49+.51*lens)*(1.-.43*surface);
  float foamWake=eddy(vec2(x*37.-time*4.1,.42*b*33.-h*13.+time*5.1));
  float density=mix(dens,(.103+.18*longRoll+.065*surface+.138*inlet)*backRamp,layerV);
  vec3 dark=vec3(.0017,.039,.074), jade=vec3(.009,.24,.30), lagoon=vec3(.046,.50,.57);
  vec3 seaCore=mix(dark,jade,(.30+.60*slope+.12*lens)*(.57+.43*shelf));
  vec3 shoulderLight=mix(vec3(.003,.086,.13),vec3(.043,.42,.435),.50*longRoll+.43*lens);
  shoulderLight=mix(shoulderLight,vec3(.0035,.055,.084),inlet*.42);
  vec3 c=mix(seaCore,shoulderLight,deepTurn*(.31+.45*surface)+layerV*.26);
  float gloss=surface*(.38*lens+.17*ebb)*(1.-.24*layerV);
  c=mix(c,lagoon,clamp(.25*surge*film+.22*skim+.19*trails+gloss,0.,1.));
  c*=.68+.32*lower+.13*roil;
  // White aeration is confined to the moving lip and broken thin threads,
  // leaving the two heavier bodies visibly colored through the collision.
  vec2 bed=vec2(x*29.-time*5.72,h*11.+time*3.36);
  float clumps=eddy(bed+vec2(5.1*roil,2.7*slope));
  float cells=eddy(bed*2.65+vec2(clumps*7.1,-clumps*1.92));
  float crest=1.018+.12*(clumps-.5)+.062*sin(x*32.-time*10.+side);
  float ribbon=1.-smoothstep(.019,.130,abs(h-crest+(.49-b)*.15));
  float overturn=smoothstep(.271,.372,b)*(1.-smoothstep(.60,.731,b));
  float granular=smoothstep(.31,.76,clumps*.56+cells*.44);
  float turned=overturn*ribbon*(.58+.48*granular+.15*lipRoll+.34*impact);
  // Local ragged foam breaks through the coherent sheet for the instant the
  // lip spills. Do not extend the high white into the blue-green body.
  float tumble=smoothstep(.79,.965,h)*(1.-smoothstep(1.013,1.178,h))*overturn;
  float bubbles=smoothstep(.36,.82,cells*.59+clumps*.41);
  float air=smoothstep(.73,1.025,h)*pow(cells,1.6)*granular*(.44+.32*lipRoll);
  float splash=smoothstep(.58,.90,h)*(1.-smoothstep(.96,1.12,h))*pow(granular,2.2)*trails*.23;
  float spray=tumble*bubbles*(.20+.37*impact+.24*lipRoll);
  float cap0=clamp(turned+air+splash+spray+.093*skim*turn,0.,1.);
  float curledFoam=surface*deepTurn*granular*ebb*smoothstep(.38,.61,h);
  float shoulderTop=smoothstep(.32,.53,b)*(1.-smoothstep(.73,.89,b));
  float shelfLip=(1.-smoothstep(.024,.17,abs(h-.631+.114*(clumps-.52))))*shoulderTop;
  float shoals=smoothstep(.34,.76,foamWake*.49+cells*.51);
  float saddle=smoothstep(.25,.60,h)*shoulderTop*shoals;
  float slid=pow(saddle,2.0)*smoothstep(.39,.93,roil)*(.24+.16*impact);
  float backFoam=shelfLip*(.10+.48*pow(granular,1.8)+.26*shoals)+slid+curledFoam*.23;
  float cap=mix(clamp(cap0+curledFoam*.16,0.,1.),backFoam,layerV);
  c=mix(c,mix(vec3(.90,1.,.985),vec3(.66,.91,.89),layerV),cap*.91);
  float a=water*fade*(density+cap*(.34+.13*impact))*(.99-.27*step(0.,side));
  gl_FragColor=vec4(c,clamp(a,0.,.79));
  #include <colorspace_fragment>
 }`

export function tidalFoot226(ground,compact=false){
 // These two shallow wet strips are ONE draw. Only at the staff's exact
 // ground contact do we fit the reusable geometry to the uneven battle floor.
 const seg=compact?24:36,width=6,p=[],uv=[],lanes=[],index=[]
 for(const side of [-1,1])for(let i=0;i<=seg;i++)for(let j=0;j<=width;j++){
  const u=i/seg,q=j/width
  const at=p.length/3
  p.push(u,0,side*q);uv.push(u,q);lanes.push(side)
  if(i&&j){const r=width+1;index.push(at-r-1,at-1,at,at-r-1,at,at-r)}
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(p,3).setUsage(T.DynamicDrawUsage))
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setAttribute('bankSide',new T.Float32BufferAttribute(lanes,1));geo.setIndex(index)
 const mesh=new T.Mesh(geo,new T.ShaderMaterial({
  transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,toneMapped:false,
  uniforms:{since:{value:0},wet:{value:0},amount:{value:0}},
  vertexShader:`attribute float bankSide;varying vec2 tex;varying float wall;void main(){
   tex=uv;wall=bankSide;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,
  fragmentShader:`uniform float since,wet,amount;varying vec2 tex;varying float wall;
  void main(){
   float u=tex.x,v=tex.y;
   float front=smoothstep(u*.46-.015,u*.46+.14,since);
   float footprint=smoothstep(.0,.07,u)*(1.-smoothstep(.88,1.,u));
   float q=v+.048*sin(u*29.-since*11.+wall);
   float current=.55+.45*sin(41.*u-49.*since+3.6*sin(v*10.2+u*8.));
   float surge=smoothstep(.20,.52,since)*(1.-smoothstep(1.21,1.55,since));
   float bank=.43+.48*surge+.10*current;
   float inside=smoothstep(.005,.105,q)*(1.-smoothstep(bank-.23,bank,q));
   float fracture=sin(17.*u+7.*v+4.4*sin(u*9.1+since*7.)-since*4.);
   float tongue=1.-smoothstep(.033,.096,abs(q-(bank-.12+.13*fracture)));
   float wakes=1.-smoothstep(.018,.091,abs(q-.35-.10*fracture+.08*current));
   float wash=sin(21.*u-17.*v-since*11.+sin(10.*u+v*5.));
   float beat=sin(u*193.+26.*v-since*8.1)*sin(v*111.-u*122.-since*4.);
   float fleck=smoothstep(.13,.83,beat*.28+.72*wash);
   float foam=(tongue*.69+wakes*.26)*inside*fleck;
   float d=wet*front*footprint*inside;
   vec3 c=mix(mix(vec3(.008,.102,.155),vec3(.032,.27,.28),current),vec3(.65,.91,.89),foam+amount*.064);
   gl_FragColor=vec4(c,d*(.17+.49*foam+.16*current));
   #include <colorspace_fragment>
  }`
 }))
 mesh.name='sea-wash226';mesh.frustumCulled=false;mesh.visible=false
 const pos=geo.attributes.position,coords=geo.attributes.uv,tmp=new T.Vector3()
 function reset(center,angle,length,gaps){
  mesh.position.copy(center);mesh.rotation.y=angle;mesh.updateMatrixWorld();
  for(let i=0;i<pos.count;i++){
   const u=coords.getX(i),v=coords.getY(i),sg=lanes[i],gap=gaps[sg>0?1:0]
   const x=length*u,z=sg*(gap-.63+3.85*v+.16*Math.sin(6*u+sg*.42))
   tmp.set(x,0,z).applyMatrix4(mesh.matrixWorld)
   pos.setXYZ(i,x,ground(tmp.x,tmp.z)-center.y+.052,z)
  }
  pos.needsUpdate=true
 }
 function frame(since,age){
  const u=mesh.material.uniforms
  const dark=1-T.MathUtils.smoothstep(age,.34,1.075)
  u.since.value=since;u.wet.value=T.MathUtils.smoothstep(since,.025,.21)*dark;u.amount.value=1-T.MathUtils.smoothstep(age,0,.22)
  mesh.visible=u.wet.value>.003
 }
 return{mesh,reset,frame}
}
