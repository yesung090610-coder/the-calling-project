// Biblical Daniel: actual approved rig, existing lion meshes, authored planted poses.
// All HP, gauge, suppression and rewards remain in canonical Story authority.
import * as T from 'three'
import {createNoahQuadruped246} from './noahQuadruped246.js'
import {ALLY_STANCE209} from './battleView207.js'
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),Q=()=>new T.Quaternion(),Y=V(0,1),TAU=Math.PI*2
const sat=t=>Math.max(0,Math.min(1,t)),ease=t=>(t=sat(t),t*t*(3-2*t)),band=(t,a,b,c,d)=>ease((t-a)/(b-a))*(1-ease((t-c)/(d-c))),wp=o=>o.getWorldPosition(V())
const key=n=>n.toLowerCase().replace(/[^a-z0-9]/g,'').replace(/^.*(?:mixamorig\d*|armature|bip01)/,'')
const poseQ=(o,q)=>{o.quaternion.copy(o.parent.getWorldQuaternion(Q()).invert().multiply(q));o.updateWorldMatrix(false,true)}
function aim(o,t,d){const from=wp(t).sub(wp(o));if(from.lengthSq()&&d.lengthSq())poseQ(o,Q().setFromUnitVectors(from.normalize(),d.clone().normalize()).multiply(o.getWorldQuaternion(Q())))}
function twist(o,axis,ang){poseQ(o,Q().setFromAxisAngle(axis,ang).multiply(o.getWorldQuaternion(Q())))}
function limb([a,b,h],end,pole){const p=wp(a),l=wp(b).distanceTo(p),m=wp(h).distanceTo(wp(b)),u=end.clone().sub(p),d=T.MathUtils.clamp(u.length(),Math.abs(l-m)+.002,l+m-.006);u.normalize();const side=pole.clone().sub(p);side.addScaledVector(u,-side.dot(u)).normalize();const x=(l*l-m*m+d*d)/(2*d);aim(a,b,u.clone().multiplyScalar(x).addScaledVector(side,Math.sqrt(Math.max(0,l*l-x*x))));aim(b,h,p.addScaledVector(u,d).sub(wp(b)))}
export const DANIEL_HEIGHT248=2.36,DANIEL_KIT248=Object.freeze(['지혜의 빛','열린 창의 기도','사자의 입을 막다','천사의 보호']),DANIEL_DUR248=[1.40,2.60,2.45,4.85],DANIEL_HIT248=[.88,1.55,1.44,3.30]
export const DANIEL_ICONS248=['<path d="M24 4l4 15 14 5-14 5-4 15-4-15L6 24l14-5Z M39 7l2 4 4 2-4 2-2 4-2-4-4-2 4-2Z"/>','<path d="M8 42V16Q24-9 40 16V42H8ZM24 7v35M8 24h32M14 41l10-10 10 10"/>','<path d="M8 15l3-9 9 6 8 0 9-6 3 9-3 17-13 11L11 32Z M14 22l6 2m8 0 6-2M16 31h16M24 27v10"/>','<path d="M24 25Q14 6 3 8q2 22 21 31Q43 30 45 8 34 6 24 25ZM24 7V20M18 13h12"/>']
const pointOf=f=>f.plantImpact223?.(V())??f.root.position.clone().addScaledVector(Y,f.castHeight??1)
const person=u=>u.root.position.clone().addScaledVector(Y,1.3)
function makePlume(start,end,width){
 // Tapered sculpted feather-ribbons with midrib and raised convex edges.
 const axis=end.clone().sub(start),normal=V(0,0,1),l=V(-axis.y,axis.x,0).normalize(),pos=[],uv=[],idx=[]
 for(let j=0;j<=10;j++){const t=j/10,c=start.clone().addScaledVector(axis,t).addScaledVector(normal,.13*Math.sin(Math.PI*t)),w=width*(.06+.94*Math.pow(Math.sin(Math.PI*t),.63))
  for(let k=0;k<3;k++){const d=k-1,p=c.clone().addScaledVector(l,d*w).addScaledVector(normal,(1-Math.abs(d))*.045*Math.sin(Math.PI*t));pos.push(p.x,p.y,p.z);uv.push(k/2,t)}
  if(j)for(let k=0;k<2;k++){const a=(j-1)*3+k,b=a+3;idx.push(a,b,a+1,b,b+1,a+1)}
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g
}
export function createDaniel248(scene,hero,model,hill=()=>0,{poseOnly=false,compact=false,lionModel=null,rockModels=[],environment=null,allies=[],foes=[]}={}){
 if(!model?.scene||!hero?.root||!poseOnly&&!lionModel?.scene)throw Error('Approved Daniel and lion assets required')
 const root=hero.root,home=root.position.clone(),mount=new T.Group(),rig=model.scene,bones=new Map(),rest=[],res=[],own=x=>(res.push(x),x),mesh=(g,m,parent)=>{const o=new T.Mesh(g,m);parent.add(o);return o}
 root.add(mount);mount.add(rig);rig.rotation.y=0;mount.name='Daniel248 / approved skin'
 rig.traverse(o=>{if(o.isBone){bones.set(key(o.name),o);rest.push([o,o.position.clone(),o.quaternion.clone()])}if(o.isMesh){o.castShadow=!poseOnly;o.frustumCulled=false}})
 const G=n=>bones.get(n.toLowerCase()),arms=['Left','Right'].map(s=>['Arm','ForeArm','Hand'].map(k=>G(s+k))),legs=['Left','Right'].map(s=>['UpLeg','Leg','Foot'].map(k=>G(s+k))),hip=G('Hips'),head=G('Head'),chest=G('Spine02')??G('Spine2')??G('Spine')
 const skin=rig.getObjectByProperty('isSkinnedMesh',true)
 if(bones.size!==60||!skin||![...arms.flat(),...legs.flat(),chest,head,hip].every(Boolean))throw Error('Daniel rig mismatch')
 root.updateMatrixWorld(true);let b=new T.Box3().setFromObject(rig,true);mount.scale.setScalar(DANIEL_HEIGHT248/(b.max.y-b.min.y));root.updateMatrixWorld(true);b=new T.Box3().setFromObject(rig,true);const hp=wp(hip);mount.position.add(V(home.x-hp.x,home.y-b.min.y,home.z-hp.z));root.updateMatrixWorld(true)
 const front=Y.clone().cross(wp(arms[1][0]).sub(wp(arms[0][0])).setY(0).normalize()),neutral=Math.atan2(front.x,front.z),restMount=mount.position.clone(),scale=mount.scale.x
 // Long robe: do not play stock gait (observed >4x edge expansion).
 // Blend the medial skirt skin toward pelvis and add a hem-fold morph for the
 // low kneeling pose. No position/texture changes in the idle or original asset.
 const source=skin.geometry,geo=source.clone(),pa=geo.attributes.position,si=geo.attributes.skinIndex,sw=geo.attributes.skinWeight
 const hipId=skin.skeleton.bones.indexOf(hip),morph=new Float32Array(pa.count*3);let corrected=0
 for(let i=0;i<pa.count;i++){const y=pa.getY(i),x=pa.getX(i),z=pa.getZ(i);if(y<.15||y>.91)continue
  const f=.75*ease((y-.14)/.20)*(1-ease((y-.65)/.26))*(1-ease((Math.abs(x)-.09)/.17))
  if(f>0.01){const w=new Map();for(let j=0;j<4;j++){const id=si.getComponent(i,j);w.set(id,(w.get(id)||0)+sw.getComponent(i,j)*(1-f))}w.set(hipId,(w.get(hipId)||0)+f);const top=[...w.entries()].sort((a,b)=>b[1]-a[1]).slice(0,4),sum=top.reduce((a,c)=>a+c[1],0);for(let j=0;j<4;j++){si.setComponent(i,j,top[j]?.[0]??0);sw.setComponent(i,j,(top[j]?.[1]??0)/sum)}corrected++}
  const fold=ease((y-.15)/.045)*(1-ease((y-.32)/.40));morph[i*3+1]=.15*fold;morph[i*3]=x*.25*fold;morph[i*3+2]=z*.25*fold
 }
 geo.morphAttributes.position=[new T.Float32BufferAttribute(morph,3)];geo.morphTargetsRelative=true;skin.geometry=geo;skin.updateMorphTargets()
 let correctionReady=false;const feet=legs.map(x=>wp(x[2]).sub(home)),footQ=legs.map(x=>x[2].getWorldQuaternion(Q()))
 hero.castHeight=1.52;root.userData.counterTorsoRadius215=.135
 const lightMat=own(new T.MeshBasicMaterial({color:0xfdf0bc,transparent:true,opacity:1,side:T.DoubleSide,depthWrite:false,toneMapped:false})),violet=own(new T.MeshBasicMaterial({color:0xb7c9ff,transparent:true,opacity:1,side:T.DoubleSide,depthWrite:false,toneMapped:false})),gold=own(new T.MeshBasicMaterial({color:0xffc879,transparent:true,opacity:1,side:T.DoubleSide,depthWrite:false,toneMapped:false}))
 const fx=new T.Group();fx.name='Daniel248 / wisdom, prayer, lion seal and angel';scene.add(fx)
 const bolt=new T.Group();fx.add(bolt);mesh(own(new T.SphereGeometry(.16,16,10)),lightMat,bolt);const tail=mesh(own(new T.ConeGeometry(.14,.88,16)),violet,bolt);tail.rotation.x=Math.PI/2;tail.position.z=-.44;const orbit=mesh(own(new T.TorusGeometry(.21,.025,8,24)),gold,bolt);orbit.rotation.y=.65
 const sparkG=own(new T.IcosahedronGeometry(1,0)),sparks=new T.InstancedMesh(sparkG,gold,compact?40:76),stamp=new T.Object3D();fx.add(sparks);sparks.frustumCulled=false
 const beamMat=own(new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,toneMapped:false,uniforms:{uFade:{value:0}},vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 q;uniform float uFade;void main(){float taper=pow(max(0.,sin(q.y*3.14159)),.55);float ribs=.5+.5*sin(q.x*37.699);gl_FragColor=vec4(1.,.91,.66,uFade*taper*(.085+.095*ribs));}'}))
 const pillarG=own(new T.CylinderGeometry(.24,.72,4.6,32,1,true)),ringG=own(new T.TorusGeometry(.63,.024,8,56)),shieldG=own(new T.SphereGeometry(.96,28,16,0,TAU,0,Math.PI*.64))
 const effects=Array.from({length:6},()=>{const gr=new T.Group();fx.add(gr);const beam=mesh(pillarG,beamMat,gr);beam.position.y=2.3;const seal=mesh(ringG,gold,gr);seal.rotation.x=-Math.PI/2;seal.position.y=.06;const shell=mesh(shieldG,own(new T.MeshBasicMaterial({color:0xffdca0,transparent:true,opacity:.15,depthWrite:false,side:T.DoubleSide,toneMapped:false})),gr);shell.position.y=.42;return {gr,beam,seal,shell}})
 // The angel is represented as a luminous 3D apparition, not a paid figure.
 // Sculpted, individually fanned luminous feather sheets reveal the wings.
 const angelIvory=own(new T.MeshStandardMaterial({color:0xffefcf,emissive:0xffdd98,emissiveIntensity:.66,metalness:.05,roughness:.74,transparent:true,opacity:0,depthWrite:false,side:T.DoubleSide})),angelGold=own(new T.MeshStandardMaterial({color:0xffd383,emissive:0xffb64d,emissiveIntensity:.72,metalness:.08,roughness:.65,transparent:true,opacity:0,depthWrite:false,side:T.DoubleSide})),angelBlue=own(new T.MeshStandardMaterial({color:0xc8d8ff,emissive:0x8caeff,emissiveIntensity:.62,roughness:.72,transparent:true,opacity:0,depthWrite:false,side:T.DoubleSide}))
 const angel=new T.Group();angel.name='Daniel248 / celestial apparition';fx.add(angel)
 const robeGeo=own(new T.LatheGeometry([new T.Vector2(.72,.02),new T.Vector2(.79,.09),new T.Vector2(.67,.48),new T.Vector2(.51,.94),new T.Vector2(.32,1.47),new T.Vector2(.39,1.73),new T.Vector2(.49,1.96),new T.Vector2(.32,2.11),new T.Vector2(.16,2.22)],36))
 const robeP=robeGeo.attributes.position;for(let i=0;i<robeP.count;i++){let x=robeP.getX(i),y=robeP.getY(i),z=robeP.getZ(i);const fold=1+.12*Math.sin(Math.atan2(z,x)*9+y*2.8)*(1-ease((y-1.1)/1.1));robeP.setXYZ(i,x*fold,y,z*fold*.66)}robeGeo.computeVertexNormals()
 const angelBody=mesh(robeGeo,angelIvory,angel);angelBody.position.y=.02
 const headLight=mesh(own(new T.SphereGeometry(.29,24,16)),angelIvory,angel);headLight.position.y=2.51;headLight.scale.set(.88,1.15,.86)
 const halo=mesh(own(new T.TorusGeometry(.42,.022,10,48)),gold,angel);halo.position.y=3.04;halo.rotation.x=Math.PI/2
 // Flowing sleeve contour and outstretched arms are part of the luminous
 // apparition. No ordinary character model is reused as an angel.
 for(const side of [-1,1]){const path=new T.CatmullRomCurve3([V(side*.23,2.06,0),V(side*.49,1.97,.04),V(side*.69,1.73,.10),V(side*.92,1.60,.19)]);mesh(own(new T.TubeGeometry(path,14,.13,9,false)),angelIvory,angel);mesh(own(makePlume(V(side*.20,2.06,.07),V(side*.67,1.20,.18),.28)),angelGold,angel);const hand=mesh(own(new T.SphereGeometry(.105,12,8)),angelIvory,angel);hand.position.copy(path.getPoint(1));hand.scale.set(1.35,.68,.86)}
 const wingGroups=[];for(const dir of [-1,1]){const g=new T.Group();g.position.set(dir*.25,1.8,0);angel.add(g);wingGroups.push(g)
  for(let i=0;i<14;i++){const q=i/13,start=V(dir*(.08+q*.54),.18-q*.35,0),end=V(dir*(2.78-1.47*q),1.32-2.54*q,-.09*q);mesh(own(makePlume(start,end,.095+.19*(1-q))),i%5?angelIvory:angelGold,g)}
  for(let i=0;i<8;i++){const q=i/7,start=V(dir*(.06+q*.42),.24-q*.33,.10),end=V(dir*(1.80-1.02*q),.88-1.50*q,.19);mesh(own(makePlume(start,end,.13+.06*(1-q))),i%3?angelIvory:angelBlue,g)}
 }
 const prayerWindow=new T.Group();fx.add(prayerWindow)
 const arc=[];for(let i=0;i<=24;i++){const a=Math.PI*i/24;arc.push(V(Math.cos(a)*.66,Math.sin(a)*.83+.25,0))}
 const windowLine=own(new T.TubeGeometry(new T.CatmullRomCurve3([V(-.66,-.58),...arc.slice().reverse(),V(.66,-.58)]),36,.022,6,false));mesh(windowLine,gold,prayerWindow)
 for(const [a,b]of [[V(-.66,-.58),V(.66,-.58)],[V(0,-.58),V(0,1.05)],[V(-.66,.25),V(.66,.25)]])mesh(own(new T.TubeGeometry(new T.LineCurve3(a,b),1,.016,6,false)),gold,prayerWindow)
 const den=new T.Group();den.name='Daniel248 / cave rocks';fx.add(den)
 const caveFloor=environment?.land?(()=>{const geo=own(environment.land.geometry.clone()),p=geo.attributes.position,colors=new Float32Array(p.count*3),c=new T.Color()
   for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),grain=.55+.20*Math.sin(x*5.8)*Math.sin(z*3.2)+.11*Math.sin(x*13.6-z*7.4)+.10*Math.cos(x*2.1)*Math.cos(z*9);c.setRGB(.12,.104,.095).multiplyScalar(.65+grain);colors.set(c.toArray(),i*3)}
   geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));const m=own(new T.MeshStandardMaterial({vertexColors:true,roughness:1})),f=mesh(geo,m,fx);environment.land.updateWorldMatrix(true,false);f.matrix.copy(environment.land.matrixWorld);f.matrixAutoUpdate=false;f.receiveShadow=true;f.visible=false;return f})():null
 // Inside-facing rough cavern shell closes the horizon, with seeded surface
 // variation. The approved actual rock meshes remain the near stone formation.
 const cavernG=own(new T.SphereGeometry(42,64,28,0,TAU,0,Math.PI)),cavPos=cavernG.attributes.position,cavColors=new Float32Array(cavPos.count*3)
 for(let i=0;i<cavPos.count;i++){let x=cavPos.getX(i),y=cavPos.getY(i),z=cavPos.getZ(i);const wob=.94+.042*Math.sin(x*.65)*Math.cos(y*1.4+z*.7)+.024*Math.sin(z*1.8+x*.3);cavPos.setXYZ(i,x*wob,y*wob*.58,z*wob);const k=.52+.19*Math.sin(x*.67+z*.31)*Math.cos(y*.79)+.14*Math.sin(x*2.3-z*1.5)*Math.cos(y*1.7);cavColors.set([.115*k,.102*k,.091*k],i*3)}
 cavernG.setAttribute('color',new T.Float32BufferAttribute(cavColors,3));cavernG.computeVertexNormals()
 const cavern=mesh(cavernG,own(new T.MeshStandardMaterial({vertexColors:true,side:T.BackSide,roughness:1})),fx);cavern.visible=false
 const glowBytes=new Uint8Array(40*40*4);for(let y=0;y<40;y++)for(let x=0;x<40;x++){const i=(y*40+x)*4,r=Math.hypot((x-19.5)/19.5,(y-19.5)/19.5);glowBytes[i]=glowBytes[i+1]=glowBytes[i+2]=255;glowBytes[i+3]=r>=1?0:Math.round(210*(1-r)**2.5)}
 const haloMap=own(new T.DataTexture(glowBytes,40,40,T.RGBAFormat));haloMap.needsUpdate=true;haloMap.magFilter=T.LinearFilter
 const aureole=new T.Sprite(own(new T.SpriteMaterial({map:haloMap,color:0xffd99b,transparent:true,opacity:0,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false})));fx.add(aureole);aureole.scale.set(5.8,5.8,1);aureole.visible=false
 const divineLight=new T.PointLight(0xffdeb3,0,10,1.55);fx.add(divineLight)
 const denObjects=[environment?.scenery,environment?.horizon,environment?.pollen].filter(Boolean)

 if(!poseOnly)for(let i=0;i<15;i++){const src=rockModels[i%rockModels.length]?.scene;if(!src)continue;const rock=src.clone(true);den.add(rock);rock.traverse(o=>{if(o.isMesh&&!Array.isArray(o.material)){o.material=own(o.material.clone());o.material.color?.multiply(new T.Color(0xaa9990))}});rock.rotation.y=i*1.93;rock.scale.set(2.8+i%3*.4,8.3+i%4*.7,2.6+i%2*.5);rock.userData.danRock248=i}
 const lions=poseOnly?[]:[0,1].map(()=>createNoahQuadruped246(fx,lionModel,'lion',{ground:hill}))
 const muzzleBands=lions.map(()=>{const g=new T.Group();fx.add(g);const geo=own(new T.TorusGeometry(.20,.023,8,28));for(const z of [-.045,.055])mesh(geo,gold,g).position.z=z;return g})
 function sealMuzzle(i,yaw,progress){const a=lions[i],g=muzzleBands[i];if(!a||!g)return;g.visible=progress>.03;const p=a.contactPoint(V()),dir=V(Math.sin(yaw),0,Math.cos(yaw));g.position.copy(p).addScaledVector(dir,-.045);g.quaternion.setFromUnitVectors(V(0,0,1),dir);g.scale.setScalar(.72+.33*progress)}

 const guardGroup=new T.Group();scene.add(guardGroup);guardGroup.name='Daniel248 / actual damage mitigation'
 const guardRings=Array.from({length:5},()=>{const m=own(new T.MeshBasicMaterial({color:0xffdfb4,transparent:true,opacity:0,depthWrite:false,side:T.DoubleSide,toneMapped:false})),o=mesh(shieldG,m,guardGroup);o.visible=false;return {o,unit:null,at:-100}})
 function guard(unit,t){const v=guardRings.find(x=>x.unit===unit)||guardRings.find(x=>!x.o.visible)||guardRings[0];v.unit=unit;v.at=t;v.o.visible=true;v.o.position.copy(unit.root.position).addScaledVector(Y,.46);v.o.material.opacity=.52;v.o.scale.setScalar(1.1)}
 function syncGuard(t){for(const v of guardRings){const age=t-v.at;if(age<0||age>.42){v.o.visible=false;continue}v.o.visible=!!v.unit?.hp;v.o.material.opacity=.52*(1-age/.42);v.o.scale.setScalar(1.1+.25*age/.42)}}
 let action=null,disposed=false,hit=false,air=null;const impactPoints=[],launch=V(),projectilePoint=V()
 function setAir(q){if(!air)return;const dark=new T.Color(0x121325);if(air.fog&&scene.fog?.color===air.fog)air.fog.copy(air.fog0).lerp(dark,.78*q);if(air.bg&&scene.background===air.bg)air.bg.copy(air.bg0).lerp(dark,.84*q);if(air.hemi)air.hemi.intensity=air.hemi0*(1-.63*q)}
 function takeAir(){const hemi=scene.children.find(o=>o.isHemisphereLight);air={hemi,hemi0:hemi?.intensity??0,fog:scene.fog?.color,fog0:scene.fog?.color.clone(),bg:scene.background?.isColor?scene.background:null,bg0:scene.background?.isColor?scene.background.clone():null,denVisible:denObjects.map(o=>[o,o.visible])}}
 function restoreAir(){setAir(0);if(air?.denVisible)air.denVisible.forEach(([o,v])=>o.visible=v);if(caveFloor)caveFloor.visible=false;cavern.visible=aureole.visible=false;divineLight.intensity=0;air=null}
 function pose(yaw,t,k=-1){for(const [b,p,q]of rest){b.position.copy(p);b.quaternion.copy(q)}mount.rotation.y=yaw-neutral;mount.position.copy(restMount);root.updateWorldMatrix(true,true)
  const f=V(Math.sin(yaw),0,Math.cos(yaw)),r=f.clone().cross(Y),p=(x,y,z)=>home.clone().addScaledVector(r,x).addScaledVector(Y,y).addScaledVector(f,z)
  const prayer=k===1?band(t,.15,.80,1.75,2.55):0,cast=k===0?band(t,.06,.36,.89,1.38):0,seal=k===2?band(t,.12,.75,1.53,2.4):0,ult=k===3?band(t,.10,.94,3.53,4.8):0
  // Planted feet, restrained hip descent, no stride/robe stretching. Fold the
  // hem inward/up as the knees bend, instead of interpolating stock walk.
  const lower=.56*prayer;mount.position.y-=lower;skin.morphTargetInfluences.fill(0);skin.morphTargetInfluences[0]=prayer;if(correctionReady&&prayer>0){const x=prayer*4,n=Math.floor(x),u=x-n;if(n>0)skin.morphTargetInfluences[n]=1-u;if(n<4)skin.morphTargetInfluences[n+1]=u}root.updateWorldMatrix(true,true)
  if(prayer>.0001)for(let j=0;j<2;j++){const foot=feet[j].clone().applyAxisAngle(Y,yaw-neutral).add(home).addScaledVector(f,-.44*prayer);limb(legs[j],foot,p(j===0?-.23:.23,.18,.65));poseQ(legs[j][2],Q().setFromAxisAngle(Y,yaw-neutral).multiply(footQ[j]))}
  twist(chest,r,.05*cast-.13*prayer-.035*ult);twist(head,r,-.20*prayer+.025*Math.sin(t*1.3))
  const hs=1.24-lower
  limb(arms[0],p(-.34+.25*prayer-.22*ult-.12*seal,hs+.16*prayer+.46*ult+.31*seal,.10+.35*prayer+.22*seal+.20*ult),p(-.69,1.10-lower,-.12))
  limb(arms[1],p(.34-.25*prayer+.22*ult+.12*seal,hs+.16*prayer+.46*ult+.31*seal+.28*cast,.10+.35*prayer+.22*seal+.20*ult+.55*cast),p(.69,1.10-lower,-.12))
 }
 // Bake four low-knee robe floor-fold corrective shapes from the actual
 // skin matrices. Blend adjacent samples at runtime; no CPU cloth simulation.
 const tmp=V(),a0=V(),a1=V(),a2=V(),a3=V(),linear=new T.Matrix3()
 for(let n=1;n<=4;n++){
  let lo=0,hi=1;for(let j=0;j<18;j++){const mid=(lo+hi)/2;if(ease(mid)<n/4)lo=mid;else hi=mid}
  pose(ALLY_STANCE209,.15+.65*(lo+hi)/2,1);skin.updateWorldMatrix(true,true);skin.skeleton.update()
  const corr=new Float32Array(pa.count*3)
  for(let i=0;i<pa.count;i++){
   if(pa.getY(i)<.13||pa.getY(i)>.76)continue;skin.getVertexPosition(i,tmp);tmp.applyMatrix4(skin.matrixWorld);const lift=home.y+.012-tmp.y;if(lift<=0)continue
   skin.applyBoneTransform(i,a0.set(0,0,0)).applyMatrix4(skin.matrixWorld)
   skin.applyBoneTransform(i,a1.set(1,0,0)).applyMatrix4(skin.matrixWorld).sub(a0)
   skin.applyBoneTransform(i,a2.set(0,1,0)).applyMatrix4(skin.matrixWorld).sub(a0)
   skin.applyBoneTransform(i,a3.set(0,0,1)).applyMatrix4(skin.matrixWorld).sub(a0)
   linear.set(a1.x,a2.x,a3.x,a1.y,a2.y,a3.y,a1.z,a2.z,a3.z)
   if(Math.abs(linear.determinant())<1e-7)continue;tmp.set(0,lift,0).applyMatrix3(linear.invert());corr.set(tmp.toArray(),i*3)
  }
  geo.morphAttributes.position.push(new T.Float32BufferAttribute(corr,3));skin.updateMorphTargets()
 }
 correctionReady=true
 function clear(){fx.visible=false;bolt.visible=sparks.visible=angel.visible=den.visible=prayerWindow.visible=false;for(const p of effects)p.gr.visible=false;for(const x of lions)x.root.visible=false;for(const g of muzzleBands)g.visible=false}
 function idle(t=0){if(disposed)return;pose(ALLY_STANCE209,t);if(!action)clear()}
 function begin(k,enemy,targets=[],args={}){
  if(disposed||!DANIEL_KIT248[k]||!enemy?.hp)return null;restoreAir();const v=pointOf(enemy).sub(home),yaw=Math.atan2(v.x,v.z)
  const living=allies.filter(x=>x.hp),patient=args.patient??living.reduce((a,b)=>!a||b.hp/b.max<a.hp/a.max?b:a,null)??hero
  action={kind:k,enemy,targets:k===1?[patient]:k===3?living:[enemy],yaw,dur:DANIEL_DUR248[k],contact:DANIEL_HIT248[k]};hit=false;impactPoints.length=0
  if(k===3&&!poseOnly)takeAir();pose(yaw,.36,k);launch.copy(wp(arms[1][2]));frame(0);return action
 }
 function flash(points,t,radius){if(!points.length)return;sparks.visible=true;for(let i=0;i<sparks.count;i++){const p=points[i%points.length],a=i*2.39996+t*.8,q=(i%11+.3)/11;stamp.position.copy(p).add(V(Math.cos(a)*radius*q,.14+radius*(1-q),Math.sin(a)*radius*q));stamp.rotation.set(0,a,.3);stamp.scale.set(.019,.06+.045*q,.019);stamp.updateMatrix();sparks.setMatrixAt(i,stamp.matrix)}sparks.instanceMatrix.needsUpdate=true}
 function frame(t,exact=false){if(disposed||!action)return;const {kind:k,enemy,yaw,dur,contact,targets}=action;t=Math.min(dur,Math.max(0,t));const turn=band(t,0,.24,dur-.35,dur),delta=Math.atan2(Math.sin(yaw-ALLY_STANCE209),Math.cos(yaw-ALLY_STANCE209));pose(ALLY_STANCE209+delta*turn,t,k);clear();if(poseOnly)return
  fx.visible=true;const age=t-contact,q=band(t,.20,contact,contact+.25,dur),points=targets.map(k===1||k===3?person:pointOf)
  lightMat.opacity=violet.opacity=gold.opacity=Math.max(.02,q);beamMat.uniforms.uFade.value=q
  if(exact||Math.abs(age)<1e-7){hit=true;impactPoints.splice(0,impactPoints.length,...points.map(p=>p.clone()))}
  if(k===0){const to=pointOf(enemy),p=sat((t-.36)/(contact-.36));if(t>=.36&&age<=1e-7){bolt.visible=true;projectilePoint.copy(launch).lerp(to,p).addScaledVector(Y,.16*Math.sin(Math.PI*p));bolt.position.copy(projectilePoint);bolt.quaternion.setFromUnitVectors(V(0,0,1),to.clone().sub(launch).normalize());lightMat.opacity=violet.opacity=gold.opacity=1;flash([projectilePoint],t,.14)}else if(age>=0){flash([to],t,.20+age*.9)}return}
  if(k===1||k===2){if(k===1){prayerWindow.visible=q>.04;prayerWindow.position.copy(home).addScaledVector(Y,2.7).addScaledVector(V(Math.sin(yaw),0,Math.cos(yaw)),.18);prayerWindow.rotation.y=yaw+Math.PI;prayerWindow.scale.setScalar(.75+.25*q)}for(const [i,p]of points.entries()){const e=effects[i];e.gr.visible=q>.02;e.gr.position.set(p.x,hill(p.x,p.z)+.04,p.z);e.beam.visible=k===1;e.seal.visible=true;e.shell.visible=k===2;e.seal.scale.setScalar((.55+q*.65)*(k===2?1.10:1));e.beam.scale.set(.65+q*.8,.70+q*.3,.65+q*.8);beamMat.uniforms.uFade.value=q*.88;e.shell.material.opacity=.25*q}
   if(k===2&&!poseOnly){const f=V(Math.sin(yaw),0,Math.cos(yaw)),c=pointOf(enemy),a=lions[0];a.root.visible=t>.35&&t<dur-.1;const at=c.clone().addScaledVector(f,-1.7);at.y=hill(at.x,at.z);a.frame({position:at,yaw,t,speed:0,distance:0,crouch:1-q,attackLean:0,groundHeight:at.y});sealMuzzle(0,yaw,q)}
   if(q>.05)flash(points,t,q*.70);return}
  const center=home.clone().lerp(pointOf(enemy),.47);center.y=hill(center.x,center.z);const forward=V(Math.sin(yaw),0,Math.cos(yaw)),right=forward.clone().cross(Y)
  setAir(band(t,.15,.75,3.68,dur));den.visible=t>.2&&t<dur-.05
  const rockQ=band(t,.2,.9,3.75,dur);const caveCut=t>.72&&t<4.58;if(air?.denVisible)for(const [o,v]of air.denVisible)o.visible=caveCut?false:v;if(caveFloor)caveFloor.visible=caveCut;cavern.visible=caveCut;cavern.position.copy(center).addScaledVector(Y,-.88)
  for(const rock of den.children){const i=rock.userData.danRock248,a=(i/14)*Math.PI*1.48-.74*Math.PI,p=center.clone().addScaledVector(forward,3.7+Math.cos(a)*3.2).addScaledVector(right,Math.sin(a)*5.7);rock.position.set(p.x,hill(p.x,p.z)+1.15-5*(1-rockQ),p.z);rock.visible=rockQ>.05}
  angel.visible=t>.78&&t<dur-.12;const opening=band(t,.78,2.17,3.63,dur);angel.position.copy(center).addScaledVector(forward,-.10);angel.position.y+=.26+1.7*(1-ease((t-.78)/1.1));angel.rotation.y=yaw+Math.PI;angel.scale.setScalar(.48+opening*.83)
  for(let i=0;i<wingGroups.length;i++)wingGroups[i].rotation.y=(i?1:-1)*(.86*(1-opening)+.045*Math.sin(t*3))
  lightMat.opacity=.85*opening;gold.opacity=.92*opening;violet.opacity=.61*opening;angelIvory.opacity=.88*opening;angelGold.opacity=.91*opening;angelBlue.opacity=.72*opening;divineLight.position.copy(angel.position).addScaledVector(Y,1.8);divineLight.intensity=opening*24;aureole.position.copy(angel.position).addScaledVector(Y,1.90).addScaledVector(forward,.18);aureole.visible=opening>.04;aureole.material.opacity=.45*opening
  for(const [i,a]of lions.entries()){const run=ease((t-.58)/1.66),stop=forward.clone().multiplyScalar(1.65),start=forward.clone().multiplyScalar(5.0),p=center.clone().add(start.lerp(stop,run)).addScaledVector(right,i?2.22:-2.22);p.y=hill(p.x,p.z)
   a.root.visible=t>.48&&t<dur-.2;a.frame({position:p,yaw:yaw+Math.PI,t,speed:t>.6&&t<2.23?2.2:0,distance:run*3.35,crouch:run>.99?1:0,attackLean:0,groundHeight:p.y});if(t>1.9)sealMuzzle(i,yaw+Math.PI,ease((t-1.9)/.36)*(1-ease((t-4.18)/.45)))}
  for(const [i,p]of points.entries()){const e=effects[i];e.gr.position.set(p.x,hill(p.x,p.z)+.03,p.z);e.gr.visible=t>2.6;e.beam.visible=false;e.seal.visible=true;e.shell.visible=true;e.seal.scale.setScalar(1.35);e.shell.scale.setScalar(1.32);e.shell.material.opacity=.34*band(t,2.65,contact,3.64,dur)}
  if(t>=2.4)flash(points,t,.95*q)
 }
 function frameCamera(camera,t,reduced=false){
  if(!action||action.kind!==3||!angel.visible)return {cut:false,light:0}
  const blend=band(t,.65,1.40,3.86,DANIEL_DUR248[3]);if(blend<.001)return {cut:false,light:0}
  angel.updateWorldMatrix(true,true);const box=new T.Box3().setFromObject(angel,true)
  for(const a of lions){const p=a.root.position;box.expandByPoint(p.clone().add(V(-.8,0,-.8)));box.expandByPoint(p.clone().add(V(.8,1.50,.8)))}
  const aim=box.getCenter(V());const away=camera.position.clone().sub(aim);away.y=Math.hypot(away.x,away.z)*.43;away.normalize()
  const lateral=Y.clone().cross(away).normalize(),vertical=away.clone().cross(lateral).normalize(),tan=Math.tan(T.MathUtils.degToRad(camera.fov*.5));let distance=7
  for(const x of [box.min.x,box.max.x])for(const y of [box.min.y,box.max.y])for(const z of [box.min.z,box.max.z]){const d=V(x,y,z).sub(aim);distance=Math.max(distance,d.dot(away)+Math.abs(d.dot(lateral))/(tan*camera.aspect*.78),d.dot(away)+Math.abs(d.dot(vertical))/(tan*.66))}
  const old=camera.quaternion.clone(),weight=reduced?1:blend;camera.position.lerp(aim.clone().addScaledVector(away,distance+1.6),weight);camera.lookAt(aim);camera.quaternion.slerp(old,1-weight);camera.updateMatrixWorld(true)
  return {cut:true,light:blend}
 }
 function finish(){action=null;hit=false;restoreAir();idle(0);clear();for(const v of guardRings){v.o.visible=false;v.at=-100}}
 function react(t){if(t>=0&&t<.24)twist(chest,Y,.035*Math.sin(t*24)*(1-t/.24))}
 function terminal(win,t){pose(ALLY_STANCE209,t);if(!win)twist(chest,V(1,0,0),.18*ease(t/.60));clear()}
 function dispose(){if(disposed)return;disposed=true;restoreAir();for(const a of lions)a.dispose();guardGroup.removeFromParent();fx.removeFromParent();mount.removeFromParent();skin.geometry=source;geo.dispose();for(const v of res)v.dispose();sparks.dispose?.()}
 idle();return {mount,rig,home,skin,corrected,angel,den,lions,bolt,projectilePoint,launch,effects,impactPoints,guard,syncGuard,frameCamera,hasContact:()=>hit,begin,frame,finish,idle,react,terminal,dispose}
}
export const DANIEL_PHASE248=Object.freeze({name:'다니엘',skills:DANIEL_KIT248,durations:DANIEL_DUR248,contacts:DANIEL_HIT248,create:createDaniel248})
