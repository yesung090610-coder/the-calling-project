import * as T from 'three'
import {seaBody226,wallVertex226,wallFragment226,tidalFoot226,lipContact226} from './mosesSea226.js'

const tau=Math.PI*2
const clamp=x=>Math.min(1,Math.max(0,x))
const eased=x=>{x=clamp(x);return x*x*(3-2*x)}
const pulse=(x,start,end)=>eased((x-start)/(end-start))
const v3=(...args)=>new T.Vector3(...args)

export const WIND_RELEASE=.25 // preserves the full .68s v189 flight
export const SEA_PLANT=.59
export const SEA_WALL_FRONT_END=.60
export const SEA_WALL_HEIGHT=6.2
export const SEA_WALL_GAP=2.0
const SEA_WALL_FRONT_SPAN=.20
const SEA_WALL_TRAVEL=.40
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
// The strips are helices of different pitch, phase and width attached to
// one modeled air column. None closes into a separate projected circle.
const WIND_BODY226=1.94
function windGeometry(compact){
 const turns=[1.19,1.52,1.78,1.41,1.98,1.66,2.13]
 const phi=[.03,1.79,3.26,4.68,2.57,.83,5.57]
 return curveGeometry(compact?42:58,compact?5:7,(u,k,j)=>{
  const taper=Math.sin(Math.PI*u)**.52,q=k-.5
  const lag=u+(.039*Math.sin(u*5.7+j*1.2))*taper
  const braid=.58+.24*Math.sin(u*8.3+j*.88)+.18*Math.cos(u*21.3-j)
  const theta=lag*tau*turns[j]+phi[j]+.22*Math.sin(lag*12.+j)+q*(.31+.62*braid)*taper
  const r=(.095+.46*u**.83+.072*taper)*(.81+.16*Math.sin(j*2.57+u*7.55))
    +.042*Math.sin(u*15.8+j*2.13)+q*(.14+.18*braid)*taper
  const x=.094*taper*Math.sin(u*7.9+j*.41), y=.067*taper*Math.cos(u*9.21+j*.59)
  const z=(u-1)*WIND_BODY226+.16*taper*Math.cos(theta*.54)+q*(.13+.38*braid)*taper
  return [x+r*Math.cos(theta),y+r*Math.sin(theta),z]
 })
}
const windVert=`
 varying vec2 sheet;uniform float phase,pressure,burst,pinch;
 void main(){
  sheet=uv;vec3 p=position;
  float wake=1.-sheet.x;
  float column=1.+pressure*(.47*sheet.x-.21*wake)-pinch*(.25+.39*sheet.x)+burst*(.67+.24*sheet.x);
  float twist=wake*(.49*sin(phase*.78)+.29*sin(sheet.x*9.-phase*.53)+burst*1.03);
  float c=cos(twist),s=sin(twist);
  p.xy=mat2(c,-s,s,c)*p.xy*column;
  p.x+=.14*wake*sin(sheet.x*9.-phase*.82)*pressure;
  p.z*=1.+pressure*.19-pinch*.18-burst*.55;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 }`
const windFrag=`
 varying vec2 sheet;uniform float fade,phase,pressure,burst,pinch;
 void main(){
  float rim=sin(3.14159*sheet.y);
  float endFade=smoothstep(0.,.20,sheet.x)*(1.-smoothstep(.92,1.,sheet.x));
  float flow=.5+.5*sin(sheet.x*32.-phase*4.1+sheet.y*3.);
  float weave=sin(sheet.x*29.+sheet.y*9.1-phase*4.7+sin(sheet.x*13.-sheet.y*5.));
  float waveThread=.43+.57*smoothstep(-.09,.79,weave);
  float streak=smoothstep(.27,.91,rim);
  vec3 deep=vec3(.033,.29,.37),aqua=vec3(.15,.75,.86),ivory=vec3(.82,.98,.98);
  vec3 col=mix(deep,aqua,.38+.46*flow);
  col=mix(col,ivory,streak*(.26+.36*flow+.13*pressure+.26*pinch));
  gl_FragColor=vec4(col,fade*endFade*rim*waveThread*(.54+.46*flow)*(1.-.38*burst*step(.59,flow)));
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
export function createSpells(scene,ground,{compact=false}={}){
 const root=new T.Group(),temp=new T.Object3D();root.name='eden-spell-pool190';scene.add(root)
 const windMaterial=shader({fade:{value:0},phase:{value:0},pressure:{value:0},burst:{value:0},pinch:{value:0}},windVert,windFrag)
 windMaterial.blending=T.AdditiveBlending
 const wind=object(root,windGeometry(compact),windMaterial,'wind-vortex')
 const halo=object(root,new T.PlaneGeometry(2,2),shader({fade:{value:0},phase:{value:0},sea:{value:0}},vertUV,haloFrag),'spell-ripple')
 const sea=new T.Group();sea.name='red-sea-parting';sea.visible=false;root.add(sea)
 const water=seaBody226(compact),shore=tidalFoot226(ground,compact);root.add(shore.mesh)
 const walls=[-1,1].map(side=>{
  const o=object(sea,water,shader(
   Object.fromEntries(Object.entries({time:0,extent:1,side,gap:SEA_WALL_GAP,rise:0,recede:0,wallHeight:SEA_WALL_HEIGHT,impact:0,fade:0}).map(([key,value])=>[key,{value}])),
   wallVertex226(SEA_WALL_TRAVEL,SEA_WALL_FRONT_SPAN),wallFragment226),'water-wall-'+side)
  o.visible=true
  // Vertices deform in world space in the GPU. One pass per translucent wall.
  o.frustumCulled=false
  return o
 })
 const beamMaterial=new T.ShaderMaterial({
  transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,toneMapped:false,
  uniforms:{time:{value:0},fade:{value:0}},
  vertexShader:`varying vec2 beamUV;void main(){beamUV=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`uniform float time,fade;varying vec2 beamUV;
  void main(){
   float y=beamUV.y;
   float ray=.5+.5*sin(beamUV.x*48.+time*3.+y*9.);
   vec3 blue=vec3(.31,.78,.97),gold=vec3(1.,.84,.56);
   vec3 color=mix(blue,gold,smoothstep(.24,.96,y));
   float alpha=fade*(.045+.08*ray)*(.5+.5*sin(3.14159*y));
   gl_FragColor=vec4(color,alpha);
   #include <colorspace_fragment>
  }`
 })
 const beam=object(sea,new T.CylinderGeometry(.055,.72,1,24,1,true),beamMaterial,'sea-heaven-beam')
 beam.frustumCulled=false
 const max=compact?36:56,coords=new Float32Array(max*3),size=new Float32Array(max),strength=new Float32Array(max)
 const dots=new T.BufferGeometry();dots.setDrawRange(0,0)
 dots.setAttribute('position',new T.BufferAttribute(coords,3).setUsage(T.DynamicDrawUsage))
 dots.setAttribute('size',new T.BufferAttribute(size,1).setUsage(T.DynamicDrawUsage))
 dots.setAttribute('strength',new T.BufferAttribute(strength,1).setUsage(T.DynamicDrawUsage))
 const pointMaterial=shader({pixels:{value:1},sea:{value:0}},pointVert,pointFrag)
 const particles=new T.Points(dots,pointMaterial)
 particles.name='spell-particles';particles.frustumCulled=false;particles.visible=false;root.add(particles)
 const spray=new T.InstancedMesh(new T.IcosahedronGeometry(1,1),new T.MeshPhongMaterial({
  color:0x9debf7,specular:0xffffff,shininess:85,emissive:0x073744,
  transparent:true,opacity:.76,depthWrite:false
 }),compact?16:24)
 spray.name='sea-impact-spray';spray.frustumCulled=false;spray.visible=false;root.add(spray)
 const shellDrops=compact?6:9
 for(let i=0;i<spray.count;i++)spray.setColorAt(i,new T.Color(i>=spray.count-shellDrops?[0xd9ffff,0xecfffb,0xbdeef5][i%3]:[0x74d9ef,0xe0fbff,0x9ceeff][i%3]))
 // Fixed low-discrepancy values; no per-cast materials, RNG or particles.
 const seeds=Array.from({length:max},(_,i)=>[i*2.399963,((i*83+13)%127)/127,((i*19+11)%61)/61])
 const bases=[],origin=v3(),dest=v3(),axis=v3(),launch=v3(),tip=v3(),foot=v3(),toward=v3(),forward=v3(0,0,1)
 const seabed=v3(),wakeDot=v3()
 let rod=null,launched=false,planted=false,length=5,lastTipTime=-1
 function attach(rig){rod=rig.getObjectByName(ROD_NAME)||null}
 function staff(local,fallback,out){
  if(rod)return rod.localToWorld(out.fromArray(local))
  return out.copy(fallback)
 }
 function clear(){
  wind.visible=halo.visible=sea.visible=particles.visible=spray.visible=shore.mesh.visible=false
  beam.visible=false
  dots.setDrawRange(0,0);launched=planted=false;lastTipTime=-1;bases.length=0
 }
 function hitPoint(foe){return foe.plantImpact223?.(dest)??dest.copy(foe.root.position).addScaledVector(T.Object3D.DEFAULT_UP,foe.castHeight)}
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
  const u=wind.material.uniforms
  u.phase.value=time*5.1;u.burst.value=u.pinch.value=0
  // Aim at the actual selected enemy's body. Target is locked by the trial clock.
  hitPoint(enemy)
  if(time<WIND_RELEASE){
   staff(ROD_TIP,hero,tip);lastTipTime=time
   const p=time/WIND_RELEASE
   wind.visible=p>.055;wind.position.copy(tip);axis.subVectors(dest,tip).normalize()
   wind.quaternion.setFromUnitVectors(forward,axis);wind.rotateZ(.42+p*p*5.2)
   wind.scale.set(.16+.56*eased(p),.16+.56*eased(p),.29+.27*p);u.fade.value=.94*eased(p);u.pressure.value=.18*eased(p)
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
   // Path and true staff/target positions are unchanged; only the
   // travelling helix accelerates into a tighter, pitching nose.
   const bank=Math.sin(f*Math.PI)*.19*(1-f)
   wind.quaternion.setFromUnitVectors(forward,axis);wind.rotateY(bank);wind.rotateZ(5.62+f*(10.8+f*7.3))
   const spool=pulse(f,.02,.56),pinch=pulse(f,.74,1)
   // Stretch only into air the nose has already crossed. This keeps early
   // filaments out of Moses and still gives the late vortex a long wet wake.
   const chord=launch.distanceTo(dest),long=Math.min(1.36,(chord*f+1.05)/WIND_BODY226)
   wind.scale.set(.72+.42*spool-.13*pinch,.72+.41*spool-.15*pinch,long)
   u.fade.value=.94+.04*spool;u.pressure.value=.18+.81*spool-.35*pinch;u.pinch.value=pinch*.43
   const n=compact?8:13
   for(let i=0;i<n;i++){
    const [a,b,c]=seeds[i],d=-.32-1.49*b,ang=a+time*(6.7+2*c)
    const width=.19+.31*(1-b)
    wakeDot.set(Math.cos(ang)*width,Math.sin(ang)*width,d).multiply(wind.scale).applyQuaternion(wind.quaternion).add(wind.position)
    const l=pulse(f,.055,.26)*(1-.28*pinch)
    dot(i,wakeDot.x,wakeDot.y,wakeDot.z,.037+.052*c,l*(.35+.47*b))
   }
   flush(n,false)
  }else{
   wind.visible=age<.10
   wind.position.copy(dest)
   wind.quaternion.setFromUnitVectors(forward,axis);wind.rotateZ(23.72+13*age-29*age*age)
   const release=pulse(age,0,.10)
   u.fade.value=.98*(1-release);u.pressure.value=.60*(1-release);u.burst.value=release;u.pinch.value=.43*(1-pulse(age,.013,.067))
   wind.scale.set(1.01+.19*release,.98+.17*release,(1.36-.61*release))
   if(age<.49){
    haloFrame(dest,false,age,.32+age*4.5,.94*(1-pulse(age,.055,.35)))
    const n=compact?24:38
    for(let i=0;i<n;i++){
     const [a,b,c]=seeds[i],k=(.056*(1-b)+age)*(1.9+2.93*b),spin=a+age*(6.7+2*c)
     const x=dest.x+Math.cos(spin)*k+axis.x*age*.78
     const y=dest.y+Math.sin(spin)*k*.56+age*.31
     const z=dest.z+Math.sin(spin+c)*k*.82+axis.z*age*.78
     dot(i,x,y,z,.067+b*.052,(.48+.48*c)*(1-pulse(age,.07+b*.09,.34+c*.14)))
    }
    flush(n,false)
   }else {halo.visible=false;flush(0,false)}
  }
 }
 function drawSea(time,contact,foes,hero){
  const age=time-contact
  if(time<SEA_PLANT){spray.visible=false;return}
  if(!planted){
   planted=true
   staff(ROD_FOOT,hero,foot)
   origin.set(foot.x,ground(foot.x,foot.z)+.032,foot.z)
   toward.set(0,0,0)
   let n=0
   for(const f of foes)if(f.hp){toward.add(f.root.position);n++}
   if(n)toward.multiplyScalar(1/n);else toward.set(origin.x+5,origin.y,origin.z)
   toward.sub(origin);toward.y=0
   length=T.MathUtils.clamp(toward.length()+4.1,7.5,15.5)
   sea.rotation.y=-Math.atan2(toward.z,toward.x);sea.position.copy(origin)
   shore.reset(origin,sea.rotation.y,length,walls.map(o=>o.material.uniforms.gap.value))
   for(const f of foes)if(f.hp)bases.push(f.root.position)
  }
  const plantAge=time-SEA_PLANT
  shore.frame(plantAge,age)
  seabed.copy(origin)
  haloFrame(seabed,true,plantAge,.19+plantAge*3.4,.92*(1-pulse(plantAge,.26,.72)))
  const lift=pulse(plantAge,.035,.315),drain=pulse(age,.24,.94)
  const impact=age<0?0:1-pulse(age,.02,.22)
  sea.visible=lift>.003&&drain<1
  beam.visible=sea.visible&&lift>.16
  beam.position.set(length*.62,SEA_WALL_HEIGHT*.5,0)
  beam.scale.y=SEA_WALL_HEIGHT+1.
  beam.material.uniforms.time.value=plantAge
  beam.material.uniforms.fade.value=lift*(1-drain)*.34
  if(sea.visible)for(const o of walls){
   const u=o.material.uniforms
   u.time.value=plantAge;u.extent.value=length
   u.rise.value=lift*(1-drain*.96);u.recede.value=drain;u.impact.value=impact;u.fade.value=1-drain
  }
  if(age>=0&&age<.78&&bases.length){
   const n=compact?36:56,crestDrops=compact?13:20
   sea.updateWorldMatrix(true,false)
   for(let i=0;i<n;i++){
    const [a,b,c]=seeds[i]
    if(i>=n-crestDrops){
     // Drops burst directly from the measured rolling curve, then fall
     // on their own arc. Small bright water beads, never a screen flash.
     const sg=i%2?1:-1,t=Math.max(0,age-.033*c),u=.13+.72*b
     lipContact226(seabed,u,.947+.086*c,-.62-.14*b,sg,contact-SEA_PLANT,
      walls[sg>0?1:0].material.uniforms.gap.value,SEA_WALL_HEIGHT,length)
     seabed.x+=t*(.37+.64*Math.sin(a))
     seabed.y+=t*((1.28+1.27*c)-12.8*t)
     seabed.z+=sg*t*(.21+.64*b)
     seabed.applyMatrix4(sea.matrixWorld)
     const floorY=ground(seabed.x,seabed.z)
     dot(i,seabed.x,seabed.y,seabed.z,.11+.135*c,seabed.y>floorY+.034?(1-pulse(t,.19,.57))*(.78+.20*c):0)
     continue
    }
    const center=bases[i%bases.length]
    const t=Math.max(0,age-.065*c),r=t*(.8+3.1*b)
    const x=center.x+Math.cos(a)*r,z=center.z+Math.sin(a)*r
    const y=ground(x,z)+.24+(8.5+10*c)*t-13.2*t*t
    dot(i,x,y,z,.24+b*.26,y>.035?(1-pulse(t,.16,.56+c*.16))*.98:0)
   }
   flush(n,true)
  }else flush(0,true)
  if(age>=0&&age<.81&&bases.length){
   dest.set(0,0,0)
   for(const base of bases)dest.add(base)
   dest.multiplyScalar(1/bases.length)
   dest.y=ground(dest.x,dest.z)+.035
   haloFrame(dest,true,age,.52+age*4.4,.97*(1-pulse(age,.26,.81)))
  }
  spray.visible=age>=0&&age<.62&&bases.length>0
  for(let i=0;i<spray.count;i++){
   const [a,b,c]=seeds[i],delay=.025*((i*17)%7),t=clamp((age-delay)/.58)
   const active=spray.visible&&age>=delay&&age<delay+.58
   if(i>=spray.count-shellDrops && bases.length){
    const sg=i%2?1:-1,e=Math.max(0,age-.085*b),u=.17+.62*c
    lipContact226(seabed,u,1.03-.10*c,-.75+.14*b,sg,contact-SEA_PLANT,
     walls[sg>0?1:0].material.uniforms.gap.value,SEA_WALL_HEIGHT,length)
    seabed.x+=e*(.30+1.19*Math.sin(a))
    seabed.y+=e*(1.12+1.31*b)-e*e*(9.8+1.7*c)
    seabed.z+=sg*e*(.27+.73*c)
    seabed.applyMatrix4(sea.matrixWorld)
    const floorY=ground(seabed.x,seabed.z)
    const s=spray.visible&&age>=.085*b&&seabed.y>floorY+.045
     ? (.028+.052*c)*(1-pulse(e,.22,.51)) : 0
    temp.position.copy(seabed);temp.rotation.set(.19+e*.66,b*3,a+e*.42);temp.scale.set(s*.75,s*(1.95+.56*pulse(e,.09,.32)),s*.80)
    temp.updateMatrix();spray.setMatrixAt(i,temp.matrix)
    continue
   }
   const center=bases[i%bases.length],angle=a+Math.floor(i/bases.length)*.73
   const radius=.3+2.1*t
   const x=center.x+Math.cos(angle)*radius,z=center.z+Math.sin(angle)*radius
   const y=ground(x,z)+.18+(9+6*c)*t-11*t*t
   temp.position.set(x,y,z)
   temp.rotation.set(a+t*7,b+t*9,c+t*6)
   const size=active ? (.045+.08*c)*(1-.3*t) : 0
   temp.scale.set(size*.8,size*1.5,size*.8)
   temp.updateMatrix();spray.setMatrixAt(i,temp.matrix)
  }
  spray.instanceMatrix.needsUpdate=true
 }
 function renderFrame(kind,time,contact,foes,enemy,hero,pixelHeight,fov){
  pointMaterial.uniforms.pixels.value=pixelHeight/(2*Math.tan(fov*Math.PI/360))
  if(kind===0)drawWind(time,contact,enemy,hero.position)
  else if(kind===1)drawSea(time,contact,foes,hero.position)
 }
 return {attach,clear,renderFrame}
}
