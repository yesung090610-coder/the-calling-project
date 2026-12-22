import * as T from 'three'

const tau=Math.PI*2
const clamp=x=>Math.min(1,Math.max(0,x))
const eased=x=>{x=clamp(x);return x*x*(3-2*x)}
const pulse=(x,start,end)=>eased((x-start)/(end-start))
const v3=(...args)=>new T.Vector3(...args)

export const WIND_RELEASE=.25 // preserves the full .68s v189 flight
export const SEA_PLANT=.59
export const ROD_NAME='Moses_Staff_Prop_GripOrigin'
// Actual local points on mesh 1 of mosesCast143.glb: the open crook and brass foot.
export const ROD_TIP=[.215,.374,0]
export const ROD_FOOT=[0,-1.1945,0]

const common={transparent:true,depthTest:true,depthWrite:false,forceSinglePass:true,side:T.DoubleSide,toneMapped:false}
const output=
 `#include <colorspace_fragment>`
const vertUV=`varying vec2 sheet;void main(){sheet=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`
function shader(uniforms,vertexShader,fragmentShader){
 return new T.ShaderMaterial({...common,uniforms,vertexShader,fragmentShader})
}
function object(parent,geometry,material,name){
 const o=new T.Mesh(geometry,material);o.name=name;o.visible=false;parent.add(o);return o
}
function curveGeometry(segments,ribs,sample){
 const p=[],uv=[],ix=[]
 for(let j=0;j<ribs;j++)for(let i=0;i<=segments;i++)for(let k=0;k<=1;k++){
  p.push(...sample(i/segments,k,j));uv.push(i/segments,k)
  if(i&&k){const n=p.length/3-1;ix.push(n-3,n-1,n,n-3,n,n-2)}
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(p,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix)
 return g
}
function windGeometry(){
 // Open spiraling strips, not a cone or billboard. The widest mouth meets the enemy.
 return curveGeometry(50,5,(u,k,j)=>{
  const accent=j>=3
  const t=accent?u*.87+.06:u
  const r=(.12+.48*t**.76)*(accent?.78:1)+.021*Math.sin(t*13+j)
  const width=(accent?.18:.48)*Math.sin(Math.PI*u)**.55
  const angle=t*tau*(accent?1.68:1.06)+j*2.13+(k-.5)*width
  return [r*Math.cos(angle),r*Math.sin(angle),-1.37+1.37*t]
 })
}
const windFrag=`
 varying vec2 sheet;uniform float fade;
 void main(){
  float rim=sin(3.14159*sheet.y);
  float endFade=smoothstep(0.,.18,sheet.x)*(1.-smoothstep(.93,1.,sheet.x));
  vec3 mint=vec3(.115,.58,.45), ivory=vec3(.95,1.,.78);
  float stroke=smoothstep(.35,.95,rim);
  vec3 col=mix(mint,ivory,stroke*.80+.18*sheet.x);
  gl_FragColor=vec4(col,fade*endFade*rim*(.48+.51*stroke));
  ${output}
 }`
const haloFrag=`
 varying vec2 sheet;
 uniform float fade,phase,sea;
 void main(){
  vec2 p=sheet*2.-1.; float r=length(p);
  float t=atan(p.y,p.x);
  float rip=r+.021*sin(t*11.+phase*7.)+.014*cos(t*7.-phase*11.);
  float edge=1.-smoothstep(.018,.063,abs(rip-.91));
  float next=(1.-smoothstep(.016,.06,abs(rip-.69)))*.48;
  float wake=(1.-smoothstep(.03,.09,abs(rip-.51)))*.16;
  float breaks=.63+.37*cos(t*3.+phase*4.)*cos(t*5.);
  vec3 color=mix(vec3(.73,1.,.73),vec3(.33,.85,1.),sea);
  color=mix(color,vec3(.95,1.,.98),edge*.56);
  gl_FragColor=vec4(color,(edge+next+wake)*fade*breaks);
  ${output}
 }`
const pointVert=`
 attribute float strength; attribute float size;
 uniform float pixels;varying float alpha;
 void main(){
  vec4 v=modelViewMatrix*vec4(position,1.);alpha=strength;
  gl_Position=projectionMatrix*v;
  gl_PointSize=clamp(size*pixels/max(1.,-v.z),1.,21.);
 }`
const pointFrag=`
 varying float alpha;uniform float sea;
 void main(){
  vec2 p=(gl_PointCoord-.5)*2.;
  float r=length(p*vec2(1.2,.70)); if(r>1.)discard;
  vec3 air=vec3(.69,1.,.69), water=vec3(.29,.80,.97);
  float core=1.-smoothstep(.05,.72,r);
  gl_FragColor=vec4(mix(mix(air,water,sea),vec3(.94,1.,1.),core),alpha*(1.-smoothstep(.22,.99,r)));
  ${output}
 }`
function waterGeometry(){
 // Cross-section wraps from the corridor-facing base over the curling lip,
 // down its far side and back underneath. Thickness and crest survive camera orbit.
 const sections=[
  [0,0],[0,.18],[-.05,.43],[-.065,.68],[-.22,.91],[-.34,1.],
  [-.25,1.07],[-.085,1.1],[.16,1.01],[.37,.83],[.63,.45],[.85,0],[0,0]
 ]
 const steps=40,p=[],uv=[],crease=[],indices=[]
 for(let i=0;i<=steps;i++)for(let j=0;j<sections.length;j++){
  const [z,h]=sections[j],u=i/steps
  p.push(u,h,z);uv.push(u,h);crease.push(j/12)
  if(i&&j){const k=p.length/3-1;indices.push(k-14,k-1,k,k-14,k,k-13)}
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(p,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setAttribute('bank',new T.Float32BufferAttribute(crease,1))
 g.setIndex(indices);return g
}
const seaVert=`
 attribute float bank;
 uniform float time,extent,side,gap,rise,recede;
 varying vec2 sheet;varying float fold,skin;
 void main(){
  float u=position.x,h=position.y;
  float progress=smoothstep(u*.47,u*.47+.26,time);
  float caps=smoothstep(0.,.115,u)*(1.-smoothstep(.88,1.,u));
  float choppy=.12*sin(u*23.-time*12.+side*.7)+.07*cos(u*47.+time*17.);
  float lift=rise*progress*(.66+.34*caps);
  // Keep the nearer crest lower and further out so the centre line reads
  // from the default side-on camera without moving the player's camera.
  float nearWall=step(0.,side);
  float width=gap+.20*sin(u*5.+side*.3)+.20*nearWall+.23*recede;
  vec3 p=vec3(extent*u,(h*(1.78+choppy-.29*nearWall))*lift-.021,
   side*(width+(position.z*(.29+.85*lift)+h*h*.10*sin(u*21.-time*12.))*caps));
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
  sheet=vec2(u,h);skin=caps*progress;fold=bank;
 }`
const seaFrag=`
 uniform float time,fade,side;
 varying vec2 sheet;varying float fold,skin;
 void main(){
  float x=sheet.x,h=sheet.y;
  float wriggle=sin(x*46.-h*8.+time*5.+side*.4);
  float finer=sin(x*89.+h*15.+time*11.+2.*sin(x*11.+h*3.));
  float bright=smoothstep(.42,.95,wriggle*.72+.28*finer);
  float streams=smoothstep(.72,.97,sin(x*36.+h*10.+time*8.+2.*sin(x*22.-h*5.)));
  float foam=smoothstep(.86,1.07,h)*(.71+.29*sin(x*41.+time*15.)*sin(x*67.-time*12.));
  float border=smoothstep(.40,.51,fold)*(1.-smoothstep(.62,.84,fold));
  vec3 deep=vec3(.013,.099,.20), turquoise=vec3(.038,.55,.61), foamCol=vec3(.73,1.,.98);
  vec3 c=mix(deep,turquoise,smoothstep(.03,.84,h)*(.66+bright*.33));
  c=mix(c,vec3(.25,.87,.87),streams*(.28+.19*border));
  c=mix(c,foamCol,clamp(foam*(.52+.47*border)+bright*.11,0.,1.));
  float a=skin*fade*smoothstep(-.025,.26,h)*(.55+.22*bright+.21*foam)*(1.-.14*step(0.,side));
  gl_FragColor=vec4(c,a);
  ${output}
 }`

export function createSpells(scene,ground,{compact=false}={}){
 const root=new T.Group();root.name='eden-spell-pool190';scene.add(root)
 const wind=object(root,windGeometry(),shader({fade:{value:0}},vertUV,windFrag),'wind-vortex')
 const halo=object(root,new T.PlaneGeometry(2,2),shader({fade:{value:0},phase:{value:0},sea:{value:0}},vertUV,haloFrag),'spell-ripple')
 const sea=new T.Group();sea.name='red-sea-parting';sea.visible=false;root.add(sea)
 const water=waterGeometry()
 const walls=[-1,1].map(side=>{
  const o=object(sea,water,shader(
   Object.fromEntries(Object.entries({time:0,extent:1,side,gap:1.15,rise:0,recede:0,fade:0}).map(([key,value])=>[key,{value}])),
   seaVert,seaFrag),'water-wall-'+side)
  o.visible=true
  // Vertices deform in world space in the GPU. One pass per translucent wall.
  o.frustumCulled=false
  return o
 })
 const max=compact?36:56,coords=new Float32Array(max*3),size=new Float32Array(max),strength=new Float32Array(max)
 const dots=new T.BufferGeometry()
 dots.setAttribute('position',new T.BufferAttribute(coords,3).setUsage(T.DynamicDrawUsage))
 dots.setAttribute('size',new T.BufferAttribute(size,1).setUsage(T.DynamicDrawUsage))
 dots.setAttribute('strength',new T.BufferAttribute(strength,1).setUsage(T.DynamicDrawUsage))
 const pointMaterial=shader({pixels:{value:1},sea:{value:0}},pointVert,pointFrag)
 const particles=new T.Points(dots,pointMaterial)
 particles.name='spell-particles';particles.frustumCulled=false;particles.visible=false;root.add(particles)
 // Fixed low-discrepancy values; no per-cast materials, RNG or particles.
 const seeds=Array.from({length:max},(_,i)=>[i*2.399963,((i*83+13)%127)/127,((i*19+11)%61)/61])
 const bases=[],origin=v3(),dest=v3(),axis=v3(),launch=v3(),tip=v3(),foot=v3(),toward=v3(),forward=v3(0,0,1)
 const seabed=v3()
 let rod=null,launched=false,planted=false,length=5,lastTipTime=-1
 function attach(rig){rod=rig.getObjectByName(ROD_NAME)||null}
 function staff(local,fallback,out){
  if(rod)return rod.localToWorld(out.fromArray(local))
  return out.copy(fallback)
 }
 function clear(){
  wind.visible=halo.visible=sea.visible=particles.visible=false
  dots.setDrawRange(0,0);launched=planted=false;lastTipTime=-1;bases.length=0
 }
 function hitPoint(foe){return dest.copy(foe.root.position).addScaledVector(T.Object3D.DEFAULT_UP,foe.castHeight)}
 function haloFrame(at,waterMode,t,r,opacity){
  halo.visible=opacity>0
  if(!halo.visible)return
  halo.position.copy(at)
  if(waterMode)halo.rotation.set(-Math.PI/2,0,0)
  else halo.quaternion.setFromUnitVectors(forward,axis)
  halo.scale.setScalar(r)
  const u=halo.material.uniforms;u.fade.value=opacity;u.phase.value=t;u.sea.value=waterMode?1:0
 }
 function dot(i,x,y,z,s,a){coords[i*3]=x;coords[i*3+1]=y;coords[i*3+2]=z;size[i]=s;strength[i]=a}
 function flush(count,wat){
  particles.visible=count>0;dots.setDrawRange(0,count)
  if(count){
   for(const o of Object.values(dots.attributes))o.needsUpdate=true
   pointMaterial.uniforms.sea.value=wat?1:0
  }
 }
 function drawWind(time,contact,enemy,hero){
  const age=time-contact
  // Aim at the actual selected enemy's body. Target is locked by the trial clock.
  hitPoint(enemy)
  if(time<WIND_RELEASE){
   staff(ROD_TIP,hero,tip);lastTipTime=time
   const p=time/WIND_RELEASE
   wind.visible=p>.055;wind.position.copy(tip);axis.subVectors(dest,tip).normalize()
   wind.quaternion.setFromUnitVectors(forward,axis);wind.rotateZ(time*19)
   wind.scale.setScalar(.10+.40*eased(p));wind.material.uniforms.fade.value=.92*eased(p)
   return
  }
  if(!launched){
   launched=true;staff(ROD_TIP,hero,launch)
   // Interpolate to the authoritative release tick even when the paint arrives late.
   if(lastTipTime>=0)launch.lerpVectors(tip,launch,clamp((WIND_RELEASE-lastTipTime)/(time-lastTipTime)))
  }
  const f=clamp((time-WIND_RELEASE)/(contact-WIND_RELEASE))
  axis.subVectors(dest,launch);axis.y+=.33*Math.PI*Math.cos(Math.PI*f);axis.normalize()
  if(age<0){
   wind.visible=true
   wind.position.lerpVectors(launch,dest,f)
   wind.position.y+=.33*Math.sin(Math.PI*f)
   wind.quaternion.setFromUnitVectors(forward,axis);wind.rotateZ(time*17)
   wind.scale.setScalar(.5+.54*pulse(f,0,.46));wind.material.uniforms.fade.value=.95
  }else{
   wind.visible=age<.10
   wind.position.copy(dest)
   wind.material.uniforms.fade.value=.90*(1-pulse(age,0,.10))
   wind.scale.setScalar(1.03+.32*pulse(age,0,.10))
   if(age<.49){
    haloFrame(dest,false,age,.42+age*2.8,.92*(1-pulse(age,.07,.42)))
    const n=compact?24:38
    for(let i=0;i<n;i++){
     const [a,b,c]=seeds[i],k=age*(1.1+2.45*b)
     const x=dest.x+Math.cos(a)*k+axis.x*age*.8
     const y=dest.y+Math.sin(a)*k*.61+age*.44
     const z=dest.z+Math.sin(a+c)*k*.82+axis.z*age*.8
     dot(i,x,y,z,.067+b*.052,(.48+.48*c)*(1-pulse(age,.07+b*.09,.34+c*.14)))
    }
    flush(n,false)
   }else {halo.visible=false;flush(0,false)}
  }
 }
 function drawSea(time,contact,foes,hero){
  const age=time-contact
  if(time<SEA_PLANT)return
  if(!planted){
   planted=true
   staff(ROD_FOOT,hero,foot)
   origin.set(foot.x,ground(foot.x,foot.z)+.032,foot.z)
   toward.set(0,0,0)
   let n=0
   for(const f of foes)if(f.hp){toward.add(f.root.position);n++}
   if(n)toward.multiplyScalar(1/n);else toward.set(origin.x+5,origin.y,origin.z)
   toward.sub(origin);toward.y=0
   length=T.MathUtils.clamp(toward.length()+1.75,4.75,9)
   sea.rotation.y=-Math.atan2(toward.z,toward.x);sea.position.copy(origin)
   for(const f of foes)if(f.hp)bases.push(f.root.position)
  }
  const plantAge=time-SEA_PLANT
  seabed.copy(origin)
  haloFrame(seabed,true,plantAge,.19+plantAge*3.4,.92*(1-pulse(plantAge,.26,.72)))
  const lift=pulse(plantAge,.035,.315),drain=pulse(age,.24,.94)
  sea.visible=lift>.003&&drain<1
  if(sea.visible)for(const o of walls){
   const u=o.material.uniforms
   u.time.value=plantAge;u.extent.value=length
   u.rise.value=lift*(1-drain*.96);u.recede.value=drain;u.fade.value=1-drain
  }
  if(age>=0&&age<.78&&bases.length){
   const n=compact?36:56
   for(let i=0;i<n;i++){
    const center=bases[i%bases.length],[a,b,c]=seeds[i]
    const t=Math.max(0,age-.065*c),r=t*(.6+2.3*b)
    const x=center.x+Math.cos(a)*r,z=center.z+Math.sin(a)*r
    const y=ground(x,z)+.19+(2.5+3.2*c)*t-6.2*t*t
    dot(i,x,y,z,.073+b*.09,y>.035?(1-pulse(t,.16,.56+c*.16))*.91:0)
   }
   flush(n,true)
  }else flush(0,true)
 }
 function renderFrame(kind,time,contact,foes,enemy,hero,pixelHeight,fov){
  pointMaterial.uniforms.pixels.value=pixelHeight/(2*Math.tan(fov*Math.PI/360))
  if(kind===0)drawWind(time,contact,enemy,hero.position)
  else if(kind===1)drawSea(time,contact,foes,hero.position)
 }
 return {attach,clear,renderFrame}
}
