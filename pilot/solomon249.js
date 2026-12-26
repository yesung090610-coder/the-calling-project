// Approved young Solomon, mobile rig + real throne seat and Temple assets.
// Only authoritative canonical Story code writes HP, gauges, buffs and rewards.
import * as T from 'three'
import {ALLY_STANCE209} from './battleView207.js'
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),Q=()=>new T.Quaternion(),UP=V(0,1),PI=Math.PI,TAU=PI*2
const sat=x=>Math.max(0,Math.min(1,x)),ease=x=>(x=sat(x),x*x*(3-2*x)),band=(t,a,b,c,d)=>ease((t-a)/(b-a))*(1-ease((t-c)/(d-c))),wp=o=>o.getWorldPosition(V())
const key=n=>n.toLowerCase().replace(/[^a-z0-9]/g,'').replace(/^.*(?:mixamorig\d*|armature|bip01)/,'')
function setQ(o,q){o.quaternion.copy(o.parent.getWorldQuaternion(Q()).invert().multiply(q));o.updateWorldMatrix(false,true)}
function aim(a,b,d){const from=wp(b).sub(wp(a));if(from.lengthSq()>1e-9&&d.lengthSq()>1e-9)setQ(a,Q().setFromUnitVectors(from.normalize(),d.clone().normalize()).multiply(a.getWorldQuaternion(Q())))}
function rotate(o,axis,a){setQ(o,Q().setFromAxisAngle(axis,a).multiply(o.getWorldQuaternion(Q())))}
function limb([a,b,h],end,pole){const p=wp(a),l=wp(b).distanceTo(p),m=wp(h).distanceTo(wp(b)),u=end.clone().sub(p),d=T.MathUtils.clamp(u.length(),Math.abs(l-m)+.002,l+m-.006);u.normalize();const s=pole.clone().sub(p);s.addScaledVector(u,-s.dot(u)).normalize();const x=(l*l-m*m+d*d)/(2*d);aim(a,b,u.clone().multiplyScalar(x).addScaledVector(s,Math.sqrt(Math.max(0,l*l-x*x))));aim(b,h,p.addScaledVector(u,d).sub(wp(b)))}
const impact=f=>f.plantImpact223?.(V())??f.root.position.clone().addScaledVector(UP,f.castHeight||.9)
const torso=a=>a.root.position.clone().addScaledVector(UP,1.25)
export const SOLOMON_HEIGHT249=2.40,SOLOMON_KIT249=Object.freeze(['왕의 인장','지혜의 간구','지혜의 판결','상아의 왕좌','성전의 영광']),SOLOMON_DUR249=[1.42,2.65,2.78,4.15,6.05],SOLOMON_HIT249=[.90,1.65,1.72,2.85,4.55]
export const SOLOMON_ICONS249=['<path d="M24 5l16 9v20l-16 9-16-9V14z M24 13l3 8 9 3-9 3-3 8-3-8-9-3 9-3z"/>','<path d="M24 5v16M15 10l9 11 9-11M6 29l12-4 6 7 6-7 12 4M10 39l14-7 14 7"/>','<path d="M24 5v34m-11 1h22M7 15h34M11 15L4 30h14L11 15m26 0l-7 15h14z"/>','<path d="M7 43h34M9 35h30v8M13 29v-9m22 9v-9M16 29v-17Q24 3 32 12v17M13 30h22v5"/>','<path d="M6 42h36M8 38h32V17L24 8 8 17z M15 21v14m18-14v14M20 38V26h8v12M24 3v4"/>']
export function createSolomon249(scene,hero,model,hill=()=>0,{allies=[],foes=[],poseOnly=false,compact=false,propModels=null}={}){
 if(!model?.scene||!hero?.root||!poseOnly&&![propModels?.temple,propModels?.seat,propModels?.lion].every(m=>m?.scene))throw Error('Solomon exact rig and 3D props required')
 const root=hero.root,home=root.position.clone(),rig=model.scene,mount=new T.Group(),bones=new Map(),rest=[],ownSet=new Set(),own=x=>(ownSet.add(x),x),fx=new T.Group();scene.add(fx);root.add(mount);mount.add(rig)
 rig.rotation.y=0;rig.traverse(o=>{if(o.isBone){bones.set(key(o.name),o);rest.push([o,o.position.clone(),o.quaternion.clone()])}if(o.isMesh){o.castShadow=!poseOnly;o.frustumCulled=false}})
 const bone=n=>bones.get(n.toLowerCase()),arms=['Left','Right'].map(s=>['Arm','ForeArm','Hand'].map(k=>bone(s+k))),hip=bone('hips'),chest=bone('spine2'),head=bone('head')
 if(bones.size!==72||![hip,chest,head,...arms.flat()].every(Boolean))throw Error('Solomon 72-joint approved rig required')
 root.updateWorldMatrix(true,true);let b=new T.Box3().setFromObject(rig,true);mount.scale.setScalar(SOLOMON_HEIGHT249/(b.max.y-b.min.y));root.updateWorldMatrix(true,true);b=new T.Box3().setFromObject(rig,true);const h=wp(hip);mount.position.add(V(home.x-h.x,home.y-b.min.y,home.z-h.z));root.updateWorldMatrix(true,true)
 const neutral=Math.atan2(...(()=>{const f=UP.clone().cross(wp(arms[1][0]).sub(wp(arms[0][0])).setY(0).normalize());return[f.x,f.z]})()),base=mount.position.clone()
 const getMaterial=(color,opts={})=>own(new T.MeshStandardMaterial({color,roughness:.39,metalness:.75,...opts})),gold=getMaterial(0xe1aa49),ivory=getMaterial(0xf1dfbc,{metalness:.05,roughness:.46}),blue=getMaterial(0x223c68,{metalness:.35}),glow=own(new T.MeshBasicMaterial({color:0xffcf72,transparent:true,opacity:.9,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false})),white=own(new T.MeshBasicMaterial({color:0xfff2b9,transparent:true,opacity:.86,depthWrite:false,toneMapped:false})),beamMat=own(new T.MeshBasicMaterial({color:0xffba4f,transparent:true,opacity:.17,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,toneMapped:false}))
 const box=own(new T.BoxGeometry(1,1,1)),cyl=own(new T.CylinderGeometry(1,1,1,24)),sphere=own(new T.SphereGeometry(1,16,10)),tor=own(new T.TorusGeometry(1,.048,8,48)),cone=own(new T.ConeGeometry(1,1,20)),beamGeo=own(new T.CylinderGeometry(.36,1,1,32,1,true)),mesh=(g,m,p=fx)=>{const o=new T.Mesh(g,m);p.add(o);return o},group=(p=fx)=>{const o=new T.Group();p.add(o);return o}
 const block=(p,size,pos,m=ivory)=>{const o=mesh(box,m,p);o.scale.set(...size);o.position.set(...pos);o.castShadow=!poseOnly;return o}
 const ring=(p,m=glow)=>{const o=mesh(tor,m,p);o.rotation.x=-PI/2;return o}
 const seal=group(),stampMesh=mesh(cyl,gold,seal);stampMesh.rotation.x=PI/2;stampMesh.scale.set(.22,.045,.22);const sealRim=mesh(tor,white,seal);sealRim.scale.setScalar(.24);for(let i=0;i<8;i++){const n=mesh(box,white,seal);n.scale.set(.025,.075,.025);const a=i*TAU/8;n.position.set(.12*Math.cos(a),.12*Math.sin(a),.035);n.rotation.z=a}const core=mesh(sphere,white,seal);core.scale.setScalar(.065)
 const scales=group(),shaft=mesh(cyl,gold,scales);shaft.scale.set(.085,2.4,.085);shaft.position.y=1.20;const baseDisk=mesh(cyl,gold,scales);baseDisk.scale.set(.38,.10,.38);baseDisk.position.y=.05;const beam=group(scales);beam.position.y=2.3;block(beam,[2.20,.10,.11],[0,0,0],gold)
 for(const sign of [-1,1]){const pan=group(beam);pan.position.set(sign*1.03,-.70,0);const cup=mesh(cone,gold,pan);cup.rotation.z=PI;cup.scale.set(.37,.13,.37);for(let i=0;i<3;i++){const a=i*TAU/3,from=V(.29*Math.sin(a),.08,.29*Math.cos(a)),to=V(0,.70,0),rod=mesh(cyl,gold,pan);rod.position.copy(from.clone().lerp(to,.5));rod.quaternion.setFromUnitVectors(UP,to.clone().sub(from).normalize());rod.scale.set(.013,from.distanceTo(to),.013)}}
 const verdict=group();const blade=mesh(own(new T.CylinderGeometry(0,.14,1.45,4)),getMaterial(0xf7e7bc,{metalness:.9}),verdict);blade.rotation.z=PI;blade.position.y=.8;block(verdict,[.56,.09,.14],[0,1.58,0],gold);const grip=mesh(cyl,blue,verdict);grip.scale.set(.06,.33,.06);grip.position.y=1.78;mesh(sphere,gold,verdict).position.set(0,1.98,0)
 const throne=group(),temple=group(),steps=[],statues=[],propOwned=[]
 function fitted(asset,parent,size,xyz){const o=asset.scene;parent.add(o);o.updateWorldMatrix(true,true);const b=new T.Box3().setFromObject(o,true),s=b.getSize(V()),center=b.getCenter(V());o.scale.set(size[0]/s.x,size[1]/s.y,size[2]/s.z);o.position.set(xyz[0]-center.x*o.scale.x,xyz[1]-b.min.y*o.scale.y,xyz[2]-center.z*o.scale.z);o.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true}if(m.geometry)propOwned.push(m.geometry);if(m.material)for(const mat of Array.isArray(m.material)?m.material:[m.material]){propOwned.push(mat);for(const tex of Object.values(mat))if(tex?.isTexture)propOwned.push(tex)}});return o}
 let templeMesh=null,templeSun=null;const templeStage=group(),altarFire=group(templeStage),flameParts=[];const LAYER=23;let templeLens=null
 if(!poseOnly){
  // Exactly six rises; each landing carries one gold lion on each side.
  const width=4.8,rise=.34,depth=.65,back=-1.70
  for(let j=0;j<6;j++){const h=(j+1)*rise,z=back+depth*(6-j)/2,step=block(throne,[width,h,(6-j)*depth],[0,h/2,z]);steps.push(step)
   // gold trim is a separate inlaid border on each tread's front riser.
   block(throne,[width,.055,.045],[0,h-.035,back+(6-j)*depth+.015],gold)
   for(const sign of [-1,1]){const pedestal=block(throne,[.54,.10,.51],[sign*2.04,h+.05,back+(6-j-.5)*depth],gold)
    const src=propModels.lion.scene.clone(true),g=group(throne);src.traverse(m=>{if(m.isMesh){m.castShadow=true;propOwned.push(m.geometry,m.material)}});g.add(src);src.updateWorldMatrix(true,true);const b=new T.Box3().setFromObject(src,true),ss=b.getSize(V()),c=b.getCenter(V());src.scale.setScalar(.64/Math.max(ss.x,ss.z));src.position.set(-c.x*src.scale.x,-b.min.y*src.scale.y,-c.z*src.scale.z);g.position.set(sign*2.04,h+.10,pedestal.position.z);g.rotation.y=0;statues.push(g)
   }
  }
  block(throne,[width,6*rise,2.25],[0,3*rise,back-1.125]);block(throne,[width,.055,2.25],[0,6*rise-.027,back-1.125],gold);fitted(propModels.seat,throne,[4.65,3.05,2.25],[0,6*rise,back-1.125])
  // 1 Kings 6: principal house 60:20:30 cubits, 10-cubit entrance porch.
  // Full house and attached wings include added width; stylized exact height
  // 13.5m and length 31.5m (0.45 m/cubit), not a literal excavated reconstruction.
  templeMesh=fitted(propModels.temple,temple,[20.0,13.5,31.5],[0,0,0])
  // Separate, fully rendered cinematic layer. Never point the original Eden
  // terrain camera beyond its 90m frustum/horizon mesh.
  // An independent luminous courtyard, textured limestone / sand and
  // atmospheric distant ridgelines instead of exposing the Eden sky skirt.
  const pixels=new Uint8Array(128*128*4)
  for(let y=0;y<128;y++)for(let x=0;x<128;x++){let i=4*(y*128+x),hash=Math.sin(x*127.1+y*311.7)*43758.5453,d=(hash-Math.floor(hash)-.5)*.095+Math.sin(x*.19+y*.11)*Math.cos(y*.17-x*.05)*.035;pixels.set([Math.round(204*(1+d)),Math.round(184*(1+d)),Math.round(144*(1+d)),255],i)}
  const sand=own(new T.DataTexture(pixels,128,128,T.RGBAFormat));sand.wrapS=sand.wrapT=T.RepeatWrapping;sand.repeat.set(38,38);sand.magFilter=T.LinearFilter;sand.minFilter=T.LinearFilter;sand.colorSpace=T.SRGBColorSpace;sand.needsUpdate=true
  const hills=own(new T.PlaneGeometry(250,250,44,44));hills.rotateX(-PI/2);const hp=hills.attributes.position
  for(let i=0;i<hp.count;i++){const x=hp.getX(i),z=hp.getZ(i),r=Math.hypot(x,z);hp.setY(i,-.06+ease((r-42)/36)*Math.max(0,8+7*Math.sin(x*.071+z*.032)*Math.cos(z*.072)+4*Math.sin(x*.13-z*.09)))}
  hills.computeVertexNormals();const ground=mesh(hills,getMaterial(0xd8c7a7,{map:sand,metalness:0,roughness:1}),templeStage);ground.receiveShadow=true
  const sky=mesh(own(new T.SphereGeometry(180,40,24)),own(new T.ShaderMaterial({side:T.BackSide,depthWrite:false,vertexShader:'varying vec3 vDir;void main(){vDir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec3 vDir;void main(){vec3 d=normalize(vDir);float e=max(d.y,0.);vec3 c=mix(vec3(.96,.85,.65),vec3(.51,.70,.85),pow(e,.52));float clouds=sin(d.x*20.+d.z*7.+sin(d.y*23.))*sin(d.z*15.+d.x*5.);c=mix(c,vec3(1.,.94,.79),smoothstep(.55,.98,clouds)*.15*(1.-e));gl_FragColor=vec4(c,1.);}`})),templeStage);sky.renderOrder=-100

  for(let i=0;i<13;i++)for(let j=0;j<5;j++)block(templeStage,[1.85,.11,1.85],[(j-2)*1.93,-.005,17+i*1.93],ivory)
  const altar=group(templeStage);altar.position.set(0,0,21.0);block(altar,[4.8,.6,4.8],[0,.3,0],ivory);block(altar,[3.1,1.75,3.1],[0,1.275,0],gold);block(altar,[3.5,.17,3.5],[0,2.22,0],gold)
  const flameGold=own(new T.MeshBasicMaterial({color:0xffbb32,transparent:true,opacity:.58,depthWrite:false,toneMapped:false,blending:T.AdditiveBlending})),flameOrange=own(new T.MeshBasicMaterial({color:0xff7330,transparent:true,opacity:.66,depthWrite:false,toneMapped:false,blending:T.AdditiveBlending}))
  for(let i=0;i<18;i++){const a=i*2.39996,r=.30+(i%7)*.12,o=mesh(cone,i%3?flameOrange:flameGold,altarFire);o.position.set(Math.cos(a)*r,2.8+(i%3)*.10,21+Math.sin(a)*r);o.rotation.z=.12*Math.sin(a);o.scale.set(.32,1.5,.32);flameParts.push(o)}altarFire.visible=false
  const sun=templeSun=new T.DirectionalLight(0xffe4b5,3.0);sun.position.set(-17,40,31);sun.target.position.set(0,0,5);sun.castShadow=true;sun.shadow.camera.left=-33;sun.shadow.camera.right=33;sun.shadow.camera.top=37;sun.shadow.camera.bottom=-37;sun.shadow.camera.near=1;sun.shadow.camera.far=110;sun.shadow.camera.layers.set(LAYER);sun.shadow.mapSize.setScalar(compact?768:1024);sun.shadow.bias=-.00018;templeStage.add(sun,sun.target)
  const hemi=new T.HemisphereLight(0xe6f3ff,0xd9b479,1.45);templeStage.add(hemi)
  for(const o of [temple,templeStage])o.traverse(n=>n.layers.set(LAYER))

 }
 const fxPoints=Array.from({length:14},()=>{const g=group();const a=ring(g),b=ring(g),column=mesh(beamGeo,beamMat,g),orb=mesh(sphere,white,g);a.scale.setScalar(.68);b.scale.setScalar(1);column.position.y=1.50;column.scale.set(.85,3,.85);orb.scale.setScalar(.10);return {g,a,b,column,orb}})
 const sparks=new T.InstancedMesh(own(new T.IcosahedronGeometry(1,0)),white,compact?36:72);fx.add(sparks);const dummy=new T.Object3D()
 const rayPixels=new Uint8Array(64*128*4);for(let y=0;y<128;y++)for(let x=0;x<64;x++){const i=(y*64+x)*4,u=(x-31.5)/31.5,v=y/127,w=.20+.58*v,a=Math.exp(-Math.pow(u/w,2)*4)*Math.sin(PI*Math.min(1,v*1.13))**.24;rayPixels.set([255,225,130,Math.round(165*a)],i)}
 const rayMap=own(new T.DataTexture(rayPixels,64,128,T.RGBAFormat));rayMap.needsUpdate=true;rayMap.magFilter=T.LinearFilter;rayMap.minFilter=T.LinearFilter
 const ray=mesh(own(new T.PlaneGeometry(1,1)),own(new T.MeshBasicMaterial({map:rayMap,color:0xffd878,transparent:true,opacity:.92,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,toneMapped:false}))),flash=new T.PointLight(0xffcf76,0,24,1.6);fx.add(flash)
 ray.layers.set(LAYER);flash.layers.set(LAYER);let action=null,hit=false,disposed=false;const launch=V(),projectilePoint=V(),impactPoints=[]
 function pose(yaw,t=0,k=-1){for(const [o,p,q]of rest){o.position.copy(p);o.quaternion.copy(q)}mount.position.copy(base);mount.rotation.y=yaw-neutral;root.updateWorldMatrix(true,true)
  const dir=V(Math.sin(yaw),0,Math.cos(yaw)),right=dir.clone().cross(UP),p=(x,y,z)=>home.clone().addScaledVector(right,x).addScaledVector(UP,y).addScaledVector(dir,z),q=k>=0?band(t,.12,Math.min(.75,SOLOMON_HIT249[k]*.65),SOLOMON_HIT249[k]+.22,SOLOMON_DUR249[k]):0,prayer=k===1?q:0,open=k===3||k===4?q:0,cast=k===0||k===2?q:0
  rotate(chest,right,.028*cast-.045*prayer-.03*open);rotate(head,right,-.14*prayer+.02*Math.sin(t*1.5))
  limb(arms[0],p(-.33+.25*prayer-.24*open,1.20+.30*prayer+.30*open,.10+.41*prayer+.22*open),p(-.70,1.09,-.16))
  limb(arms[1],p(.33-.25*prayer+.24*open,1.20+.30*prayer+.30*open+.33*cast,.10+.41*prayer+.22*open+.61*cast),p(.70,1.09,-.16))
 }
 function clear(){fx.visible=false;for(const o of [seal,scales,verdict,throne,temple,templeStage,ray,sparks])o.visible=false;for(const o of fxPoints)o.g.visible=false;flash.intensity=0}
 function idle(t=0){if(!disposed){pose(ALLY_STANCE209,t);if(!action)clear()}}
 function begin(k,enemy,targets=[]){if(disposed||!SOLOMON_KIT249[k]||!enemy?.hp)return null;const direct=impact(enemy).sub(home),yaw=Math.atan2(direct.x,direct.z),living=allies.filter(x=>x.hp)
  const recipients=k===3?living.filter(x=>x!==hero&&x.storyGauge234<2):living
  const enemies=k===4?targets.filter(x=>x.hp&&(!x.boss224||x.storyAim234)):[enemy]
  action={kind:k,enemy,recipients,enemies,yaw,contact:SOLOMON_HIT249[k],dur:SOLOMON_DUR249[k]};hit=false;impactPoints.length=0;pose(yaw,.37,k);launch.copy(wp(arms[1][2]));frame(0);return action
 }
 function scatter(points,t,r){if(!points.length||r<=0)return;sparks.visible=true;for(let i=0;i<sparks.count;i++){let p=points[i%points.length],a=i*2.399963+t*1.9,u=(i%13+.4)/13;dummy.position.copy(p).add(V(Math.cos(a)*r*u,r*(1-u)+.08,Math.sin(a)*r*u));dummy.rotation.set(a,.5,a*.4);dummy.scale.set(.022,.055+.045*u,.022);dummy.updateMatrix();sparks.setMatrixAt(i,dummy.matrix)}sparks.instanceMatrix.needsUpdate=true}
 function frame(t,exact=false){if(disposed||!action)return;const {kind:k,enemy,recipients,enemies,yaw,contact,dur}=action;t=Math.min(dur,Math.max(0,t));const delta=Math.atan2(Math.sin(yaw-ALLY_STANCE209),Math.cos(yaw-ALLY_STANCE209));pose(ALLY_STANCE209+delta*band(t,0,.26,dur-.33,dur),t,k);clear();if(poseOnly)return
  fx.visible=true;const age=t-contact,q=band(t,.14,contact,Math.min(dur-.1,contact+.25),dur),point=impact(enemy),dir=V(Math.sin(yaw),0,Math.cos(yaw)),friendly=recipients.map(torso),enemyP=enemies.map(impact),points=k===1||k===3?friendly:k===4?[...enemyP,...friendly]:[point];if(exact||Math.abs(age)<1e-7){hit=true;impactPoints.splice(0,impactPoints.length,...points.map(p=>p.clone()))}
  if(k===0){if(t>.34&&age<=0){const f=sat((t-.34)/(contact-.34));seal.visible=true;projectilePoint.copy(launch).lerp(point,f).addScaledVector(UP,.14*Math.sin(PI*f));seal.position.copy(projectilePoint);seal.quaternion.setFromUnitVectors(V(0,0,1),point.clone().sub(launch).normalize());seal.rotateZ(t*7);scatter([projectilePoint],t,.18)}else if(age>=0)scatter([point],t,.30+Math.max(0,age)*1.7);return}
  if(k===2){scales.visible=q>.02;scales.position.copy(point).addScaledVector(dir,-.70);scales.position.y=hill(scales.position.x,scales.position.z)+.16;scales.rotation.y=yaw+PI;scales.scale.setScalar(.70+.35*q);beam.rotation.z=.18*Math.sin(t*5)*(1-ease(age+.2))
   verdict.visible=t>.68&&t<dur-.22;verdict.position.copy(point).addScaledVector(UP,2.6*(1-ease((t-.85)/(contact-.85))));verdict.rotation.y=yaw+PI;verdict.scale.setScalar(.80);if(age>=0)scatter([point],t,.9*q)
  }
  if(k===3){const center=home.clone().addScaledVector(dir,-3.60);center.y=hill(center.x,center.z);throne.position.copy(center);throne.rotation.y=yaw;throne.visible=t>.23&&t<dur-.05;throne.position.y-=4.4*(1-ease((t-.23)/1.10))+4.4*ease((t-3.72)/.43)}
  if(k===4){
   templeStage.visible=temple.visible=t>.36&&t<4.0;temple.position.set(0,-15*(1-ease((t-.36)/1.35)),0);temple.rotation.y=0
   // Heavenly fire descends onto the altar; additional damage/cleansing is
   // the explicit game adaptation after the cinematic returns to Eden.
   const power=band(t,1.22,2.23,3.22,4.0);ray.visible=power>.02;ray.position.set(0,18,21);ray.scale.set(6.0+power*3.2,33,1);flash.position.set(0,5,21);flash.intensity=power*380;altarFire.visible=power>.03;for(const [i,o]of flameParts.entries()){const f=.65+.35*Math.sin(10*t+i*1.7);o.position.y=2.45+power*f*.75;o.scale.set(.38*power*f,3.0*power*f,.38*power*f);o.rotation.z=.19*Math.sin(t*9+i)}
  }
  for(const [i,p]of points.entries()){const e=fxPoints[i];if(!e)break;const isFriendly=k===1||k===3||k===4&&i>=enemyP.length,show=k===4?band(t,3.76,contact,5.1,dur):q;e.g.visible=show>.02;e.g.position.set(p.x,hill(p.x,p.z)+.035,p.z);e.a.scale.setScalar(.6+show*.6);e.b.scale.setScalar(.9+show*.55);e.b.rotation.z=t*2;e.column.visible=k!==2;e.column.scale.set(.75+show*.35,k===4&&!isFriendly?6.5:3,.75+show*.35);e.column.position.y=e.column.scale.y/2;e.orb.position.y=1.0+show*.75;e.orb.visible=isFriendly;if(k===2)e.column.visible=false}
  if(k===4){white.opacity=.90;glow.opacity=.85;beamMat.opacity=.24;scatter(points,t,1.2*band(t,3.76,contact,5.1,dur))}else {beamMat.opacity=.14*q;if(k!==2)scatter(points,t,.75*q)}
 }
 function restoreLens(camera){if(!templeLens)return;const old=templeLens;old.camera.layers.mask=old.mask;old.camera.far=old.far;old.camera.fov=old.fov;old.camera.updateProjectionMatrix();scene.background=old.background;templeLens=null}
 function frameCamera(camera,t,reduced=false){if(!action||![3,4].includes(action.kind)){restoreLens(camera);return{cut:false,fog:0}}
  const k=action.kind,obj=k===3?throne:temple,blend=k===3?band(t,.40,1.2,2.52,3.5):band(t,.40,1.3,3.0,4.0);if(!obj.visible||blend<.001){restoreLens(camera);return{cut:false,fog:0}}
  if(k===4){if(!templeLens)templeLens={camera,mask:camera.layers.mask,far:camera.far,fov:camera.fov,background:scene.background};camera.layers.set(LAYER);camera.far=400;camera.fov=42;camera.updateProjectionMatrix();scene.background=new T.Color(0xe9dfc7)}
  const box=new T.Box3().setFromObject(obj,true);if(k===3)box.expandByPoint(home.clone().add(V(0,2.4,0)));else {box.expandByPoint(V(-2.4,0,23.4));box.expandByPoint(V(2.4,2.4,23.4))}
  const target=box.getCenter(V()),angle=k===3?action.yaw+.53:.49,away=V(Math.sin(angle),k===3?.55:.53,Math.cos(angle)).normalize(),r=UP.clone().cross(away).normalize(),vert=away.clone().cross(r).normalize(),tan=Math.tan(T.MathUtils.degToRad(camera.fov*.5));let dist=4
  for(const x of [box.min.x,box.max.x])for(const y of [box.min.y,box.max.y])for(const z of [box.min.z,box.max.z]){const p=V(x,y,z).sub(target);dist=Math.max(dist,p.dot(away)+Math.abs(p.dot(r))/(tan*camera.aspect*.86),p.dot(away)+Math.abs(p.dot(vert))/(tan*.72))}
  const old=camera.quaternion.clone(),weight=k===4||reduced?1:blend;camera.position.lerp(target.clone().addScaledVector(away,dist+1.5),weight);camera.lookAt(target);if(k===4)ray.rotation.y=angle;camera.quaternion.slerp(old,1-weight);camera.updateMatrixWorld(true)
  return{cut:true,fog:k===4?dist+180:dist*weight+20*weight}
 }
 function finish(){restoreLens();action=null;hit=false;idle();clear()}
 function react(t){if(t>=0&&t<.22)rotate(chest,V(1,0,0),.05*Math.sin(t*28)*(1-t/.22))}
 function terminal(won,t){pose(ALLY_STANCE209,t);if(!won)rotate(chest,V(1,0,0),.13*ease(t/.5));clear()}
 function dispose(){if(disposed)return;restoreLens();disposed=true;fx.removeFromParent();mount.removeFromParent();for(const m of ownSet)m.dispose?.();for(const m of new Set(propOwned))m.dispose?.();templeSun?.shadow?.dispose?.();sparks.dispose?.()}
 idle();return {mount,rig,home,throne,temple,templeMesh,steps,statues,seal,scales,verdict,impactPoints,projectilePoint,frameCamera,restoreLens,hasContact:()=>hit,begin,frame,finish,idle,react,terminal,dispose}
}
export const SOLOMON_PHASE249=Object.freeze({name:'솔로몬',skills:SOLOMON_KIT249,durations:SOLOMON_DUR249,contacts:SOLOMON_HIT249,create:createSolomon249})
