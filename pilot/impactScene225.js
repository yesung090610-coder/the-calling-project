// Stage-only, deterministic presentation. One preallocated unlit, soft-alpha
// triangle buffer for the entire party including six-target spells. NO timers,
// gameplay writes, full-screen flash, target-changing raycasts or new textures.
import * as T from 'three'
import {davidImpact227} from './davidImpact227.js'
import {absorbTone228} from './aaronTone228.js'
import {createBlessing225} from './blessing225.js'
import {score225,SCORE225,pcmImpact225} from './impactScore225.js'
const V=(...x)=>new T.Vector3(...x),clamp=x=>Math.max(0,Math.min(1,x)),tau=Math.PI*2,mix=(a,b,k)=>a+(b-a)*k
const palette=Object.fromEntries(Object.entries(SCORE225).map(([k,v])=>[k,[new T.Color(v.base),new T.Color(v.light)]]))
const RELEASE_AT225={sea:.59,wind:.25,sling:.53,ela:.85,gate:1.12,pillars:1.48,fang:.90}
const reach={jaw:.81,goliath:1.05,commander:.86,staff:.72},keepKinds=new Set(['jaw','pillars','gate','jericho'])
export function createImpactScene225(scene,{hill=()=>0,compact=false,reduced=false,getGame}={}){
 const cap=compact?5760:8640,xyz=new Float32Array(cap*3),rgba=new Float32Array(cap*4),geom=new T.BufferGeometry(),pos=new T.BufferAttribute(xyz,3).setUsage(T.DynamicDrawUsage),col=new T.BufferAttribute(rgba,4).setUsage(T.DynamicDrawUsage)
 geom.setAttribute('position',pos);geom.setAttribute('color',col);geom.setDrawRange(0,0)
 const mat=new T.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,side:T.DoubleSide,toneMapped:false,forceSinglePass:true})
 const mesh=new T.Mesh(geom,mat);mesh.name='v225 · localized party contact strokes';mesh.frustumCulled=false;mesh.renderOrder=4;mesh.raycast=()=>{};mesh.userData.nonSolid=true;scene.add(mesh);mesh.visible=false
 const tmp=V(),q=V(),o=V(),zero=V(),a0=V(),a1=V(),b0=V(),b1=V(),end=V(),axis=V(),side=V(),up=V(0,1,0),cameraRight=V(1,0,0),cameraUp=V(0,1,0)
 const anchors=Array.from({length:6},()=>({p:V(),floor:V(),dir:V(),unit:null})),trace=Array.from({length:8},()=>({p:V(),h:V(),at:-1}))
 let count=0,wrote=0,maxVertices=0,saturated=0,lastClock=-1,rec=null,prof=null,start=0,hit=-Infinity,hitSeen=false,released=false,dead=false,tint=null,kick=0,travelPos=null,trailTotal=0
 let absorbAt228=-Infinity;let groundSound=false;let warmTimer=null,warmed=false,recordStaged=false;const targetCount=()=>count,game=()=>getGame?.(),snd=()=>game()?.samson?.sound
 function initSound(){if(dead||snd()?.muted?.())return;snd()?.stageRecorded227?.();snd()?.unlock?.();if(warmed||!(globalThis.AudioContext||globalThis.webkitAudioContext))return;warmed=true
  const todo=Object.keys(SCORE225).flatMap(id=>['release','contact'].filter(part=>!(part==='contact'?keepKinds.has(id):['pillars','gate','jericho'].includes(id))).map(s=>'225:'+id+':'+s)).concat(['225:gate:ground','225:pillars:ground']);const prime=()=>{if(dead||!todo.length)return;pcmImpact225(todo.shift());if(todo.length)warmTimer=setTimeout(prime,15)};warmTimer=setTimeout(prime,0)}
 function play(part){if(!prof||dead||snd()?.muted?.()||(part==='contact'&&keepKinds.has(prof.id)||part==='release'&&['pillars','gate','jericho'].includes(prof.id)))return false
  return snd()?.playLocal220?.('225:'+prof.id+':'+part,pcmImpact225,game()?.playback216?.state?.().speed??1)}
 function wipe(){rec=prof=null;count=0;hit=-Infinity;kick=0;hitSeen=released=groundSound=false;trailTotal=0;travelPos=null;lastClock=-1;for(const k of trace)k.at=-1;geom.setDrawRange(0,0);mesh.visible=false}
 function store(unit,ally=false){
  if(!unit?.root||count>=anchors.length||anchors.slice(0,count).some(a=>a.unit===unit))return
  const k=anchors[count++],davidHit=rec.actor===2?game()?.david?.impactPoint?.():null;k.unit=unit;k.p.set(0,0,0)
  if(ally){const bone=unit.root.getObjectByName('mixamorigSpine1')||unit.root.getObjectByName('mixamorigSpine');if(bone)bone.getWorldPosition(k.p);else{unit.root.getWorldPosition(k.p);k.p.y+=1.21}}
  else if(davidHit){k.p.copy(davidHit)}
  else if(!unit.plantImpact223?.(k.p)){unit.root.getWorldPosition(k.p);k.p.y+=unit.castHeight??.85}
  k.floor.set(k.p.x,hill(k.p.x,k.p.z)+.028,k.p.z)
  const actor=game()?.allies[rec.actor];if(actor)actor.root.getWorldPosition(tmp);else tmp.set(-3,0,0)
  k.dir.copy(k.p).sub(tmp);k.dir.y=0;if(k.dir.lengthSq()<.0001)k.dir.set(1,0,0);k.dir.normalize()
 }
 function event(e){const g=game();if(dead||!g)return
  const st=g.state,a=st.action
  if(e.type==='wave'||e.type==='end'){absorbAt228=-Infinity;snd()?.clearRecorded227?.();wipe();return}
  if(e.type==='personalGuard'&&g.aaron?.presentation228&&e.absorbed>0){
   // Multiple simultaneous hits in a single counter share one audible ring.
   if(!snd()?.muted?.()&&st.clock!==absorbAt228){absorbAt228=st.clock;snd()?.playLocal220?.('228:ward-absorb',absorbTone228,g.playback216?.state?.().speed??1)}
   return
  }
  if(e.type==='cast'){wipe();prof=score225(a);if(!prof)return;rec=a;start=a.t;snd()?.beginRecorded227?.(prof.id,()=>game()?.playback216?.state?.().speed??1);return}
  if(!rec||rec!==a||!prof)return
  if(e.type==='damage'&&typeof e.source==='number'&&e.source===a.actor)store(e.unit)
  if(e.type==='heal'||e.type==='protection')store(e.unit,true)
  if(e.type==='hit'&&!hitSeen){hitSeen=true;hit=st.clock;kick=reduced?0:prof.kick
   if(a.actor===4&&!a.finalStand){for(const u of a.friendlyTargets??[])store(u,true)}
   if(prof.id==='sun'&&st.sun220){if(Object.prototype.hasOwnProperty.call(a,'sunRecipient244')){if(a.sunRecipient244?.hp)store(a.sunRecipient244,true)}else{const recipient=g.allies.find((v,i)=>v.hp>0&&i!==3)??g.allies[3];store(recipient,true)}}
   play('contact')
  }
 }
 function vert(p,shade,alpha){if(wrote>=cap){saturated++;return}const n=wrote++,j=n*3,k=n*4,c0=tint[0],c1=tint[1];xyz[j]=p.x;xyz[j+1]=p.y;xyz[j+2]=p.z;rgba[k]=mix(c0.r,c1.r,shade);rgba[k+1]=mix(c0.g,c1.g,shade);rgba[k+2]=mix(c0.b,c1.b,shade);rgba[k+3]=clamp(alpha)}
 function quad(ap,aq,bq,bp,sh,al,far=al){if(wrote+6>cap){saturated++;return}vert(ap,sh,al);vert(aq,sh,al);vert(bq,1,far);vert(ap,sh,al);vert(bq,1,far);vert(bp,.86,far)}
 // width is world-space: an angular ribbon, not a camera-size sprite.
 function line(a,b,width,shade,al,fade=al,across=cameraRight){a0.copy(a).addScaledVector(across,width);a1.copy(a).addScaledVector(across,-width);b0.copy(b).addScaledVector(across,width*.38);b1.copy(b).addScaledVector(across,-width*.38);quad(a0,a1,b1,b0,shade,al,fade)}
 function flatRing(c,rx,rz,w,s,e,shade,al,N=compact?15:22){if(al<=.008||rx<=.001)return;for(let j=0;j<N;j++){
  const a=s+(e-s)*j/N,b=s+(e-s)*(j+1)/N,ax=Math.cos(a),az=Math.sin(a),bx=Math.cos(b),bz=Math.sin(b);
  a0.set(c.x+ax*rx,c.y,c.z+az*rz);a1.set(c.x+ax*(rx+w),c.y,c.z+az*(rz+w));b0.set(c.x+bx*rx,c.y,c.z+bz*rz);b1.set(c.x+bx*(rx+w),c.y,c.z+bz*(rz+w));quad(a0,a1,b1,b0,shade,al,al*.98)
 }}
 function shard(p,basis,h,w,d,al,sh){if(wrote+12>cap||al<=.008)return;const dx=basis.x,dz=basis.z
  a0.copy(p).addScaledVector(basis,-w);a1.copy(p).addScaledVector(basis,w)
  b0.set(p.x-dz*d,p.y+h*.62,p.z+dx*d);b1.set(p.x+dz*d*.65,p.y+h,p.z-dx*d*.65)
  vert(a0,sh,al);vert(a1,.05,al);vert(b0,.30,al);vert(a0,sh,al);vert(b0,.30,al);vert(b1,1,al);vert(a1,.20,al);vert(b1,1,al);vert(b0,.40,al);vert(a0,.72,al);vert(b1,.96,al);vert(a1,.18,al)
 }
 const debris=new Set(['quarry','timber','fault','ice']),swift=new Set(['stone','pierce','stave','fang','thrust']),steel=new Set(['slash','cleave']),bless=new Set(['petal','ward','bloom','sunrise'])
 const rite225=createBlessing225({quad,line,ring:flatRing,tone:colors=>{tint=colors},compact,reduced})
 function drawHit(k,i,age){if(rec.actor===4&&!rec.finalStand&&game()?.aaron?.presentation228)return;if((prof.id==='commander'||prof.id==='sun')&&game()?.joshua?.polish227)return;const shape=prof.shape,u=clamp(age/prof.tail),r=prof.radius*(reduced?.76:1),al=(1-u)**1.5,rad=r*(.19+.83*(1-(1-u)**2)),n=compact?7:10,base=k.p,origin=k.floor,D=k.dir
  if(u>=1)return
  if(rec.actor===2){davidImpact227({local:prof.id,age,u,compact,reduced,base,dir:D,right:cameraRight,up:cameraUp,line,quad,shard,tone:c=>{tint=c}});tint=palette[prof.id];return}
  if(shape==='quarry'||shape==='timber'){
   // First the target is struck by the solid prop. Stone/wood cannot break in
   // midair: add their material dust only at each actual floor.contact below.
   side.set(-D.z,0,D.x)
   for(let j=0;j<3;j++){const span=.10+u*.72,off=(j-1)*.53;
    o.copy(base).addScaledVector(side,off*.09);end.copy(o).addScaledVector(side,span*off).addScaledVector(D,span*(.72-Math.abs(off)*.30));end.y+=span*.23;line(o,end,.046*(1-u),.37,al*.82,.06*al,side)}
  }else if(debris.has(shape)){
   const icy=shape==='ice',wood=shape==='timber',masonry=shape==='fault',center=masonry||!icy?origin:base
   // Fast compression ring and delayed fragments never mask the actual prop.
   if(!icy)for(let a=0;a<3;a++)flatRing(center,rad*(wood?1.16:1),rad*(wood?.61:.90),.030*(1-u),.25+a*2.09,1.77+a*2.09,.42,.57*al,compact?6:9)
   for(let j=0;j<(reduced?4:n);j++){const a=j*2.39996+i*.67,f=.35+.65*((j*19%31)/31),dx=Math.cos(a),dz=Math.sin(a),dist=r*(.08+u*.94)*f
    q.copy(center);q.x+=dx*dist;q.z+=dz*dist;q.y+=r*(.06+.55*Math.sin(Math.PI*u))*f;if(icy)q.y-=u*r*.57
    axis.set(dx,0,dz);shard(q,axis,r*(wood?.24:icy?.18:.13)*(1-.7*u),r*(wood?.028:.050)*(1-u),r*.04,al,.18+.06*(j%7))
   }
   if(masonry||shape==='quarry'){for(let j=0;j<4;j++){const a=.5+j*1.67,dx=Math.cos(a),dz=Math.sin(a);o.copy(origin);end.copy(o);end.x+=dx*rad*.84;end.z+=dz*rad*.84;axis.set(-dz,0,dx);line(o,end,.026*(1-u),.14,al*.80,.08*al,axis)}}
  }else if(swift.has(shape)||steel.has(shape)){
   side.set(-D.z,0,D.x);const slash=steel.has(shape),heavy=shape==='cleave',len=(shape==='fang'?2:slash?3:shape==='pierce'?7:5)
   for(let j=0;j<len;j++){const m=(j/(len-1)-.5),span=r*(.34+(1-(1-u)**3)*(heavy?1.30:.92)),dy=shape==='fang'?-.29:slash?m*.65+.27:m*.66
    o.copy(base).addScaledVector(side,m*(shape==='fang'?.13:.055)*r);o.y+=.03;end.copy(o).addScaledVector(D,-span*(.24+.46*Math.abs(m))).addScaledVector(side,m*span*(heavy?2.44:1.86));end.y+=dy*span
    line(o,end,(heavy?.071:slash?.052:.039)*r*(1-u),.72,.94*al,al*.13,cameraUp)
   }
   // Brief camera-facing glint under the edge; it stays anchored on the skin
   // and never implies that the stone is a magical projectile.
   const glint=Math.max(0,1-age/(heavy?.14:.095));if(glint>0&&shape!=='fang'){
    q.copy(base).addScaledVector(D,-.048);const w=r*(heavy?.24:.13)*glint,h=r*(heavy?.38:.19)*glint;
    a0.copy(q).addScaledVector(cameraRight,-w);a1.copy(q).addScaledVector(cameraUp,h);
    b0.copy(q).addScaledVector(cameraRight,w);b1.copy(q).addScaledVector(cameraUp,-h*.57);
    quad(a0,a1,b0,b1,.84,.90*glint,.45*glint)}
   // A few near-side splinters project clearly even when the strike sits
   // behind a bramble's thick front bark. Roots stay at the true socket.
   if((slash||shape==='thrust'||shape==='pierce')&&!reduced)for(let j=0;j<(heavy?7:5);j++){
    const a=(j%2?1.82:-1.13)+j*.54,dx=Math.cos(a),dy=Math.sin(a),reach=r*(heavy?.90:.69)*(j%3===0?1:.77)*(.54+.72*(1-(1-u)**2));
    q.copy(base).addScaledVector(D,-.06);o.copy(q).addScaledVector(cameraRight,dx*reach*.20).addScaledVector(cameraUp,dy*reach*.20);
    end.copy(q).addScaledVector(cameraRight,dx*reach).addScaledVector(cameraUp,dy*reach);axis.copy(cameraRight).multiplyScalar(-dy).addScaledVector(cameraUp,dx);
    line(o,end,(heavy?.043:.030)*(1-u),.66,al*.89,al*.16,axis)}
   if(heavy||shape==='pierce')for(let j=0;j<4;j++){const a=j*1.62+.45;q.copy(base).addScaledVector(side,Math.sin(a)*rad*.61).addScaledVector(D,rad*.46);q.y+=Math.cos(a)*rad*.45;shard(q,side,r*.10*(1-u),r*.029,.025,al,.66)}
  }else if(shape==='helix'||shape==='crest'){
   const sea=shape==='crest',M=reduced?2:3;for(let j=0;j<M;j++){const a= j*tau/M +u*1.5
    for(let z=0;z<(compact?5:8);z++){const seg=compact?5:8,f=z/seg,f2=(z+1)/seg,b=a+f*2.0,bb=a+f2*2.0
     o.set(base.x+Math.cos(b)*rad*.70,base.y+(.12+f*.37-.23*u)*r,base.z+Math.sin(b)*rad*.70)
     end.set(base.x+Math.cos(bb)*rad*.70,base.y+(.12+f2*.37-.23*u)*r,base.z+Math.sin(bb)*rad*.70)
     line(o,end,.027*(1-f*.6),.50,.66*al*(1-f*.45),.44*al,up)}
   }if(sea)flatRing(origin,rad,rad*.83,.027,.2,tau-.15,.86,.50*al)
  }else if(bless.has(shape)){
   const shield=shape==='ward',solar=shape==='sunrise',bloom=shape==='bloom',N=shield?6:solar?8:bloom?6:4
   if(shield){rite225.ward(k,age,cameraRight,cameraUp);tint=palette[prof.id];return}
   if(solar){const handoff=clamp((age-.60)/.19),shaft=handoff*(1-clamp((age-.83)/.43));for(let j=0;j<(reduced?1:3);j++){
     const shift=(j-1)*.21;o.copy(base).addScaledVector(cameraRight,shift-.24);o.y+=1.57-Math.abs(shift)*.95;end.copy(base).addScaledVector(cameraRight,shift);end.y-=.12;
     line(o,end,(j===1?.155:.072)*shaft,.55,(j===1?.39:.25)*shaft,.02*shaft,cameraRight)}}
   if(bloom){rite225.almond(k,i,age,cameraRight,cameraUp);tint=palette[prof.id];return}
   if(shield||solar)flatRing(origin,rad*.82,rad*.82,.040,0,tau,.62,al*.72)
   for(let j=0;j<(reduced?Math.min(4,N):N);j++){const a=j*tau/N+.18*(i+u),dx=Math.cos(a),dz=Math.sin(a);q.set(base.x+dx*rad*.67,base.y+(.13+u*(solar?.62:.48)+.12*Math.sin(a+u*4))*r,base.z+dz*rad*.67)
    axis.set(-dz,0,dx);if(shield){o.copy(q);o.y-=r*.22;end.copy(q);end.addScaledVector(axis,r*.17);end.y+=r*.14;line(o,end,.025,.32,al*.87,al*.72,axis);o.copy(end);end.addScaledVector(axis,-r*.19);end.y+=r*.14;line(o,end,.022,.64,al*.76,al*.48,axis)}
    else if(solar){o.copy(q);end.copy(q);end.y+=r*(.16+.10*Math.cos(a));line(o,end,.024,.68,al,.10*al,axis)}
    else {shard(q,axis,r*.122,r*.057,r*.038,al*(.75+.2*Math.sin(a)),.55);if(j%2===0){end.copy(q);end.y+=r*.066;end.addScaledVector(axis,r*.057);shard(end,axis,r*.085,r*.047,r*.023,.67*al,.62)}}
   }
  }
 }
 const traceFrom=V(),traceTip=V(),traceHand=V(),localTip=V(),jawTipCache=new WeakMap(),gestureOffset=V()
 const stalk=()=>game()?.aaron?.staffContact
 function jawTip(mesh,out){
  if(!mesh?.geometry)return null
  let p=jawTipCache.get(mesh);if(!p){const pos=mesh.geometry.attributes.position;let max=-1;p=V();for(let i=0;i<pos.count;i++){localTip.fromBufferAttribute(pos,i);const n=localTip.lengthSq();if(n>max){max=n;p.copy(localTip)}}jawTipCache.set(mesh,p)}
  return mesh.localToWorld(out.copy(p))
 }
 function socket(out){
  const g=game(),id=prof.id
  if(id==='jaw'){const a=g.samson;if(!a?.weapon||a.accents226)return null;return jawTip(a.weapon,out)}
  if(id==='commander'&&g.joshua?.polish227)return false
  const ob=id==='goliath'?g.david?.swordContact:id==='commander'?g.joshua?.bladeContact:id==='staff'?stalk():id==='sling'||id==='ela'?(g.david?.stone?.visible?g.david.stone:g.david?.pouch):null
  return ob?.getWorldPosition(out)
 }
 function hand(out){const g=game();if(prof.id==='goliath'&&g.david?.sword)return g.david.sword.localToWorld(out.set(.083,.49,0));const b=rec.actor===1?g.samson?.hand:rec.actor===2?g.david?.hand:rec.actor===3?g.joshua?.hand:g.aaron?.hand;return b?.getWorldPosition(out)}
 function trail(now,t){
  if(reduced||!rec||game()?.state.action!==rec)return
  if(rec.actor===2&&rec.kind<2)return // physical pebble already has a short matte air wake
  const id=prof.id,loose=id==='sling'||id==='ela',window=loose?.37:id==='goliath'?.29:.23
  if(!(loose||reach[id])||t<rec.contact-window||t>rec.contact+(loose?.022:.12))return
  if(socket(traceTip)&&hand(traceHand)){
   if(lastClock!==now){const old=trailTotal?trace[(trailTotal-1)%trace.length]:null
    if(!old||old.p.distanceToSquared(traceTip)<2.5**2){const item=trace[trailTotal%trace.length];item.at=now;item.p.copy(traceTip);item.h.copy(traceHand);trailTotal++}
    else{trailTotal=0;for(const x of trace)x.at=-1}
   }
   for(let n=1;n<Math.min(trace.length,trailTotal);n++){const j=trailTotal-n,s=trace[j%trace.length],prev=trace[(j-1)%trace.length],age=now-prev.at
    if(age>.12||!Number.isFinite(age)||s.p.distanceToSquared(prev.p)>2.5**2)continue;const a=(1-age/.12)*.54
    if(loose){line(prev.p,s.p,id==='ela'?.051:.027,.65,a*.79,a*.22,cameraUp)}
    else if(id==='goliath'){
     // Three measured positions on the real steel, never screen-space arcs or
     // extrapolated tip geometry. Strongest only during the moving stroke.
     if(s.p.distanceToSquared(prev.p)<.00032)continue
     const fade=(1-age/.12),speed=Math.min(1,s.p.distanceTo(prev.p)/Math.max(.001,s.at-prev.at)/4.2)
     tint=palette.goliath;o.lerpVectors(s.h,s.p,.18);end.lerpVectors(prev.h,prev.p,.18);quad(o,s.p,prev.p,end,.43,fade*.37*speed,fade*.09*speed)
     o.lerpVectors(s.h,s.p,.85);end.lerpVectors(prev.h,prev.p,.85);quad(o,s.p,prev.p,end,.89,fade*.80*speed,fade*.29*speed);tint=palette[prof.id]
    }
    else{o.lerpVectors(s.h,s.p,.68);end.lerpVectors(prev.h,prev.p,.68);quad(o,s.p,prev.p,end,.53,a*.70,a*.15)}
   }
  }
 }
 function tension(t){
  // Sampling a real moving pouch/hand sells the wind-up without inventing a
  // projectile or marking a hostile as hit before the controller does.
  if(reduced||!rec||game()?.state.action!==rec||hitSeen)return
  const g=game(),id=prof.id,u=t/rec.contact,pulse=Math.sin(Math.PI*clamp((u-.33)/.48))
  if(u<=.33||u>.81||pulse<.04)return
  if(id==='sling'||id==='ela'){
   if(!g.david?.pouch)return;g.david.pouch.getWorldPosition(o);g.david.hand.getWorldPosition(end);axis.copy(end).sub(o);if(axis.lengthSq()<.0001)return;end.copy(o).addScaledVector(axis.normalize(),id==='ela'?.17:.10)
   line(o,end,.019*pulse,.66,.51*pulse,.04,cameraUp)
  }else if(id==='gate'||id==='pillars'){
   // Weight loads at the hero's feet, not the foe's. Dust squeezes out to
   // either side and dies before the piece is airborne.
   const ally=g.allies[1];ally.root.getWorldPosition(o);o.y=hill(o.x,o.z)+.022
   for(let j=0;j<2;j++){gestureOffset.copy(o);gestureOffset.z+=(j?1:-1)*.23;flatRing(gestureOffset,.12+u*.17,.11+u*.15,.024,.2+j*2.5,1.70+j*2.5,.15,.47*pulse,7)}
  }else if(id==='ward'||id==='almond'||id==='encourage'){if(!stalk())return;stalk().getWorldPosition(o);for(let i=0;i<3;i++){const n=t*4+i*tau/3;q.copy(o);q.x+=Math.cos(n)*.065;q.z+=Math.sin(n)*.065;q.y+=.07*pulse;shard(q,cameraRight,.045*pulse,.019,.010,pulse*.75,.75)}}
 }
 function groundAfter(age){
  const g=game();if(!rec||!['gate','pillars'].includes(prof.id)||age<0)return
  const wood=prof.id==='gate',ev=wood?g?.samson?.gazaGate?.event?.():g?.samson?.lastStrength?.active?.();if(!ev)return
  const feet=wood?[ev.floor]:ev.floors;if(!feet)return
  if(!groundSound&&feet[0]?.contact&&age>=(wood?.145:.115)){groundSound=true;play('ground')}
  for(let i=0;i<feet.length;i++){const point=feet[i]?.contact;if(!point)continue;const dt=age-(wood?.145:i?.139:.115),u=dt/(wood?.40:.46);if(u<=0||u>=1)continue
   const fade=(1-u)**1.6,rad=.12+.88*(1-(1-u)**2),rings=reduced?1:3;o.copy(point);o.y=hill(o.x,o.z)+.027
   for(let n=0;n<rings;n++)flatRing(o,rad*(wood?1.05:.92),rad*(wood?.64:.91),.043*(1-u),n*2.10+.2,n*2.10+1.89,.21,fade*.62,8)
   for(let j=0;j<(reduced?3:compact?8:12);j++){const a=j*2.39996+i*.9,f=.42+.52*((j*11)%17)/17,dx=Math.cos(a),dz=Math.sin(a);q.copy(o);q.x+=dx*rad*f;q.z+=dz*rad*f;q.y+=.041+.59*Math.sin(Math.PI*u)*f;axis.set(dx,0,dz);shard(q,axis,(wood?.23:.13)*(1-.65*u),wood?.024:.057,wood?.020:.043,fade*.88,.20+.09*(j%5))}
  }
 }
 function frame(now,camera){
  if(dead)return;wrote=0
  if(!recordStaged&&snd()){recordStaged=true;snd()?.stageRecorded227?.()}
  if(!rec||!prof){mesh.visible=false;return}
  const t=now-start;if(t<-.001){wipe();return}
  const actual=game()?.state?.action===rec,quiet=hitSeen&&now-hit>prof.tail
  if(!actual&&(quiet||!hitSeen)){wipe();return}
  if(camera){cameraRight.setFromMatrixColumn(camera.matrixWorld,0).normalize();cameraUp.setFromMatrixColumn(camera.matrixWorld,1).normalize()}
  tint=palette[prof.id];if(actual&&!released&&t>=(RELEASE_AT225[prof.id]??rec.contact*prof.release)){released=true;if(!hitSeen)play('release')}
  if(actual)tension(t);if(actual)trail(now,t)
  if(hitSeen&&!quiet){for(let i=0;i<count;i++)drawHit(anchors[i],i,Math.max(0,now-hit));groundAfter(now-hit)}
  lastClock=now;maxVertices=Math.max(maxVertices,wrote);mesh.visible=wrote>0;geom.setDrawRange(0,wrote)
  if(wrote){pos.clearUpdateRanges?.();col.clearUpdateRanges?.();pos.addUpdateRange?.(0,wrote*3);col.addUpdateRange?.(0,wrote*4);pos.needsUpdate=col.needsUpdate=true}
 }
 function cameraKick(cam,time){
  const age=time-hit;if(!kick||age<0||age>=.155||reduced)return false
  const f=kick*(1-age/.155)**2
  cam.translateY(-f*Math.cos(age*47));cam.translateX(f*.42*Math.sin(age*46));cam.updateMatrixWorld();return true
 }
 function dispose(){if(dead)return;dead=true;if(warmTimer!==null)clearTimeout(warmTimer);wipe();mesh.removeFromParent();geom.dispose();mat.dispose()}
 return {event,frame,initSound,cameraKick,clear:wipe,dispose,mesh,metrics:()=>({count:targetCount(),vertices:wrote,maxVertices,saturated,cap,profile:prof?.id||'',hit,units:anchors.slice(0,count).map(x=>x.unit),anchors:anchors.slice(0,count).map(x=>x.p.clone())})}
}
