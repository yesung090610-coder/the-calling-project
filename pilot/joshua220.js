import {minGap239} from './geometryWork239.js'
// Opt-in v220 presentation. Retains the proven party/contact path and the source rig.
// Joshua commands at Jericho; the sun and moon stand still in response to prayer.
import {createJoshuaEcho220} from './joshuaEcho220.js'
import {commanderMotion227,createJoshuaSword227} from './joshuaSword227.js'
import * as T from 'three'
import {planMeleeRoute237} from './meleeRoute237.js'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import {ALLY_STANCE209} from './battleView207.js'
const JOSHUA_HEIGHT=2.44
export const JOSHUA_CONTACT220=Object.freeze([1.32,1.40,1.14])
export const JOSHUA_DUR220=Object.freeze([2.65,2.62,2.46])
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),Q=()=>new T.Quaternion(),Y=V(0,1,0),Z=V(0,0,1),TAU=Math.PI*2
const clamp=x=>T.MathUtils.clamp(x,0,1),ease=x=>{x=clamp(x);return x*x*(3-2*x)},band=(t,a,b)=>ease((t-a)/(b-a)),world=o=>o.getWorldPosition(V())
const basis=y=>{const f=V(Math.sin(y),0,Math.cos(y));return [f,f.clone().cross(Y)]}
const around=(p,r,f,x,y,z,s=1)=>p.clone().addScaledVector(r,x*s).addScaledVector(Y,y*s).addScaledVector(f,z*s)
const norm=n=>n.toLowerCase().replace(/[^a-z0-9]/g,'').replace(/^.*(?:mixamorig[0-9]*|bip01|armature)/,'')
const facing=(d,base=ALLY_STANCE209)=>base+Math.atan2(Math.sin(d-base),Math.cos(d-base))
const TAUNT=0xe6bc80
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
export function createJoshua220(scene,hero,model,hill=()=>0,{allies=[],foes=[],echoFactory=createJoshuaEcho220,polish227=false,route237=false}={}){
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
 mount.name='Joshua220 / adult rig';mount.scale.setScalar(JOSHUA_HEIGHT/height);root.updateMatrixWorld(true)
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
 const effects=new T.Group();effects.name='Joshua220 / pooled presentation';scene.add(effects)
 const resources=[],keep=o=>(resources.push(o),o),std=(c,more={})=>keep(new T.MeshStandardMaterial({color:c,...more})),transparent=c=>keep(new T.MeshBasicMaterial({color:c,transparent:true,opacity:0,side:T.DoubleSide,depthWrite:false}))
 const tipY=.92,blade=new T.Mesh(keep(bladeGeometry(tipY)),std(0xffffff,{vertexColors:true,metalness:.32,roughness:.62,side:T.DoubleSide}));effects.add(blade);blade.castShadow=true;blade.name='Joshua220 / commander blade'
 const bladeContact=new T.Object3D();bladeContact.position.y=tipY;blade.add(bladeContact)

 const edge=polish227?createJoshuaSword227(scene,hill,{compact:Number(globalThis.innerWidth)<600,reduced:globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches===true}):null
 const rite=echoFactory(scene,hill,{allies,foes}),ringGeo=keep(new T.RingGeometry(.88,1,28))
 const flare=new T.Mesh(ringGeo,transparent(TAUNT));effects.add(flare);flare.name='Joshua220 / selected sword contact'
 const ground=(p)=>p.setY(home.y+hill(p.x,p.z)-hill(home.x,home.z))
 let active=null,dead=false,koSettled=false,idlePose=null,idleApplied=false,contacts=[]
 const clear=()=>{flare.visible=false;rite.clear();edge?.clear();contacts=[]}
 const targetP=u=>u.plantImpact223?.(V())??world(u.root).add(V(0,u.castHeight??1,0))
 function roots(list){return list.filter(u=>u&&u!==hero&&u.root&&u.hp!==0).map(u=>world(u.root))}
 function travel(a,u){if(a.path237)return ground(a.path237.sample(u,V(),a.stop));const p=home.clone().lerp(a.stop,u).addScaledVector(a.side,a.bend*Math.sin(Math.PI*u));return ground(p)}
 function pose(k,t,a,mode='idle',reaction=0,plan=false){
  idleApplied=false
  const C=k>=0?JOSHUA_CONTACT220[k]:0,D=k>=0?JOSHUA_DUR220[k]:1
  const drill=k===0&&polish227?commanderMotion227(t):null
  const wind=k===0?band(t,.62,1.07)*(1-band(t,C-.23,C)):k===1?band(t,0,.61)*(1-band(t,C-.25,C)):k===2?band(t,.03,.67)*(1-band(t,.84,C)):0
  const hit=k>=0?band(t,C-(k===0?.22:.30),C)*(1-band(t,k===2?1.85:C+.16,D-.05)):0
  const blend=k>=0?band(t,0,.27)*(1-band(t,D-.44,D-.04)):0,yaw=ALLY_STANCE209+(facing(a?.yaw??ALLY_STANCE209)-ALLY_STANCE209)*blend,[f,r]=basis(yaw)
  const go=k===0?band(t,.09,1.13)*(1-band(t,1.55,2.55)):0
  if(k===0&&!plan)root.position.copy(travel(a,go));else root.position.copy(home)
  for(const [b,q] of rest)b.quaternion.copy(q);mount.position.copy(base);mount.rotation.set(0,yaw-inYaw,0);root.updateMatrixWorld(true)
  const feet=legs.map(l=>[world(l[2]),l[2].getWorldQuaternion(Q())])
  const during=k===0&&!plan,returning=t>1.55,g=!during?-1:t>.09&&t<1.13?(t-.09)/1.04:t>1.55&&t<2.55?(t-1.55): -1,w=g<0?0:Math.sin(Math.PI*g)**.66
  const length=a?.stop?Math.hypot(a.stop.x-home.x,a.stop.z-home.z)+Math.abs(a.bend||0)*.43:0
  const cycles=Math.max(1,Math.round(length/2.25)),dist=g<0?0:band(g,0,1),stride=g<0?0:TAU*cycles*dist,back=returning?-1:1
  const flinch=mode==='hurt'?Math.sin(Math.PI*clamp(reaction/.43))*(1-clamp(reaction/.43)):0,ko=mode==='ko'?ease(reaction/.68):0
  mount.position.y+=.078*w*Math.abs(Math.sin(stride))-.052*wind-.035*hit-.18*ko-(drill?.brace??0)*.045
  mount.position.addScaledVector(f,(k===0?.055:0)*hit-.05*flinch+.032*(drill?.hip??0));root.updateMatrixWorld(true)
  turn(hips,Y,drill?-.23*drill.draw+.27*drill.hip+w*.070*Math.sin(stride):(-.19*wind+.15*hit)*(k===0?1:.55)+w*.075*Math.sin(stride))
  turn(spine,r,.11*wind-.16*hit+.30*flinch+.65*ko+(k===0?.11*w*back:0)-(drill?.shoulder??0)*.045)
  turn(torso,Y,drill?-.31*drill.draw+.28*drill.shoulder-.10*w*Math.sin(stride):-.22*wind+.18*hit-.11*w*Math.sin(stride));turn(head,Y,.13*wind-.13*hit);turn(head,r,-.12*flinch+.19*ko+(k===2?-.34*hit:0))
  legs.forEach((l,i)=>{const [p,q]=feet[i],ss=Math.sin(stride+i*Math.PI),rest=p.clone()
   p.addScaledVector(f,back*.36*w*ss);p.y+=.22*w*Math.max(0,Math.cos(stride+i*Math.PI))
   if(drill&&a?.fixedFootStop&&!plan&&drill.brace>.001){
    // A world-space lead-foot plant, independent of the tiny refresh of the
    // enemy's breathing skin point. The back foot pushes, then gathers.
    const f0=basis(a.yaw)[0],fR=f0.clone().cross(Y),set=rest.sub(root.position).add(a.fixedFootStop)
    set.addScaledVector(f0,i?-.155:.235);set.addScaledVector(fR,i?.047:-.038)
    set.y=hill(set.x,set.z)+Math.max(.045,set.y-hill(a.fixedFootStop.x,a.fixedFootStop.z))-.006
    p.lerp(set,drill.brace*(i?.92:1))
   }
   solve(l,p,world(l[0]).addScaledVector(f,.8).addScaledVector(r,i?.10:-.10));l[2].quaternion.copy(l[2].parent.getWorldQuaternion(Q()).invert().multiply(q));l[2].updateWorldMatrix(false,true)})
  const arm=(i,neutral,up,act)=>{const chain=arms[i],p=world(chain[0]),w=world(chain[1]),reach=p.distanceTo(w)+w.distanceTo(world(chain[2])),off=v=>around(p,r,f,...v,reach)
   const wr=off(neutral).lerp(off(up),wind).lerp(off(act),hit);solve(chain,wr,off([i?.83:-.83,-.29,-.29]))}
  // The free arm counter-swings in transit and opens in a commanding signal;
  // the prophet never brings a horn to his mouth. Prayer lifts sword and gaze.
  arm(0,[-.16,-.75+.19*w,.20+.19*w*Math.sin(stride)],k===0?[-.38,-.18,.44]:k===1?[-.35,.25,.48]:[-.48,.22,.41],k===0?[-.45,-.50,-.13]:k===1?[-.64,.20,.54]:[-.60,.53,.24])
  arm(1,[.16,-.75+.13*w,.20-.12*w*Math.sin(stride)],k===0?[.39,.19,-.11]:k===1?[.39,.17,.27]:[.38,.39,.27],k===0?[-.14,army&&a.enemy.row===0?-.55:-.25,.85]:k===1?[.38,-.16,.72]:[.38,.78,.32]);grip()
  const p=palm(),guard=V().addScaledVector(f,.52).addScaledVector(r,.75).addScaledVector(Y,.42).normalize(),raised=V().addScaledVector(r,.48).addScaledVector(f,-.31).addScaledVector(Y,.82).normalize()
  const bladeAim=k===0&&!plan&&a?.cut?a.cut:k===2?V().addScaledVector(f,.13).addScaledVector(r,.12).addScaledVector(Y,.98).normalize():V().addScaledVector(f,.88).addScaledVector(Y,.25).normalize()
  const axis=guard.lerp(raised,k===0?wind:k===2?wind*.85:wind*.45).normalize().lerp(bladeAim,k>=0?hit:0).normalize()
  // Recover vertically before crossing the neighboring bramble on the return lane.
  if(k===0&&!plan){const recover=drill?.recover??band(t,1.46,1.62)*(1-band(t,2.22,2.56));axis.lerp(Y,recover*.96).normalize()}
  blade.position.copy(p);blade.quaternion.setFromUnitVectors(Y,axis);blade.rotateY(.3+(drill?.draw??0)*.31-(drill?.shoulder??0)*.20);blade.updateWorldMatrix(false,true)
  return {hand:p,axis}}
 function planMelee(a,opponents){
  const all=roots(allies),other=roots(opponents.filter(e=>e!==a.enemy)),refYaw=a.yaw
  const palmOffset=pose(0,a.contact,a,'idle',0,true).hand.sub(home);let best=-1e9
  const tmp=V(),weight=Array.from({length:23},(_,i)=>Math.sin(Math.PI*(i/22)))
  function measure(yaw,offset){const dir=basis(yaw)[0],stop=home.clone();let sy=home.y
   for(let n=0;n<8;n++){const dy=a.aim.y-(sy+offset.y),hz=Math.sqrt(Math.max(.03,tipY*tipY-dy*dy));stop.copy(a.aim).sub(offset).addScaledVector(dir,-hz);sy=ground(stop).y}
   return {stop,cut:a.aim.clone().sub(stop.clone().setY(army?sy:stop.y).add(offset)).normalize(),side:stop.clone().sub(home).setY(0).normalize().cross(Y)}}
  for(const turn of [0,-.41,.41,-.8,.8,-1.18,1.18,-1.52,1.52]){const yaw=refYaw+turn,{stop,cut,side}=measure(yaw,palmOffset.clone().applyAxisAngle(Y,turn))
   let cutNeighbor=8,cutAlly=8;for(let i=0;i<=8;i++){const p=tmp.copy(stop).lerp(a.aim,i/8);cutNeighbor=minGap239(p.x,p.z,other,cutNeighbor);cutAlly=minGap239(p.x,p.z,all,cutAlly)}
   for(const bend of [0,-.58,.58,-1.1,1.1,-1.65,1.65,-2.2,2.2]){let ally=cutAlly,neighbor=cutNeighbor
    for(let i=0;i<=22;i++){const u=i/22,p=tmp.copy(home).lerp(stop,u).addScaledVector(side,weight[i]*bend)
     ally=minGap239(p.x,p.z,all,ally);neighbor=minGap239(p.x,p.z,other,neighbor)}
    const score=25*Math.min(0,ally-1.37)+23*Math.min(0,neighbor-1.5)-.35*Math.abs(turn)-.3*Math.abs(bend)
    if(score>best){best=score;Object.assign(a,{yaw,stop:stop.clone(),cut:cut.clone(),side:side.clone(),bend,allyClearance:ally,otherClearance:neighbor})}
   }}
  const strikePalm=pose(0,a.contact,a,'idle',0,true).hand.sub(home)
  Object.assign(a,measure(a.yaw,strikePalm));if(polish227)a.fixedFootStop=a.stop.clone()
  if(route237){const baseline=Array.from({length:101},(_,i)=>travel(a,i/100));a.path237=planMeleeRoute237({home,end:a.stop,allies,actor:hero,foes:opponents,target:a.enemy,hill,baseline})}
  // Keep the chosen lane. Only the last part of the swing follows the
  // breathing head's true skin point, without detaching the hilt from the hand.
  if(a.enemy.getPlantRig223?.())a.track223=()=>{a.enemy.plantImpact223(a.aim);const aim=measure(a.yaw,strikePalm);a.stop.copy(aim.stop);a.cut.copy(aim.cut)}
 }
 function capture(k){const a=active;if(!a)return []
   if(k===0)return [world(bladeContact)]
   if(k===1)return rite.impact(a)
   return a.allies.filter(x=>x.hp>0).map(x=>{const p=world(x.root);p.y=hill(p.x,p.z)+.033;return p})
 }
 function frame(t,exact=false){if(dead||!active)return;const a=active,k=a.kind;t=exact?a.contact:T.MathUtils.clamp(t,0,a.dur);contacts=[]
  if(a.track223&&t>=a.contact-.27){a.track223();if(t>=a.contact)a.track223=null}
  pose(k,t,a)
  if(k===0&&edge){edge.frame(t,a,blade.position,world(bladeContact));flare.visible=false}
  else if(k===0){flare.visible=t>=a.contact&&t<a.contact+.18;if(flare.visible){const u=clamp((t-a.contact)/.18);flare.position.copy(a.aim);flare.quaternion.setFromUnitVectors(Z,a.cut);flare.scale.setScalar(.095+.24*u);flare.material.opacity=.70*(1-u)}}
  else if(k===1)rite.wall(t,a);else rite.daylight(t,a)
  if(Math.abs(t-a.contact)<.00001)contacts=capture(k)}
 function begin(kind,enemy,opponents=foes,presentation={}){if(dead||!Number.isInteger(kind)||kind<0||kind>2||!enemy?.root)return null
  clear();const aim=targetP(enemy),d=aim.clone().sub(home),yaw=Math.atan2(d.x,d.z)
  active={kind,enemy,aim,yaw,contact:JOSHUA_CONTACT220[kind],dur:JOSHUA_DUR220[kind],allies:allies.filter(u=>u?.root&&u.hp!==0).slice(0,5),foes:opponents.filter(u=>u?.root&&u.hp!==0).slice(0,waveTargets),origin:home.clone().add(V(0,1.6,0)),stop:home.clone(),side:basis(yaw)[1],cut:basis(yaw)[0],bend:0}
  if(Object.prototype.hasOwnProperty.call(presentation,'recipient'))active.recipient=presentation.recipient;
  if(kind===0){planMelee(active,opponents);edge?.start(active)}else rite.start(active);frame(0);return active}
 function idle(clock=0){if(dead||active)return;koSettled=false
  if(!idlePose){pose(-1,0,null);idlePose={bones:bones.map(o=>[o,o.quaternion.clone()]),mount:mount.position.clone(),q:mount.quaternion.clone(),ch:torso.quaternion.clone(),hd:head.quaternion.clone(),bladeQ:blade.quaternion.clone()}}
  if(!idleApplied){for(const [o,q] of idlePose.bones)o.quaternion.copy(q);mount.position.copy(idlePose.mount);mount.quaternion.copy(idlePose.q);blade.quaternion.copy(idlePose.bladeQ);idleApplied=true}
  torso.quaternion.copy(idlePose.ch);torso.rotateX(.011*Math.sin(clock*1.9));head.quaternion.copy(idlePose.hd);head.rotateY(.014*Math.sin(clock*.76));blade.visible=true;blade.position.copy(palm())}
 function finish(){if(dead)return;root.position.copy(home);active=null;clear();idleApplied=false;idle(0)}
 function react(t){if(!dead&&!active&&t>=0&&t<.43)pose(-1,0,null,'hurt',t)}
 function terminal(won,t){if(dead||active)return;if(won){idle(t);return}if(t>=.70&&koSettled)return;pose(-1,0,null,'ko',t);blade.visible=t<.66;if(t>=.70)koSettled=true}
 function dispose(){if(dead)return;finish();dead=true;effects.removeFromParent();mount.removeFromParent();rite.dispose();edge?.dispose();resources.forEach(r=>r.dispose())}
 finish();return {begin,frame,finish,idle,react,terminal,dispose,polish227,edge,rig,mount,head,hand,palm,effects,blade,bladeContact,rite,flare,active:()=>active,impactPoints:()=>contacts.map(p=>p.clone()),impactPoint:()=>contacts[0]?.clone()||null}
}
