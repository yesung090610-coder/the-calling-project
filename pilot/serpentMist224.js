// Single bounded draw for breath: mouth, widening plume and the exact selected
// living character, driven by the same normalized clock as the damage event.
import * as T from 'three'
import {heroTorso194} from './enemyMotion194.js'
const N=34,clamp=x=>Math.max(0,Math.min(1,x)),smooth=x=>(x=clamp(x),x*x*(3-2*x)),V=()=>new T.Vector3()
export function createSerpentMist224(pack){
 const base=new T.PlaneGeometry(1,1),g=new T.InstancedBufferGeometry().copy(base);base.dispose();g.instanceCount=N
 const origins=new T.InstancedBufferAttribute(new Float32Array(N*3),3).setUsage(T.DynamicDrawUsage),radii=new T.InstancedBufferAttribute(new Float32Array(N),1).setUsage(T.DynamicDrawUsage),fades=new T.InstancedBufferAttribute(new Float32Array(N),1).setUsage(T.DynamicDrawUsage)
 g.setAttribute('at224',origins);g.setAttribute('r224',radii);g.setAttribute('a224',fades)
 const mat=new T.ShaderMaterial({transparent:true,depthTest:true,depthWrite:false,uniforms:{p2:{value:0}},vertexShader:`
 attribute vec3 at224;attribute float r224;attribute float a224;varying vec2 uv224;varying float a;
 void main(){vec4 m=modelViewMatrix*vec4(at224,1.);m.xy+=position.xy*r224;gl_Position=projectionMatrix*m;uv224=uv*2.-1.;a=a224;}`,
 fragmentShader:`uniform float p2;varying vec2 uv224;varying float a;
 void main(){float d=dot(uv224,uv224),fade=(1.-smoothstep(.03,1.,d))*a;if(fade<.004)discard;vec3 col=mix(mix(vec3(.37,.63,.27),vec3(.49,.41,.62),p2),vec3(.79,.89,.51),.56*(1.-d));gl_FragColor=vec4(col,fade);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`})
 const cloud=new T.Mesh(g,mat);cloud.name='serpentBoss224 directed venom breath';cloud.frustumCulled=false;cloud.visible=false;cloud.renderOrder=3;cloud.raycast=()=>{};pack.group.add(cloud)
 const from=V(),to=V(),p=V(),basis=V(),up=V().set(0,1,0),local=new T.Matrix4()
 function clear(){cloud.visible=false}
 function frame(progress,victim,move,force,alive){const c=move?.contact??.65,p0=c-.28,p1=c+.16
  if(!alive||move?.id!=='venom'||!victim||progress<p0||progress>p1){clear();return}
  const t=force?c:progress,front=smooth((t-p0)/(c-p0)),back=smooth((t-c)/(p1-c)),amp=clamp((t-p0)/.055)*clamp((p1-t)/.105)
  if(amp===0){clear();return}
  pack.impact(from,'muzzle');if(!pack.victimSurface224?.(to))heroTorso194(victim,from,to)
  basis.subVectors(to,from).cross(up).normalize();local.copy(pack.group.matrixWorld).invert();mat.uniforms.p2.value=move.phase===2?1:0
  for(let i=0;i<N;i++){const trail=i===N-1?1:i/(N-1),u=back+(front-back)*trail,splay=trail===1||!trail?0:Math.min(1,(1-trail)*4)*Math.sin(Math.PI*u)*(.045+u*.07),angle=i*2.39996323+t*12
   p.lerpVectors(from,to,u).addScaledVector(basis,Math.cos(angle)*splay);p.y+=Math.sin(angle)*splay;p.applyMatrix4(local)
   origins.setXYZ(i,p.x,p.y,p.z);radii.setX(i,.088+(.15+Math.sin(i*1.85)**2*.14)*Math.sin(Math.PI*u)+.078*u);fades.setX(i,amp*(.31+.30*Math.sin(i*1.71)**2))}
  origins.needsUpdate=radii.needsUpdate=fades.needsUpdate=true;cloud.visible=true
 }
 return {cloud,from,to,frame,clear,dispose(){cloud.removeFromParent();g.dispose();mat.dispose()}}
}
