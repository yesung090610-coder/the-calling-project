import * as T from 'three'

// World-space landing point shared by the curtain, spray and expanding ripples.

const noise=`
 float hash(vec2 p){
  vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
 }
 float grain(vec2 p){
  vec2 i=floor(p),f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
             mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
 }`

export function watercourse(scene,time,hill,bank,terrain){
 const fall217=terrain?.fall217??((x,z)=>[x,z]),mouth=new T.Vector2(...(terrain?.mouth??[-.35,-6.83]))
 const uniforms={t:time,mouth:{value:mouth}}
 function surface(geo,fragment){
  const mat=new T.ShaderMaterial({uniforms,side:T.DoubleSide,
   vertexShader:`
    uniform float t;
    varying vec2 v,p;
    void main(){
     v=uv;p=position.xz;
     vec3 point=position;
     point.y+=.012*sin(p.x*4.+p.y*7.-t*2.)+.006*sin(p.y*12.+t*3.);
     gl_Position=projectionMatrix*modelViewMatrix*vec4(point,1.);
    }`,
   fragmentShader:`
    uniform float t;
    uniform vec2 mouth;
    varying vec2 v,p;
    ${noise}
    void main(){
     ${fragment}
     gl_FragColor=vec4(color,1.);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
    }`})
  scene.add(new T.Mesh(geo,mat))
 }

 const stream=new T.PlaneGeometry(38,4,154,22).rotateX(-Math.PI/2)
 const bed=stream.attributes.position
 for(let i=0;i<bed.count;i++){
  const x=bed.getX(i)
  bed.setXYZ(i,x,-.17,bed.getZ(i)+bank(x))
 }
 surface(stream,`
   vec2 q=vec2(p.x-.54*t,v.y*4.);
   float n=grain(q*vec2(1.7,5.));
   float r=grain(q*vec2(4.,15.)+n+vec2(t*.62,0.));
   float edge=abs(v.y-.5)*4.+.13*(n-.5);
   float shallows=smoothstep(.36,1.43,edge);
   vec3 color=mix(vec3(.020,.134,.116),vec3(.18,.37,.215),shallows);
   float reflected=grain(vec2(p.x*1.15+r*.32,v.y*3.+n*.46));
   color=mix(color,vec3(.48,.67,.61),.36*smoothstep(.32,.94,reflected)*(.34+r));
   color*=.83+.28*n;
   float light=smoothstep(.73,.92,r)*smoothstep(.3,.8,n);
   float rim=smoothstep(1.15,1.45,edge)*smoothstep(.27,.8,r);
   vec2 delta=(p-mouth)*vec2(.72,1.);
   float d=length(delta)+.12*(r-.5);
   float ring=smoothstep(.67,.99,sin(d*14.-t*5.))*(1.-smoothstep(.35,1.85,d));
   float churn=1.-smoothstep(.21,.81,d+.31*(n-.5));
   float foam=max(rim,max(churn*(.52+.48*r),ring*.52));
   color=mix(color,vec3(.70,.83,.77),foam*.77)+light*vec3(.42,.40,.27);
   // A shallow silty shelf on the near bank lets the narrow, sparkling main
   // channel read farther away. Same moving water surface, bank and landing.
   float pocket=1.-smoothstep(3.25,7.35,abs(p.x+.75));
   float lip=.51+.047*sin(p.x*.75)+.105*(n-.5);
   float shelf=pocket*(1.-smoothstep(lip-.065,lip+.045,v.y))*smoothstep(.48,1.18,d);
   vec3 pebbles=mix(vec3(.115,.145,.079),vec3(.39,.31,.17),.28+.50*r)*(.88+.20*n);
   color=mix(color,pebbles+vec3(.048,.046,.024)*light,shelf*.95);
 `)

 // Cross sections track the uneven riverbank, with a ledge above each drop.
 const falls=new T.PlaneGeometry(1,1,32,88)
 const fp=falls.attributes.position
 for(let i=0;i<fp.count;i++){
  const u=fp.getX(i),f=falls.attributes.uv.getY(i)
  const [x,z]=fall217(.41*Math.sin(f*4.66)+u*(.83+.96*f+.115*Math.sin(17*f)),-10.48+3.65*f)
  const step=(a,b)=>T.MathUtils.smoothstep(f+.045*u,a,b)
  const ledge=1.55-.61*step(.17,.31)-.49*step(.49,.62)-.68*step(.82,1)
  const y=Math.max(ledge,hill(x,z)+.049)-.046*u*u
  fp.setXYZ(i,x,y,z)
 }
 surface(falls,`
   float f=v.y;
   float lane=v.x+.016*sin(f*12.+v.x*7.)+.01*sin(f*23.+t);
   float a=grain(vec2(lane*16.,f*6.-t*2.9));
   float b=grain(vec2(lane*38.+a,f*12.-t*5.));
   float streak=.63*a+.37*b;
   float rim=smoothstep(.29,.5,abs(v.x-.5));
   float drop=smoothstep(.06,.24,f)-smoothstep(.24,.38,f)
             +smoothstep(.42,.56,f)-smoothstep(.56,.69,f)+smoothstep(.79,.95,f);
   float froth=exp(-abs(f-.33)*33.)+exp(-abs(f-.64)*36.)+smoothstep(.86,.99,f);
   float foam=clamp(.6*rim+.7*froth+smoothstep(.46,.84,streak)*(.45+drop),0.,1.);
   vec3 color=mix(vec3(.019,.18,.17),vec3(.24,.52,.47),streak+.22*drop);
   color=mix(color,vec3(.78,.89,.85),foam*(.64+.36*b));
 `)

 // A single point batch follows short ballistic arcs, without per-frame allocations.
 const spray=new T.BufferGeometry(),seeds=[]
 for(let i=0;i<104;i++)seeds.push((i*.618034)%1,(i*.754878)%1,(i*.414214)%1)
 spray.setAttribute('position',new T.Float32BufferAttribute(seeds,3))
 const drops=new T.Points(spray,new T.ShaderMaterial({
  uniforms,transparent:true,depthWrite:false,
  vertexShader:`
   uniform float t;uniform vec2 mouth;varying float alpha;
   void main(){
    float age=fract(t*(1.25+.85*position.y)+position.z);
    float x=position.x*2.-1.;
    vec2 at=mouth+vec2(x*(.67+.48*age),age*(.26+.86*position.y));
    float y=-.14+4.*age*(1.-age)*(.06+.38*position.z*position.z);
    vec4 mv=modelViewMatrix*vec4(at.x,y,at.y,1.);
    gl_Position=projectionMatrix*mv;
    gl_PointSize=clamp((28.+48.*position.y)/(-mv.z),1.,6.);
    alpha=(1.-age)*.84;
   }`,
  fragmentShader:`
   varying float alpha;
   void main(){
    float fade=1.-smoothstep(.1,.5,length(gl_PointCoord-.5));
    gl_FragColor=vec4(.88,1.,1.,alpha*fade);
   }`
 }))
 drops.frustumCulled=false
 scene.add(drops)
}
