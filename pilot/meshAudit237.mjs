// QA-only conservative per-bone skin envelopes and exact posed triangle BVH.
// Covers actual source GLB geometry, not cylindrical root approximations.
import * as T from 'three'
const V=(...p)=>new T.Vector3(...p),M=()=>new T.Matrix4(),empty=()=>new T.Box3()
const envelopes=new WeakMap(),v=V(),v0=V(),tmpBox=empty(),post=M(),mx=M()
function meshEnvelope(o){
 if(envelopes.has(o))return envelopes.get(o)
 const g=o.geometry,skin=o.isSkinnedMesh&&g.attributes.skinIndex&&g.attributes.skinWeight
 if(!skin||g.morphAttributes.position?.length){g.computeBoundingBox();const out={skin:false,actual:!!skin,box:g.boundingBox.clone()};envelopes.set(o,out);return out}
 const a=g.attributes.position,ids=g.attributes.skinIndex,wt=g.attributes.skinWeight,b=o.skeleton.bones.map(()=>empty())
 for(let i=0;i<a.count;i++){v0.fromBufferAttribute(a,i).applyMatrix4(o.bindMatrix);for(let j=0;j<4;j++){const w=wt.getComponent(i,j);if(w<=0)continue;const k=ids.getComponent(i,j);v.copy(v0).applyMatrix4(o.skeleton.boneInverses[k]);b[k].expandByPoint(v)}}
 const out={skin:true,boxes:b};envelopes.set(o,out);return out
}
export function exactMeshSnapshot(o){
 const p=Array.from({length:o.geometry.attributes.position.count},(_,i)=>o.getVertexPosition(i,V()).applyMatrix4(o.matrixWorld)),idx=o.geometry.index?.array||Uint32Array.from({length:p.length},(_,i)=>i);return{mesh:o,p,idx,bb:new T.Box3().setFromPoints(p)}
}
export function conservativeMeshBox(o){
 const env=meshEnvelope(o)
 if(!env.skin)return env.actual?exactMeshSnapshot(o).bb:env.box.clone().applyMatrix4(o.matrixWorld)
 const b=empty();post.multiplyMatrices(o.matrixWorld,o.bindMatrixInverse)
 for(let i=0;i<env.boxes.length;i++){const box=env.boxes[i];if(box.isEmpty())continue;mx.multiplyMatrices(post,o.skeleton.bones[i].matrixWorld);tmpBox.copy(box).applyMatrix4(mx);b.union(tmpBox)}
 return b
}
const ray=new T.Ray(),delta=V(),hit=V(),triBB=empty()
function edge(a,b,p,q,r){delta.subVectors(b,a);const len=delta.length();if(len<1e-8)return false;ray.set(a,delta.divideScalar(len));return !!ray.intersectTriangle(p,q,r,false,hit)&&hit.distanceToSquared(a)<=len*len+1e-12}
function intersectsTri(a,b,c,p,q,r){return edge(a,b,p,q,r)||edge(b,c,p,q,r)||edge(c,a,p,q,r)||edge(p,q,a,b,c)||edge(q,r,a,b,c)||edge(r,p,a,b,c)}
function triangles(s){const out=[];for(let i=0;i<s.idx.length;i+=3){const p=s.p[s.idx[i]],q=s.p[s.idx[i+1]],r=s.p[s.idx[i+2]],b=new T.Box3().setFromPoints([p,q,r]);out.push({p,q,r,b,c:b.getCenter(V())})}return out}
function tree(tr){const b=tr.reduce((bb,t)=>bb.union(t.b),empty());if(tr.length<12)return{b,tr};const sz=b.getSize(V()),axis=sz.x>sz.y&&sz.x>sz.z?'x':sz.y>sz.z?'y':'z',at=tr.length>>>1;tr.sort((p,q)=>p.c[axis]-q.c[axis]);return{b,a:tree(tr.slice(0,at)),d:tree(tr.slice(at))}}
export function obstacle(meshes,label){const nodes=meshes.map(m=>Object.assign(tree(triangles(exactMeshSnapshot(m))),{meshName:m.name||m.geometry.type}));return{label,nodes,bb:nodes.reduce((b,x)=>b.union(x.b),empty()),meshCount:meshes.length}}
function hitTree(a,b,c,node,box,stats){if(!node.b.intersectsBox(box))return false;if(!node.tr)return hitTree(a,b,c,node.a,box,stats)||hitTree(a,b,c,node.d,box,stats);for(const t of node.tr){if(!t.b.intersectsBox(box))continue;stats.narrow++;if(intersectsTri(a,b,c,t.p,t.q,t.r))return true}return false}
export function anyTriangleHit(s,ob,stats){if(!s.bb.intersectsBox(ob.bb))return false;const nodes=ob.nodes.filter(n=>n.b.intersectsBox(s.bb));for(let i=0;i<s.idx.length;i+=3){const a=s.p[s.idx[i]],b=s.p[s.idx[i+1]],c=s.p[s.idx[i+2]];triBB.min.copy(a).min(b).min(c);triBB.max.copy(a).max(b).max(c);for(const q of nodes)if(hitTree(a,b,c,q,triBB,stats)){if(process.env.AUDIT_WITNESS237)stats.lastHit={moving:s.mesh.name||s.mesh.geometry.type,obstacle:q.meshName,point:hit.toArray()};return true}}return false}
export function visibleMeshes(root){const out=[];if(root?.visible!==false)root?.traverseVisible(o=>{if(o.isMesh&&!o.isInstancedMesh&&!o.userData.nonSolid&&o.geometry?.attributes?.position&&!/shadow|effect|particle|spark|trail|flare|ring|mist|crack/i.test(o.name)&&o.geometry.type!=='PlaneGeometry')out.push(o)});return out}
export function classifyActor(game,i){
 const u=game.allies[i],props=[null,game.samson.weapon,game.david.sword,game.joshua.blade,game.aaron.staff][i]
 const rigMeshes=visibleMeshes(u.rig),weapon=new Set(visibleMeshes(props));
 if(i===2)for(const o of visibleMeshes(game.david.sling))weapon.add(o)
 const body=rigMeshes.filter(o=>!weapon.has(o)&&!(!o.isSkinnedMesh&&/weapon|jaw|staff|sword|blade|sling/i.test(o.name)))
 for(const o of rigMeshes)if(!body.includes(o))weapon.add(o)
 return {body,weapon:[...weapon]}
}
export function auditMoving(meshes,obstacles,stats,checkEnvelope=false){
 const hits=new Set()
 for(const m of meshes){const bounds=conservativeMeshBox(m),near=obstacles.filter(o=>!o.bb.isEmpty()&&o.bb.intersectsBox(bounds));if(!near.length&&!checkEnvelope)continue
  stats.posedMeshes++;const s=exactMeshSnapshot(m);if(checkEnvelope){stats.envelopeChecks++;if(!bounds.clone().expandByScalar(1e-5).containsBox(s.bb))throw Error('nonconservative skin bound '+m.name)}
  for(const o of near)if(!hits.has(o.label)&&anyTriangleHit(s,o,stats)){hits.add(o.label);if(process.env.AUDIT_WITNESS237&&stats.lastHit)console.log(JSON.stringify({k:'mesh-crossing',label:o.label,t:stats.at,actor:stats.actor,target:stats.target,root:stats.root,...stats.lastHit}))}
 }
 return [...hits]
}
export function contactGap(target,weaponMeshes){
 let nearest=Infinity
 const point=target.plantImpact223?.(V());if(!point)return null
 // Compute closest actual weapon triangle point, not just its origin or tip.
 const tri=new T.Triangle(),q=V();for(const m of weaponMeshes){const s=exactMeshSnapshot(m);for(let i=0;i<s.idx.length;i+=3){tri.set(s.p[s.idx[i]],s.p[s.idx[i+1]],s.p[s.idx[i+2]]);tri.closestPointToPoint(point,q);nearest=Math.min(nearest,q.distanceTo(point))}}
 return {point:point.toArray(),gap:nearest}
}
