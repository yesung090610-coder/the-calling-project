// Joshua: presentation of the opt-in Eden party. No combat, save or database writes.
// The Jordan memorial and the collective shout are gameplay adaptations; Joshua
// signals the latter, rather than being depicted as one of the trumpet players.
import * as T from 'three'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import {ALLY_STANCE209} from './battleView207.js'
export const JOSHUA_HEIGHT=2.44
export const JOSHUA_CONTACT=Object.freeze([.82,.96,1.48])
export const JOSHUA_DUR=Object.freeze([1.66,1.81,2.20])
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),Q=()=>new T.Quaternion(),Y=V(0,1,0),Z=V(0,0,1),TAU=Math.PI*2
const clamp=x=>T.MathUtils.clamp(x,0,1),ease=x=>{x=clamp(x);return x*x*(3-2*x)},band=(t,a,b)=>ease((t-a)/(b-a)),world=o=>o.getWorldPosition(V())
const basis=y=>{const f=V(Math.sin(y),0,Math.cos(y));return [f,f.clone().cross(Y)]}
const around=(p,r,f,x,y,z,s=1)=>p.clone().addScaledVector(r,x*s).addScaledVector(Y,y*s).addScaledVector(f,z*s)
const norm=n=>n.toLowerCase().replace(/[^a-z0-9]/g,'').replace(/^.*(?:mixamorig[0-9]*|bip01|armature)/,'')
const facing=(d,base=ALLY_STANCE209)=>base+Math.atan2(Math.sin(d-base),Math.cos(d-base))
const TAUNT=0xead098
function bladeGeometry(tip){
 const pieces=[]
 function shape(g,c){if(g.index){const o=g;g=g.toNonIndexed();o.dispose()}g.deleteAttribute('uv');const rgb=new T.Color(c),n=g.attributes.position.count,ar=new Float32Array(n*3);for(let i=0;i<n;i++){ar[3*i]=rgb.r;ar[3*i+1]=rgb.g;ar[3*i+2]=rgb.b}g.setAttribute('color',new T.BufferAttribute(ar,3));pieces.push(g)}
 const rows=[[.055,.059],[.18,.070],[.65,.058],[.81,.043],[tip,0]],p=[]
 for(let j=1;j<rows.length;j++)for(const side of [-1,1])for(const s of [-1,1]){
  const [a,w]=rows[j-1],[b,h]=rows[j],c=[0,a,side*.018],d=[0,b,b===tip?0:side*.018],left=[s*w,a,0],right=[s*h,b,0]
  for(const v of [c,left,d,d,left,right])p.push(...v)
 }
 const bg=new T.BufferGeometry();bg.setAttribute('position',new T.Float32BufferAttribute(p,3));bg.computeVertexNormals();shape(bg,0x9daeb1)
 shape(new T.BoxGeometry(.25,.043,.06).translate(0,.04,0),0xad8951)
 shape(new T.CylinderGeometry(.032,.029,.19,7).translate(0,-.067,0),0x664531)
 shape(new T.OctahedronGeometry(.05,0).translate(0,-.17,0),0xa98c58)
 const g=mergeGeometries(pieces);pieces.forEach(x=>x.dispose());return g
}
export function createJoshuaPilot(scene,hero,model,hill=()=>0,{allies=[],foes=[]}={}){
 if(!model?.scene||!hero?.root)throw Error('Joshua requires his own skinned GLB and a battle root')
 // Every living target gets both authored echoes, not just the two v213
 // slots. The six-rank mode also has a lower front-plant sword socket.
 const army=foes.length>2,waveTargets=army?foes.length:2
 const rig=model.scene,root=hero.root,mount=new T.Group(),home=root.position.clone(),bones=[],idx=new Map()
 rig.traverse(o=>{if(o.isBone){bones.push(o);idx.set(norm(o.name),o)}if(o.isMesh){o.frustumCulled=false;o.castShadow=true}})
 const G=n=>idx.get(norm(n)),legs=['Left','Right'].map(s=>['UpLeg','Leg','Foot'].map(n=>G(s+n))),arms=['Left','Right'].map(s=>['Arm','ForeArm','Hand'].map(n=>G(s+n))),hips=G('Hips'),torso=G('Spine2')||G('Spine1'),spine=G('Spine'),head=G('Head')
 if(![hips,torso,head,...legs.flat(),...arms.flat()].every(Boolean))throw Error('Joshua GLB lacks required weighted humanoid arm/leg/head rig')
 root.add(mount);mount.add(rig);root.updateMatrixWorld(true)
 const bounding=new T.Box3().setFromObject(rig,true),height=bounding.max.y-bounding.min.y
 if(!Number.isFinite(height)||height<.001)throw Error('Joshua GLB has invalid size')
 mount.name='Joshua213 / adult rig';mount.scale.setScalar(JOSHUA_HEIGHT/height);root.updateMatrixWorld(true)
 const fit=new T.Box3().setFromObject(rig,true);mount.position.y+=home.y-fit.min.y;const pelvis=world(hips);mount.position.x+=home.x-pelvis.x;mount.position.z+=home.z-pelvis.z;root.updateMatrixWorld(true)
 const orient=Y.clone().cross(world(arms[1][0]).sub(world(arms[0][0])).setY(0).normalize()),inYaw=Math.atan2(orient.x,orient.z),base=mount.position.clone()
 const rest=bones.map(o=>[o,o.quaternion.clone()]),marker=root.getObjectByName('mixamorigSpine1')
 if(!marker){const m=new T.Object3D();m.name='mixamorigSpine1';(G('Spine1')||torso).add(m)}
 function turn(b,axis,angle){if(!b||!angle)return;const q=Q().setFromAxisAngle(axis,angle).multiply(b.getWorldQuaternion(Q()));b.quaternion.copy(b.parent.getWorldQuaternion(Q()).invert().multiply(q));b.updateWorldMatrix(false,true)}
 function aim(b,c,target){const p=world(b),old=world(c).sub(p),next=target.clone().sub(p);if(old.lengthSq()<1e-12||next.lengthSq()<1e-12)return
  const q=Q().setFromUnitVectors(old.normalize(),next.normalize()).multiply(b.getWorldQuaternion(Q()));b.quaternion.copy(b.parent.getWorldQuaternion(Q()).invert().multiply(q));b.updateWorldMatrix(false,true)}
 function solve([a,b,c],target,pole){const A=world(a),B=world(b),C=world(c),ab=A.distanceTo(B),bc=B.distanceTo(C);if(ab*bc<1e-9)return
  const d=target.clone().sub(A),len=T.MathUtils.clamp(d.length(),Math.abs(ab-bc)+.00001,ab+bc-.00001),u=d.normalize(),p=pole.clone().sub(A);p.addScaledVector(u,-u.dot(p));if(p.lengthSq()<1e-7)p.copy(Y).addScaledVector(u,-u.y);p.normalize()
  const proj=(ab*ab-bc*bc+len*len)/(2*len),h=Math.sqrt(Math.max(0,ab*ab-proj*proj))
  aim(a,b,A.clone().addScaledVector(u,proj).addScaledVector(p,h));aim(b,c,A.addScaledVector(u,len))}
 const hand=arms[1][2],mid=G('RightHandMiddle1')||G('RightHandIndex1'),palm=()=>mid?world(hand).lerp(world(mid),.68):world(hand).addScaledVector(world(hand).sub(world(arms[1][1])).normalize(),.058)
 function grip(){const idx1=G('RightHandIndex1'),mid1=G('RightHandMiddle1');if(!idx1||!mid1)return
  const base=world(hand),forward=world(mid1).sub(base).normalize(),across=world(idx1).sub(world(mid1)).normalize(),inn=forward.clone().cross(across).normalize(),thumb=G('RightHandThumb1')
  if(thumb&&inn.dot(world(thumb).sub(base))<0)inn.negate();for(const f of ['Index','Middle','Ring','Pinky','Thumb'])for(const i of [1,2]){const a=G('RightHand'+f+i),b=G('RightHand'+f+(i+1));if(!a||!b)continue;const ax=world(b).sub(world(a)).normalize().cross(inn);if(ax.lengthSq()>.04)turn(a,ax.normalize(),.44)}}
 const effects=new T.Group();effects.name='Joshua213 / pooled presentation';scene.add(effects)
 const resources=[],keep=o=>(resources.push(o),o),std=(c,more={})=>keep(new T.MeshStandardMaterial({color:c,...more})),transparent=c=>keep(new T.MeshBasicMaterial({color:c,transparent:true,opacity:0,side:T.DoubleSide,depthWrite:false}))
 const tipY=.92,blade=new T.Mesh(keep(bladeGeometry(tipY)),std(0xffffff,{vertexColors:true,metalness:.32,roughness:.62,side:T.DoubleSide}));effects.add(blade);blade.castShadow=true;blade.name='Joshua213 / commander blade'
 const bladeContact=new T.Object3D();bladeContact.position.y=tipY;blade.add(bladeContact)
 const stones=new T.InstancedMesh(keep(new T.IcosahedronGeometry(1,0)),std(0xb3a588,{roughness:.93,flatShading:true}),12);effects.add(stones);stones.frustumCulled=false;stones.name='Joshua213 / twelve memorial stones';stones.instanceMatrix.setUsage(T.DynamicDrawUsage)
 for(let i=0;i<12;i++)stones.setColorAt(i,new T.Color().setHSL(.085+.008*(i%3),.16+.035*(i%4),.49+.048*(i%5)))
 const ringGeo=keep(new T.RingGeometry(.88,1,28)),guardMat=transparent(0xdebf78),waveMat=transparent(0xf6d998)
 const guards=new T.InstancedMesh(ringGeo,guardMat,Math.max(1,Math.min(5,allies.length))),waves=new T.InstancedMesh(ringGeo,waveMat,2*waveTargets)
 for(const o of [guards,waves]){effects.add(o);o.frustumCulled=false;o.instanceMatrix.setUsage(T.DynamicDrawUsage)}
 guards.name='Joshua213 / protection around living party';waves.name='Joshua213 / Jericho command echoes'
 const flare=new T.Mesh(ringGeo,transparent(TAUNT));effects.add(flare);flare.name='Joshua213 / selected contact'
 const object=new T.Object3D(),ground=(p)=>p.setY(home.y+hill(p.x,p.z)-hill(home.x,home.z)),flat=Q().setFromAxisAngle(V(1,0,0),-Math.PI/2)
 let active=null,dead=false,koSettled=false,idlePose=null,idleApplied=false,contacts=[]
 const clear=()=>{for(const fx of [stones,guards,waves,flare])fx.visible=false;stones.count=guards.count=waves.count=0;contacts=[]}
 const mapGround=(p,z=0)=>ground(p.clone()).addScaledVector(Y,z)
 const setinst=(mesh,i,p,q,s)=>{object.position.copy(p);object.quaternion.copy(q);object.scale.copy(s);object.updateMatrix();mesh.setMatrixAt(i,object.matrix)}
 const targetP=u=>world(u.root).add(V(0,u.castHeight??1,0))
 function roots(list){return list.filter(u=>u&&u!==hero&&u.root&&u.hp!==0).map(u=>world(u.root))}
 function chooseCairn(){
  const others=[home,...roots(allies),...roots(foes)],best={score:-Infinity},f=basis(ALLY_STANCE209)[0]
  for(let i=0;i<16;i++){const p=mapGround(home.clone().add(V(Math.cos(i*TAU/16)*1.05,0,Math.sin(i*TAU/16)*1.05)))
   const dist=Math.min(...others.map(a=>Math.hypot(p.x-a.x,p.z-a.z))),score=Math.min(dist,1.15)+.08*p.clone().sub(home).dot(f)
   if(score>best.score){best.score=score;best.p=p}}
  return best.p}
 function travel(a,u){const p=home.clone().lerp(a.stop,u).addScaledVector(a.side,a.bend*Math.sin(Math.PI*u));return ground(p)}
 function pose(k,t,a,mode='idle',reaction=0,plan=false){
  idleApplied=false
  const C=k>=0?JOSHUA_CONTACT[k]:0,D=k>=0?JOSHUA_DUR[k]:1,wind=k>=0?band(t,0,.45)*(1-band(t,C-.17,C)):0,hit=k>=0?band(t,C-.21,C)*(1-band(t,C+.11,D-.07)):0
  const blend=k>=0?band(t,0,.25)*(1-band(t,D-.38,D-.04)):0,yaw=ALLY_STANCE209+(facing(a?.yaw??ALLY_STANCE209)-ALLY_STANCE209)*blend,[f,r]=basis(yaw)
  const go=k===0?band(t,.06,.68)*(1-band(t,.98,1.56)):0
  if(k===0&&!plan)root.position.copy(travel(a,go));else root.position.copy(home)
  for(const [b,q] of rest)b.quaternion.copy(q);mount.position.copy(base);mount.rotation.set(0,yaw-inYaw,0);root.updateMatrixWorld(true)
  const feet=legs.map(l=>[world(l[2]),l[2].getWorldQuaternion(Q())]);const g=k===0?(t>.06&&t<.68?(t-.06)/.62:t>.98&&t<1.56?(t-.98)/.58:-1):-1,w=g<0?0:Math.sin(Math.PI*g),stride=g<0?0:TAU*1.55*g,back=t>.98?-1:1,flinch=mode==='hurt'?Math.sin(Math.PI*clamp(reaction/.43))*(1-clamp(reaction/.43)):0,ko=mode==='ko'?ease(reaction/.68):0
  mount.position.y+=.031*w*Math.abs(Math.sin(stride))-.052*wind-.035*hit-.18*ko;mount.position.addScaledVector(f,(k===0?.055:0)*hit-.05*flinch);root.updateMatrixWorld(true)
  turn(hips,Y,(-.19*wind+.15*hit)*(k===0?1:.55));turn(spine,r,.11*wind-.16*hit+.30*flinch+.65*ko);turn(torso,Y,-.22*wind+.18*hit);turn(head,Y,.13*wind-.13*hit);turn(head,r,-.12*flinch+.19*ko)
  legs.forEach((l,i)=>{const [p,q]=feet[i],ss=Math.sin(stride+i*Math.PI);p.addScaledVector(f,back*.235*w*ss);p.y+=.13*w*Math.max(0,Math.cos(stride+i*Math.PI));solve(l,p,world(l[0]).addScaledVector(f,.8).addScaledVector(r,i?.10:-.10));l[2].quaternion.copy(l[2].parent.getWorldQuaternion(Q()).invert().multiply(q));l[2].updateWorldMatrix(false,true)})
  const arm=(i,neutral,up,act)=>{const chain=arms[i],p=world(chain[0]),w=world(chain[1]),reach=p.distanceTo(w)+w.distanceTo(world(chain[2])),off=v=>around(p,r,f,...v,reach)
   const wr=off(neutral).lerp(off(up),wind).lerp(off(act),hit);solve(chain,wr,off([i?.83:-.83,-.29,-.29]))}
  // Two distinct grammars: downward blessing/open palm vs raised command and forward cue.
  arm(0,[-.16,-.75,.20],k===0?[-.38,-.18,.44]:k===1?[-.28,.15,.52]:[-.38,.42,.37],k===0?[-.45,-.50,-.13]:k===1?[-.47,-.26,.68]:[-.39,.10,.72])
  arm(1,[.16,-.75,.20],k===0?[.39,.19,-.11]:k===1?[.20,-.69,.14]:[.28,.49,.29],k===0?[-.14,army&&a.enemy.row===0?-.55:-.25,.85]:k===1?[.16,-.59,.25]:[.14,.19,.80]);grip()
  const p=palm(),guard=V().addScaledVector(f,.52).addScaledVector(r,.75).addScaledVector(Y,.42).normalize(),raised=V().addScaledVector(r,.48).addScaledVector(f,-.31).addScaledVector(Y,.82).normalize()
  const axis=guard.lerp(raised,k===0?wind:k===2?wind*.72:0).normalize().lerp(k===0&&!plan&&a?.cut?a.cut:V().addScaledVector(f,k===2?.63:1).addScaledVector(Y,k===2?.68:0).normalize(),k===0||k===2?hit:0).normalize()
  // Recover vertically before crossing the neighboring bramble on the return lane.
  if(k===0&&!plan){const recover=band(t,.94,1.11)*(1-band(t,1.39,1.63));axis.lerp(Y,recover*.96).normalize()}
  blade.position.copy(p);blade.quaternion.setFromUnitVectors(Y,axis);blade.rotateY(.3);blade.updateWorldMatrix(false,true)
  return {hand:p,axis}}
 function planMelee(a,opponents){
  const all=roots(allies),other=roots(opponents.filter(e=>e!==a.enemy)),refYaw=a.yaw
  const palmOffset=pose(0,a.contact,a,'idle',0,true).hand.sub(home);let best=-1e9
  function measure(yaw,offset){const dir=basis(yaw)[0],stop=home.clone();let sy=home.y
   for(let n=0;n<8;n++){const dy=a.aim.y-(sy+offset.y),hz=Math.sqrt(Math.max(.03,tipY*tipY-dy*dy));stop.copy(a.aim).sub(offset).addScaledVector(dir,-hz);sy=ground(stop).y}
   return {stop,cut:a.aim.clone().sub(stop.clone().setY(army?sy:stop.y).add(offset)).normalize(),side:stop.clone().sub(home).setY(0).normalize().cross(Y)}}
  for(const turn of [0,-.41,.41,-.8,.8,-1.18,1.18,-1.52,1.52]){const yaw=refYaw+turn,{stop,cut,side}=measure(yaw,palmOffset.clone().applyAxisAngle(Y,turn))
   for(const bend of [0,-.58,.58,-1.1,1.1,-1.65,1.65,-2.2,2.2]){let ally=8,neighbor=8
    for(let i=0;i<=22;i++){const u=i/22,p=home.clone().lerp(stop,u).addScaledVector(side,Math.sin(Math.PI*u)*bend)
     for(const o of all)ally=Math.min(ally,Math.hypot(p.x-o.x,p.z-o.z));for(const o of other)neighbor=Math.min(neighbor,Math.hypot(p.x-o.x,p.z-o.z))}
    for(let i=0;i<=8;i++){const p=stop.clone().lerp(a.aim,i/8);for(const o of other)neighbor=Math.min(neighbor,Math.hypot(p.x-o.x,p.z-o.z));for(const o of all)ally=Math.min(ally,Math.hypot(p.x-o.x,p.z-o.z))}
    const score=25*Math.min(0,ally-1.37)+23*Math.min(0,neighbor-1.5)-.35*Math.abs(turn)-.3*Math.abs(bend)
    if(score>best){best=score;Object.assign(a,{yaw,stop:stop.clone(),cut:cut.clone(),side:side.clone(),bend,allyClearance:ally,otherClearance:neighbor})}
   }}
  Object.assign(a,measure(a.yaw,pose(0,a.contact,a,'idle',0,true).hand.sub(home)))
 }
 function cairn(t,a){const order=band(t,.13,.96)*12,fade=1-band(t,1.35,1.78);stones.visible=fade>.001;stones.count=12
  for(let i=0;i<12;i++){const tier=i<7?0:i<11?1:2,j=tier===0?i:i-7,n=tier===0?7:4,ang=j*TAU/n+(tier===1?.33:0),rad=tier===0?.30:tier===1?.17:0,co=a.cairn.clone().add(V(Math.sin(ang)*rad,0,Math.cos(ang)*rad)),h=tier===0?.105:tier===1?.105:.095,k=ease((order-i)/.8),s=V(.15+.018*(i%3),h,.15-.012*(i%2)).multiplyScalar(k*fade)
   const q=Q().setFromAxisAngle(Y,i*.91);co.y=mapGround(co).y+(.001+h*k+(tier===0?0:tier===1?.145:.285))*fade;setinst(stones,i,co,q,s)}
  stones.instanceMatrix.needsUpdate=true
  const u=clamp((t-.83)/.77);guards.visible=t>.83&&t<1.6;guards.count=a.allies.length;guardMat.opacity=.58*Math.sin(Math.PI*u)
  for(let i=0;i<a.allies.length;i++){const p=mapGround(world(a.allies[i].root),.031),s=.45+.25*u;setinst(guards,i,p,flat,V(s,s,1))}guards.instanceMatrix.needsUpdate=true
 }
 function command(t,a){const from=a.origin,arr=a.foes,TIME=a.contact;waves.count=0;waves.visible=t>.84&&t<TIME+.35
  waveMat.opacity=t<TIME?.50*band(t,.84,1.02):.50*(1-band(t,TIME,TIME+.35))
  for(const foe of arr){const target=targetP(foe),d=target.clone().sub(from).normalize(),q=Q().setFromUnitVectors(Z,d)
   // Begin each airborne echo at the edge of the enemy formation, rather than
   // projecting a full bright ring through the heads of the party in transit.
   for(let j=0;j<2;j++){const u=clamp((t-(.84+j*.11))/(TIME-(.84+j*.11))),p=from.clone().lerp(target,.62+.38*u),s=(j?.31:.47)*(.34+.66*u)*(1+.37*band(t,TIME,TIME+.35));setinst(waves,waves.count++,p,q,V(s,s,1))}}
  waves.instanceMatrix.needsUpdate=true
 }
 function capture(k){const a=active;if(!a)return []
  return k===0?[world(bladeContact)]:k===1?a.allies.map(o=>mapGround(world(o.root),.031)):a.foes.map((_,i)=>{const m=new T.Matrix4();waves.getMatrixAt(2*i,m);return V().setFromMatrixPosition(m)})}
 function frame(t,exact=false){if(dead||!active)return;const a=active,k=a.kind;t=exact?a.contact:T.MathUtils.clamp(t,0,a.dur);contacts=[]
  pose(k,t,a)
  if(k===0){flare.visible=t>=a.contact&&t<a.contact+.18;if(flare.visible){const u=clamp((t-a.contact)/.18);flare.position.copy(a.aim);flare.quaternion.setFromUnitVectors(Z,a.cut);flare.scale.setScalar(.095+.24*u);flare.material.opacity=.70*(1-u)}}
  else if(k===1)cairn(t,a);else command(t,a)
  if(Math.abs(t-a.contact)<.00001)contacts=capture(k)}
 function begin(kind,enemy,opponents=foes){if(dead||!Number.isInteger(kind)||kind<0||kind>2||!enemy?.root)return null
  clear();const aim=targetP(enemy),d=aim.clone().sub(home),yaw=Math.atan2(d.x,d.z)
  active={kind,enemy,aim,yaw,contact:JOSHUA_CONTACT[kind],dur:JOSHUA_DUR[kind],allies:allies.filter(u=>u?.root&&u.hp!==0).slice(0,guards.instanceMatrix.count),foes:opponents.filter(u=>u?.root&&u.hp!==0).slice(0,waveTargets),cairn:chooseCairn(),origin:home.clone().add(V(0,1.6,0)),stop:home.clone(),side:basis(yaw)[1],cut:basis(yaw)[0],bend:0}
  if(kind===0)planMelee(active,opponents);frame(0);return active}
 function idle(clock=0){if(dead||active)return;koSettled=false
  if(!idlePose){pose(-1,0,null);idlePose={bones:bones.map(o=>[o,o.quaternion.clone()]),mount:mount.position.clone(),q:mount.quaternion.clone(),ch:torso.quaternion.clone(),hd:head.quaternion.clone(),bladeQ:blade.quaternion.clone()}}
  if(!idleApplied){for(const [o,q] of idlePose.bones)o.quaternion.copy(q);mount.position.copy(idlePose.mount);mount.quaternion.copy(idlePose.q);blade.quaternion.copy(idlePose.bladeQ);idleApplied=true}
  torso.quaternion.copy(idlePose.ch);torso.rotateX(.011*Math.sin(clock*1.9));head.quaternion.copy(idlePose.hd);head.rotateY(.014*Math.sin(clock*.76));blade.visible=true;blade.position.copy(palm())}
 function finish(){if(dead)return;root.position.copy(home);active=null;clear();idleApplied=false;idle(0)}
 function react(t){if(!dead&&!active&&t>=0&&t<.43)pose(-1,0,null,'hurt',t)}
 function terminal(won,t){if(dead||active)return;if(won){idle(t);return}if(t>=.70&&koSettled)return;pose(-1,0,null,'ko',t);blade.visible=t<.66;if(t>=.70)koSettled=true}
 function dispose(){if(dead)return;finish();dead=true;effects.removeFromParent();mount.removeFromParent();for(const im of [stones,guards,waves])im.dispose();resources.forEach(r=>r.dispose())}
 finish();return {begin,frame,finish,idle,react,terminal,dispose,rig,mount,head,hand,palm,effects,blade,bladeContact,stones,guards,waves,flare,active:()=>active,impactPoints:()=>contacts.map(p=>p.clone()),impactPoint:()=>contacts[0]?.clone()||null}
}
