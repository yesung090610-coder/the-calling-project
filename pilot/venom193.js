import * as T from 'three'

const vertex=`
 attribute float radius, strength, hue;
 uniform float pixelScale;
 varying float opacityV,tintV;
 void main(){
  vec4 mv=modelViewMatrix*vec4(position,1.);
  gl_Position=projectionMatrix*mv;
  gl_PointSize=clamp(radius*pixelScale/max(1.,-mv.z),1.,20.);
  opacityV=strength;tintV=hue;
 }`
const fragment=`
 varying float opacityV,tintV;
 void main(){
  vec2 p=gl_PointCoord*2.-1.;
  vec2 q=vec2(p.x*.89+p.y*.38,p.y*.95-p.x*.38);
  float d=length(q*vec2(1.17,.8));
  if(d>=1.)discard;
  float halo=(1.-smoothstep(.25,1.,d))*.65;
  float core=1.-smoothstep(.08,.49,d);
  vec3 c=mix(vec3(.13,.56,.055),vec3(.77,.94,.27),clamp(core*.64+tintV*.32,0.,1.));
  gl_FragColor=vec4(c,opacityV*(halo+core*.38));
  #include <colorspace_fragment>
 }`
const smooth=(a,b,v)=>T.MathUtils.smoothstep(v,a,b)
export function createVenomFx(scene,foes,{compact=false}={}){
 const perBurst=compact?8:13,perAura=compact?2:3,count=foes.length*(perBurst+perAura)
 const geo=new T.BufferGeometry()
 const vec=new T.BufferAttribute(new Float32Array(count*3),3),size=new T.BufferAttribute(new Float32Array(count),1)
 const strength=new T.BufferAttribute(new Float32Array(count),1),hue=new T.BufferAttribute(new Float32Array(count),1)
 for(const [key,attr] of [['position',vec],['radius',size],['strength',strength],['hue',hue]])
  geo.setAttribute(key,attr.setUsage(T.DynamicDrawUsage))
 geo.setDrawRange(0,0)
 const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,toneMapped:false,
  uniforms:{pixelScale:{value:1}},vertexShader:vertex,fragmentShader:fragment})
 const points=new T.Points(geo,mat);points.name='venom-particles193';points.visible=false;points.frustumCulled=false
 scene.add(points)
 const slots=foes.map(()=>({at:-Infinity,kind:0,point:new T.Vector3(),body:new T.Vector3()}))
 const seeds=Array.from({length:perBurst},(_,i)=>[i*2.3999632297,((29*i+13)%41)/41,((47*i+9)%53)/53])
 function clear(){for(const s of slots)s.at=-Infinity;geo.setDrawRange(0,0);points.visible=false}
 function emit(enemy,clock,kind,anchor=null){
  const s=slots[foes.indexOf(enemy)]
  if(!s)return
  s.at=clock;s.kind=kind;s.body.copy(enemy.root.position)
  if(anchor)s.point.copy(anchor)
  else{s.point.copy(s.body);s.point.y+=enemy.castHeight*.54}
 }
 function frame(now,height,fov){
  mat.uniforms.pixelScale.value=height/(2*Math.tan(fov*Math.PI/360))
  let n=0
  function dot(x,y,z,r,a,t){
   vec.setXYZ(n,x,y,z);size.setX(n,r);strength.setX(n,a);hue.setX(n,t);n++
  }
  for(let j=0;j<foes.length;j++){
   const foe=foes[j],p=foe.root.position,s=slots[j],t=now-s.at
   if(t>=0&&t<.56){
    const bite=s.kind===1,dim=1-smooth(.13,bite?.54:.43,t),spread=(bite?.18:.09)+t*(bite?.96:.53)
    if(dim>0)for(let i=0;i<perBurst;i++){
     const [rot,a,b]=seeds[i],arc=rot+b*.9,v=spread*(.24+.8*a),rise=t*(.31+.7*b)-t*t*(.52+.69*a)
     const follow=foe.hp ? .34 : 0
     dot(s.point.x+(p.x-s.body.x)*follow+Math.cos(arc)*v,
      s.point.y+rise+.105*(b-.3),s.point.z+(p.z-s.body.z)*follow+Math.sin(arc)*v,
      .059+.058*b+t*.024,dim*(.45+.48*a),b)
    }
   }
   // The lasting status is a few quiet ankle-level wisps, not an extra hit.
   if(foe.hp&&foe.venom)for(let i=0;i<perAura;i++){
    const rot=(now*.83+i*2.399963+j*1.41),v=.33+i*.07
    dot(p.x+Math.cos(rot)*v,p.y+.22+.18*Math.sin(rot*1.6+i)+i*.045,p.z+Math.sin(rot)*v,.072+.022*i,
     .27+.18*(.5+.5*Math.sin(rot*4.3)),.22+.27*i)
   }
  }
  points.visible=n>0;geo.setDrawRange(0,n)
  if(n)vec.needsUpdate=size.needsUpdate=strength.needsUpdate=hue.needsUpdate=true
 }
 return {emit,frame,clear}
}
