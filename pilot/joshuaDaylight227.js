// One already eligible ally, exactly as resolved by the existing extra-turn
// rule. Add a local physical Fresnel / thin penumbrae without changing lights,
// another actor's material, the battle clock, or how the bonus is assigned.
import * as T from 'three'
const V=(...a)=>new T.Vector3(...a),ease=t=>{const a=Math.min(1,Math.max(0,t));return a*a*(3-2*a)},ramp=(t,a,b)=>ease((t-a)/(b-a))
const fadeOf=t=>ramp(t,1.64,1.956)*(1-ramp(t,2.135,2.455))
const VERSION='daylight227:r3'
export function createJoshuaDaylight227(scene,hill,allies){
 const owned=new Map(),strengths=new Map()
 const pulse=new T.Color(0xf9d082)
 // Reject a material genuinely shared between multiple units. They keep their
 // own silhouette lights rather than being lit by another unit's blessing.
 for(const u of allies)u?.root?.traverse(o=>{
  if(!o.isSkinnedMesh)return
  for(const m of Array.isArray(o.material)?o.material:[o.material]){
   if(!m?.isMeshStandardMaterial)continue
   if(!owned.has(m))owned.set(m,new Set())
   owned.get(m).add(u)
  }
 })
 const restore=[]
 for(const [mat,owners] of owned){
  if(owners.size!==1)continue
  const unit=owners.values().next().value,u={value:0},fn=mat.onBeforeCompile,key=mat.customProgramCacheKey,base=key.call(mat)
  if(!strengths.has(unit))strengths.set(unit,[])
  strengths.get(unit).push(u)
  mat.onBeforeCompile=function(shader,renderer){
   fn.call(this,shader,renderer);shader.uniforms.joshuaRim227=u
   shader.fragmentShader='uniform float joshuaRim227;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',
   'float joshuaEdge227 = pow(clamp(1.-abs(dot(normal, normalize(vViewPosition))),0.,1.),2.45);\n'+
   'float joshuaShoulder227 = smoothstep(-.48,.95, normal.y);\n'+
   'outgoingLight += vec3(1., .68, .29) * joshuaRim227 * (joshuaEdge227*.77+joshuaShoulder227*.065);\n#include <opaque_fragment>')
  }
  mat.customProgramCacheKey=function(){return base+'|'+VERSION};mat.needsUpdate=true;restore.push([mat,fn,key])
 }
 const G=new T.BufferGeometry(),pos=new Float32Array(72*3),rgba=new Float32Array(72*4)
 const P=new T.BufferAttribute(pos,3).setUsage(T.DynamicDrawUsage),C=new T.BufferAttribute(rgba,4).setUsage(T.DynamicDrawUsage)
 G.setAttribute('position',P);G.setAttribute('color',C);G.setDrawRange(0,0)
 const M=new T.MeshBasicMaterial({side:T.DoubleSide,vertexColors:true,transparent:true,forceSinglePass:true,toneMapped:false,depthWrite:false})
 const beam=new T.Mesh(G,M);beam.name='Gibeon 227 / one companion shafts';beam.visible=false;beam.frustumCulled=false;beam.raycast=()=>{};beam.renderOrder=5;scene.add(beam)
 const pos0=V(),low=V(),high=V(),A=V(),B=V(),E=V(),F=V()
 let target=null,active=false,power=0,used=0
 function clear(){active=false;if(target)for(const z of strengths.get(target)||[])z.value=0;target=null;power=0;beam.visible=false;G.setDrawRange(0,0)}
 function start(a){clear();if(a.kind!==2)return
  target=Object.prototype.hasOwnProperty.call(a,'recipient')?(a.allies.includes(a.recipient)&&a.recipient.hp>0?a.recipient:null):(a.allies.find(v=>v.hp!==0&&v!==allies[3])??a.allies.find(v=>v.hp!==0)??null);active=!!target
 }
 function point(v,alpha){const j=used++;v.toArray(pos,j*3);rgba.set([pulse.r,pulse.g,pulse.b,alpha],j*4)}
 function strip(tup,bot,y,h,m0,m1,al,side){
  A.copy(tup).addScaledVector(side,-m0);B.copy(tup).addScaledVector(side,m0);E.copy(bot).addScaledVector(side,-m1);F.copy(bot).addScaledVector(side,m1)
  A.y+=y;B.y+=y;E.y+=h;F.y+=h
  point(A,al*.037);point(B,al*.031);point(F,al*.24);point(A,al*.037);point(F,al*.24);point(E,al*.23)
 }
 const right=V(1,0,0),face=V(0,0,1)
 function frame(t){
  const k=active&&target?.hp!==0?fadeOf(t):0
  power=k;if(target)for(const z of strengths.get(target)||[])z.value=.97*k
  if(k<=.003){beam.visible=false;G.setDrawRange(0,0);return}
  target.root.getWorldPosition(pos0);pos0.y=hill(pos0.x,pos0.z)
  used=0
  for(let i=0;i<3;i++){
   const s=i-1,w=i===1?.15:.075
   high.set(pos0.x+.53+s*.30,pos0.y,pos0.z+.22+s*.065)
   low.set(pos0.x+s*.22,pos0.y,pos0.z+.035+s*.035)
   strip(high,low,i===1?3.17:2.82,.28,w*.58,w,(i===1?.63:.31)*k,right)
   strip(high,low,i===1?3.12:2.78,.28,w*.60,w,(i===1?.52:.26)*k,face)
  }
  beam.visible=true;G.setDrawRange(0,used);P.needsUpdate=C.needsUpdate=true
 }
 function dispose(){clear();beam.removeFromParent();G.dispose();M.dispose()
  for(const [mat,fn,key] of restore){mat.onBeforeCompile=fn;mat.customProgramCacheKey=key;mat.needsUpdate=true}
 }
 return {start,frame,clear,dispose,beam,recipient:()=>target,power:()=>power}
}
