// Noah's three REAL quadruped rigs. Presentation only: no damage/target/audio/
// save/timer ownership and no stock human/animal motion clips. The same logical
// pose is reconstructed from t/phase/position at any playback rate.
import * as T from 'three'
import {clone as cloneSkeleton} from 'three/examples/jsm/utils/SkeletonUtils.js'

const TAU=Math.PI*2,Y=new T.Vector3(0,1,0),X=new T.Vector3(1,0,0),Z=new T.Vector3(0,0,1)
const V=(...args)=>new T.Vector3(...args),Q=()=>new T.Quaternion(),clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),smooth=x=>{x=clamp(x,0,1);return x*x*(3-2*x)},frac=x=>x-Math.floor(x)
export const NOAH_QUADRUPEDS246=Object.freeze({
 lion:Object.freeze({scale:1.262451899500958,stride:.79,duty:.60,offsets:[0,.50,.57,.07],lift:.137,compress:.058,bob:.017,roll:.012,crouch:.075,frontYaw:.0032541414382951115}),
 bull:Object.freeze({scale:1.5982672683438481,stride:1.03,duty:.67,offsets:[.25,.75,0,.50],lift:.125,compress:.070,bob:.016,roll:.009,crouch:.10,frontYaw:-.00023808057530311035}),
 horse:Object.freeze({scale:1,stride:1.22,duty:.50,offsets:[.06,.42,.57,.91],lift:.23,compress:.075,bob:.025,roll:.010,crouch:.085,frontYaw:0}),
 elephant:Object.freeze({scale:2.417002200149421,stride:1.42,duty:.75,offsets:[.25,.75,0,.50],lift:.165,compress:.082,bob:.012,roll:.006,crouch:.16,frontYaw:.001097766201482741})
})
const names=['frontR','frontL','rearR','rearL']
const norm=n=>String(n).toLowerCase().replace(/[^a-z0-9]/g,'')
function gaitFoot(p,stride,duty,lift){
 const half=stride*duty*.5
 if(p<duty)return {z:half-stride*p,lift:0,stance:true,pitch:0}
 const u=(p-duty)/(1-duty),u2=u*u,u3=u2*u,der=-stride*(1-duty)
 // Hermite sweep: planted derivative continuous at lift-off and touch-down.
 const z=(2*u3-3*u2+1)*(-half)+(u3-2*u2+u)*der+(-2*u3+3*u2)*half+(u3-u2)*der
 const hump=Math.sin(Math.PI*u)**2
 return {z,lift:lift*hump,stance:false,pitch:.12*Math.sin(TAU*u)*hump}
}
function worldPosition(o,out=V()){return out.setFromMatrixPosition(o.matrixWorld)}
const decomposePosition=V(),decomposeScale=V()
function worldQuaternion(o,out=Q()){o.matrixWorld.decompose(decomposePosition,out,decomposeScale);return out}
function localWorldQ(b,q,tmp=Q()){worldQuaternion(b.parent,tmp);b.quaternion.copy(tmp.invert().multiply(q));b.updateWorldMatrix(false,true)}
function rotateWorld(b,axis,angle,tmp=Q(),q=Q()){if(!b||Math.abs(angle)<1e-8)return;worldQuaternion(b,q);tmp.setFromAxisAngle(axis,angle).multiply(q);localWorldQ(b,tmp,q)}
function orientChild(a,b,goal,ctx){
 const p=worldPosition(a,ctx.p),from=worldPosition(b,ctx.d0).sub(p),to=ctx.d1.copy(goal).sub(p)
 if(from.lengthSq()<1e-10||to.lengthSq()<1e-10)return
 ctx.q1.setFromUnitVectors(from.normalize(),to.normalize());worldQuaternion(a,ctx.q2);ctx.q1.multiply(ctx.q2);localWorldQ(a,ctx.q1,ctx.q2)
}
// SmartRig sometimes assigns the mane/brisket's medial vertices to BOTH
// lower legs. A walking limb then drags the center of the chest apart. Keep
// original positions/UV/normal/index data shared and change only a tiny,
// runtime-local skin-weight attribute view, smoothly toward chest/pelvis.
// The source GLB, source geometry, and texture are never changed or disposed.
const localSkinViews=new WeakMap()
function correctMedialSkin(mesh,bones,species,height,ratio){
 if(species==='elephant'||species==='horse')return {changed:0,release:()=>{}}
 const source=mesh.geometry;let cached=localSkinViews.get(source)
 if(cached){cached.refs++;mesh.geometry=cached.geometry;return {changed:cached.changed,release:()=>{if(--cached.refs===0){localSkinViews.delete(source);cached.geometry.dispose()}}}}
 const si=source.attributes.skinIndex,sw=source.attributes.skinWeight,sk=mesh.skeleton,b={front:[],rear:[]}
 for(let i=0;i<sk.bones.length;i++){const n=norm(sk.bones[i].name);if(/^(front|rear)(upr|lwr|horselink|foot|toe)/.test(n))b[n.startsWith('front')?'front':'rear'].push(i)}
 const frontSet=new Set(b.front),rearSet=new Set(b.rear),ch=sk.bones.indexOf(bones.get('chest')),hips=sk.bones.indexOf(bones.get('hips')),p=V()
 if(ch<0||hips<0)return {changed:0,release:()=>{}}
 const index=new si.array.constructor(si.array),weight=new Float32Array(sw.count*4)
 for(let i=0;i<sw.count;i++)for(let j=0;j<4;j++)weight[i*4+j]=sw.getComponent(i,j)
 let changed=0
 for(let i=0;i<si.count;i++){
  mesh.getVertexPosition(i,p);p.applyMatrix4(mesh.matrixWorld)
  const x=Math.abs(p.x)/ratio,y=p.y/ratio
  const front=(1-smooth((x-(species==='lion'?.047:.074))/(species==='lion'?.092:.128)))*smooth((y-(species==='lion'?.28:.41))/(species==='lion'?.11:.16))
  const rear=(1-smooth((x-(species==='lion'?.056:.092))/(species==='lion'?.088:.122)))*smooth((y-(species==='lion'?.44:.62))/(species==='lion'?.17:.18))
  if(front+rear<.006)continue
  const w=new Map();let addF=0,addR=0
  for(let j=0;j<4;j++){const joint=si.getComponent(i,j),v=sw.getComponent(i,j),f=frontSet.has(joint)?front:0,r=rearSet.has(joint)?rear:0
   if(v<=0)continue;w.set(joint,(w.get(joint)||0)+v*(1-f-r));addF+=v*f;addR+=v*r
  }
  if(addF+addR<.007)continue
  if(addF)w.set(ch,(w.get(ch)||0)+addF);if(addR)w.set(hips,(w.get(hips)||0)+addR)
  const top=[...w].sort((a,b)=>b[1]-a[1]).slice(0,4),sum=top.reduce((s,q)=>s+q[1],0)
  if(sum<1e-7)continue
  for(let j=0;j<4;j++){index[i*4+j]=top[j]?.[0]||0;weight[i*4+j]=(top[j]?.[1]||0)/sum}changed++
 }
 if(!changed)return {changed:0,release:()=>{}}
 const view=new T.BufferGeometry();view.name=source.name+' / medial skin view';view.index=source.index
 for(const [k,a]of Object.entries(source.attributes))view.setAttribute(k,k==='skinIndex'?new T.BufferAttribute(index,4):k==='skinWeight'?new T.BufferAttribute(weight,4):a)
 view.morphAttributes=source.morphAttributes;view.morphTargetsRelative=source.morphTargetsRelative;view.boundingBox=source.boundingBox?.clone()??null;view.boundingSphere=source.boundingSphere?.clone()??null
 for(const g of source.groups)view.addGroup(g.start,g.count,g.materialIndex)
 view.setDrawRange(source.drawRange.start,source.drawRange.count);view.userData={...source.userData}
 cached={geometry:view,changed,refs:1};localSkinViews.set(source,cached);mesh.geometry=view;return{changed,release:()=>{if(--cached.refs===0){localSkinViews.delete(source);view.dispose()}}}
}
function chooseSolePatch(mesh,link,toe,ratio){
 const sk=mesh.skeleton,skin=mesh.geometry.attributes.skinIndex,weights=mesh.geometry.attributes.skinWeight
 const ids=new Set([sk.bones.indexOf(link),sk.bones.indexOf(toe)])
 const candidates=[],p=V()
 for(let i=0;i<skin.count;i++){
  let influence=0
  for(let j=0;j<4;j++)if(ids.has(skin.getComponent(i,j)))influence+=weights.getComponent(i,j)
  if(influence<.25)continue
  mesh.getVertexPosition(i,p);p.applyMatrix4(mesh.matrixWorld)
  candidates.push({i,x:p.x,y:p.y,z:p.z})
 }
 if(!candidates.length)throw Error('Noah hoof/paw has no actual weighted vertices')
 candidates.sort((a,b)=>a.y-b.y)
 const min=candidates[0].y,patch=candidates.filter(p=>p.y<=min+.043*ratio),probePatch=candidates.filter(p=>p.y<=min+.12*ratio)
 const x=patch.reduce((s,p)=>s+p.x,0)/patch.length,z=patch.reduce((s,p)=>s+p.z,0)/patch.length
 const picked=[],put=v=>{if(v&&!picked.includes(v.i))picked.push(v.i)}
 // Lowest vertices and footprint perimeter samples keep ground penetration
 // measurable while avoiding CPU skinning thousands of verts every frame.
 patch.slice(0,5).forEach(put)
 for(let a=0;a<8;a++){const dx=Math.cos(a*TAU/8),dz=Math.sin(a*TAU/8)
  put(patch.reduce((best,p)=>dx*(p.x-x)+dz*(p.z-z)>dx*(best.x-x)+dz*(best.z-z)?p:best))
  const score=p=>dx*(p.x-x)+dz*(p.z-z)-.18*(p.y-min)
  put(probePatch.reduce((best,p)=>score(p)>score(best)?p:best))
 }
 return{anchor:V(x,min,z),ids:picked,allIds:probePatch.map(q=>q.i),min}
}

/** model: GLTFLoader result or its scene. Independent cloned skeleton, shared
 * immutable geometry and textures. scale = native GLTF-to-world multiplier.
 * position = true body-center ground point (x/y/z), yaw +Z forward. speed is
 * world metres/second (not AUTO/2×). t is logical seconds. phase optional cycle
 * fraction (distance travelled / species stride is ideal); optional distance
 * gives equivalent continuous phase. ground(x,z) samples each planted toe,
 * and groundHeight may override only the center's ground. crouch 0..1 lowers
 * the actual joints, not animal scale. Nothing depends on prior frame. */
export function createNoahQuadruped246(scene,model,species,{scale=NOAH_QUADRUPEDS246[species]?.scale,ground,frontYaw=NOAH_QUADRUPEDS246[species]?.frontYaw}={}){
 const spec=NOAH_QUADRUPEDS246[species]
 if(!spec||!(scale>0)||!Number.isFinite(scale)||!model)throw Error('Unsupported Noah animal rig')
 const source=model.scene??model,rig=cloneSkeleton(source)
 const root=new T.Group(),body=new T.Group();root.name='Noah246 animal / '+species;body.name='Noah246 actual +Z-forward skeleton';root.add(body);body.add(rig);scene?.add(root)
 const ratio=scale/spec.scale
 rig.scale.multiplyScalar(scale);rig.rotateY(-frontYaw);root.updateMatrixWorld(true)
 let box=new T.Box3().setFromObject(rig,true),center=box.getCenter(V()),height=box.max.y-box.min.y
 rig.position.add(V(-center.x,-box.min.y,-center.z));root.updateMatrixWorld(true)
 let sk=null;const bones=new Map(),rest=[]
 rig.traverse(o=>{if(o.isBone){bones.set(norm(o.name),o);rest.push([o,o.position.clone(),o.quaternion.clone(),o.scale.clone()])}
  if(o.isSkinnedMesh){sk=sk??o;o.castShadow=true;o.receiveShadow=true;o.frustumCulled=false}})
 if(!sk||!Number.isFinite(height))throw Error('Noah source must be a finite skinned GLB')
 const skinView=correctMedialSkin(sk,bones,species,height,ratio),correctedVertices=skinView.changed
 const bon=n=>bones.get(norm(n)),mesh=sk,pivot=V(0,height*.10,0),legs=[]
 for(const name of names){
  const prefix=name.slice(0,-1),side=name.slice(-1),upper=bon(prefix+'Upr'+side),lower=bon(prefix+'Lwr'+side),link=bon(prefix+'Horselink'+side)||bon(prefix+'Foot'+side),toe=bon(prefix+'Toe'+side)
  if(![upper,lower,link,toe].every(Boolean))throw Error(species+' quadruped limb chain missing: '+name)
  const a=worldPosition(upper),b=worldPosition(lower),c=worldPosition(link),d=worldPosition(toe),L1=a.distanceTo(b),L2=b.distanceTo(c)
  const sole=chooseSolePatch(mesh,link,toe,ratio)
  legs.push({name,upper,lower,link,toe,L1,L2,sole,
   toeOffset:d.clone().sub(sole.anchor),linkToToe:d.clone().sub(c),
   linkQ:worldQuaternion(link),toeQ:worldQuaternion(toe),restUpper:a,
   // Front knees flex backward; hind knees forward (native animal anatomy).
   pole:V(0,.04,prefix==='front'?-1:1),anchor:V(),landing:V(),toeGoal:V(),linkGoal:V(),orientation:Q(),linkWorldQ:Q(),toeWorldQ:Q(),lift:0,stance:true,clearance:0})
 }
 const trunkNames=species==='elephant'?['neck_03','neck1','neck_05','neck_06','neck2','neck_08','neck_09','neck_10','head']:[]
 const trunk=trunkNames.map(bon);if(trunk.some(x=>!x))throw Error('Elephant trunk source chain incomplete')
 const trunkProbe=[],trunkRest=[],trunkAll=[]
 if(trunk.length){const skin=sk.geometry.attributes.skinIndex,weight=sk.geometry.attributes.skinWeight,set=new Set(trunk.map(o=>sk.skeleton.bones.indexOf(o))),p=V(),segments=trunk.map(o=>[sk.skeleton.bones.indexOf(o),[]])
  for(let i=0;i<skin.count;i++){let w=0;for(let j=0;j<4;j++)if(set.has(skin.getComponent(i,j)))w+=weight.getComponent(i,j)
   if(w>.25){sk.getVertexPosition(i,p);p.applyMatrix4(sk.matrixWorld);trunkRest.push([i,p.y]);trunkAll.push(i)
    for(const [id,points]of segments){for(let j=0;j<4;j++)if(skin.getComponent(i,j)===id&&weight.getComponent(i,j)>.30){points.push([i,p.y,p.x,p.z]);break}}
   }}
  trunkRest.sort((a,b)=>a[1]-b[1]);trunkProbe.push(...trunkRest.slice(0,12).map(a=>a[0]))
  for(const [,points]of segments){points.sort((a,b)=>a[1]-b[1]);for(const p of points.slice(0,5))if(!trunkProbe.includes(p[0]))trunkProbe.push(p[0])}
  
 }
 // Contact is sampled from actual weighted anatomy vertices, not a sphere
 // ahead of the root. Bull horns have high outer head weights; lion nose uses
 // the foremost snout/jaw skin; elephant tip really is the distal "head" bone.
 const contactIDs=[],contactKind=species==='bull'?'horn':species==='lion'||species==='horse'?'snout':'trunk-tip'
 {
  const N=(species==='elephant'||species==='bull'?[bon('head')]:[bon('head'),bon('jaw')]).filter(Boolean)
  const ids=new Set(N.map(o=>sk.skeleton.bones.indexOf(o))),skin=sk.geometry.attributes.skinIndex,weight=sk.geometry.attributes.skinWeight,qs=[],p=V()
  for(let i=0;i<skin.count;i++){let w=0;for(let j=0;j<4;j++)if(ids.has(skin.getComponent(i,j)))w+=weight.getComponent(i,j)
   if(w<.30)continue
   sk.getVertexPosition(i,p);p.applyMatrix4(sk.matrixWorld)
   qs.push({i,x:p.x,y:p.y,z:p.z})
  }
  if(species==='bull'){
   const outer=qs.filter(p=>p.y>height*.84&&Math.abs(p.x)>.15*ratio)
   for(const side of [-1,1])contactIDs.push(...outer.filter(p=>p.x*side>0).sort((a,b)=>b.y-a.y||b.z-a.z).slice(0,16).map(p=>p.i))
  }else if(species==='elephant'){
   const min=Math.min(...qs.map(p=>p.y));contactIDs.push(...qs.filter(p=>p.y<min+.14*ratio).sort((a,b)=>a.y-b.y).slice(0,30).map(p=>p.i))
  }else contactIDs.push(...qs.sort((a,b)=>b.z-a.z).slice(0,32).map(p=>p.i))
  if(!contactIDs.length)throw Error('No real weighted animal contact witness for '+species)
 }
 const ctx={p:V(),d0:V(),d1:V(),q1:Q(),q2:Q()}, yawQ=Q(),slopeQ=Q(),rotateQ=Q(),qwork=Q(),qrest=Q()
 const F=V(),R=V(),axis=V(),tmp=V(),tmp2=V(),normal=V(),bend=V(),delta=V(),origin=V(),K=V(),target=V(),rotated=V(),point=V(),terrainN=V(),before=V(),modelPos=V()
 let disposed=false,rootY=0,last=null
 function resetPose(){for(const [b,p,q,s] of rest){b.position.copy(p);b.quaternion.copy(q);b.scale.copy(s)}body.position.set(0,0,0);body.rotation.set(0,0,0);root.updateMatrixWorld(true)}
 const floor=(x,z,fallback=rootY)=>{const h=ground?.(x,z);return Number.isFinite(h)?h:fallback}
 function terrainAt(x,z){
  const r=.12*ratio,l=floor(x-r,z),r0=floor(x+r,z),b=floor(x,z-r),f=floor(x,z+r)
  terrainN.set(-(r0-l)/(2*r),1,-(f-b)/(2*r)).normalize()
  const angle=Math.acos(clamp(terrainN.y,-1,1)),c=Math.min(angle,.48)
  if(c<1e-7)slopeQ.identity();else{slopeQ.setFromAxisAngle(axis.crossVectors(Y,terrainN).normalize(),c)}
  return slopeQ
 }
 function setFootGoals(leg){leg.toeGoal.copy(leg.anchor).add(tmp.copy(leg.toeOffset).applyQuaternion(leg.orientation))
  leg.linkGoal.copy(leg.toeGoal).sub(tmp.copy(leg.linkToToe).applyQuaternion(leg.orientation))
  leg.linkWorldQ.copy(leg.orientation).multiply(leg.linkQ);leg.toeWorldQ.copy(leg.orientation).multiply(leg.toeQ)
 }
 function poseLimb(leg){
  const A=worldPosition(leg.upper,origin),C=leg.linkGoal,L1=leg.L1,L2=leg.L2
  delta.copy(C).sub(A);let len=delta.length();if(len<1e-8)return
  delta.multiplyScalar(1/len);len=clamp(len,Math.abs(L1-L2)+.001*ratio,L1+L2-.0006*ratio)
  const along=(L1*L1-L2*L2+len*len)/(2*len),away=Math.sqrt(Math.max(0,L1*L1-along*along))
  bend.copy(leg.pole).applyQuaternion(yawQ);bend.addScaledVector(delta,-bend.dot(delta))
  if(bend.lengthSq()<1e-8)bend.copy(R);bend.normalize()
  K.copy(A).addScaledVector(delta,along).addScaledVector(bend,away)
  target.copy(A).addScaledVector(delta,len)
  orientChild(leg.upper,leg.lower,K,ctx)
  orientChild(leg.lower,leg.link,target,ctx)
  localWorldQ(leg.link,leg.linkWorldQ,qwork)
  localWorldQ(leg.toe,leg.toeWorldQ,qwork)
 }
 function footClearance(leg,all=false){
  let min=Infinity
  for(const i of all?leg.sole.allIds:leg.sole.ids){mesh.getVertexPosition(i,point);point.applyMatrix4(mesh.matrixWorld);min=Math.min(min,point.y-floor(point.x,point.z))}
  return min
 }
 function tuckBody(extra=0){body.position.y-=extra;body.updateWorldMatrix(false,true)}
 function requiredDrop(){
  let drop=0
  for(const l of legs){
   worldPosition(l.upper,before);tmp.copy(before).sub(l.linkGoal)
   const maxV=Math.sqrt(Math.max(0,(l.L1+l.L2-.002*ratio)**2-tmp.x*tmp.x-tmp.z*tmp.z))
   drop=Math.max(drop,tmp.y-maxV)
  }
  return clamp(drop,0,.48*ratio)
 }
 function tailWave(c,move,t,pitch,crouch){
  const tails=species==='elephant'?['tail1','tail3','tail4','tail_04']:['tail1','tail2','tail3','tail4','tail_05']
  const raise=clamp(.72*Math.max(0,-pitch)+.08*crouch,0,.32)
  if(species==='lion'){rotateWorld(bon(tails[0]),R,raise,qwork,qrest);rotateWorld(bon(tails[1]),R,raise*.36,qwork,qrest)}
  for(let i=0;i<tails.length;i++)rotateWorld(bon(tails[i]),F,(species==='lion'?.098:species==='bull'?.060:.039)*Math.sin(t*(species==='lion'?3.1:1.9)-i*.6)*(i?1:.5),qwork,qrest)
 }
 function poseHead(c,move,t,crouch,pitch,attackLean){
  if(species==='elephant'){
   // Actual trunk is a nine-bone weighted chain; distribute a slow bend, never
   // rotate the terminal mesh as though it were an isolated rubber cylinder.
   rotateWorld(bon('neck_01'),R,.016*Math.sin(TAU*c+.5)*move+.025*crouch,qwork,qrest)
   rotateWorld(bon('neck_02'),R,.025*Math.sin(TAU*c+1)*move+.034*crouch,qwork,qrest)
   for(let j=0;j<trunk.length;j++){
    const q=(j+1)/trunk.length
    rotateWorld(trunk[j],R,-(.028+.027*q)*Math.sin(t*2.15-j*.28)*(.35+.65*move)-(.014+.012*q)*crouch-(j>1&&j<7?.085*attackLean:0),qwork,qrest)
    rotateWorld(trunk[j],F,(.015+.024*q)*Math.sin(t*1.7-j*.46),qwork,qrest)
   }
   for(const side of [-1,1]){
    const ear=bon(side<0?'neck_14':'neck_17');rotateWorld(ear,F,side*(.039+.023*Math.sin(2.0*t+side)),qwork,qrest)
    rotateWorld(bon(side<0?'neck_13':'neck_16'),Y,side*.038*Math.sin(2.0*t+side+.4),qwork,qrest)
   }
  }else{
   const a=species==='lion'?.053:.035
   rotateWorld(bon('neck1'),R,a*Math.sin(TAU*c+.8)*move+.028*crouch-pitch*.15+(species==='bull'?.13:.085)*attackLean,qwork,qrest)
   rotateWorld(bon('head'),R,-a*.62*Math.sin(TAU*c+.8)*move+.012*crouch+(species==='bull'?.16:.055)*attackLean,qwork,qrest)
   const b=species==='lion'?.064:.042
   rotateWorld(bon('earR'),Y,b*Math.sin(t*2.1),qwork,qrest);rotateWorld(bon('earL'),Y,-b*Math.sin(t*2.1+.7),qwork,qrest)
  }
  tailWave(c,move,t,pitch,crouch)
 }
 function trunkClearance(all=false){let c=Infinity
  for(const i of all?trunkAll:trunkProbe){sk.getVertexPosition(i,point);point.applyMatrix4(sk.matrixWorld);c=Math.min(c,point.y-floor(point.x,point.z))}
  return c
 }
 function frame({position=V(),yaw=0,t=0,speed=0,phase,distance,groundHeight,crouch=0,attackLean=0}={}){
  if(disposed)return null
  t=Number.isFinite(t)?t:0;speed=Number.isFinite(speed)?Math.max(0,speed):0;yaw=Number.isFinite(yaw)?yaw:0;crouch=clamp(Number(crouch)||0,0,1);attackLean=clamp(Number(attackLean)||0,0,1)
  root.position.set(position.x??0,Number.isFinite(groundHeight)?groundHeight:Number.isFinite(position.y)?position.y:floor(position.x??0,position.z??0,0),position.z??0);rootY=root.position.y;root.rotation.set(0,yaw,0)
  yawQ.setFromAxisAngle(Y,yaw);F.set(0,0,1).applyQuaternion(yawQ);R.set(1,0,0).applyQuaternion(yawQ)
  resetPose()
  const move=smooth(speed/(.30*ratio)),stride=spec.stride*ratio,cycle=Number.isFinite(phase)?phase:Number.isFinite(distance)?distance/stride:t*speed/stride,c=frac(cycle)
  // Plant direction anchored at body route; on a linear segment, backward
  // stance sweep cancels the actual path speed exactly. Turn/slope footprints
  // are derived from current requested yaw and world ground, not an impulse.
  const heights=[]
  for(const [i,l]of legs.entries()){
   const p=frac(c+spec.offsets[i]),g=gaitFoot(p,stride*move,spec.duty,spec.lift*ratio*move),rest=l.sole.anchor
   l.anchor.copy(rest).setY(0).applyQuaternion(yawQ).add(root.position).addScaledVector(F,g.z)
   const y=floor(l.anchor.x,l.anchor.z);l.anchor.y=y+g.lift+.003*ratio;l.landing.copy(l.anchor);l.landing.y=y
   l.lift=g.lift+.003*ratio;l.stance=g.stance||move<.005
   l.orientation.copy(terrainAt(l.anchor.x,l.anchor.z)).multiply(yawQ).multiply(rotateQ.setFromAxisAngle(X,g.pitch*move))
   setFootGoals(l);heights.push(y)
  }
  const spanZ=Math.max(.35*ratio,(legs[0].sole.anchor.z+legs[1].sole.anchor.z-legs[2].sole.anchor.z-legs[3].sole.anchor.z)*.5)
  const spanX=Math.max(.25*ratio,(legs[1].sole.anchor.x+legs[3].sole.anchor.x-legs[0].sole.anchor.x-legs[2].sole.anchor.x)*.5)
  const pitch=clamp(-Math.atan2((heights[0]+heights[1]-heights[2]-heights[3])*.5,spanZ),-.46,.46)
  const roll=clamp(Math.atan2((heights[1]+heights[3]-heights[0]-heights[2])*.5,spanX),-.23,.23)
  body.rotation.set(pitch+move*.009*Math.sin(c*TAU*2)+.020*attackLean,0,roll+move*spec.roll*Math.sin(c*TAU))
  const bob=spec.bob*ratio*move*Math.cos(TAU*c*2),lower=spec.compress*ratio*move+spec.crouch*ratio*crouch
  body.position.copy(pivot).sub(rotated.copy(pivot).applyEuler(body.rotation))
  // Fit the rigid chassis to the average four-support plane, not merely the
  // center sample (which is wrong at the start/end of the Ark ramp).
  let residual=0
  for(let i=0;i<legs.length;i++){const rest=legs[i].sole.anchor
   tmp.set(rest.x,0,rest.z).applyEuler(body.rotation).add(body.position)
   residual+=heights[i]-rootY-tmp.y
  }
  body.position.y+=residual*.25-lower+bob;body.position.z+=.045*ratio*attackLean
  body.updateWorldMatrix(false,true);const drop=requiredDrop();if(drop>0)tuckBody(drop)
  // SkinnedMesh overrides updateMatrixWorld (not updateWorldMatrix) to
  // refresh the attached-mode bindMatrixInverse after a body transform.
  // Keep sole probes in the same space as the actual renderer.
  root.updateMatrixWorld(true)
  poseHead(c,move,t,crouch,pitch,attackLean)
  function contactPass(){
   for(const l of legs){
    poseLimb(l)
    const v=footClearance(l),fix=clamp(l.lift-v,-.073*ratio,.073*ratio)
    // The low weighted sole patch is evaluated after real skinning, not just
    // bone placement. One narrow numerical correction eliminates local blend
    // influence/contact bias and prevents toes passing through simple ramps.
    if(Math.abs(fix)>.0015*ratio){l.anchor.y+=fix;setFootGoals(l);poseLimb(l)}
    l.clearance=footClearance(l)
   }
  }
  contactPass()
  // On a steep crest a corrected hind-foot target may exceed the original
  // reach calculation. One shared chassis adjustment lets the whole animal
  // bear weight (not an elongated or floating hind leg).
  const correction=requiredDrop()
  if(correction>.0015*ratio){tuckBody(correction);root.updateMatrixWorld(true);contactPass()}
  let curlAmount=0;
  if(trunk.length){
   const initial=trunkClearance()
   const uphill=clamp((floor(root.position.x+F.x*1.85*ratio,root.position.z+F.z*1.85*ratio)-rootY)/(1.85*ratio),0,.5)
   // Anticipate grade and doorway crouch even when the measured tip is safe.
   // This prevents the curled trunk from suddenly straightening when its
   // tip reaches the flat top while the feet are still climbing.
   const baseCurl=clamp(.30*uphill+.12*crouch+.10*Math.max(0,-pitch),0,.22)
   if(initial<.153*ratio||baseCurl>1e-4){
    const localRest=trunk.map(b=>b.quaternion.clone()),curled=[0,.15,.45,.82,1,1,.9,.64,.2]
    const curl=amt=>{trunk.forEach((b,i)=>b.quaternion.copy(localRest[i]));trunk[0].updateWorldMatrix(false,true)
     for(let j=0;j<trunk.length;j++)if(curled[j])rotateWorld(trunk[j],R,amt*curled[j],qwork,qrest)
     const tip=worldPosition(trunk.at(-1),before).sub(root.position)
     return {clear:trunkClearance(),reach:tip.dot(F)}
    }
    // Monotone backward tuck: a fixed direction avoids discontinuous sign
    // flips across adjacent gait samples. Find only the minimum necessary
    // gentle bend (never rotate the trunk into the forelegs). Subdivision
    // makes direct seek and both playback speeds deterministic, no history.
    let lo=baseCurl,hi=.38,limit=curl(hi)
    for(let i=0;i<6&&limit.reach<.66*ratio;i++){hi*=.8;limit=curl(hi)}
    const target=.153*ratio
    lo=Math.min(lo,hi)
    const base=curl(lo)
    if(base.clear>=target)hi=lo
    else if(limit.clear>=target)for(let i=0;i<9;i++){const m=(lo+hi)*.5,q=curl(m);if(q.clear>=target)hi=m;else lo=m}
    curl(hi);curlAmount=hi
   }
  }
  root.updateMatrixWorld(true)
  last={cycle:c,stance:legs.filter(l=>l.stance).length,bodyY:body.position.y,trunkClearance:trunk.length?trunkClearance():null,curlAmount}
  return last
 }
 function footReport({allVertices=false}={}){return legs.map(l=>({name:l.name,stance:l.stance,anchor:l.anchor.clone(),ground:l.landing.clone(),clearance:allVertices?footClearance(l,true):l.clearance,desiredClearance:l.lift,actualToe:worldPosition(l.toe),patchVertices:l.sole.allIds.length}))}
 function contactPoint(out=V()){
  if(disposed)return out.copy(root.position)
  root.updateMatrixWorld(true)
  let m=-Infinity;F.set(0,0,1).applyAxisAngle(Y,root.rotation.y)
  for(const i of contactIDs){sk.getVertexPosition(i,point);point.applyMatrix4(sk.matrixWorld);const s=point.dot(F)
   if(s>m){m=s;out.copy(point)}
  }return out
 }
 function reset(){if(disposed)return;last=null;resetPose()}
 function dispose(){if(disposed)return;disposed=true;root.removeFromParent();const all=new Set();rig.traverse(o=>{if(o.isSkinnedMesh&&o.skeleton)all.add(o.skeleton)});for(const s of all)s.dispose();skinView.release();last=null}
 return {root,rig,body,frame,reset,dispose,contactPoint,contactKind,correctedVertices,footReport,trunkReport:()=>trunk.length?{clearance:trunkClearance(true),patchVertices:trunkAll.length}:null,stats:()=>last,scale,species}
}
