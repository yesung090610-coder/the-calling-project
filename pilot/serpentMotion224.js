// One grounded boss from the original glTF skeleton. Presentation only: the
// controller continues to own targets, poison, clocks, damage and phase rules.
import * as T from 'three'
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),smooth=x=>(x=clamp(x),x*x*(3-2*x))
const V=(...q)=>new T.Vector3(...q),Q=()=>new T.Quaternion(),UP=V(0,1,0),FWD=V(0,0,1),X=V(1,0,0)
const object=x=>x?.root?.isObject3D?x.root:x?.isObject3D?x:null
const finite=v=>Number.isFinite(v.x+v.y+v.z)
const named=(s,...keys)=>keys.map(k=>s.getObjectByName(k)).find(Boolean)
const mats=m=>Array.isArray(m)?m:[m]
function contact(move){
 const n=Number(move?.contact);return Number.isFinite(n)&&n>0?clamp(n,.25,.88):.65
}
function envelope(p,c){
 return {wind:smooth(p/(c*.43))*(1-smooth((p-c*.45)/(c*.29))),
  strike:smooth((p-c*.43)/(c*.57))*(1-smooth((p-c)/Math.max(.10,(1-c)*.88)))}
}
function depth(n){let d=0;while((n=n.parent))d++;return d}
function record(o,inv,r){
 return {o,p:o.getWorldPosition(V()).applyMatrix4(inv),q:r.clone().multiply(o.getWorldQuaternion(Q())),
  localP:o.position.clone(),localQ:o.quaternion.clone(),wantP:V(),wantQ:Q()}
}
function release(list){const geoms=new Set(),materials=new Set(),textures=new Set(),images=new Set()
 for(const s of list){if(s.geometry)geoms.add(s.geometry)
  for(const m of mats(s.material))if(m){materials.add(m);for(const t of Object.values(m))if(t?.isTexture){textures.add(t);if(t.image?.close)images.add(t.image)}}
 }
 geoms.forEach(x=>x.dispose());materials.forEach(x=>x.dispose());textures.forEach(x=>x.dispose());images.forEach(x=>x.close())
}
function captureBind(meshes,inv){
 const p=V()
 return meshes.map(mesh=>{
  const n=mesh.geometry.attributes.position.count,out=new Float32Array(n*3)
  for(let i=0;i<n;i++){mesh.getVertexPosition(i,p);p.applyMatrix4(mesh.matrixWorld).applyMatrix4(inv).toArray(out,i*3)}
  return {mesh,out}
 })
}
function closest(bind,target,weight=1.15,exclude=null){
 const hit={mesh:null,i:0,d:Infinity}
 for(const {mesh,out} of bind)for(let j=0;j<out.length;j+=3){
  const i=j/3;if(exclude?.mesh===mesh&&exclude.i===i)continue
  const d=(out[j]-target.x)**2+weight*(out[j+1]-target.y)**2+(out[j+2]-target.z)**2
  if(d<hit.d){hit.mesh=mesh;hit.i=i;hit.d=d}
 }
 if(!hit.mesh)throw Error('v224 serpent has no sampleable skin')
 return hit
}
function sample(hit,out){hit.mesh.getVertexPosition(hit.i,out);return out.applyMatrix4(hit.mesh.matrixWorld)}

/** Consume one exact boss GLB. An invalid rig fails closed; no fake model. */
export function createSerpentPack224(gltf,{ground=()=>0}={}){
 const model=gltf?.scene;if(!model?.isObject3D)throw Error('v224 serpent GLB missing')
 const meshes=[],skin=[],allBones=[],maps=new Set()
 model.traverse(o=>{if(o.isMesh){meshes.push(o);if(o.isSkinnedMesh)skin.push(o);for(const m of mats(o.material))if(m?.map)maps.add(m.map)}if(o.isBone)allBones.push(o)})
 const spine=allBones.filter(o=>/^BossSpine\d+$/.test(o.name)).sort((a,b)=>+a.name.match(/\d+$/)[0]-b.name.match(/\d+$/)[0])
 const skull=named(model,'BossHead224'),jaw=named(model,'BossJaw224'),tail=named(model,'BossTailSocket224'),
  mouth=named(model,'BossMuzzle224','BossHeadSocket224'),low=named(model,'BossLowStrike224','BossNeckSocket224'),
  neck=named(model,'BossNeckSocket224'),iris=[named(model,'BossEyeL224'),named(model,'BossEyeR224')],
  crackGuide=named(model,'BossPhaseCrack224')
 function bad(reason){new Set(skin.map(m=>m.skeleton)).forEach(x=>x.dispose());release(meshes);throw Error(reason)}
 if(!skin.length||!maps.size||spine.length<12||!skull?.isBone||!jaw?.isBone||!mouth||!tail||!low)
  bad('v224 serpent GLB lacks a textured spine, head, jaw, neck or tail rig')
 const group=new T.Group(),seat=new T.Group();group.name='serpentBoss224';seat.name='serpentBossBind224';group.add(seat);seat.add(model)
 model.updateMatrixWorld(true)
 const box=new T.Box3().setFromObject(model,true),size=box.getSize(V()),center=box.getCenter(V())
 if(!finite(size)||Math.min(size.x,size.y,size.z)<.001)bad('v224 serpent GLB has empty bound geometry')
 const height=3.56,fit=height/size.y
 seat.position.set(-center.x,-box.min.y,-center.z);group.updateMatrixWorld(true)
 const Minv=new T.Matrix4().copy(model.matrixWorld).invert(),MQ=Q(),MQi=model.getWorldQuaternion(Q()).invert()
 const local=o=>o.getWorldPosition(V()).applyMatrix4(Minv)
 const bones=spine.map(o=>record(o,Minv,MQi)),head=record(skull,Minv,MQi),jawRest=jaw.quaternion.clone()
 const order=[...bones,head].sort((a,b)=>depth(a.o)-depth(b.o))
 const baseMouth=local(mouth),baseTail=local(tail),baseLow=local(low)
 const mouthLocal=baseMouth.clone().sub(head.p).applyQuaternion(head.q.clone().invert())
 const tailLocal=baseTail.clone().sub(bones[0].p).applyQuaternion(bones[0].q.clone().invert())
 const bind=captureBind(skin,Minv),keyLow=closest(bind,baseLow),keyHead=closest(bind,baseMouth),keyTail=closest(bind,baseTail)
 const lhs=named(model,'BossPillarLeft224'),rhs=named(model,'BossPillarRight224')
 const supportY=clamp(baseLow.y,box.min.y+.31/fit,box.min.y+1.33/fit)
 const left=lhs?local(lhs):V(baseLow.x-.92/fit,supportY-.75/fit,baseLow.z-1.38/fit),
       right=rhs?local(rhs):V(baseLow.x+.55/fit,supportY-.65/fit,baseLow.z-.83/fit)
 const keyLeft=closest(bind,left,2.3),keyRight=closest(bind,right,2.3,keyLeft)
 // Sparse extrema across the real skull/jaw and upper neck. They provide
 // terrain contact for a collapsing creature, including over sloped ground.
 const support=[keyHead],span=.20/fit,grid=new Map()
 for(const {mesh,out} of bind)for(let i=0;i<out.length;i+=3){
  const x=out[i],y=out[i+1],z=out[i+2]
  if(y<head.p.y-.89/fit||Math.abs(x-head.p.x)>.95/fit||z<head.p.z-.91/fit)continue
  const key=[x,y,z].map(q=>Math.floor(q/span)).join('/')
  if(!grid.has(key)||grid.get(key).y>y)grid.set(key,{mesh,i:i/3,y})
 }
 support.push(...grid.values())

 const rootTag=named(model,'BossRigRoot224'),rootPoint=rootTag?local(rootTag):V(0,box.min.y,0)
 // Most stationary portion of the ground coil, not the highest neck joint.
 let split=Math.round(bones.length*.38),score=Infinity
 for(let i=Math.floor(bones.length*.25);i<=Math.ceil(bones.length*.58);i++){
  const b=bones[i],r=b.p.distanceToSquared(rootPoint)+Math.abs(i-bones.length*.37)/bones.length*.18
  if(r<score){score=r;split=i}
 }
 const branch=bones.findIndex(b=>b.o.parent===rootTag)
 if(branch>=4&&branch<bones.length-5)split=branch
 split=clamp(split,4,bones.length-6)
 const arc=[0]
 for(let i=1;i<bones.length;i++)arc.push(arc[i-1]+bones[i].p.distanceTo(bones[i-1].p))
 const lengthA=arc[split]||1,lengthB=(arc.at(-1)-arc[split])||1,last=bones.at(-1)
 const weights=bones.map((_,i)=>({
  head:i>split?smooth((arc[i]-arc[split])/lengthB)**1.34:0,
  tail:i<split?smooth(1-arc[i]/lengthA)**1.10:0,
 }))
 for(const mesh of meshes){mesh.castShadow=true;mesh.receiveShadow=true;mesh.frustumCulled=false}

 const eyes=[]
 for(const marker of iris)if(marker){
  const g=new T.SphereGeometry(.063/fit,12,8),m=new T.MeshBasicMaterial({color:0xf35b48,transparent:true,opacity:.90,depthWrite:false,toneMapped:false})
  const eye=new T.Mesh(g,m);eye.name='serpentBoss224 iris flare';eye.scale.set(1,.74,.61);marker.add(eye);eye.visible=false;eyes.push(eye)
 }
 // A compact pair of dorsal scale patches plus a cheek seam. Each vertex
 // is selected once on the real skin, then follows the same posing. Ribbon
 // widths are in world units so mobile doesn't get subpixel GL line widths.
 const crackAnchor=crackGuide?local(crackGuide):baseLow.clone().lerp(neck?local(neck):head.p,.42)
 const posedFlank=baseLow.clone().add(V(.37/fit,-.38/fit,-.45/fit))
 const eyeL=iris[0]?local(iris[0]):head.p.clone().add(V(.27,.06,.39))
 const eyeR=iris[1]?local(iris[1]):head.p.clone().add(V(-.27,.06,.39))
 const patchSources=[
  {p:crackAnchor,r:V(.52,.79,.53),pick:V(.71,.12,.55),strips:[
   {w:.053,path:[[-.31,-.29],[-.23,-.22],[-.19,-.08],[-.055,-.018],[-.082,.137],[.026,.211],[.047,.378]]},
   {w:.038,path:[[-.08,.13],[.061,.104],[.127,.195],[.233,.239],[.29,.358]]},
   {w:.032,path:[[-.185,-.08],[-.041,-.108],[.043,-.193],[.19,-.205]]}
  ]},
  {p:posedFlank,r:V(.60,.51,.65),pick:V(.70,.35,.57),strips:[
   {w:.049,path:[[-.26,-.11],[-.15,-.034],[-.117,.047],[-.019,.099],[.071,.077],[.152,.20],[.278,.220]]},
   {w:.033,path:[[-.11,.045],[-.035,-.053],[.075,-.070],[.14,-.147]]}
  ]},
  ...[eyeL,eyeR].map((p,i)=>({p:p.clone().add(V(0,-.14,.12)),r:V(.32,.31,.37),pick:V(i?-.76:.76,-.08,.54),strips:[
   {w:.037,path:[[-.14,.049],[-.073,.016],[-.009,-.037],[.060,-.026],[.121,-.084],[.197,-.080]]},
   {w:.024,path:[[-.013,-.036],[.033,-.113],[.089,-.151]]}
  ]}))
 ]
 function normalAt(hit,mat,out){
  return out.fromBufferAttribute(hit.mesh.geometry.attributes.normal,hit.i).applyNormalMatrix(mat)
 }
 const segments=[],attachP=V(),attachNormal=V(),tangent=V(),up=V(),transform=new T.Matrix4(),normalMat=new T.Matrix3()
 for(const patch of patchSources){
  const first=closest(bind,patch.p)
  normalMat.getNormalMatrix(transform.multiplyMatrices(Minv,first.mesh.matrixWorld))
  normalAt(first,normalMat,attachNormal)
  if(attachNormal.lengthSq()<.8||attachNormal.dot(patch.pick)<.18)attachNormal.copy(patch.pick).normalize()
  tangent.crossVectors(UP,attachNormal).normalize()
  if(tangent.lengthSq()<.8)tangent.set(1,0,0)
  up.crossVectors(attachNormal,tangent).normalize()
  for(const strip of patch.strips){
   let prev=null
   for(const [x,y] of strip.path){
    attachP.copy(patch.p).addScaledVector(tangent,x/fit).addScaledVector(up,y/fit).addScaledVector(attachNormal,.075/fit)
    const hit=closest(bind,attachP,1.06,prev)
    if(prev&&prev.mesh===hit.mesh&&prev.i===hit.i)continue
    if(prev)segments.push({a:prev,b:hit,w:strip.w})
    prev=hit
   }
  }
 }
 const cg=new T.BufferGeometry(),arr=new Float32Array(segments.length*12),chroma=new Float32Array(segments.length*12),quads=[]
 const c0=new T.Color(0x924835),c1=new T.Color(0xf0a168),c2=new T.Color(0xc76f50)
 for(let i=0;i<segments.length;i++){
  const c=i%7===2?c1:c2,n=i*4
  for(const [k,col] of [c0,c,c0,c].entries())col.toArray(chroma,(n+k)*3)
  quads.push(n,n+1,n+2,n+2,n+1,n+3)
 }
 cg.setAttribute('position',new T.BufferAttribute(arr,3).setUsage(T.DynamicDrawUsage))
 cg.setAttribute('color',new T.BufferAttribute(chroma,3));cg.setIndex(quads)
 const crack=new T.Mesh(cg,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,transparent:true,opacity:.86,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2}))
 crack.name='serpentBoss224 phase cracks';crack.frustumCulled=false;crack.visible=false;crack.castShadow=false;crack.renderOrder=3;group.add(crack)

 // Create a white/rest and localized phase color multiplier in bind space.
 // Not a red filter: unmasked back, tail, jaw and ground remain unchanged.
 const pigments=[]
 for(const {mesh,out} of bind){
  if(!mats(mesh.material).some(m=>m?.map))continue
  const old=mesh.geometry.attributes.color,a=new Float32Array(out.length),b=new Float32Array(out.length)
  for(let j=0;j<out.length;j+=3){
   const i=j/3,orig=old?[old.getX(i),old.getY(i),old.getZ(i)]:[1,1,1]
   let k=0
   for(const {p,r} of patchSources){
    const u=Math.hypot((out[j]-p.x)*fit/r.x,(out[j+1]-p.y)*fit/r.y,(out[j+2]-p.z)*fit/r.z)
    k=Math.max(k,smooth((1-u)/.62))
   }
   const stain=.76*k
   a.set(orig,j);b[j]=orig[0]*(1-.18*stain);b[j+1]=orig[1]*(1-.59*stain);b[j+2]=orig[2]*(1-.25*stain)
  }
  const attr=new T.BufferAttribute(a.slice(),3).setUsage(T.DynamicDrawUsage);mesh.geometry.setAttribute('color',attr)
  for(const m of mats(mesh.material))if(m?.map){m.vertexColors=true;m.needsUpdate=true}
  pigments.push({attr,a,b})
 }
 let phase=false,disposed=false,mounted=null,fall=0,face=-Math.PI/2,current=null,lastP=0,held=null
 const cache=new WeakMap(),goal=V(),headShift=V(),tailShift=V(),want=V(),targetV=V(),tmp=V(),heroBase=V(),away=V()
 const tempQ=Q(),poseQ=Q(),parentQ=Q(),jawQ=Q(),baseF=V(),t1=V(),t2=V(),edge=V(),localTarget=V()
 const invParent=new T.Matrix4(),GI=new T.Matrix4(),trackPoints=[],tailArc=new T.CatmullRomCurve3(trackPoints,false,'centripetal')
 const sockets={low:keyLow,head:keyHead,tail:keyTail,pillarLeft:keyLeft,pillarRight:keyRight}
 function setPhase(two){
  if(disposed||phase===!!two)return false;phase=!!two
  for(const {attr,a,b} of pigments){attr.array.set(phase?b:a);attr.needsUpdate=true}
  for(const eye of eyes)eye.visible=phase
  crack.visible=phase
  if(phase)updateCracks()
  return true
 }
 function mount(unit,allies=[]){
  if(disposed)throw Error('v224 serpent pack closed')
  const r=object(unit);if(!r)throw Error('v224 boss unit has no root')
  if(mounted!==r||group.parent!==r){r.add(group);mounted=r}
  const living=allies.map(object).filter(Boolean)
  want.set(0,0,0);for(const a of living)want.add(a.getWorldPosition(tmp))
  if(living.length){
   want.divideScalar(living.length).sub(r.getWorldPosition(tmp));want.applyQuaternion(r.getWorldQuaternion(tempQ).invert())
   face=Math.atan2(want.x,want.z)
  }
  // Counterpart of the existing stage's uniform .82 enemy slot scaling.
  group.scale.setScalar(fit/(Number(unit?.bossScale224)||.82))
  clear();return group
 }
 function heroSurface(unit,query,part,out){
  const r=object(unit);if(!r)return out.copy(query)
  let list=cache.get(r)
  if(!list){list=[];r.traverse(o=>{if(o.isSkinnedMesh&&o.geometry?.attributes?.position?.count&&!/staff|sword|stone|effect|aura/i.test(o.name))list.push(o)});cache.set(r,list)}
  // Refresh attached-mesh bind inverses after the same-tick hit recoil.
  r.updateWorldMatrix(true,false);r.updateMatrixWorld(true);r.getWorldPosition(heroBase)
  const h=part==='tail'?.62:1.28
  out.copy(heroBase).addScaledVector(UP,h)
  away.copy(query).sub(out);away.y=0;away.normalize()
  out.addScaledVector(away,part==='tail'?.15:.30)
  let score=Infinity
  for(const m of list){const n=m.geometry.attributes.position.count,step=Math.max(1,Math.ceil(n/352))
   for(let i=0;i<n;i+=step){
    m.getVertexPosition(i,tmp);tmp.applyMatrix4(m.matrixWorld)
    const dy=tmp.y-heroBase.y-h;if(Math.abs(dy)>(part==='tail'?.34:.56))continue
    const dx=tmp.x-heroBase.x,dz=tmp.z-heroBase.z;if(dx*dx+dz*dz>.90**2)continue
    const s=(dx-away.x*.40)**2+(dz-away.z*.40)**2+dy*dy*1.30
    if(s<score){score=s;out.copy(tmp)}
   }
  }
  return out
 }
 function install(rec){
  const o=rec.o,p=o.parent
  p.updateWorldMatrix(true,false);invParent.copy(p.matrixWorld).invert()
  o.position.copy(rec.wantP).applyMatrix4(model.matrixWorld).applyMatrix4(invParent)
  o.quaternion.copy(p.getWorldQuaternion(parentQ).invert()).multiply(MQ).multiply(rec.wantQ)
  o.updateWorldMatrix(false,false)
 }
 const e0=V(),e1=V(),na=V(),nb=V(),na0=V(),nb0=V(),spread=V(),uPos=V(),pVert=V()
 function skinN(hit,at,n){
  const m=hit.mesh,i=hit.i,geom=m.geometry
  pVert.fromBufferAttribute(geom.attributes.position,i)
  n.fromBufferAttribute(geom.attributes.normal,i)
  pVert.addScaledVector(n,.015);m.applyBoneTransform(i,pVert);pVert.applyMatrix4(m.matrixWorld)
  return n.copy(pVert).sub(at).normalize()
 }
 function updateCracks(){
  if(!crack.visible)return
  GI.copy(group.matrixWorld).invert()
  for(const [i,{a,b,w}] of segments.entries()){
   sample(a,e0);sample(b,e1);skinN(a,e0,na0);skinN(b,e1,nb0)
   spread.copy(e1).sub(e0).normalize();na.crossVectors(na0,spread).normalize();nb.crossVectors(nb0,spread).normalize()
   e0.addScaledVector(na0,.021);e1.addScaledVector(nb0,.021)
   for(const [j,at,n,dir] of [[0,e0,na,-1],[1,e0,na,1],[2,e1,nb,-1],[3,e1,nb,1]]){
    uPos.copy(at).addScaledVector(n,dir*w*.5).applyMatrix4(GI).toArray(arr,i*12+j*3)
   }
  }
  cg.attributes.position.needsUpdate=true
 }
 function pose(time=0,hitAge=Infinity,progress=0,victimRoot=null,forceContact=false,alive=true,move=null,targets=[]){
  if(disposed)return false
  time=Number.isFinite(time)?time:0
  const id=move?.id??move,doing=alive&&progress>0&&['bite','venom','tail'].includes(id),c=contact(move),p=forceContact&&doing?c:clamp(progress)
  const load=doing?envelope(p,c):{wind:0,strike:0},breath=Math.sin(time*2.25),
   shake=alive&&hitAge>=0&&hitAge<.35?.065*Math.exp(-12*hitAge)*Math.sin(hitAge*23):0
  group.rotation.y=face;group.updateMatrixWorld(true);model.getWorldQuaternion(MQ);Minv.copy(model.matrixWorld).invert()
  fall=alive?0:Math.max(fall,smooth((Number.isFinite(hitAge)?hitAge:0)/.53))
  const bite=id==='bite',venom=id==='venom',sweep=id==='tail',hS=(bite||venom)&&doing&&!!object(victimRoot)
  let open=0,yaw=0,pitch=0
  headShift.set(0,0,0);tailShift.set(0,0,0)
  if(hS){
   model.localToWorld(want.copy(baseMouth))
   if(current!==id||p<lastP||held!==victimRoot||p>.52&&lastP<=.52||forceContact){
    heroSurface(victimRoot,want,'bite',goal);held=victimRoot
   }
   localTarget.copy(goal).applyMatrix4(Minv);baseF.copy(localTarget).sub(baseMouth)
   yaw=clamp(Math.atan2(baseF.x,Math.max(.21,baseF.z)),-1.18,1.18)
   pitch=clamp(Math.atan2(-baseF.y,Math.hypot(baseF.x,baseF.z)),-.34,.57)
   headShift.copy(baseF).multiplyScalar(load.strike*(venom?.34:1))
   if(venom&&headShift.length()>.95/fit)headShift.setLength(.95/fit)
   headShift.y+=(.34*load.wind-.035*load.strike)/fit;headShift.z-=.39*load.wind/fit
   // Let the lower jaw close just after true contact; venom opens for airflow.
   open=clamp(.72*load.wind+load.strike*(venom?.94:.72)-.39*smooth((p-c)/.086),0,.97)
  }else if(!doing&&alive&&(id==='bite'||id==='venom'))open=.08+.045*(breath+.5)
  if(sweep&&doing){
   open=.13*load.wind
   if(current!=='tail'||p<lastP||!trackPoints.length||forceContact){
    trackPoints.length=0
    model.localToWorld(want.copy(baseTail))
    for(const r of targets.length?targets:victimRoot?[victimRoot]:[]){
     if(!object(r))continue
     const to=heroSurface(r,want,'tail',V()),floor=ground(to.x,to.z)
     if(Number.isFinite(floor))to.y=Math.max(floor+.40,to.y)
     to.applyMatrix4(Minv)
     if(!trackPoints.some(v=>v.distanceToSquared(to)<.02**2))trackPoints.push(to)
    }
    trackPoints.sort((a,b)=>b.distanceToSquared(bones[split].p)-a.distanceToSquared(bones[split].p))
    trackPoints.push(bones[split].p)
   }
  }else if(trackPoints.length)trackPoints.length=0
  for(let i=0;i<bones.length;i++){
   const b=bones[i],w=weights[i],a=arc[i],n=a/arc.at(-1),g=b.wantP.copy(b.p)
   g.x+=(.092*Math.sin(time*1.56-n*4)*w.head+.15*Math.sin(time*1.84+n*5)*w.tail+shake*w.head)/fit
   g.y+=(Math.max(0,breath*.08+.03)*w.head+.025*(1+breath)*w.tail)/fit
   g.addScaledVector(headShift,w.head)
   if(sweep&&doing&&i<split&&trackPoints.length>1){
    tailArc.getPoint(clamp(a/lengthA*.98),targetV);g.lerp(targetV,load.strike*clamp(w.tail*5.9))
    g.x+=.43*load.wind*w.tail/fit;g.y+=.15*load.wind*w.tail/fit
   }
   if(fall>0){g.y+=(box.min.y+.25/fit-b.p.y)*fall*clamp(w.head*1.3+w.tail*.28);g.x+=.61*fall*w.head/fit}
  }
  const transport=i=>{
   const j=Math.max(0,i-1),k=Math.min(i+1,bones.length-1),b=bones[i]
   t1.copy(bones[k].p).sub(bones[j].p).normalize();t2.copy(bones[k].wantP).sub(bones[j].wantP).normalize()
   b.wantQ.copy(tempQ.setFromUnitVectors(t1,t2)).multiply(b.q)
  }
  for(let i=0;i<bones.length;i++)transport(i)
  // Aim the skull independently; keep all original mesh weights and bone lengths
  // in the bind file. Small smooth uncoiling deforms only the live rig.
  tempQ.setFromAxisAngle(UP,yaw*(load.strike+.28*load.wind));poseQ.setFromAxisAngle(X,pitch*load.strike+fall*.44-.11*load.wind)
  head.wantQ.copy(tempQ).multiply(poseQ).multiply(head.q)
  head.wantP.copy(head.p).add(tmp.copy(last.wantP).sub(last.p))
  if(bite&&hS&&load.strike>.02){
   want.copy(mouthLocal).applyQuaternion(head.wantQ).add(head.wantP)
   tmp.copy(localTarget).sub(want).multiplyScalar(forceContact?1:load.strike**3)
   for(let i=split+1;i<bones.length;i++)bones[i].wantP.addScaledVector(tmp,weights[i].head**2)
   head.wantP.add(tmp)
  }
  if(sweep&&doing&&trackPoints.length>1&&load.strike>.05){
   want.copy(tailLocal).applyQuaternion(bones[0].wantQ).add(bones[0].wantP)
   tailShift.copy(trackPoints[0]).sub(want).multiplyScalar(load.strike**2)
   for(let i=0;i<split;i++)bones[i].wantP.addScaledVector(tailShift,weights[i].tail**2)
  }
  for(let i=0;i<bones.length;i++)transport(i)
  for(const rec of order)install(rec)
  jaw.quaternion.copy(jawRest).multiply(jawQ.setFromAxisAngle(X,open));group.updateMatrixWorld(true)

  if(fall>.04){
   let lift=0
   for(const skinPoint of support){
    sample(skinPoint,tmp);const y=ground(tmp.x,tmp.z)
    if(Number.isFinite(y))lift=Math.max(lift,y+.027-tmp.y)
   }
   if(lift>.002){
    const scaleY=model.getWorldScale(tmp).y
    if(scaleY>.10){
     const dy=lift/scaleY
     head.wantP.y+=dy
     for(let i=split+1;i<bones.length;i++)bones[i].wantP.y+=dy*Math.min(1,weights[i].head*1.96)
     for(let i=split+1;i<bones.length;i++)transport(i)
     for(const rec of order)install(rec)
     group.updateMatrixWorld(true)
    }
   }
  }
  updateCracks();current=doing?id:null;lastP=p
  return true
 }
 function impact(out,kind='low'){
  if(disposed)return out.set(0,0,0)
  if(kind==='muzzle'||kind==='venom'||kind==='jaw')return mouth.getWorldPosition(out)
  // Registry uses the actual posed vertex of the lower-facing, pillar, head
  // or tail surface. Named sockets are stable during repeated queries.
  return sample(sockets[kind]??sockets.low,out)
 }
 // Optional receiver for the presentation-only registered venom stream.
 function victimSurface224(out){return held&&['bite','venom'].includes(current)?out.copy(goal):null}
 function clear(){
  if(disposed)return
  for(const {o,localP,localQ} of order){o.position.copy(localP);o.quaternion.copy(localQ)}
  jaw.quaternion.copy(jawRest);current=null;held=null;fall=0;lastP=0;trackPoints.length=0
  group.rotation.y=face;group.updateMatrixWorld(true);updateCracks()
 }
 function dispose(){
  if(disposed)return
  disposed=true;group.removeFromParent();new Set(skin.map(x=>x.skeleton)).forEach(s=>s.dispose())
  release([...meshes,...eyes,crack]);group.clear();mounted=null
 }
 return {group,mount,setPhase,pose,impact,victimSurface224,clear,dispose,bounds:{height,width:size.x*fit,depth:size.z*fit},asset:'serpentBoss224.glb'}
}
