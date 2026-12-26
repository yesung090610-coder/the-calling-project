// CPU-only math helpers. Preserve original sample positions, pose, weights,
// operation order and frame timing. No GPU/texture resolution concessions.
import * as T from 'three'

// Equivalent to the old repeated min(Math.hypot(...)) scan. Squared distance
// rejects only candidates comfortably above the current minimum. Use the
// original hypot (including close floating-point ties) for every possible min.
export function minGap239(x,z,points,best){
 let limit=best*best*(1+8*Number.EPSILON)
 for(let i=0;i<points.length;i++){
  const p=points[i],dx=x-p.x,dz=z-p.z
  if(dx*dx+dz*dz<=limit){
   best=Math.min(best,Math.hypot(dx,dz))
   limit=best*best*(1+8*Number.EPSILON)
  }
 }
 return best
}

// THREE.SkinnedMesh.getVertexPosition computes the same bone-world × inverse
// bind product for every influenced vertex. A snapshot computes each product
// once while the bones are fixed. Keep the original order of every remaining
// vector operation, including the bind matrices and weights; fall back to
// Three's own method for morph targets or custom vertex implementations.
const boneWork239=new WeakMap()
export function vertexReader239(mesh,step=1){
 if(!mesh.isSkinnedMesh||mesh.getVertexPosition!==T.SkinnedMesh.prototype.getVertexPosition||
    mesh.geometry.morphAttributes.position?.length||!mesh.geometry.attributes.skinIndex||!mesh.geometry.attributes.skinWeight){
  return (i,v)=>mesh.getVertexPosition(i,v)
 }
 let work=boneWork239.get(mesh)
 const {bones,boneInverses}=mesh.skeleton
 if(!work||work.matrices.length!==bones.length){
  work={matrices:bones.map(()=>new T.Matrix4()),indices:new T.Vector4(),weights:new T.Vector4(),base:new T.Vector3(),part:new T.Vector3(),staticByStep:new Map()}
  boneWork239.set(mesh,work)
 }
 const {matrices,indices,weights,base,part}=work
 // Each read is scoped to a single synchronous, already updated pose.
 for(let i=0;i<bones.length;i++)matrices[i].multiplyMatrices(bones[i].matrixWorld,boneInverses[i])
 const {position,skinIndex,skinWeight}=mesh.geometry.attributes
 const bind=mesh.bindMatrix.elements,static239=work.static239
 // Only immutable bind-space data is cached, never another actor's pose.
 // Attribute replacement/version or bind changes invalidate every step.
 // The shipped GLBs have fixed skin buffers which are never modified.
 if(!static239||static239.position!==position||static239.skinIndex!==skinIndex||static239.skinWeight!==skinWeight||
    static239.vp!==(position.data?.version??position.version)||static239.vi!==(skinIndex.data?.version??skinIndex.version)||static239.vw!==(skinWeight.data?.version??skinWeight.version)||!static239.bind.every((x,i)=>x===bind[i])){
  work.staticByStep.clear()
  work.static239={position,skinIndex,skinWeight,vp:position.data?.version??position.version,vi:skinIndex.data?.version??skinIndex.version,vw:skinWeight.data?.version??skinWeight.version,bind:bind.slice()}
 }
 let samples=work.staticByStep.get(step)
 if(!samples){
  // Every requested index is an existing exact sparse sample. Use double
  // precision because casting to Float32 would alter voxel-boundary ties.
  const n=Math.ceil(position.count/step),pos=new Float64Array(n*3),idx=new Uint32Array(n*4),w=new Float64Array(n*4)
  for(let i=0,j=0;i<position.count;i+=step,j++){
   base.fromBufferAttribute(position,i).applyMatrix4(mesh.bindMatrix);base.toArray(pos,j*3)
   indices.fromBufferAttribute(skinIndex,i).toArray(idx,j*4);weights.fromBufferAttribute(skinWeight,i).toArray(w,j*4)
  }
  samples={pos,idx,w};work.staticByStep.set(step,samples)
 }
 const {pos,idx,w}=samples
 return (index,vector)=>{
  if(index%step!==0)return mesh.getVertexPosition(index,vector)
  const offset=index/step,first=offset*4
  base.fromArray(pos,offset*3);vector.set(0,0,0)
  for(let i=0;i<4;i++){const weight=w[first+i];if(weight!==0)vector.addScaledVector(part.copy(base).applyMatrix4(matrices[idx[first+i]]),weight)}
  return vector.applyMatrix4(mesh.bindMatrixInverse)
 }
}
