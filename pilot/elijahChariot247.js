// Native visual implementation of the approved Meshy chariot and its two
// independently skinned horses. Canonical Story owns the only damage event.
import * as T from 'three'
import {createNoahQuadruped246} from './noahQuadruped246.js'
import {ledges211} from './edenArt211.js'
import {EDEN_SCENERY_YAW} from './battleView207.js'
import {CHARIOT_DUR247,CHARIOT_CONTACT247} from './elijahChariotContract247.js'
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),Q=()=>new T.Quaternion(),Y=V(0,1,0),TAU=Math.PI*2
const clamp=x=>Math.max(0,Math.min(1,x)),smooth=x=>{x=clamp(x);return x*x*(3-2*x)},lerp=(a,b,t)=>a+(b-a)*t,dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)
const foeSocket=f=>f.plantImpact223?.(V())??f.root.position.clone().add(V(0,f.castHeight??1,0))
// The approved raw source was split exactly at its physical axle plane by
// Aaron's offline processor, retaining UVs, materials and original surface.
// The native GLB has +Z forward, +Y up and independent measured wheel pivots.
export const CART247=Object.freeze({scale:2.1,radius:.3498508648856113,yoke:[[-.31875044,.29375000,1.25821435],[.32524696,.27437522,1.25579157]]})
export function fitFireCart247(model,group){
 if(!model?.scene)throw Error('Approved fire chariot mesh required')
 const data=CART247,root=new T.Group(),loaded=model.scene.clone(true);root.name='Elijah / source-textured actual chariot';group.add(root);root.add(loaded)
 loaded.scale.setScalar(data.scale);loaded.position.y=-data.radius*data.scale
 const body=loaded.getObjectByName('ChariotBody247'),wheelRoots=[loaded.getObjectByName('WheelRight247'),loaded.getObjectByName('WheelLeft247')]
 if(!body?.isMesh||wheelRoots.some(o=>!o?.isMesh)||wheelRoots[0]===wheelRoots[1])throw Error('Original independently separated chariot parts missing')
 const counts=[body,...wheelRoots].map(o=>(o.geometry.index?.count??o.geometry.attributes.position.count)/3),total=counts.reduce((a,b)=>a+b,0)
 if(counts[0]!==10865||counts[1]!==3599||counts[2]!==3690)throw Error('Chariot triangulation differs from approved asset')
 loaded.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}})
 const hitches=data.yoke.map((xyz,i)=>{const o=new T.Object3D();o.name='Native chariot yoke ring '+i;o.position.fromArray(xyz);loaded.add(o);return o})
 return {root,wheels:wheelRoots,hitches,radius:data.radius*data.scale,axleHalf:.487*data.scale,counts,total,dispose(){root.removeFromParent()}}
}
const norm=s=>String(s).toLowerCase().replace(/[^a-z0-9]/g,'')
function boneOf(rig,pattern){let x=null;rig.traverse(o=>{if(o.isBone&&pattern.test(norm(o.name)))x??=o});return x}
function pin(rig,pattern){const o=boneOf(rig,pattern);if(!o)throw Error('Fire-horse named bone missing '+pattern);return o}
function makeRibbon247(n=80,rows=5){const g=new T.BufferGeometry(),p=new Float32Array((n+1)*(rows+1)*3),uv=new Float32Array((n+1)*(rows+1)*2),idx=[]
 for(let i=0;i<=n;i++)for(let j=0;j<=rows;j++){const k=i*(rows+1)+j;uv.set([i/n,j/rows],k*2);if(i<n&&j<rows){const b=k+rows+1;idx.push(k,b,k+1,b,b+1,k+1)}}
 g.setAttribute('position',new T.BufferAttribute(p,3).setUsage(T.DynamicDrawUsage));g.setAttribute('uv',new T.BufferAttribute(uv,2));g.setIndex(idx);return {g,n,rows,p}
}
function ribbon247(mat,group,n=80,rows=5){const v=makeRibbon247(n,rows),m=new T.Mesh(v.g,mat);m.frustumCulled=false;group.add(m);return {...v,m}}
function updateRibbon247(r,fn){let k=0;for(let i=0;i<=r.n;i++)for(let j=0;j<=r.rows;j++){let q=fn(i/r.n,j/r.rows);r.p[k++]=q.x;r.p[k++]=q.y;r.p[k++]=q.z}r.g.attributes.position.needsUpdate=true}
// Build soft, luminous turbulence directly on the moving 3D flame sheets.
// Gold-white inner ridges, fine sooty edges, alpha on both margins.
function fireMaterial(clock,fade={value:1}){return new T.ShaderMaterial({uniforms:{clock,fade},transparent:true,side:T.DoubleSide,depthWrite:false,toneMapped:false,blending:T.NormalBlending,vertexShader:`
 varying vec2 fUV;void main(){fUV=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
 varying vec2 fUV;uniform float clock;uniform float fade;
 void main(){vec2 p=fUV;float x=p.x*30.-clock*7.;
 float edge=sin(3.14159*p.y);float turbulence=.54+.23*sin(x+9.*p.y+2.*sin(x*.61))+ .16*sin(x*2.31-15.*p.y);
 float ribbon=pow(max(edge,0.),.49)*smoothstep(.06,.86,turbulence);float bright=smoothstep(.24,.76,ribbon);
 vec3 red=vec3(1.,.22,.021),gold=vec3(1.,.72,.16),white=vec3(1.,.98,.71);
 vec3 col=mix(red,gold,bright);col=mix(col,white,smoothstep(.71,.98,ribbon)*.83);
 float end=smoothstep(0.,.045,p.x)*(1.-smoothstep(.88,1.,p.x));
 gl_FragColor=vec4(col,fade*end*(.24+.64*bright)*pow(max(edge,0.),.6));}`})}
function aimBetween(o,a,b,radius){const d=b.clone().sub(a);o.position.copy(a).lerp(b,.5);o.scale.set(radius,d.length(),radius);o.quaternion.setFromUnitVectors(Y,d.normalize())}
const skinMesh=r=>{let m=null;r.traverse(o=>{if(o.isSkinnedMesh)m??=o});return m}
function positions(mesh){if(!mesh)return [];mesh.updateWorldMatrix(true,false);mesh.skeleton?.update();const p=V(),a=mesh.geometry.attributes.position,out=[];for(let i=0;i<a.count;i++){mesh.getVertexPosition(i,p);out.push(p.clone().applyMatrix4(mesh.matrixWorld))}return out}
export function createFireChariot247(scene,models,hill,{allies=[],compact=false}={}){
 if(!models?.horse?.scene||!models?.chariot?.scene)throw Error('Both approved chariot and skinned fire horse needed')
 const root=new T.Group();root.name='Elijah / two genuine fire horses, chariot and whirlwind';scene.add(root)
 const cart=fitFireCart247(models.chariot,root),stamp=new T.Object3D(),q=Q(),air={height:0},tclock={value:0},vortexFade={value:0},flameFade={value:1},waveFade={value:1},resources=[]
 const own=o=>(resources.push(o),o),groud=(x,z)=>hill(x,z)+air.height
 const original=models.horse.scene;original.updateMatrixWorld(true);const ob=new T.Box3().setFromObject(original,true),os=ob.getSize(V());if(os.y<=.1)throw Error('Invalid horse height')
 const lh=boneOf(original,/^head$/),pelvis=boneOf(original,/^hips$/);if(!lh||!pelvis)throw Error('Expected horse head and pelvis bones')
 const f=lh.getWorldPosition(V()).sub(pelvis.getWorldPosition(V())).setY(0);if(f.length()<.1)throw Error('Horse forward direction unknown')
 const axis=0,horseScale=2.29/os.y,spacing= Math.max(.84,Math.min(1.13,(Math.abs(Math.cos(axis))*os.x+Math.abs(Math.sin(axis))*os.z)*horseScale*.54+.16)),ahead=1.257*CART247.scale+.46
 const horseModels=[-1,1].map((side,i)=>{const actor=createNoahQuadruped246(root,models.horse,'horse',{scale:horseScale,frontYaw:axis,ground:groud});actor.root.name='Elijah / actual fire horse '+(i+1)
  const head=pin(actor.rig,/^head$/),chest=pin(actor.rig,/^chest$/),hips=pin(actor.rig,/^hips$/),feet=actor.footReport;const m=skinMesh(actor.rig);if(!m)throw Error('Horse skin missing')
  // Attachment markers on real nodes, not arbitrary screen coordinates.
  return {actor,side,head,chest,hips,m,feet}
 })
 const straps=own(new T.CylinderGeometry(1,1,1,8)),leather=own(new T.MeshStandardMaterial({color:0x4d2c1d,roughness:.9})),bronze=own(new T.MeshStandardMaterial({color:0xbf7439,roughness:.47,metalness:.65}))
 const mkStrap=m=>{const s=new T.Mesh(straps,m);root.add(s);return s},lines=horseModels.map(()=>[mkStrap(leather),mkStrap(leather),mkStrap(bronze)])
 const vortexMat=own(fireMaterial(tclock,vortexFade)),flameMat=own(fireMaterial(tclock,flameFade)),waveMat=own(fireMaterial(tclock,waveFade)),vortex=Array.from({length:compact?6:8},()=>ribbon247(vortexMat,root,75,5))
 const hoofFire=horseModels.map(()=>Array.from({length:4},()=>ribbon247(flameMat,root,12,3))),manes=horseModels.map(()=>Array.from({length:5},()=>ribbon247(flameMat,root,20,4))),wheels=cart.wheels.map(()=>ribbon247(flameMat,root,32,4)),impact=Array.from({length:6},()=>Array.from({length:2},()=>ribbon247(waveMat,root,22,4)))
 const shocks=Array.from({length:3},()=>ribbon247(waveMat,root,56,5));const tailFlames=horseModels.map(()=>ribbon247(flameMat,root,25,5));const sourceFlames=[...vortex,...hoofFire.flat(),...manes.flat(),...wheels,...impact.flat(),...shocks,...tailFlames];sourceFlames.forEach(r=>own(r.g))
 const emberG=own(new T.IcosahedronGeometry(1,0)),emberMat=own(new T.MeshBasicMaterial({color:0xffbd69,transparent:true,opacity:.88,depthWrite:false,toneMapped:false})),embers=new T.InstancedMesh(emberG,emberMat,compact?48:80);embers.frustumCulled=false;root.add(embers)
 const corePos=V(),look=V(),travel=V(),light=new T.PointLight(0xff7130,0,9,2);root.add(light)
 let plan=null,active=false,points=[],primaryContact=null,atState=null,disposed=false
 function show(set,yes){for(const x of set)x.m.visible=yes}
 function rigPose(origin,yaw,t,altitude,distance,speed,lean=0){
  air.height=altitude;const F=V(Math.sin(yaw),0,Math.cos(yaw)),R=V(Math.cos(yaw),0,-Math.sin(yaw));q.setFromAxisAngle(Y,yaw)
  const l=origin.clone().addScaledVector(R,-cart.axleHalf),r=origin.clone().addScaledVector(R,cart.axleHalf),yl=groud(l.x,l.z),yr=groud(r.x,r.z)
  cart.root.position.copy(origin);cart.root.position.y=(yl+yr)*.5+cart.radius;cart.root.rotation.set(0,yaw,Math.atan2(yr-yl,cart.axleHalf*2),'YXZ')
  // Spin measured source wheels from the world distance travelled.
  cart.wheels.forEach(w=>w.rotation.x=distance/cart.radius);cart.root.updateMatrixWorld(true)
  const hitch=cart.hitches[0].getWorldPosition(V()).lerp(cart.hitches[1].getWorldPosition(V()),.5);const bindings=[]
  horseModels.forEach((h,i)=>{const p=origin.clone().addScaledVector(F,ahead).addScaledVector(R,spacing*h.side);p.y=groud(p.x,p.z);h.actor.frame({position:p,yaw,t,speed,distance:distance+i*.075,crouch:lean*.55,attackLean:lean,groundHeight:p.y})
   const chest=h.chest.getWorldPosition(V()),head=h.head.getWorldPosition(V()),hip=h.hips.getWorldPosition(V()),hook=chest.clone().addScaledVector(F,-.23).addScaledVector(R,-h.side*.28).addScaledVector(Y,-.07),bit=head.clone().addScaledVector(F,.23).addScaledVector(Y,-.10)
   const bar=cart.hitches[i].getWorldPosition(V());bindings.push(bar)
   aimBetween(lines[i][0],bar,hook,.032);aimBetween(lines[i][1],bar,bit,.023);aimBetween(lines[i][2],bar,hip.clone().addScaledVector(R,-h.side*.20).addScaledVector(Y,-.20),.022)
  })
  atState={origin:origin.clone(),yaw,altitude,distance,speed,F,R,bindings,hitch}
  return atState
 }
 // Read actual loaded GLB rock instance bounds. CPU fixtures without the
 // meadow meshes use the same five authored original ledges, not a guessed
 // battlefield. No terrain or scenery placement is changed by the ability.
 function rocks247(){
  const out=[],matrix=new T.Matrix4(),world=new T.Matrix4(),bb=new T.Box3();scene.updateMatrixWorld(true)
  scene.traverse(o=>{if(!o.isInstancedMesh||!o.userData.elijahRock247)return;o.geometry.computeBoundingBox()
   for(let i=0;i<o.count;i++){o.getMatrixAt(i,matrix);world.multiplyMatrices(o.matrixWorld,matrix);bb.copy(o.geometry.boundingBox).applyMatrix4(world)
    const p=bb.getCenter(V()),d=bb.getSize(V()),r=.5*Math.max(d.x,d.z);if(r>.14&&Math.abs(p.x)<13&&Math.abs(p.z)<13)out.push({p,r})}
  })
  if(!out.length)for(const [x,z,w]of ledges211.flat()){const p=V(x,0,z).applyAxisAngle(Y,EDEN_SCENERY_YAW);out.push({p,r:w*.53})}
  return out
 }
 // Choose a straight charge lane ending at the lead horse's own weighted
 // geometry. Avoid the allies, keep the paired horses adjacent and intact.
 function begin(enemy,targets){
  if(disposed)throw Error('disposed fire chariot');finish()
  const eligible=targets.filter(f=>f.hp&&(!f.boss224||f.storyAim234));if(!eligible.length)throw Error('No eligible target')
  const victim=eligible.includes(enemy)?enemy:eligible[0],to=foeSocket(victim),obstacles=allies.filter(u=>u.hp).map(u=>u.root.position.clone()),rocks=rocks247()
  const footprint=[[-cart.axleHalf,0,.59],[cart.axleHalf,0,.59],[0,0,.58],[-spacing,ahead-.91,.41],[-spacing,ahead+.65,.44],[spacing,ahead-.91,.41],[spacing,ahead+.65,.44]]
  let best=null
  for(let j=0;j<16;j++){const yaw=j*TAU/16,F=V(Math.sin(yaw),0,Math.cos(yaw)),R=V(Math.cos(yaw),0,-Math.sin(yaw)),sgn=j%2?1:-1,end=to.clone().addScaledVector(F,-ahead-1.05).addScaledVector(R,-spacing*sgn);end.y=hill(end.x,end.z)
   const start=end.clone().addScaledVector(F,-4.60);let score=0
   for(let k=0;k<=18;k++){const p=start.clone().lerp(end,k/18)
    // The chassis, both wheels and each horse's full fore/aft footprint.
    for(const [dx,dz,width]of footprint){
     const foot=p.clone().addScaledVector(R,dx).addScaledVector(F,dz)
     for(const o of obstacles){const gap=dist(foot,o);if(gap<width+.56)score+=(width+.56-gap)**2*70+2}
     for(const o of rocks){const gap=dist(foot,o.p),limit=width+o.r+.15;if(gap<limit)score+=(limit-gap)**2*145+4}
     const h=hill(foot.x,foot.z);if(h<-.12)score+=8+Math.max(0,-h-.12)*60
     if(Math.abs(foot.x)>9.0||Math.abs(foot.z)>8.5)score+=3
    }}
   for(const e of eligible)if(e!==victim&&dist(e.root.position,end)<1.2)score+=5
   if(!best||score<best.score)best={yaw,F,R,start,end,sgn,score}
  }
  const sideIndex=best.sgn>0?1:0;let {end,yaw,F}=best;const lead=horseModels[sideIndex],src=to.clone(),l=4.60
  // Match real forward anatomy, using actual skinned mesh closest to the
  // target torso's height. Rehearsal changes the route endpoint, not damage.
  for(let iter=0;iter<2;iter++){
   rigPose(end,yaw,CHARIOT_CONTACT247,0,l,0,.95)
   const tip=lead.actor.contactPoint(V()),band=positions(lead.m).filter(p=>p.dot(F)>tip.dot(F)-.7)
   const candidate=band.sort((a,b)=>Math.abs(a.y-src.y)-Math.abs(b.y-src.y)||b.dot(F)-a.dot(F))[0]??tip
   end.x+=src.x-candidate.x;end.z+=src.z-candidate.z;end.y=hill(end.x,end.z)
  }
  const start=end.clone().addScaledVector(F,-4.60);start.y=hill(start.x,start.z)
  let rockClearance=Infinity,allyClearance=Infinity
  for(let k=0;k<=24;k++){const p=start.clone().lerp(end,k/24);for(const [dx,dz,width]of footprint){
   const foot=p.clone().addScaledVector(best.R,dx).addScaledVector(F,dz)
   for(const o of rocks)rockClearance=Math.min(rockClearance,dist(foot,o.p)-width-o.r)
   for(const o of obstacles)allyClearance=Math.min(allyClearance,dist(foot,o)-width-.55)
  }}
  plan={...best,start,end,sideIndex,victim,eligible,targets:eligible.map(f=>({f,point:foeSocket(f)})),len:dist(start,end),rockClearance,allyClearance,rockCount:rocks.length}
  root.visible=true;active=true;points=[];primaryContact=null;frame(0);return plan
 }
 function frame(t,exact=false){
  if(!active||!plan||disposed)return;const a=plan,{start,end,yaw,F,R,len}=a,t0=1.62,t1=3.62,q0=clamp((t-t0)/(t1-t0)),move=smooth(q0),dest=start.clone().lerp(end,move)
  const lift=t<t0?3.5*(1-smooth(t/t0)):2.3*smooth((t-4.03)/.93),dis=len*move,speed=t<t0||t>t1?0:len*6*q0*(1-q0)/(t1-t0);
  root.visible=t>=.16&&t<CHARIOT_DUR247;cart.root.visible=t<4.97;horseModels.forEach(h=>h.actor.root.visible=t<4.97);for(const group of lines)for(const o of group)o.visible=t<4.97;rigPose(dest,yaw,t,lift,dis,speed,.95*smooth((t-2.65)/.97)*(1-smooth((t-t1)/.55)))
  tclock.value=t;const center=dest.clone().addScaledVector(F,1.45),v=Math.max(smooth(t/.34)*(1-smooth((t-1.63)/.74)),.66*smooth((t-3.95)/.42)*(1-smooth((t-4.75)/.35))),flare=smooth((t-.15)/.5)*(1-smooth((t-4.40)/.60));vortexFade.value=v;flameFade.value=flare
  show(vortex,v>.02);show([...hoofFire.flat(),...manes.flat(),...wheels,...tailFlames],flare>.02)
  for(let i=0;i<vortex.length&&v>.02;i++){const phase=i*TAU/vortex.length;updateRibbon247(vortex[i],(u,w)=>{const theta=phase+u*TAU*1.48+t*(1.85+i*.06)+(w-.5)*.21,radius=.48+u*2.6+.22*Math.sin(u*15+i+t*4)+(w-.5)*(.61+.72*u);return center.clone().add(V(Math.cos(theta)*radius,.03+u*6.7+.16*Math.sin(theta*2)+(w-.5)*(.72+.78*u),Math.sin(theta)*radius))})}
  for(const [i,h]of horseModels.entries()){
   const head=h.head.getWorldPosition(V()),chest=h.chest.getWorldPosition(V()),hip=h.hips.getWorldPosition(V())
   const feet=h.actor.footReport()
   if(flare>.02){for(let j=0;j<4;j++){const p=feet[j].actualToe;updateRibbon247(hoofFire[i][j],(u,w)=>{const n=Math.sin(u*7+t*10+j+i),wd=(w-.5)*.48*Math.sin(Math.PI*u*.91);return p.clone().addScaledVector(F,-.70*u-.15*n*u).addScaledVector(R,wd+.055*n).addScaledVector(Y,.10+u*.68+.07*n+(w-.5)*.11)})}
    for(let j=0;j<5;j++){const a=head.clone().lerp(chest,j*.19);a.addScaledVector(F,-.22).addScaledVector(Y,.32+.14*Math.sin(j*.7));updateRibbon247(manes[i][j],(u,w)=>{const n=Math.sin(u*5.8+t*8+j),wd=(w-.5)*(.42-.26*u);return a.clone().addScaledVector(F,-.80*u-.15*n*u).addScaledVector(R,wd+.075*n).addScaledVector(Y,.48*u+.13*n+(w-.5)*.22)})}
    const tail=boneOf(h.actor.rig,/^tail2$/)?.getWorldPosition(V())??hip;
    updateRibbon247(tailFlames[i],(u,w)=>{const n=Math.sin(t*9+u*8+i),width=(w-.5)*(.38-.20*u);return tail.clone().addScaledVector(F,-.94*u).addScaledVector(R,width+.13*n*u).addScaledVector(Y,.12+.54*u+.11*n)})
   }
  }
  if(flare>.02)for(let i=0;i<2;i++){const p=cart.wheels[i].getWorldPosition(V());updateRibbon247(wheels[i],(u,w)=>{const theta=u*TAU+t*4,r=cart.radius*(1+.16*Math.sin(theta*5+t*9))+(w-.5)*.17;return p.clone().addScaledVector(F,Math.sin(theta)*r).addScaledVector(Y,Math.cos(theta)*r+.02).addScaledVector(R,(w-.5)*.12+.045*Math.sin(theta*8))})}
  const hitTime=CHARIOT_CONTACT247,contacted=t>=hitTime-.000001
  if((exact||contacted)&&!points.length){points=a.eligible.map(foeSocket);primaryContact=horseModels[a.sideIndex].actor.contactPoint(V());const mesh=horseModels[a.sideIndex].m;
   // Nearest real skin vertex to the moving target contact socket.
   let score=Infinity;for(const p of positions(mesh)){const d=p.distanceToSquared(foeSocket(a.victim));if(d<score){score=d;primaryContact.copy(p)}}
  }
  const landing=.72*smooth((t-1.49)/.15)*(1-smooth((t-1.78)/.29)),shock=smooth((t-3.24)/.38)*(1-smooth((t-hitTime-.06)/.75));waveFade.value=Math.max(shock,landing);const fan=clamp((t-3.23)/(hitTime-3.23)),contactPoints=points.length?points:a.eligible.map(foeSocket)
  for(let i=0;i<impact.length;i++){const vis=shock>.02&&i<contactPoints.length;show(impact[i],vis);if(!vis)continue;const dst=contactPoints[i],from=primaryContact??horseModels[a.sideIndex].actor.contactPoint(V()),dir=dst.clone().sub(from);for(let j=0;j<2;j++)updateRibbon247(impact[i][j],(u,w)=>{const p=from.clone().addScaledVector(dir,u*fan);p.addScaledVector(Y,Math.sin(Math.PI*u)*(.33+.15*j)+(w-.5)*(.56*(1-u)+.17));p.addScaledVector(R,Math.sin(u*8+t*12+j)*.12*Math.sin(Math.PI*u));return p})}
  const shockCenter=shock>landing?(primaryContact??horseModels[a.sideIndex].actor.contactPoint(V())):center,age=shock>landing?clamp((t-3.26)/.98):clamp((t-1.48)/.51)
  show(shocks,Math.max(shock,landing)>.02)
  if(Math.max(shock,landing)>.02)for(let i=0;i<shocks.length;i++)updateRibbon247(shocks[i],(u,w)=>{const theta=u*TAU+t*.3+i*.2,r=(.35+age*3.1)*(1+.065*Math.sin(theta*(5+i)))+(w-.5)*.32,y=.06+(w-.5)*(.46+.55*(1-age))+.23*Math.sin(theta*4+i)*Math.sin(Math.PI*age);
   const p=shockCenter.clone().add(V(Math.cos(theta)*r,0,Math.sin(theta)*r));p.y=hill(p.x,p.z)+Math.max(.045,y+.35*(1-age));return p})
  // Real contact origin and terrain at the footfall/impact, not a floating
  // blast in front of a modelless collision hull.
  corePos.copy(center).addScaledVector(F,1.28).addScaledVector(R,-.80);corePos.y=hill(center.x,center.z)+lift+2.40;light.position.copy(corePos);light.intensity=(v*12+flare*16+shock*22+landing*5)
  embers.visible=root.visible;for(let k=0;k<embers.count;k++){const theta=k*2.39996+t*(1.2+k%3*.3),r=(k%11)/11*2.3,spread=.4+v*2.4,drift=k%2===0;
    stamp.position.copy(corePos).add(V(Math.cos(theta)*r*spread,(drift?(k%17)/17*3.4:Math.abs(Math.sin(theta))*.75)-.74,Math.sin(theta)*r*spread));if(shock>.2&&contactPoints.length){stamp.position.copy(contactPoints[k%contactPoints.length]).addScaledVector(R,Math.sin(theta)*r).addScaledVector(F,Math.cos(theta)*r).addScaledVector(Y,r*.48)}
    stamp.rotation.set(theta*.4,theta,0);stamp.scale.setScalar(Math.max(.0001,(.018+.021*(k%7)/7)*Math.max(v,flare,shock)));stamp.scale.y*=1.8;stamp.updateMatrix();embers.setMatrixAt(k,stamp.matrix)
  }embers.instanceMatrix.needsUpdate=true
 }
 function frameCamera(camera,t,reduced=false){
  if(!active||!plan||!atState)return {cut:false,fog:0}
  const s=atState,v=smooth((t-.04)/.4)*(1-smooth((t-3.98)/1.10));if(v<.001)return {cut:false,fog:0}
  const oldPos=camera.position.clone(),oldRot=camera.quaternion.clone()
  // Frame the whole rig, not just center of the chariot. Use oriented real
  // asset extents and vertical/lateral safety margins on every aspect ratio.
  const front=s.F,side=s.R,aim=s.origin.clone().addScaledVector(front,1.64);aim.y=hill(aim.x,aim.z)+s.altitude+1.35+(t<1.44?.20:0)
  const spread=smooth((t-2.92)/.64),viewPoints=[]
  for(const x of [-1.37,1.37])for(const z of [-1.16, ahead+1.52])for(const y of [.03,2.65]){
   const p=s.origin.clone().addScaledVector(side,x).addScaledVector(front,z);p.y=hill(p.x,p.z)+s.altitude+y;viewPoints.push(p)
  }
  if(spread>.001){const middle=V();for(const f of plan.eligible)middle.add(f.root.position);middle.multiplyScalar(1/plan.eligible.length);middle.y+=.95;aim.lerp(middle,spread*.44);for(const f of plan.eligible){const p=f.root.position;for(const x of [-.54,.54])for(const y of [.05,f.boss224?2.3:1.85])viewPoints.push(aim.clone().lerp(p.clone().addScaledVector(side,x).addScaledVector(Y,y),spread))}}
  const direction=side.clone().multiplyScalar(lerp(-.93,-.84,spread)).addScaledVector(front,.36).addScaledVector(Y,lerp(.42,.68,spread)).normalize(),right=Y.clone().cross(direction).normalize(),up=direction.clone().cross(right).normalize(),tan=Math.tan(T.MathUtils.degToRad(camera.fov*.5)),wx=tan*camera.aspect*.80,wy=tan*.60
  let distance=camera.aspect<.8?18.0:9.7
  for(const p of viewPoints){const rel=p.clone().sub(aim),d=rel.dot(direction);distance=Math.max(distance,d+Math.abs(rel.dot(right))/wx,d+Math.abs(rel.dot(up))/wy)}
  camera.position.copy(aim).addScaledVector(direction,distance);camera.lookAt(aim)
  const rate=reduced?Math.min(.80,v):v;camera.position.lerpVectors(oldPos,camera.position,rate);camera.quaternion.copy(oldRot.slerp(camera.quaternion,rate));camera.updateMatrixWorld(true)
  return {cut:v>.42&&t<3.45,fog:Math.max(0,camera.position.distanceTo(aim)-oldPos.distanceTo(aim))}
 }
 function finish(){active=false;root.visible=false;light.intensity=0;points=[];primaryContact=null;atState=null;plan=null;air.height=0}
 function dispose(){if(disposed)return;finish();disposed=true;for(const h of horseModels)h.actor.dispose();cart.dispose();root.removeFromParent();resources.forEach(r=>r.dispose());embers.dispose?.()}
 finish();return{root,cart,horseModels,begin,frame,frameCamera,finish,dispose,get contactPoints(){return points},get primaryContact(){return primaryContact},get plan(){return plan},get transform(){return atState},spacing,ahead}
}
