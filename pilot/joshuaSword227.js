// Art only: one short rolled steel trace and a point-local contact. The
// existing state machine owns targeting, damage, timings and cooldown.
import * as T from 'three'
const V=(...a)=>new T.Vector3(...a),lim=t=>Math.min(1,Math.max(0,t)),mix=T.MathUtils.lerp
const e=t=>{t=lim(t);return t*t*(3-2*t)},ramp=(t,a,b)=>e((t-a)/(b-a))
const swatches=[0x76b9c5,0xe4f8ff,0xb7956e,0x6e5344,0xe2d0af].map(c=>new T.Color(c))
export function commanderMotion227(t){
 const brace=ramp(t,.88,1.11)*(1-ramp(t,1.54,1.78))
 const draw=ramp(t,.67,1.05)*(1-ramp(t,1.05,1.29))
 const hip=ramp(t,1.015,1.27)*(1-ramp(t,1.36,1.68))
 const shoulder=ramp(t,1.10,1.32)*(1-ramp(t,1.40,1.75))
 const recover=ramp(t,1.39,1.62)*(1-ramp(t,2.14,2.47))
 return {brace,draw,hip,shoulder,recover}
}
export function createJoshuaSword227(scene,hill,{compact=false,reduced=false}={}){
 const geo=new T.BufferGeometry(),P=new Float32Array(1080*3),C=new Float32Array(1080*4)
 const at=new T.BufferAttribute(P,3).setUsage(T.DynamicDrawUsage),ct=new T.BufferAttribute(C,4).setUsage(T.DynamicDrawUsage)
 geo.setAttribute('position',at);geo.setAttribute('color',ct);geo.setDrawRange(0,0)
 const mat=new T.MeshBasicMaterial({vertexColors:true,transparent:true,side:T.DoubleSide,forceSinglePass:true,depthWrite:false,toneMapped:false})
 const mesh=new T.Mesh(geo,mat);mesh.name='Joshua 227 / silver blade, dry splinters';mesh.frustumCulled=false;mesh.renderOrder=5;mesh.visible=false;mesh.raycast=()=>{};scene.add(mesh)
 const tracks=Array.from({length:6},()=>({at:-Infinity,t:V(),h:V()})),snap=V(),d=V(),across=V(),along=V(),up=V(0,1,0),mid=V(),u0=V(),u1=V(),v0=V(),v1=V()
 let n=0,cursor=0,told=-Infinity,locked=false,boss=false,dead=false,clip=0
 function clear(){mesh.visible=false;geo.setDrawRange(0,0);locked=false;told=-Infinity;cursor=0;clip=0;for(const x of tracks)x.at=-Infinity}
 function start(a){clear();boss=!!a.enemy?.serpentImpact224&&a.enemy?.bossVisual224!==false&&a.enemy?.root?.children?.some(m=>m.name==='serpentBoss224')}
 function vert(p,shade,alpha){if(n>=1080)return;const i=n++,j=i*4,k=swatches[shade];p.toArray(P,i*3);C[j]=k.r;C[j+1]=k.g;C[j+2]=k.b;C[j+3]=alpha}
 function strip(a,b,c,d,k,al1,al2){vert(a,k,al1);vert(b,k,al1);vert(c,k,al2);vert(a,k,al1);vert(c,k,al2);vert(d,k,al2)}
 function stroke(a,b,width,k,A,B,side){u0.copy(a).addScaledVector(side,width);u1.copy(a).addScaledVector(side,-width);v0.copy(b).addScaledVector(side,width*.14);v1.copy(b).addScaledVector(side,-width*.14);strip(u0,u1,v1,v0,k,A,B)}
 const frag=Array.from({length:11},(_,i)=>{const a=i*2.399963+.4;return [.20+i*.043,Math.cos(a),Math.sin(a),.70+.18*(i%5),.023+(i%4)*.008]})
 function frame(t,a,hilt,tip){
  if(dead)return
  if(t+1e-5<told)clear()
  if(t>=a.contact-.155&&t<=a.contact+.095&&t!==told){const f=tracks[cursor++%tracks.length];f.at=t;f.h.copy(hilt);f.t.copy(tip)}
  told=t;n=0
  // Follow only the real outer blade in the last 150 ms of the single slash.
  // No screen-long arcs and no imitation of David's wide, heavy stroke.
  const trail=tracks.filter(v=>t>=v.at&&t-v.at<.118).sort((a,b)=>a.at-b.at)
  if(!reduced)for(let i=1;i<trail.length;i++){
   const f=trail[i-1],g=trail[i],old=(1-(t-f.at)/.118)**1.8,now=(1-(t-g.at)/.118)**1.8
   if(g.t.distanceToSquared(f.t)>.92||g.t.distanceToSquared(f.t)<.001)continue
   u0.copy(f.h).lerp(f.t,.66);u1.copy(g.h).lerp(g.t,.66)
   strip(f.t,u0,u1,g.t,0,.31*old,.53*now)
   u0.copy(f.h).lerp(f.t,.90);u1.copy(g.h).lerp(g.t,.91)
   strip(f.t,u0,u1,g.t,1,.55*old,.72*now)
  }
  const u=t-a.contact
  if(u>=0&&!locked){
   locked=true;snap.copy(u<.031?tip:a.aim)
   d.copy(tip).sub(hilt).normalize();along.copy(d).setY(0).normalize();if(along.lengthSq()<.5)along.set(1,0,0)
   across.crossVectors(up,along).normalize()
  }
  if(locked&&u>=0&&u<.43){
   const pop=(1-lim(u/.099))**1.7
   if(pop>.003){
    // A thin asymmetric metal star at the exact cutting edge; reaches no
    // other unit. Tiny upward flecks sit on the shaded face, not the HUD.
    for(let j=0;j<4;j++){
     const ang=.62+j*1.57,x=Math.cos(ang),y=Math.sin(ang)
     mid.copy(snap).addScaledVector(along,-.032)
     const span=.23+(j%2)*.10
     d.copy(mid).addScaledVector(across,span*x*(.74+.26*pop)).addScaledVector(up,span*y)
     stroke(mid,d,.033*pop,j%2?0:1,.98*pop,.025,along)
    }
   }
   for(let i=0;i<(reduced?3:compact?7:11);i++){
    const [r,x,z,v,s]=frag[i],f=lim((u-.012)/(r+.12));if(f<=0||f>=1)continue
    const dx=along.x*.16+across.x*x*.44,dz=along.z*.16+across.z*z*.44
    mid.copy(snap).addScaledVector(along,-.04);mid.x+=dx*f*v;mid.z+=dz*f*v
    mid.y=Math.max(hill(mid.x,mid.z)+.025,snap.y+Math.sin(Math.PI*f)*(.14+.25*v)-f*f*.61)
    const a0=.88*(1-f)**1.28,rr=s*(.7+(1-f)*.4),shade=boss?4:2+(i%3===0?1:0)
    u0.copy(mid).addScaledVector(across,-rr);u1.copy(mid).addScaledVector(along,rr);v0.copy(mid).addScaledVector(up,rr*2.2)
    vert(u0,shade,a0);vert(u1,shade,a0);vert(v0,shade,a0*.92)
   }
  }
  mesh.visible=n>0;geo.setDrawRange(0,n);at.needsUpdate=ct.needsUpdate=true;clip=Math.max(clip,n)
 }
 function dispose(){if(dead)return;dead=true;clear();mesh.removeFromParent();geo.dispose();mat.dispose()}
 return {start,frame,clear,dispose,mesh,contact:out=>locked?out.copy(snap):null,stats:()=>({peakVertices:clip})}
}
