// Low-cost, provenance-preserving presentation of original Story effects.
// This layer never chooses, heals or damages targets. All endpoints are event
// targets from the canonical Story engine. Reuse the pool over all 3 waves.
import * as T from 'three'
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),Y=V(0,1,0),cl=x=>Math.min(1,Math.max(0,x)),ease=x=>{x=cl(x);return x*x*(3-2*x)},TAU=Math.PI*2
const plague=[0xb73747,0x88c274,0xdea86a,0x9fb576,0xbbae97,0xda8272,0xc9eaf6,0xd4c481,0x9084bc,0xeab99e]
export function createStoryFallbackFx229(scene,allies,{reduced=false}={}){
 const group=new T.Group(),resources=[],keep=x=>(resources.push(x),x);scene.add(group);group.name='원본 스토리 · 판정 기반 연출'
 const obj=new T.Object3D(),col=new T.Color(),a=V(),b=V(),m=V(),n=V(),d=V(),flat=new T.Quaternion().setFromAxisAngle(V(1,0,0),-Math.PI/2)
 const batch=(name,g,max)=>{const mat=keep(new T.MeshBasicMaterial({transparent:true,opacity:.84,side:T.DoubleSide,depthWrite:false,toneMapped:false})),o=new T.InstancedMesh(keep(g),mat,max);o.name=name;o.frustumCulled=false;o.visible=false;o.count=0;o.renderOrder=4;o.raycast=()=>{};group.add(o);return o}
 const strokes=batch('생존 대상과 시전자 사이의 궤적',new T.CylinderGeometry(.62,1,1,5),40),glyphs=batch('발밑의 보호·낙과·치유',new T.RingGeometry(.76,1,22),18),pebbles=batch('기념석과 씨앗·재앙',new T.IcosahedronGeometry(1,0),30)
 const all=[strokes,glyphs,pebbles],zero=new T.Quaternion()
 function stamp(o,p,q,x,y,z,color){const i=o.count;if(i>=o.instanceMatrix.count)return;obj.position.copy(p);obj.quaternion.copy(q);obj.scale.set(x,y,z);obj.updateMatrix();o.setMatrixAt(i,obj.matrix);o.setColorAt(i,col.setHex(color));o.count++}
 function path(p,q,bend,t,out){out.copy(p).lerp(q,t);out.y+=Math.sin(t*Math.PI)*bend;return out}
 function segment(p,q,w,tint){const len=d.copy(q).sub(p).length();if(len<.00001)return;obj.quaternion.setFromUnitVectors(Y,d.divideScalar(len));m.copy(q).add(p).multiplyScalar(.5);stamp(strokes,m,obj.quaternion,w,len,w,tint)}
 function beam(p,q,bend,from,to,width,color,steps=10){for(let i=0;i<steps;i++){path(p,q,bend,from+(to-from)*i/steps,b);path(p,q,bend,from+(to-from)*(i+1)/steps,n);segment(b,n,width*(1-i/(steps+2)*.6),color)}}
 function clear(){all.forEach(o=>{o.count=0;o.visible=false})}
 function frame(action,t,foes){
 clear();if(!action)return
 const v=action.v,e=action.event,u=allies[action.slot],p=t/action.contact,q=cl((t-action.dur)/.66)
 const lives=allies.filter(k=>k.hp>0),start=u.root.position.clone().add(V(0,1.22,0))
 if(t<action.dur&&['jordan','support'].includes(v)&&p>.14){
  const r=ease((p-.14)/.84),outer=v==='jordan'?.76:.56,fade=cl((action.dur-t)/.28)
  for(let i=0;i<lives.length;i++){const k=lives[i],cp=k.root.position.clone();cp.y+=.055;stamp(glyphs,cp,flat,outer*r,outer*r,1,v==='jordan'?0x87c2ad:0xe4c580)}
  if(v==='jordan'){for(let i=0;i<12;i++){const angle=i*TAU/12,center=lives[i%lives.length].root.position,w=outer*(.69+.18*(i%3));a.copy(center);a.x+=Math.cos(angle)*w;a.z+=Math.sin(angle)*w;a.y+=.07+.10*r;stamp(pebbles,a,zero,.095*fade,.182*fade*r,.085*fade,0xaaa391)}}
 }
 if(t<action.dur&&['plague','duo','staff'].includes(v)&&action.dest.length&&p>.15&&p<1.32){
  const k=ease((p-.15)/.85),tint=v==='plague'?plague[e.plague]||0xcfab76:v==='duo'?0x89d8cf:0xe6c08a
  for(const target of action.dest){const dest=target.plantImpact223(V()),src=start.clone();if(v==='plague')src.copy(dest).add(V(-.36,2.2,-.14));beam(src,dest,v==='duo'?.40:.12,Math.max(0,k-.35),k,v==='staff'?.036:.055,tint,5);if(!reduced){path(src,dest,.12,k,a);stamp(pebbles,a,zero,.073,.10,.073,tint)}}
 }
 if(q>0&&q<1&&e.counter){const f=foes.get(e.counter.source),target=allies[e.counter.slot]
  if(f&&target?.root&&target.hp){const st=f.skin?.drawSocket(V())||f.plantImpact223(V()),end=target.root.getWorldPosition(V()).add(V(0,1.28,0)),k=ease((q-.10)/.48),post=q>.60
   if(f.boss224&&e.counter.kind==='fruit'){end.y+=.66;stamp(pebbles,end,zero,.16,.18,.16,0xc34446);if(post){a.copy(target.root.position);a.y+=.09;stamp(glyphs,a,flat,.64,.64,1,0xdb827f)}}
   else if(!f.boss224){const whip=f.kind==='vine'||f.kind==='bramble',color=f.kind==='venom'?0xb275c9:whip?0x726239:0xe8be78,head=post&&whip?1-ease((q-.61)/.37):k
    beam(st,end,whip?.37:.11,whip?0:Math.max(0,head-.17),head,whip?.043:.072,color,whip?10:3)}
   else if(e.counter.kind==='coil'&&post){for(const x of e.counters.filter(c=>c.kind==='attack')){const k=allies[x.slot];if(!k?.hp)continue;a.copy(k.root.position);a.y+=.045;const r=.24+.89*cl((q-.56)/.44);stamp(glyphs,a,flat,r,r,1,0xd5bc8f)}}
  }
 }
 for(const o of all){o.visible=o.count>0;if(o.visible){o.instanceMatrix.needsUpdate=true;if(o.instanceColor)o.instanceColor.needsUpdate=true}}
 }
 return{frame,clear,dispose(){clear();group.removeFromParent();all.forEach(o=>o.dispose());resources.forEach(x=>x.dispose())}}
}
