import * as T from 'three'
export const V=(...n)=>new T.Vector3(...n)
export const visibleSolids=root=>{const l=[];if(root)root.traverseVisible(o=>{if(o.isMesh&&!o.isInstancedMesh&&!o.userData.nonSolid)l.push(o)});return l}
function snap(o){o.updateWorldMatrix(true,false);const n=o.geometry.attributes.position.count
 const pts=Array.from({length:n},(_,i)=>o.getVertexPosition(i,V()).applyMatrix4(o.matrixWorld))
 return {pts,idx:o.geometry.index?.array??Array.from({length:n},(_,i)=>i),bb:new T.Box3().setFromPoints(pts)}
}
function tris({pts,idx}){
 const out=[]
 for(let i=0;i<idx.length;i+=3){const p=[pts[idx[i]],pts[idx[i+1]],pts[idx[i+2]]];const b=new T.Box3().setFromPoints(p);out.push({p,b,c:b.getCenter(V())})}
 return out
}
function tree(ts){const bb=ts.reduce((box,t)=>box.union(t.b),new T.Box3());if(ts.length<=9)return {bb,ts}
 const span=bb.getSize(V()),axis=span.x>span.y&&span.x>span.z?'x':span.y>span.z?'y':'z'
 ts.sort((a,b)=>a.c[axis]-b.c[axis]);const i=ts.length>>1
 return {bb,a:tree(ts.slice(0,i)),b:tree(ts.slice(i))}
}
export function obstacle(r,tag,include=()=>true){if(!r)return null;const shapes=visibleSolids(r).filter(include).map(o=>tree(tris(snap(o))));return {tag,shapes,bb:shapes.reduce((b,n)=>b.union(n.bb),new T.Box3())}}
const d=V(),ray=new T.Ray(),hi=V(),tri=new T.Triangle(),near=V()
function edge(a,b,p,q,r){const n=d.subVectors(b,a).length();if(n<=1e-9)return false;ray.set(a,d.multiplyScalar(1/n));return !!ray.intersectTriangle(p,q,r,false,hi)&&hi.distanceToSquared(a)<=n*n+1e-12}
function hit(t,node){if(!t.b.intersectsBox(node.bb))return false
 if(!node.ts)return hit(t,node.a)||hit(t,node.b)
 const [p,q,r]=t.p
 for(const u of node.ts){if(!t.b.intersectsBox(u.b))continue;const [a,b,c]=u.p
  if(edge(p,q,a,b,c)||edge(q,r,a,b,c)||edge(r,p,a,b,c)||edge(a,b,p,q,r)||edge(b,c,p,q,r)||edge(c,a,p,q,r))return true}
 return false
}
export function touch(root,other){if(!root?.visible||!other?.shapes.length)return false
 const bounds=new T.Box3().setFromObject(root);if(!bounds.intersectsBox(other.bb))return false
 for(const mesh of visibleSolids(root)){const s=snap(mesh);if(!s.bb.intersectsBox(other.bb))continue
  const local=other.shapes.filter(n=>n.bb.intersectsBox(s.bb))
  for(const t of tris(s))if(local.some(n=>hit(t,n)))return true
 }
 return false
}
export function gapPoint(p,ob){
 let gap=Infinity
 const walk=node=>{if(node.bb.distanceToPoint(p)**2>=gap)return
  if(!node.ts){const a=node.a.bb.distanceToPoint(p),b=node.b.bb.distanceToPoint(p)
   if(a<b){walk(node.a);walk(node.b)}else{walk(node.b);walk(node.a)}return}
  for(const t of node.ts){if(t.b.distanceToPoint(p)**2>=gap)continue;tri.set(...t.p);tri.closestPointToPoint(p,near);gap=Math.min(gap,near.distanceToSquared(p))}
 }
 if(p?.isVector3)for(const s of ob.shapes)walk(s)
 return Math.sqrt(gap)
}
export function overlapFriends(obj, friends){
 if(!obj?.visible)return []
 const bounds=new T.Box3().setFromObject(obj)
 return friends.filter(a=>a[1]?.visible&&bounds.intersectsBox(new T.Box3().setFromObject(a[1]))&&touch(obj,obstacle(a[1],a[0]))).map(a=>a[0])
}
export function triangleCount(root,include=()=>true){return visibleSolids(root).filter(include).reduce((n,o)=>n+(o.geometry.index?.count??o.geometry.attributes.position.count)/3,0)}
