// Elijah's approved rig and concept-based staff. A visual-only controller. All
// damage, protection gates, gauge and rewards belong to the canonical Story act.
import * as T from 'three'
import {createFireChariot247} from './elijahChariot247.js'
import {CHARIOT_CONTACT247,CHARIOT_DUR247} from './elijahChariotContract247.js'
import {ALLY_STANCE209} from './battleView207.js'
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z), Q=()=>new T.Quaternion(), Y=V(0,1,0),TAU=Math.PI*2
const sat=t=>Math.max(0,Math.min(1,t)),ease=t=>(t=sat(t),t*t*(3-2*t)),band=(t,a,b,c,d)=>ease((t-a)/(b-a))*(1-ease((t-c)/(d-c))),wp=o=>o.getWorldPosition(V())
const key=n=>n.toLowerCase().replace(/[^a-z0-9]/g,'').replace(/^.*(?:mixamorig\d*|armature|bip01)/,'')
const poseQ=(o,q)=>{o.quaternion.copy(o.parent.getWorldQuaternion(Q()).invert().multiply(q));o.updateWorldMatrix(false,true)}
function aim(o,t,d){const from=wp(t).sub(wp(o));if(from.lengthSq()&&d.lengthSq())poseQ(o,Q().setFromUnitVectors(from.normalize(),d.clone().normalize()).multiply(o.getWorldQuaternion(Q())))}
function twist(o,axis,ang){poseQ(o,Q().setFromAxisAngle(axis,ang).multiply(o.getWorldQuaternion(Q())))}
function arm([a,b,h],end,pole){const p=wp(a),l=wp(b).distanceTo(p),m=wp(h).distanceTo(wp(b)),u=end.clone().sub(p),d=T.MathUtils.clamp(u.length(),Math.abs(l-m)+.002,l+m-.005);u.normalize();const side=pole.clone().sub(p);side.addScaledVector(u,-side.dot(u)).normalize();const x=(l*l-m*m+d*d)/(2*d);aim(a,b,u.clone().multiplyScalar(x).addScaledVector(side,Math.sqrt(Math.max(0,l*l-x*x))));aim(b,h,p.addScaledVector(u,d).sub(wp(b)))}
export const ELIJAH_HEIGHT247=2.49,ELIJAH_KIT247=Object.freeze(['지팡이의 불씨','갈멜산을 덮는 불','닫힌 하늘','불수레의 승천']),DUR247=[1.46,2.13,2.30,CHARIOT_DUR247],HIT247=[.90,1.18,1.30,CHARIOT_CONTACT247],RELEASE247=.39
export const ELIJAH_ICONS247=['<path d="M11 42l18-27m-1 2c-6-8 3-10 2-15 8 6 1 10 7 9 4 7-3 13-9 6Z"/>','<path d="M4 18c0-5 3-8 8-8 3-7 13-8 17-1 8-4 15 2 15 9ZM12 24l-4 13 10-10m7-3-3 15 9-13m8-2-4 12"/>','<path d="M9 11h30M7 18h34M25 26l-6 7 6 2-8 9M29 31l6 3 6-1M16 36l-7-2-6 3"/>','<path d="M4 26h15l5-12 6-4 7 7-4 8 9 2-5 7H20L8 29m2 5a6 6 0 1 0 12 0 6 6 0 0 0-12 0ZM21 12l-6-7 1 10-6-3 2 9"/>']
const pointOf=(foe)=>foe.plantImpact223?.(V())??foe.root.position.clone().addScaledVector(Y,foe.castHeight??1)
// A tapered, continuous faceted cut branch rather than a stack of capped rods.
function trunk(points,radii,sides=11,flame=false){let pos=[],col=[],idx=[];for(let j=0;j<points.length;j++){const p=points[j],v=j/(points.length-1);for(let i=0;i<sides;i++){const a=TAU*i/sides+(flame?.7*v:.07*Math.sin(j*.66)),r=radii[j]*(1+.09*Math.sin(i*9.9+.16*j)),x=Math.cos(a)*r,z=Math.sin(a)*r;
 pos.push(p.x+x,p.y,p.z+z);const shade=.85+.13*Math.cos(a*4+.13*j);const c=flame?new T.Color().setRGB(1,Math.max(.06,.96-1.1*v),Math.max(.008,.35-.68*v)):new T.Color().setRGB(.26*shade+.06*v,.113*shade+.035*v,.044*shade+.012*v);col.push(c.r,c.g,c.b)
 if(j){const a0=(j-1)*sides+i,b=(j-1)*sides+(i+1)%sides,c0=b+sides,d=a0+sides;idx.push(a0,d,b,b,d,c0)}}}
 for(let i=1;i<sides-1;i++)idx.push(0,i,i+1,(points.length-1)*sides,(points.length-1)*sides+i+1,(points.length-1)*sides+i)
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setIndex(idx);g.computeVertexNormals();return g}
// Cell boundaries resemble drought-baked clay. Each target gets a different
// deterministic sheet; no circle indicator, radial spokes or per-frame rebuild.
function dryFissures(seed){
 let v=(seed+1)*17737;const rnd=()=>((v=(1664525*v+1013904223)>>>0)/4294967296),cells=[]
 for(let z=0;z<3;z++)for(let x=0;x<3;x++)cells.push([(x-1)*.55+(rnd()-.5)*.38,(z-1)*.55+(rnd()-.5)*.38])
 const boundary=Array.from({length:14},(_,j)=>{const a=j*TAU/14,r=.74+.065*rnd();return [Math.cos(a)*r,Math.sin(a)*r]})
 function clipped(poly,nx,nz,c){
  const out=[];for(let j=0;j<poly.length;j++){const a=poly[j],b=poly[(j+1)%poly.length],u=a[0]*nx+a[1]*nz-c,w=b[0]*nx+b[1]*nz-c
   if(u<=0)out.push(a);if((u<0)!==(w<0)){const t=u/(u-w);out.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}}return out}
 const pos=[],ids=new Set()
 for(let i=0;i<cells.length;i++){let poly=boundary;const [x,z]=cells[i];for(let j=0;j<cells.length;j++){if(i===j)continue;const [a,b]=cells[j];poly=clipped(poly,a-x,b-z,(a*a+b*b-x*x-z*z)/2)}
  for(let j=0;j<poly.length;j++){const a=poly[j],b=poly[(j+1)%poly.length],dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz);if(l<.05||Math.hypot((a[0]+b[0])/2,(a[1]+b[1])/2)>.67)continue
   const id=[a,b].map(q=>q.map(n=>n.toFixed(3)).join(',')).sort().join('/');if(ids.has(id))continue;ids.add(id);const nx=dz/l,nz=-dx/l,r=.010+.009*rnd(),jog=(rnd()-.5)*.10;const m=[(a[0]+b[0])/2+nx*jog,(a[1]+b[1])/2+nz*jog]
   for(const [s,e]of [[a,m],[m,b]]){pos.push(s[0]+r*nx,.004,s[1]+r*nz,s[0]-r*nx,.004,s[1]-r*nz,e[0]-r*nx,.004,e[1]-r*nz,s[0]+r*nx,.004,s[1]+r*nz,e[0]-r*nx,.004,e[1]-r*nz,e[0]+r*nx,.004,e[1]+r*nz)}
  }}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));return g
}
export function createElijah247(scene,hero,model,hill=()=>0,{poseOnly=false,compact=false,chariotModels=null,allies=[]}={}){
 if(!model?.scene||!hero?.root)throw Error('Approved Elijah model required')
 const chariot=poseOnly?null:createFireChariot247(scene,chariotModels,hill,{allies,compact});const root=hero.root,home=root.position.clone(),mount=new T.Group(),rig=model.scene,bones=new Map(),rest=[],res=[],own=x=>(res.push(x),x),mesh=(g,m,parent)=>{const o=new T.Mesh(g,m);parent.add(o);return o}
 root.add(mount);mount.add(rig);rig.rotation.y=0;mount.name='Elijah247 / approved skin'
 rig.traverse(o=>{if(o.isBone){bones.set(key(o.name),o);rest.push([o,o.quaternion.clone()])}if(o.isMesh){o.castShadow=!poseOnly;o.frustumCulled=false}})
 const G=n=>bones.get(n.toLowerCase()),arms=['Left','Right'].map(s=>['Arm','ForeArm','Hand'].map(k=>G(s+k))),hand=G('RightHand'),fingers=['Index','Middle','Ring','Pinky','Thumb'].map(f=>[1,2,3].map(k=>G('RightHand'+f+k))),chest=G('Spine2'),head=G('Head')
 if(bones.size!==52||!rig.getObjectByProperty('isSkinnedMesh',true)||![...arms.flat(),...fingers.flat(),chest,head].every(Boolean))throw Error('Elijah rig mismatch')
 root.updateMatrixWorld(true);let b=new T.Box3().setFromObject(rig,true);mount.scale.setScalar(ELIJAH_HEIGHT247/(b.max.y-b.min.y));root.updateMatrixWorld(true);b=new T.Box3().setFromObject(rig,true);const hip=wp(G('Hips'));mount.position.add(V(home.x-hip.x,home.y-b.min.y,home.z-hip.z));root.updateMatrixWorld(true)
 const front=Y.clone().cross(wp(arms[1][0]).sub(wp(arms[0][0])).setY(0).normalize()),neutral=Math.atan2(front.x,front.z),staff=new T.Group();root.add(staff);staff.name='Elijah / hand-fitted fire staff'
 const wood=own(new T.MeshStandardMaterial({vertexColors:true,roughness:.91})),copper=own(new T.MeshStandardMaterial({color:0xab6340,metalness:.64,roughness:.45})),leather=own(new T.MeshStandardMaterial({color:0x613620,roughness:.93}))
 const shaft=[V(.045,-1.43,.04),V(.025,-.98,.03),V(-.036,-.60,-.012),V(.008,-.29,0),V(0,0,0),V(.021,.23,.002),V(-.015,.56,.02),V(-.045,.83,.028),V(-.092,1.02,.045),V(-.08,1.15,.06)];mesh(own(trunk(shaft,[.018,.025,.032,.034,.034,.035,.041,.055,.046,.016])),wood,staff).castShadow=true
 mesh(own(trunk([V(-.047,.83,.024),V(.043,.89,-.012),V(.076,1.04,-.018),V(.056,1.12,-.017)],[.041,.037,.023,.008],8)),wood,staff)
 for(const [y,r,w,m,x,z] of [[-.08,.039,.058,leather,0,0],[0,.038,.067,leather,0,0],[.08,.038,.045,leather,.004,0],[.73,.047,.043,copper,-.032,.026],[.785,.051,.024,copper,-.04,.025],[-.23,.037,.028,copper,0,0]]){mesh(own(new T.CylinderGeometry(r,r*.97,w,12)),m,staff).position.set(x,y,z)}
 const nozzle=new T.Object3D();nozzle.name='Elijah / true fire socket';nozzle.position.set(-.017,1.105,.017);staff.add(nozzle)
 const flameG=own(trunk([V(0,0,0),V(.015,.18,0),V(-.07,.42,.035),V(.05,.71,0),V(-.06,1.02,.03)],[.055,.236,.166,.088,.001],9,true)),fire=own(new T.MeshBasicMaterial({vertexColors:true,toneMapped:false,side:T.DoubleSide})),core=own(new T.MeshBasicMaterial({color:0xffdb72,toneMapped:false})),coal=own(new T.MeshBasicMaterial({color:0xff9536,toneMapped:false})),dust=own(new T.MeshBasicMaterial({color:0xf3c883,transparent:true,opacity:.75,depthWrite:false})),crack=own(new T.MeshBasicMaterial({color:0x492513,side:T.DoubleSide}))
 // Fire is actual tapered volumes. Translucent hot cores and scrolling
 // turbulence break up the silhouette instead of opaque orange polygons.
 const flameClock={value:0};fire.transparent=true;fire.depthWrite=false;fire.onBeforeCompile=sh=>{
  sh.uniforms.elijahTime247=flameClock
  sh.vertexShader=sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vElijah247; varying vec3 vNormal247; varying vec3 vView247; uniform float elijahTime247;')
   .replace('#include <begin_vertex>', '#include <begin_vertex>\nvElijah247=position; vNormal247=normalMatrix*normal; vView247=-(modelViewMatrix*vec4(position,1.)).xyz; float h=clamp(position.y,0.,1.); transformed.xz+=h*h*.055*vec2(sin(8.*h-elijahTime247*8.+position.z*4.),cos(7.*h-elijahTime247*6.+position.x*5.));')
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vElijah247; varying vec3 vNormal247; varying vec3 vView247; uniform float elijahTime247;')
   .replace('#include <color_fragment>', '#include <color_fragment>\nfloat h=clamp(vElijah247.y,0.,1.); float n=.5+.5*sin(13.*h-elijahTime247*11.+13.*vElijah247.x+1.7*sin(8.*vElijah247.z+elijahTime247*3.));float face=abs(dot(normalize(vNormal247),normalize(vView247)));float core247=smoothstep(.02,.94,face)*(1.-smoothstep(.10,.98,h));diffuseColor.rgb=mix(vec3(1.3,.095,.008),vec3(1.85,1.18,.33),clamp(.21+.68*core247+.24*n-.24*h,0.,1.));diffuseColor.a=clamp((.40+.55*face+.11*n)*(1.-.30*h),.18,.98);')
 };fire.customProgramCacheKey=()=> 'elijahFire247-v1';
 const haloData=new Uint8Array(32*32*4);for(let y=0;y<32;y++)for(let x=0;x<32;x++){const i=(32*y+x)*4,r=Math.hypot((x-15.5)/15.5,(y-15.5)/15.5);haloData[i]=haloData[i+1]=haloData[i+2]=255;haloData[i+3]=r>=1?0:Math.round(190*(1-r)**2.3)}
 const haloMap=own(new T.DataTexture(haloData,32,32,T.RGBAFormat));haloMap.magFilter=T.LinearFilter;haloMap.needsUpdate=true
 const haloMat=own(new T.SpriteMaterial({map:haloMap,color:0xff8b36,transparent:true,opacity:.40,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false}))
 function glow(host,size,y){const sp=new T.Sprite(haloMat);sp.position.y=y;sp.scale.set(size,size,1);host.add(sp)}
 function tongues(host,seed){
  const list=[];for(let i=0;i<3;i++){const a=seed+i*2.39996,x=Math.cos(a),z=Math.sin(a),g=own(trunk([V(0,.04,0),V(.09*x,.20,.09*z),V(.28*x,.41,.23*z),V(.36*x-.11,.61,.26*z),V(.28*x+.075,.84+.08*i,.25*z-.07)],[.065,.114,.088,.043,.001],7,true)),lick=mesh(g,fire,host);list.push(lick)}return list
 }
 const pilot=mesh(flameG,fire,nozzle);tongues(pilot,1.4);glow(pilot,1.25,.27); const fx=new T.Group();scene.add(fx);fx.name='Elijah / bounded cast geometry';const projectile=mesh(flameG,fire,fx),kern=mesh(flameG,core,projectile);kern.scale.set(.54,.72,.52);tongues(projectile,.62);glow(projectile,1.15,.28);const seedG=own(new T.IcosahedronGeometry(1,0)),sparks=new T.InstancedMesh(seedG,coal,compact?28:48);sparks.frustumCulled=false;fx.add(sparks)
 const pools=Array.from({length:poseOnly?0:6},(_,k)=>{const gr=new T.Group();fx.add(gr);const outer=mesh(flameG,fire,gr),inner=mesh(flameG,core,gr),scar=new T.Group(),wake=mesh(own(new T.RingGeometry(.87,1,30)),dust,gr);gr.add(scar);wake.rotation.x=-Math.PI/2
  mesh(own(dryFissures(k)),crack,scar)
  glow(outer,1.35,.29);const tongues247=tongues(outer,k*.73),plate=mesh(own(new T.CircleGeometry(1,21)),own(new T.MeshBasicMaterial({color:k%2?0xa98046:0xb08755,transparent:true,opacity:.50,depthWrite:false,side:T.DoubleSide})),gr)
  plate.rotation.x=-Math.PI/2;const at=plate.geometry.attributes.position;for(let j=1;j<at.count;j++){const a=Math.atan2(at.getY(j),at.getX(j)),r=.89+.065*Math.sin(a*4+k)+.037*Math.cos(a*7+.8*k);at.setXY(j,r*Math.cos(a),r*Math.sin(a))}at.needsUpdate=true
  return{gr,outer,inner,scar,wake,plate,tongues247}});const stamp=new T.Object3D(),launch=V(),headPos=V(),contactPoints=[],grip=V();let a=null,done=false,hit=false
 hero.castHeight=1.6;root.userData.counterTorsoRadius215=.14
 function pose(yaw,t,kind=-1){flameClock.value=t;for(const [b,q]of rest)b.quaternion.copy(q);mount.rotation.y=yaw-neutral;root.updateWorldMatrix(true,true);const f=V(Math.sin(yaw),0,Math.cos(yaw)),r=f.clone().cross(Y),p=(x,y,z)=>home.clone().addScaledVector(r,x).addScaledVector(Y,y).addScaledVector(f,z)
  const push=kind===0?band(t,.08,.39,.86,1.4):0,call=kind===1?band(t,.06,.72,1.32,2.08):kind===3?band(t,.07,.75,2.80,4.9):0,dry=kind===2?band(t,.08,.85,1.50,2.23):0
  twist(chest,r,.009*Math.sin(t*2)-.075*call+.065*push);twist(head,r,-.11*call-.04*dry)
  arm(arms[1],p(.43+.05*call,1.40+.39*push+.54*call+.11*dry,.26+.39*push+.1*call),p(.80,1.33+.43*call,-.12));arm(arms[0],p(-.36-.16*call-.26*dry,1.20+.89*call+.45*dry+.10*push,.11+.22*call+.31*dry),p(-.80,1.37+.41*call,-.12))
  const [idx,mid,ring,pinky,thumb]=fingers;let axis=wp(idx[0]).sub(wp(pinky[0])).normalize(),wanted=Y.clone().multiplyScalar(1-.83*push).addScaledVector(f,.14+.92*push-.32*call).addScaledVector(r,.12).normalize();poseQ(hand,Q().setFromUnitVectors(axis,wanted).multiply(hand.getWorldQuaternion(Q())))
  axis=wp(idx[0]).sub(wp(pinky[0])).normalize();const long=wp(mid[0]).sub(wp(hand));long.addScaledVector(axis,-long.dot(axis)).normalize();const underside=axis.clone().cross(long).normalize();grip.copy(wp(mid[0])).addScaledVector(long,-.023).addScaledVector(underside,.048)
  // Wrap the four knuckles toward the shaft; no bone translation, stretching or generic walk.
  for(const chain of [idx,mid,ring,pinky]){aim(chain[0],chain[1],long.clone().multiplyScalar(.51).addScaledVector(underside,.86));aim(chain[1],chain[2],long.clone().multiplyScalar(-.73).addScaledVector(underside,.68));twist(chain[2],axis,.37)}
  aim(thumb[0],thumb[1],grip.clone().sub(wp(thumb[0])).addScaledVector(axis,.038));aim(thumb[1],thumb[2],grip.clone().sub(wp(thumb[1])).addScaledVector(long,.028))
  const dir=Q().setFromUnitVectors(Y,axis);staff.position.copy(root.worldToLocal(grip.clone()));staff.quaternion.copy(root.getWorldQuaternion(Q()).invert().multiply(dir));pilot.scale.set(.43+.044*Math.sin(t*13),.26+.03*Math.cos(t*9)+.08*call,.46);staff.updateWorldMatrix(true,true)
 }
 const parched=new T.Color(0xa79a72);let capturedAir=null
 function takeAir(){capturedAir={fog:scene.fog?.color,fogBase:scene.fog?.color.clone(),bg:scene.background?.isColor?scene.background:null,bgBase:scene.background?.isColor?scene.background.clone():null}}
 function air(q){const a=capturedAir;if(!a)return;if(a.fog&&scene.fog?.color===a.fog)a.fog.copy(a.fogBase).lerp(parched,q*.32);if(a.bg&&scene.background===a.bg)a.bg.copy(a.bgBase).lerp(parched,q*.27)}
 function restoreAir(){if(capturedAir){air(0);capturedAir=null}}
 function clear(){fx.visible=false;projectile.visible=sparks.visible=false;for(const p of pools)p.gr.visible=false}
 function idle(t=0){if(done)return;pose(ALLY_STANCE209,t);clear()}
 function begin(kind,enemy,targets=[]){if(done||!ELIJAH_KIT247[kind]||!enemy?.hp||kind===3&&!chariot)return null;const v=pointOf(enemy).sub(home);restoreAir();if(kind===2&&!poseOnly)takeAir();a={kind,enemy,yaw:Math.atan2(v.x,v.z),dur:DUR247[kind],contact:HIT247[kind],targets:kind?targets.filter(x=>x.hp&&(!x.boss224||x.storyAim234)): [enemy]};if(kind===3)chariot.begin(enemy,a.targets);hit=false;contactPoints.length=0;pose(a.yaw,RELEASE247,kind);launch.copy(wp(nozzle));frame(0);return a}
 function putSparks(center,t,sz,drought=false){sparks.visible=true;for(let i=0;i<sparks.count;i++){let c=center[i%center.length],theta=i*2.39996+t*(drought?.4:1.5),s=(i%7+.4)/7,rr=sz*(.34+s*.88);stamp.position.copy(c).add(V(Math.cos(theta)*rr,sz*(drought?.11:1)*(1.25-s),Math.sin(theta)*rr));stamp.rotation.set(0,theta,.35);stamp.scale.setScalar((.016+.016*s)*Math.min(1,sz*5));stamp.scale.y*=drought?.60:2.8;stamp.updateMatrix();sparks.setMatrixAt(i,stamp.matrix)}sparks.instanceMatrix.needsUpdate=true}
 function frame(t,exact=false){if(done||!a)return;const {kind:k,enemy,yaw,dur,contact}=a;t=Math.min(dur,Math.max(0,t));const turn=band(t,0,.23,dur-.34,dur),delta=Math.atan2(Math.sin(yaw-ALLY_STANCE209),Math.cos(yaw-ALLY_STANCE209));pose(ALLY_STANCE209+delta*turn,t,k);clear();if(poseOnly)return;if(k===3){chariot.frame(t,exact);if(exact||Math.abs(t-contact)<1e-7){hit=true;contactPoints.splice(0,contactPoints.length,...chariot.contactPoints.map(p=>p.clone()))}return}fx.visible=true
  if(k===2)air(band(t,.06,1.02,1.53,dur));const destinations=a.targets.map(pointOf);if(!destinations.length)return
  if(exact||Math.abs(t-contact)<1e-7){hit=true;contactPoints.splice(0,contactPoints.length,...destinations.map(p=>p.clone()))}
  const age=t-contact
  if(k===0){const target=pointOf(enemy),p=sat((t-RELEASE247)/(contact-RELEASE247));if(t>=RELEASE247&&age<=1e-8){headPos.copy(launch).lerp(target,p);headPos.y+=.105*Math.sin(Math.PI*p);projectile.visible=true;projectile.position.copy(headPos);projectile.quaternion.setFromUnitVectors(Y,launch.clone().sub(target).normalize());projectile.scale.set(.94,1.0,.87);const trail=[];for(let j=0;j<7;j++){const h=Math.max(0,p-.022*j),c=launch.clone().lerp(target,h);c.y+=.105*Math.sin(Math.PI*h);trail.push(c)}putSparks(trail,t,.12+.04*p)}if(age>=0){const q=sat(age/(dur-contact));if(q<1)putSparks([target],t,.15+.48*Math.sin(Math.PI*q))}return}
  if(k===1){for(const [i,target]of destinations.entries()){const p=pools[i],delay=.22+.055*(i%3),fall=ease((t-delay)/(contact-delay)),q=sat(age/(dur-contact)),from=target.clone().add(V(-1.20+i%2*.26,4.3+.3*(i%3),.25));p.gr.visible=t>=delay&&t<dur-.035;
    p.gr.position.copy(age<0?from.lerp(target,fall):target);p.outer.visible=p.inner.visible=true;p.plate.visible=p.scar.visible=p.wake.visible=false;const direction=age<0?V(-.24,1,.06).normalize():Y;p.outer.quaternion.setFromUnitVectors(Y,direction);p.inner.quaternion.copy(p.outer.quaternion);p.outer.scale.set(1.02*(1+.38*q),age<0?2.15:1.22*(1-q),.98);p.inner.scale.copy(p.outer.scale).multiplyScalar(.53);p.outer.rotateY(i+.32*Math.sin(t*9+i));for(let j=0;j<3;j++){const lick=p.tongues247[j];lick.scale.y=.74+.18*Math.sin(t*12+i+j)+.11*j} if(age>=0){p.wake.visible=true;p.wake.position.y=hill(target.x,target.z)-target.y+.035;p.wake.scale.setScalar(.10+.68*q);p.scar.visible=false}}
    if(age>=0&&age<.65)putSparks(destinations,t,.16+age*.85)
  }else{const q=band(t,.14,contact,1.66,dur);for(const [i,target]of destinations.entries()){const p=pools[i],floor=hill(target.x,target.z);p.gr.visible=q>.001;p.gr.position.set(target.x,floor+.045,target.z);p.outer.visible=p.inner.visible=false;p.wake.visible=false;p.scar.visible=p.plate.visible=true;p.plate.position.y=.001;p.plate.scale.set(.20+q*.90,.20+q*.92,.20+q*.90);p.plate.material.opacity=.53*q;p.scar.position.y=.016;p.scar.scale.setScalar(.18+1.18*q)}if(q>.05)putSparks(destinations.map(p=>V(p.x,hill(p.x,p.z)+.18,p.z)),t,q*.72,true)}
 }
 function finish(){a=null;hit=false;chariot?.finish();restoreAir();idle(0)}
 function react(t){if(t>=0&&t<.28)twist(chest,Y,.06*(1-t/.28)*Math.sin(t*22))}
 function terminal(win,t){pose(ALLY_STANCE209,t);if(!win)twist(chest,V(1,0,0),.20*ease(t/.56));clear()}
 function dispose(){if(done)return;done=true;chariot?.dispose();restoreAir();fx.removeFromParent();staff.removeFromParent();mount.removeFromParent();for(const v of res)v.dispose();sparks.dispose?.()}
 idle();return{mount,rig,home,chariot,staff,nozzle,grip,projectile,sparks,pools,contactPoints,launch,feet:[G('LeftFoot'),G('RightFoot')],hasContact:()=>hit,begin,frame,finish,idle,react,terminal,dispose}
}
export const ELIJAH_PHASE247=Object.freeze({name:'엘리야',skills:ELIJAH_KIT247,durations:DUR247,contacts:HIT247,create:createElijah247})
