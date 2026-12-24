// Cinematic sandstone fracture for Samson only. One skinned draw holds all
// masonry per pillar. Each vertex is rigidly weighted to its own fragment.
// Nonmatching heights/angles are deliberate; neighbouring seams share points.
import * as T from 'three'
import {craftMap226,localUv226,shaftRadius226} from './samsonCraft226.js'
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
const U=V(0,1,0),clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),S=v=>{v=clamp(v);return v*v*(3-2*v)}
export const FLOOR_DELAYS=[.115,.139]
const cuts=[-1.79,-1.09,-.42,.19,.98,1.79],TAU=2*Math.PI
function stonePieces(radius,length){
 const pieces=[],outer=new T.Color(0xc8b79a),inside=new T.Color(0xf0d8ad),dark=new T.Color(0x99856b)
 const positions=[],colors=[],indices=[],weights=[]
 function create(kind){
  const pts=[],keyed=new Set()
  const tri=(a,b,c,col,reverse=false)=>{
   if(reverse){const t=b;b=c;c=t}
   for(const p of [a,b,c]){positions.push(p.x,p.y,p.z);colors.push(col.r,col.g,col.b);indices.push(pieces.length,0,0,0);weights.push(1,0,0,0)
    const k=[p.x,p.y,p.z].map(n=>Math.round(n*100000)).join(',');if(!keyed.has(k)){keyed.add(k);pts.push(p.clone())}}
  }
  function end(){const center=pts.reduce((v,p)=>v.add(p),V()).multiplyScalar(1/pts.length);pieces.push({kind,center,points:pts.map(v=>v.sub(center))})}
  return {tri,end}
 }
 const rr=(a,y)=>shaftRadius226(a,y,(length-.35)*.5,radius)
 const seam=(j,x,z)=>cuts[j]+(j===0||j===cuts.length-1?0:(.29*Math.cos(j*2.1)*x+.26*Math.sin(j*2.3)*z+.047*Math.sin(8*x+5*z+j)))
 function addWedge(tri,lo,hi,segs,color){
  // Angle rises from +X toward +Z. The end faces are flat, faceted fresh stone.
  const p0=lo(-1),p1=hi(-1)
  for(let n=0;n<segs;n++){
   const a=lo(n),b=lo(n+1),c=hi(n+1),d=hi(n)
   tri(a,d,c,color);tri(a,c,b,color)
   tri(p0,a,b,inside);tri(p1,hi(n+1),hi(n),inside)
  }
  tri(p0,p1,hi(0),inside);tri(p0,hi(0),lo(0),inside)
  tri(p0,lo(segs),hi(segs),inside);tri(p0,hi(segs),p1,inside)
 }
 for(let j=0;j<5;j++)for(let half=0;half<2;half++){
  const p=create('shaft'),offset=(j*3+half*8)%16
  function edge(n,top,band=0){const y=cuts[j+top],a=TAU*(n+offset)/16,r=rr(a,y)
   return n<0?V(0,seam(j+top,0,0),0):V(Math.cos(a)*r,seam(j+top,Math.cos(a)*r,Math.sin(a)*r),Math.sin(a)*r)}
  addWedge(p.tri,n=>edge(n,0),n=>edge(n,1),8,outer.clone().multiplyScalar(.92+.018*((j+half)%4)))
  // Split collar arcs with their parent masonry; no floating/disappearing bands.
  for(const y of [-length/2+.24,-length*.25,length*.25,length/2-.24])if(y>=cuts[j]&&y<cuts[j+1]){
   const ring=(n,dy)=>{const a=TAU*(n+offset)/16;return n<0?V(0,y+dy,0):V(Math.cos(a)*radius*1.13,y+dy,Math.sin(a)*radius*1.13)}
   addWedge(p.tri,n=>ring(n,-.0375),n=>ring(n,.0375),8,dark)
  }
  p.end()
 }
 // Match the two broad chamfered temple caps instead of generic spheres.
 const corners=[[.40,0],[.40,.34],[.34,.40],[-.34,.40],[-.40,.34],[-.40,0],[-.40,-.34],[-.34,-.40],[.34,-.40],[.40,-.34],[.40,0]]
 for(const side of [-1,1])for(let half=0;half<2;half++){
  const p=create('cap'),y=side*(length/2-.098)
  const cap=(n,dy)=>{if(n<0)return V(0,y+dy,0);const [x,z]=corners[half*5+n];return V(x,y+dy,z)}
  addWedge(p.tri,n=>cap(n,-.098),n=>cap(n,.098),5,outer.clone().multiplyScalar(.92))
  p.end()
 }
 // Six small spalls buried in the seam before fracture. Their angular
 // outside skin and lighter flat interiors distinguish them from dust.
 for(let j=0;j<6;j++){
  const p=create('spall'),a=(j+.4)*2.399963,c=V(.23*Math.cos(a),-1.50+j*.60,.23*Math.sin(a)),r=.060+.013*(j%3)
  const v0=c.clone().add(V(-r,-.55*r,-.65*r)),v1=c.clone().add(V(.72*r,-.36*r,-r)),v2=c.clone().add(V(.39*r,-.43*r,.94*r)),top=c.clone().add(V(-.19*r,1.1*r,.12*r))
  p.tri(v0,v1,v2,dark);p.tri(v0,top,v1,inside);p.tri(v1,top,v2,outer);p.tri(v2,top,v0,inside);p.end()
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(positions,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.setAttribute('skinIndex',new T.Uint16BufferAttribute(indices,4));g.setAttribute('skinWeight',new T.Float32BufferAttribute(weights,4));g.computeVertexNormals()
 return {pieces,g}
}
export function createPillarDebris(scene,hill,radius,length){
 const {pieces,g}=stonePieces(radius,length);localUv226(g);const material=new T.MeshStandardMaterial({map:craftMap226('limestone'),vertexColors:true,roughness:.97,metalness:0})
 const v=V(),qtmp=new T.Quaternion()
 const sets=[0,1].map(i=>{
  const mesh=new T.SkinnedMesh(g,material);mesh.name='Samson fractured column '+i;mesh.frustumCulled=false;mesh.receiveShadow=true;mesh.castShadow=true
  const bones=pieces.map(p=>{const b=new T.Bone();b.position.copy(p.center);mesh.add(b);return b})
  mesh.bind(new T.Skeleton(bones));mesh.visible=false;scene.add(mesh)
  const dots=new T.BufferGeometry(),data=new Float32Array(12*3),size=new Float32Array(12),alpha=new Float32Array(12)
  dots.setAttribute('position',new T.BufferAttribute(data,3).setUsage(T.DynamicDrawUsage));dots.setAttribute('puffSize',new T.BufferAttribute(size,1).setUsage(T.DynamicDrawUsage));dots.setAttribute('opacity',new T.BufferAttribute(alpha,1).setUsage(T.DynamicDrawUsage))
  const cloud=new T.Points(dots,new T.ShaderMaterial({transparent:true,depthWrite:false,vertexShader:`
   attribute float puffSize;attribute float opacity;varying float a;
   void main(){vec4 mv=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;gl_PointSize=clamp(puffSize*400./max(1.,-mv.z),1.,40.);a=opacity;}`,
   fragmentShader:`varying float a;void main(){vec2 d=2.*gl_PointCoord-1.;float r=dot(d,d);gl_FragColor=vec4(.79,.68,.49,a*(1.-smoothstep(.08,1.,r)));}`}))
  cloud.frustumCulled=false;cloud.visible=false;scene.add(cloud);return {mesh,bones,cloud,data,size,alpha,plans:[]}
 })
 // Exact ground support under every unique hull point (including collars).
 function support(points,q,x,z){let y=-Infinity;for(const pt of points){v.copy(pt).applyQuaternion(q);y=Math.max(y,hill(x+v.x,z+v.z)-v.y)}return y}
 function plan(i,land){
  const set=sets[i],flat=land.point.clone().sub(land.position);flat.y=0;flat.normalize()
  const endPos=land.position.clone().addScaledVector(flat,land.army?.09:.40+.07*i)
  const endQ=land.army?land.q.clone():new T.Quaternion().setFromUnitVectors(U,flat.clone().add(V(0,-.19-.03*i,0)).normalize())
  let groundY=-Infinity,contact=V()
  for(const p of pieces){const c=p.center.clone().applyQuaternion(endQ)
   for(const pt of p.points){v.copy(pt).applyQuaternion(endQ).add(c);const x=endPos.x+v.x,z=endPos.z+v.z,y=hill(x,z)
    if(y-v.y>groundY){groundY=y-v.y;contact.set(x,y,z)}}
  }
  endPos.y=groundY
  set.plans=pieces.map((p,j)=>{
   const initial=p.center.clone().applyQuaternion(endQ).add(endPos)
   const a=(j*2.399963+i*.82),side=flat.clone().cross(U),spray=V(Math.cos(a),0,Math.sin(a))
   const speed=.16+.065*((j*3)%5);const lateral=side.multiplyScalar((j%2?1:-1)*(.29+.075*(j%4))).addScaledVector(flat,.22+.085*(j%5)).addScaledVector(spray,.12)
   if(p.kind==='spall')lateral.multiplyScalar(1.75).addScaledVector(spray,.42);if(land.army)lateral.multiplyScalar(.54)
   // The outermost spall otherwise rolls through the adjacent intact rank when
   // both stones are thrown at one survivor. Keep the impact and main rubble as is.
   if(land.isolatedRank215&&p.kind==='spall'&&j===pieces.length-1)lateral.multiplyScalar(.35)
   const spin=V(Math.sin(a*1.7),Math.cos(a),Math.cos(a*.7)).normalize()
   return {initial,lateral,spin,amplitude:speed*(p.kind==='spall'?1.70:p.kind==='cap'?.78:.96),delay:.011*(j%4),spinAmount:(j%2?1:-1)*(.42+(j%6)*.23),settle:.34+.019*(j%5)}
  })
  return {position:endPos,q:endQ,contact,flat,delay:FLOOR_DELAYS[i]}
 }
 function draw(i,age,impact){
  const set=sets[i];set.mesh.visible=age>=0;set.cloud.visible=age>=0&&age<.58;if(age<0)return
  for(let j=0;j<pieces.length;j++){
   const p=pieces[j],d=set.plans[j],b=set.bones[j],t=clamp((age-d.delay)/d.settle),out=1-(1-t)**2
   b.position.copy(d.initial).addScaledVector(d.lateral,out)
   qtmp.setFromAxisAngle(d.spin,d.spinAmount*out);b.quaternion.copy(qtmp).multiply(impact.q)
   const floor=support(p.points,b.quaternion,b.position.x,b.position.z)
   // First flight, one smaller bounce, then stationary rubble (never shrink or hover).
   const first=.65,bounce=t<first?4*(t/first)*(1-t/first)*d.amplitude:4*((t-first)/(1-first))*(1-(t-first)/(1-first))*d.amplitude*.18
   const fall=Math.max(0,1-(t/first)**2)
   b.position.y=floor+Math.max(0,d.initial.y-floor)*fall+Math.max(0,bounce)
  }
  if(set.cloud.visible){for(let j=0;j<12;j++){const k=clamp((age-(j%3)*.018)/.52),a=j*2.399963+i*.5,r=.06+k*(.62+.15*(j%4));const x=impact.contact.x+r*Math.cos(a),z=impact.contact.z+r*Math.sin(a)
    set.data.set([x,hill(x,z)+.06+k*(.19+.07*(j%3)),z],j*3);set.size[j]=.20+.70*k;set.alpha[j]=.40*(1-k)**1.7*Math.min(1,k*12)}
   for(const a of Object.values(set.cloud.geometry.attributes))a.needsUpdate=true
  }
 }
 function clear(){for(const s of sets){s.mesh.visible=s.cloud.visible=false;s.plans=[]}}
 return {plan,draw,clear,sets,pieces}
}
