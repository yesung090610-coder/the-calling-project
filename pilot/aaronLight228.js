// Bounded, pooled ribbons from Aaron's actual sockets. All targets are existing
// beneficiaries; this code never selects a new target, heals, or revives anyone.
import * as T from 'three'
const V=(...a)=>new T.Vector3(...a),Y=V(0,1,0),X=V(1,0,0),sat=n=>Math.max(0,Math.min(1,n)),ramp=(n,a,b)=>{const v=sat((n-a)/(b-a));return v*v*(3-2*v)},tau=Math.PI*2
const PALETTE=[0xdaab58,0xfce6af,0x7ebd75,0xe5efad,0xf5dce0,0xfff5db].map(c=>new T.Color(c))
export function createAaronLight228(scene,hill,{compact=false,reduced=false}={}){
 const cap=compact?7008:9936,g=new T.BufferGeometry(),P=new Float32Array(cap*3),C=new Float32Array(cap*4),p0=new T.BufferAttribute(P,3).setUsage(T.DynamicDrawUsage),c0=new T.BufferAttribute(C,4).setUsage(T.DynamicDrawUsage)
 g.setAttribute('position',p0);g.setAttribute('color',c0);g.setDrawRange(0,0)
 const mat=new T.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,toneMapped:false,side:T.DoubleSide,forceSinglePass:true})
 const mesh=new T.Mesh(g,mat);mesh.name='Aaron 228 / living ribbons and almond petals';mesh.frustumCulled=false;mesh.visible=false;mesh.renderOrder=5;mesh.raycast=()=>{};mesh.userData.nonSolid=true;scene.add(mesh)
 let n=0,max=0,targets=[],gone=false,src=V(),contacted=[]
 const from=V(),to=V(),side=V(),ta=V(),tb=V(),w=V(),q=V(),u0=V(),u1=V(),v0=V(),v1=V(),A=V(),B=V(),C0=V(),D=V(),b0=V(),b1=V(),p=V(),d=V(),up=V(0,1,0)
 function vert(v,pal,a){if(n>=cap)return;v.toArray(P,n*3);const k=n++*4,col=PALETTE[pal];C[k]=col.r;C[k+1]=col.g;C[k+2]=col.b;C[k+3]=sat(a)}
 function strip(a,b,e,f,pal,op,ep){vert(a,pal,op);vert(b,pal,op);vert(e,pal,ep);vert(a,pal,op);vert(e,pal,ep);vert(f,pal,ep)}
 function beam(a,b,across,width,pal,op,ep){
  u0.copy(a).addScaledVector(across,width);u1.copy(a).addScaledVector(across,-width);v0.copy(b).addScaledVector(across,width*.82);v1.copy(b).addScaledVector(across,-width*.82)
  // Soft two shoulders with a deliberately narrow brighter center.
  strip(u0,a,b,v0,pal,op*.13,ep*.09);strip(a,u1,v1,b,pal,op*.13,ep*.09)
  u0.copy(a).addScaledVector(across,width*.25);u1.copy(a).addScaledVector(across,-width*.25);v0.copy(b).addScaledVector(across,width*.19);v1.copy(b).addScaledVector(across,-width*.19)
  strip(u0,u1,v1,v0,pal===2?3:1,op*.89,ep*.88)
 }
 function mark(p,h,k,alpha){
  // A small asymmetric petal with a pale ridge, rotates while falling.
  A.copy(p).addScaledVector(side,-h*.42);B.copy(p).addScaledVector(up,h*.76);C0.copy(p).addScaledVector(side,h*.46);D.copy(p).addScaledVector(up,-h*.52)
  vert(A,k,alpha*.48);vert(B,k,alpha);vert(p,5,alpha);vert(B,k,alpha);vert(C0,k,alpha*.48);vert(p,5,alpha);vert(C0,k,alpha*.5);vert(D,k,alpha*.50);vert(p,5,alpha);vert(D,k,alpha*.5);vert(A,k,alpha*.48);vert(p,5,alpha)
 }
 function routePoint(u,index,j,route,t,out){
  const bend=route?.bend??0,arch=route?.height??.40,h=Math.sin(Math.PI*u)
  out.copy(from).lerp(to,u);const swirl=Math.sin((u*2.1+j*.69)*tau+.7*index-t*1.9)
  out.addScaledVector(Y,h*(arch+.14*(j-1)+.07*swirl));out.addScaledVector(side,h*(bend+.18*swirl+(j-1)*.11))
  return out
 }
 function ring(center,t,rad,wide,pal,alpha,index){
  const seg=compact?18:24
  for(let i=0;i<seg;i++){
   if(index&&i%4===3)continue
   const a=i*tau/seg+index*.37,b=(i+1)*tau/seg+index*.37
   A.set(center.x+Math.cos(a)*(rad-wide),0,center.z+Math.sin(a)*(rad-wide));B.set(center.x+Math.cos(a)*rad,0,center.z+Math.sin(a)*rad);C0.set(center.x+Math.cos(b)*rad,0,center.z+Math.sin(b)*rad);D.set(center.x+Math.cos(b)*(rad-wide),0,center.z+Math.sin(b)*(rad-wide))
   for(const p of[A,B,C0,D])p.y=hill(p.x,p.z)+.035+index*.008
   strip(A,B,C0,D,pal,alpha*.80,alpha*.85)
  }
 }
 function clear(){n=0;g.setDrawRange(0,0);mesh.visible=false;targets=[];contacted=[];src.set(0,0,0)}
 function frame(t,a,{source,other,patient}){
  if(gone)return
  n=0;targets=[];contacted=[];src.copy(source);const living=a.beneficiaries.filter(o=>o?.hp>0)
  const heal=a.kind===2,ward=a.kind===1,travelStart=heal?.68:ward?.30:.18
  const fade=1-ramp(t,a.contact+.035,a.contact+(heal?.45:ward?.35:.28)),rootFade=ramp(t,travelStart,travelStart+.13)
  for(const unit of living){
   const i=a.beneficiaries.indexOf(unit),ch=patient(unit),route=a.routes[i],blend=ramp(t,travelStart,a.contact)
   const info={unit,dst:ch.clone(),from:source.clone(),head:null};targets.push(info)
   for(let j=0;j<(reduced?1:ward?2:3);j++){
    from.copy(ward&&j===1&&other?other:source);to.copy(ch)
    const dest=V().subVectors(to,from);side.copy(dest).setY(0);if(side.lengthSq()<.001)side.copy(X);else side.normalize().cross(Y)
    const u=ramp(t,travelStart+j*.055,a.contact),u0=Math.max(0,u-(heal?.54:.62))
    if(j===0)info.head=routePoint(u,i,j,route,t,V())
    if(u>0&&fade>.003){const seg=compact?9:13
     for(let k=0;k<seg;k++){
      const a0=T.MathUtils.lerp(u0,u,k/seg),a1=T.MathUtils.lerp(u0,u,(k+1)/seg),pa=routePoint(a0,i,j,route,t,ta),pb=routePoint(a1,i,j,route,t,tb),l=(1-k/seg)
      d.subVectors(pb,pa);if(d.lengthSq()<.000001)continue;d.normalize()
      w.crossVectors(d,Y).normalize();if(w.lengthSq()<.1)w.copy(X);q.crossVectors(w,d).normalize()
      const al=(.34+.65*Math.sin(Math.PI*(k+.35)/seg))*fade*rootFade,rr=(j===0?.079:.050)*(1-.38*l)
      beam(pa,pb,w,rr,heal?2:0,al,al*.94);beam(pa,pb,q,rr*.63,heal?2:0,al*.61,al*.57)
     }
    }
   }
   if(blend>=.9999)contacted.push(unit)
   unit.root.getWorldPosition(b0)
   if(!ward&&t>=a.contact-.055&&t<a.contact+(heal?.56:.34)){
    const r=ramp(t,a.contact-.055,a.contact+.22),alpha=(1-ramp(t,a.contact+.15,a.contact+(heal?.56:.34)))*ramp(t,a.contact-.055,a.contact+.015)
    ring(b0,t,(heal?.35:.26)+r*(heal?.38:.20),heal?.045:.032,heal?3:1,alpha*.83,0)
    if(heal)ring(b0,t,.27+r*.27,.027,2,alpha*.53,1)
    if(heal&&!reduced)for(let j=0;j<(compact?4:7);j++){
     const n=j*1.83+i*.79,a1=(t-a.contact+.055)/( .40+.045*(j%3));if(a1<0||a1>=1)continue
     p.copy(ch);p.x+=Math.cos(n)*(.18+.30*a1);p.z+=Math.sin(n)*(.15+.23*a1);p.y+=.45+.16*Math.sin(n)-.38*a1*a1
     side.set(Math.cos(n+t*2),.13,Math.sin(n+t*2)).normalize();up.set(-side.x*.21,1,-side.z*.21).normalize()
     mark(p,.073+.021*(j%3),j%2?4:5,(1-a1)*alpha*.72)
    }
   }
  }
  if(heal&&!reduced){
   for(let j=0;j<(compact?9:15);j++){
    const a0=(t-.91-.055*j)/(.88+.12*(j%4));if(a0<0||a0>1)continue
    const theta=j*2.399966,rr=.19+.32*a0,d=a0*a0*.65; p.copy(src).addScaledVector(Y,.14+.08*(j%3)-d);p.x+=Math.cos(theta+a0*.7)*rr;p.z+=Math.sin(theta+a0*.7)*rr
    p.y=Math.max(hill(p.x,p.z)+.035,p.y);side.set(Math.cos(theta+t*3),.26,Math.sin(theta+t*3)).normalize();up.set(.12,1,.09).normalize()
    mark(p,.083+.025*(j%4),4,Math.sin(Math.PI*a0)*.94)
   }
  }
  mesh.visible=n>0;g.setDrawRange(0,n);p0.needsUpdate=c0.needsUpdate=true;max=Math.max(max,n)
 }
 function dispose(){if(gone)return;gone=true;clear();mesh.removeFromParent();g.dispose();mat.dispose()}
 return {mesh,frame,clear,dispose,targets:()=>targets.map(r=>({...r})),arrivals:()=>contacted.slice(),stats:()=>({peak:max,capacity:cap})}
}
