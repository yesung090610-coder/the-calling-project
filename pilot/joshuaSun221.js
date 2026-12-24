// Joshua 10 vignette: hands and world keep moving; the luminaries hold their
// position. This module consumes only authored cast time and viewport size.
// No post-processing, extra textures, downloads, lights or gameplay writes.
import * as T from 'three'

const limit=(x,lo,hi)=>Math.max(lo,Math.min(hi,x))
const s=(t,a,b)=>{const u=limit((t-a)/(b-a),0,1);return u*u*(3-2*u)}
export function skyCutActive221(t,_reduced=false){return Number.isFinite(t)&&t>=.55&&t<1.91}
export function solarMoment221(t){
 if(!Number.isFinite(t))t=0
 return {alpha:s(t,.55,.74)*(1-s(t,1.64,1.91)),settled:1,retreat:0,flow:1.14}
}
// The time-locked panel is an independent sky shot, not an object hovering in
// Eden. It keeps the underlying simulation and CSS HUD entirely untouched.
export function solarView221(w,h){
 w=Math.max(1,w);h=Math.max(1,h)
 const portrait=w/h<.93
 const sunR=Math.min(w*(portrait?.195:.175),h*(portrait?.159:.257))
 const sunX=w*(portrait?.571:.559),sunY=Math.max(sunR+17,h*(portrait?.338:.388))
 const moonR=sunR*(portrait?.204:.171)
 return {sunX,sunY,sunR,moonR,moonX:w*(portrait?.199:.224),moonY:h*(portrait?.281:.326),detail:s(sunR,66,146)}
}

// Close cut-in framing: enlarged disk, but no limb or cornice touches
// the HUD safe area. This is a different camera, not an object over Eden.
export function solarView227(w,h){
 w=Math.max(1,w);h=Math.max(1,h)
 const portrait=w/h<.93,sunR=Math.min(w*(portrait?.236:.213),h*(portrait?.163:.284))
 const sunX=w*(portrait?.554:.546),sunY=Math.max(sunR+Math.min(64,h*.20),h*(portrait?.336:.370))
 const moonR=sunR*(portrait?.163:.158)
 return {sunX,sunY,sunR,moonR,moonX:w*(portrait?.172:.817),moonY:h*(portrait?.229:.246),detail:s(sunR,70,170)}
}

export const SOLAR_VERTEX221=`
attribute float luminary;
uniform vec2 viewport;
uniform vec3 sun,moon;
uniform float settled,retreat;
varying vec2 surface;
varying float satellite;
void main(){
 satellite=luminary;
 if(luminary>1.5){
  surface=uv*.5+.5;
  gl_Position=vec4(surface.x*2.-1.,1.-surface.y*2.,.996,1.);
  return;
 }
 vec3 body=mix(sun,moon,luminary);
 vec2 shift=mix(vec2(-.077,.069),vec2(.096,.053),luminary)*(1.-settled)
            +vec2(.024,-.035)*retreat;
 float radius=body.z*(1.-.044*retreat);
 float spread=mix(1.69,1.16,luminary);
 surface=uv*spread;
 vec2 pixel=body.xy+(surface+shift)*radius;
 gl_Position=vec4(pixel.x*2./viewport.x-1.,1.-pixel.y*2./viewport.y,.995,1.);
}
`

export const SOLAR_FRAGMENT221=`
uniform float alpha,flow,detail,aa,refine;uniform vec2 viewport;uniform vec3 sun,moon;

varying vec2 surface;
varying float satellite;

vec2 hash2(vec2 p){
 vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
 q+=dot(q,q.yzx+33.33);
 return fract((q.xx+q.yz)*q.zy);
}
float smoothNoise(vec2 p){
 vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash2(i).x,hash2(i+vec2(1,0)).x,f.x),
  mix(hash2(i+vec2(0,1)).x,hash2(i+vec2(1,1)).x,f.x),f.y);
}
// Distance to adjacent, disordered convection cells. A thin darker lane
// between the bright granules is driven by F2-F1, not by overlaid dots.
vec3 granules(vec2 p){
 vec2 i=floor(p),f=fract(p);
 float nearD=16.,nextD=16.,vary=0.;
 for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
  vec2 g=vec2(float(x),float(y)),r=hash2(i+g);
  vec2 off=g+(.15+.70*r)-f;float dist=dot(off,off);
  if(dist<nearD){nextD=nearD;nearD=dist;vary=r.x;}
  else nextD=min(nextD,dist);
 }
 return vec3(nearD,nextD-nearD,vary);
}
vec2 region(vec2 p,vec2 c,vec2 shape,float width){
 vec2 q=(p-c)*shape;
 float d=length(q)+width*.24*(smoothNoise(q*97.+c*811.)-.5);
 return vec2(1.-smoothstep(width*.27,width*.73,d),1.-smoothstep(width*.65,width*1.80,d));
}
// Three rare plasma loops touch down near the limb at both ends. Smooth,
// uneven arch and fine inner threads rather than evenly spaced rays.
float thread(vec2 p,float angle,float w,float h,float phase){
 vec2 n=vec2(cos(angle),sin(angle));vec2 v=p-n;
 vec2 q=vec2(dot(v,vec2(-n.y,n.x)),dot(v,n));
 float u=q.x/w;if(abs(u)>=1.12||q.y<-.025||q.y>h+.066)return 0.;
 float k=max(0.,1.-u*u),shape=pow(k,.84);
 float arch=h*shape-.42*q.x*q.x+sin(u*4.1+phase)*.018*k;
 float grain=.26+.74*smoothNoise(vec2(q.x*67.+phase,q.y*103.));
 float d=abs(q.y-arch);
 float ridge=exp(-d*83.)*.54+exp(-d*29.)*.27;
 return ridge*grain*(1.-smoothstep(.81,1.10,abs(u)));
}
// Smooth cumulus lobes with lit caps, progressively flattened near the
// horizon. The sun disk itself stays a separate opaque foreground body.
float fine227(vec2 p,float warp){
 return .62*smoothNoise(p*67.+vec2(warp*5.,9.2))+.38*smoothNoise(p*129.+vec2(11.,warp*6.));
}
float cloud227(vec2 p){
  vec2 drift=vec2(smoothNoise(p*.43+6.14),smoothNoise(p*.39+21.2));
  vec2 q=p+drift*1.19;
  return .52*smoothNoise(q)+.258*smoothNoise(q*2.08+3.1)+.145*smoothNoise(q*4.15+7.5)+.077*smoothNoise(q*8.27-11.);
}
void main(){
 if(satellite>1.5){
  vec2 at=surface*viewport;
  float x=surface.x,y=surface.y;
  float airDepth=pow(clamp(y,0.,1.),1.43);
  vec3 zenith=vec3(.105,.255,.424),high=vec3(.27,.49,.653),yellow=vec3(.995,.759,.490);
  vec3 air=mix(zenith,high,smoothstep(.02,.61,y));
  air=mix(air,yellow,smoothstep(.27,.93,y)*.81);
  vec2 drift=(at-sun.xy)/max(1.,sun.z);
  float ray=exp(-length(drift*vec2(.38,.61))*.74);
  air=mix(air,vec3(.982,.843,.688),ray*.36);
  // Three heights of veiled clouds move neither as scanlines nor as a texture
  // married to the disk. Uneven lobes, transparent wisps and depth layering.
  if(refine<.5){
  vec2 domain=vec2(x*(5.3+.45*viewport.x/viewport.y),y*7.);
  domain+=vec2(.74*smoothNoise(vec2(x*3.7,y*4.2)),.36*smoothNoise(vec2(x*5.1+2.,y*5.6)));
  float mass=.54*smoothNoise(domain+vec2(5.3,11.1))+.27*smoothNoise(domain*2.12+2.6)+.13*smoothNoise(domain*3.91-15.1)+.06*smoothNoise(domain*8.15);
  float relief=.53*smoothNoise(domain+vec2(5.52,11.43))+.30*smoothNoise(domain*2.19+vec2(2.73,2.9))+.17*smoothNoise(domain*4.0-15.3);
  float cloud=smoothstep(.473,.708,mass)*(.42+.58*smoothNoise(vec2(x*4.1+22.2,y*6.1)))*smoothstep(.06,.32,y)*(1.-smoothstep(.64,.82,y));
  float silver=clamp(.46+2.6*(mass-relief)+.30*ray,0.,1.);
  vec3 shadow=mix(vec3(.35,.44,.555),vec3(.57,.511,.462),airDepth);
  vec3 illuminated=mix(vec3(.781,.859,.913),vec3(.997,.908,.73),ray*.76+airDepth*.14);
  air=mix(air,mix(shadow,illuminated,silver),cloud*.87);
  }
  if(refine>.5){
   vec2 uvc=vec2(x*(6.55+.87*viewport.x/viewport.y),y*6.8);
   float a1=cloud227(uvc*1.05+vec2(17.33,3.2));
   float splitH=.54- .092*exp(-abs(x-.14)*6.7) -.062*exp(-abs(x-.89)*8.3);
   float pocket=smoothstep(splitH-.15,splitH+.20,y)*(1.-smoothstep(.83,1.,y));
   float billow=smoothstep(.464,.768,a1*pocket+ .10*pow(pocket,3.));
   float aft=cloud227(uvc*1.07+vec2(17.43,3.47));
   float light=clamp(.37+2.49*(a1-aft)+ray*.44,0.,1.);
   vec3 sky=mix(vec3(.078,.185,.329),vec3(.463,.635,.728),smoothstep(.02,.71,y));
   sky=mix(sky,vec3(.986,.750,.475),smoothstep(.27,.95,y)*.62);
   sky=mix(sky,vec3(.994,.765,.478),ray*ray*.64);
   float skyGap=1.-smoothstep(.42,.69,billow);
   float stream=pow(.5+.5*sin(atan(drift.y,drift.x)*11.+ .55*sin(x*17.)),3.);
   sky=mix(sky,vec3(.969,.849,.642),skyGap*ray*stream*.12*clamp(drift.y+1.15,0.,1.));
   vec3 baseCloud=mix(vec3(.385,.404,.469),vec3(.691,.603,.535),airDepth);
   vec3 edgeCloud=mix(vec3(.824,.863,.868),vec3(.997,.892,.709),pow(ray,.69));
   sky=mix(sky,mix(baseCloud,edgeCloud,light),billow*.94);
   float upper=.18*smoothstep(.51,.78,cloud227(uvc*.70+vec2(81.,24.)))*(1.-smoothstep(.40,.64,y));
   air=mix(sky,vec3(.807,.832,.842),upper);
  }
  // Distant ridges are visually below both astronomical objects. Increasing
  // desaturation/contrast with distance avoids a foreground-prop silhouette.
  float p1=.790-.067*smoothNoise(vec2(x*5.3+14.22,4.7))-.023*smoothNoise(vec2(x*14.9+8.3,3.1))-.010*smoothNoise(vec2(x*39.1+2.7,2.0));
  float p2=.863-.086*smoothNoise(vec2(x*7.1+9.29,4.7))-.024*smoothNoise(vec2(x*20.7+15.4,3.1))-.013*smoothNoise(vec2(x*57.4+8.4,9.8));
  float p3=.958-.073*smoothNoise(vec2(x*6.4+3.0,4.1))-.028*smoothNoise(vec2(x*17.5+1.37,6.1))-.018*smoothNoise(vec2(x*51.2+7.4,9.4));
  float haze=.54*exp(-abs(y-p1)*19.)*smoothstep(.65,.81,y);
  air=mix(air,vec3(.891,.733,.585),haze);
  air=mix(air,mix(vec3(.458,.491,.536),vec3(.581,.528,.501),ray*.65),smoothstep(p1-.002,p1+.002,y));
  air=mix(air,vec3(.295,.38,.446),smoothstep(p2-.00175,p2+.00175,y));
  air=mix(air,vec3(.161,.243,.30),smoothstep(p3-.00145,p3+.00145,y));
  gl_FragColor=vec4(air,alpha);return;
 }
 // Local y increases upwards for a familiar astronomical orientation.
 vec2 p=surface*vec2(1,-1);float r=length(p);
 if(satellite>.5){
  if(r>1.09)discard;
  float mu=sqrt(max(0.,1.-r*r));
  vec3 normal=vec3(p,mu);
  float lit=smoothstep(-.12,.12,dot(normal,vec3(.89,.17,-.43)));
  float maria=smoothNoise(p*4.3+vec2(3.4,6.9));
  float highland=smoothNoise(p*18.5+2.1)*.24+smoothNoise(p*43.7+29.)*.08;
  float albedo=.78+highland-maria*.25;
  vec3 c=mix(vec3(.49,.55,.56),vec3(.86,.88,.80),lit)*albedo;
  float op=(.10+.56*lit)*(1.-smoothstep(1.-aa,1.+aa,r));
  gl_FragColor=vec4(c,op*alpha);return;
 }
 if(r>1.67)discard;
 float d=max(0.,r-1.),edge=1.-smoothstep(1.-aa,1.+aa,r);
 float phase=atan(p.y,p.x);
 float stream=.39+.61*pow(.5+.5*sin(phase*11.+.92*sin(phase*5.+.4)+.28*sin(phase*19.)),2.);
 stream*=.68+.32*sin(phase*(refine>.5?3.:3.1)+.3+sin(phase*6.));
 float hot=exp(-d*21.)*.46+.19*exp(-d*8.)*stream;
 if(refine>.5)hot+=.10*exp(-d*6.85) + .164*exp(-d*3.7)*pow(max(stream,0.),1.7);
 float dust=.14*exp(-d*d*12.)*(1.-smoothstep(.27,.64,d))*(.67+.33*stream);
 // Never use a full-screen exposure hit. Only these feathered edges and the
 // inherited ground cue carry the light beyond the photospheric disk.
 float prominence=0.;
 if(r>.978&&d<.29){
  prominence=max(thread(p,.98,.151,.104,1.9),thread(p,2.88,.127,.152,.36));
  prominence=max(prominence,thread(p,5.48,.133,.074,3.3)*.71);
  if(detail>.38)prominence=max(prominence,thread(p,2.94,.107,.196,2.3)*.42);
 }
 float outside=(hot+dust+prominence*.59)*(1.-smoothstep(.56,.67,d));
 vec3 aura=mix(vec3(1.,.67,.24),vec3(.99,refine>.5?.414:.255,.073),clamp(prominence*(refine>.5?.94:1.54),0.,1.));
 vec3 day=vec3(.96,.69,.28);
 if(r<1.+aa){
  float mu=sqrt(max(0.,1.-r*r));
  // The spherical-cap sampling compresses granules toward the limb without
  // revealing a UV seam or a flat pattern pasted onto a yellow circle.
  vec2 q=p*(asin(min(r,.9997))/max(r,.002));
  vec2 broad=vec2(smoothNoise(q*4.8+vec2(14.,6.)),smoothNoise(q*4.7+vec2(-17.,9.)));
  vec3 cells=granules(q*mix(18.8,27.5,detail)+(broad-.5)*2.14+vec2(.082,-.044)*flow);
  float lane=smoothstep(.012,.46,cells.y);
  float core=1.-smoothstep(.022,.48,cells.x);
  // Soft, irregular hot cells. They dissolve into shorter convection wisps
  // instead of tracing hard orange cracks between every polygon.
  float cell=.43*core+.13*lane+.23*cells.z;
  float foil=smoothNoise(q*38.+vec2(-broad.y,broad.x)*4.91);
  float fold=smoothNoise(vec2(q.x*19.+broad.y*4.32,q.y*28.+broad.x*7.19));
  float base=.44*cell+.19*broad.x+.18*broad.y+.19*fold;
  float contrast=.81+.19*sqrt(mu);
  float waves=base*.86+.14*foil;
  if(detail>.002){float fine=smoothNoise(q*89.+vec2(broad.x*9.,flow*.059));waves=mix(waves,base*.74+.17*foil+.09*fine,detail);}
  waves*=contrast;
  float intensity=clamp(.203+waves*.98+.10*mu,0.,1.);
  if(refine>.5){
   float arc=smoothNoise(q*10.3+vec2(19.58,2.12));
   float honey=abs(.5-fine227(q, broad.y));
   intensity=clamp(.185+waves*.941+.12*mu+.102*(arc-.44)-.105*honey,0.,1.);
  }
  float faculae=pow(clamp((broad.y-.49)*2.18,0.,1.),2.4);
  intensity+=faculae*.132*(.59+.41*lane);
  float limb=.55+.45*pow(mu,.63);
  vec3 ember=vec3(.93,.35,.081),ochre=vec3(1.,.677,.246),gold=vec3(1.,.901,.587),white=vec3(1.,.974,.847);
  day=mix(ember,ochre,smoothstep(.13,.55,intensity));
  day=mix(day,gold,smoothstep(.39,.77,intensity));
  day=mix(day,white,smoothstep(.69,.96,intensity));
  day*=vec3(1.,.70+.30*limb,.55+.45*limb)*(.71+.29*limb);
  vec2 spot=region(p,vec2(-.344,.223),vec2(.91,1.2),.044);
  spot=max(spot,region(p,vec2(-.278,.269),vec2(1.05,1.39),.027));
  spot=max(spot,region(p,vec2(.372,-.288),vec2(.86,1.03),.046));
  spot=max(spot,region(p,vec2(.433,-.32),vec2(1.12,.94),.022));
  day=mix(day,day*vec3(.75,.54,.39),spot.y*.57);
  day=mix(day,vec3(.59,.26,.083)*limb,spot.x*.76);
  if(refine>.5){
   vec2 ring=region(p,vec2(-.40,.29),vec2(1.2,.97),.032);
   ring=max(ring,region(p,vec2(.31,-.218),vec2(1.25,1.2),.022));
   day=mix(day,vec3(.66,.285,.089)*limb,ring.x*.61);
   day=mix(day,vec3(1.,.753,.339),smoothstep(.86,1.,r)*.165);
  }
 }
 float op=mix(outside,1.,edge)*alpha;
 if(op<.002)discard;
 gl_FragColor=vec4(mix(aura,day,edge),clamp(op,0.,1.));
}
`
// Two luminaries and the independent sky plate in a single mesh/pass.
// The clip-space placement uses renderer CSS dimensions, not device DPR.
export function createJoshuaSun221(scene,{polish227=false}={}){
 const group=new T.Group();group.name='Gibeon sun and Aijalon moon / stopped sky';scene.add(group)
 const q=new T.BufferGeometry(),xyz=[],uv=[],which=[],indices=[]
 for(const [i,body] of [2,0,1].entries()){
  for(const [x,y] of [[-1,1],[1,1],[1,-1],[-1,-1]]){xyz.push(x,y,0);uv.push(x,y);which.push(body)}
  const j=i*4;indices.push(j,j+1,j+2,j,j+2,j+3)
 }
 for(const [key,dims,data] of [['position',3,xyz],['uv',2,uv],['luminary',1,which]])q.setAttribute(key,new T.Float32BufferAttribute(data,dims))
 q.setIndex(indices)
 const u={viewport:{value:new T.Vector2(1146,760)},sun:{value:new T.Vector3()},moon:{value:new T.Vector3()},
  settled:{value:0},retreat:{value:0},alpha:{value:0},flow:{value:0},detail:{value:0},aa:{value:.016},refine:{value:+polish227}}
 const m=new T.ShaderMaterial({vertexShader:SOLAR_VERTEX221,fragmentShader:SOLAR_FRAGMENT221,uniforms:u,transparent:true,depthWrite:false,depthTest:false,toneMapped:false,side:T.DoubleSide,forceSinglePass:true})
 const mesh=new T.Mesh(q,m);mesh.name='Gibeon / photosphere and sparse prominences';mesh.frustumCulled=false;mesh.renderOrder=6;group.add(mesh)
 const size=new T.Vector2()
 let width=0,height=0,closed=false
 function setView(w,h){
  if(!(w>0&&h>0)||width===w&&height===h)return
  width=w;height=h
  const v=(polish227?solarView227:solarView221)(w,h);u.viewport.value.set(w,h);u.sun.value.set(v.sunX,v.sunY,v.sunR);u.moon.value.set(v.moonX,v.moonY,v.moonR)
  u.detail.value=v.detail;u.aa.value=limit(1.00/v.sunR,.004,.028)
 }
 setView(width||1146,height||760)
 mesh.onBeforeRender=(renderer,_scene,camera)=>{
  const px=renderer.getSize?.(size)
  if(px&&px.x>0&&px.y>0)setView(px.x,px.y)
  else if(camera?.aspect>0)setView(camera.aspect*height,height)
 }
 function frame(t){
  if(closed)return
  const n=solarMoment221(t)
  u.alpha.value=n.alpha;u.settled.value=n.settled;u.retreat.value=n.retreat;u.flow.value=n.flow
  group.visible=n.alpha>.002
 }
 function clear(){group.visible=false;u.alpha.value=u.settled.value=u.retreat.value=u.flow.value=0}
 function dispose(){if(closed)return;closed=true;clear();group.removeFromParent();q.dispose();m.dispose()}
 clear();return {frame,clear,dispose,group,mesh,setView}
}
