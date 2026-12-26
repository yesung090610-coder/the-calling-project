// v221 presentation only. Existing physical sword action, grounded contact waves and
// bonus-recipient markings are retained; no renderer timers, network or combat callbacks.
import * as T from 'three'
import {JOSHUA_RULES220} from './joshuaRules220.js'
import {createJerichoWall221} from './jerichoWall221.js'
import {createJoshuaSun221} from './joshuaSun221.js'
import {createJoshuaDaylight227} from './joshuaDaylight227.js'
export const JOSHUA_STAGE221={...JOSHUA_RULES220,create:(scene,hero,model,hill,options)=>JOSHUA_RULES220.create(scene,hero,model,hill,{...options,echoFactory:createJoshuaStage221})}
export const JOSHUA_STAGE227={...JOSHUA_RULES220,create:(scene,hero,model,hill,options)=>JOSHUA_RULES220.create(scene,hero,model,hill,{...options,
 polish227:true,echoFactory:(root,floor,units)=>createJoshuaStage221(root,floor,{...units,polish227:true})})}
const PI=Math.PI,clamp=t=>Math.max(0,Math.min(1,t)),smooth=t=>{t=clamp(t);return t*t*(3-2*t)},ramp=(t,a,b)=>smooth((t-a)/(b-a)),flat=new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),-PI/2)
const strongRing=new T.Color(0xffffff),ambientRing=new T.Color(0x949494)
const SIX_WALL_SITES220=Object.freeze([[-.32,-.45,.75],[-.10,-.45,.75],[-.32,-.45,.75],[1.62,.45,.75],[1.62,.36,.75],[1.40,.36,.75]])
export function createJoshuaStage221(scene,hill,{allies=[],foes=[],polish227=false}={}){
 const pool=new T.Group();pool.name='Joshua 221 / Jericho and Gibeon';scene.add(pool)
 const fort=createJerichoWall221(pool,hill,{polish227}),solar=createJoshuaSun221(pool,{polish227}),focus=polish227?createJoshuaDaylight227(pool,hill,allies):null,resources=[],keep=o=>(resources.push(o),o),V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),ob=new T.Object3D(),mat=o=>keep(new T.MeshBasicMaterial(o))
 const inst=(name,g,m,n)=>{const o=new T.InstancedMesh(g,m,n);o.name=name;o.frustumCulled=false;o.instanceMatrix.setUsage(T.DynamicDrawUsage);o.count=0;o.visible=false;pool.add(o);return o}
 const capacity=Math.max(1,Math.min(6,foes.length||6))
 const ringMat=mat({color:0xf6d3a1,side:T.DoubleSide,transparent:true,opacity:0,depthWrite:false})
 const echoes=inst('Jericho / successive horn call and crowd response',keep(new T.RingGeometry(.94,1,25,1,.21*PI,1.58*PI)),ringMat,capacity*2)
 const lightMat=mat({color:0xf7ce79,side:T.DoubleSide,transparent:true,opacity:0,depthWrite:false}),blessing=inst('Gibeon / daylight rings at living allies',keep(new T.RingGeometry(.88,1,28)),lightMat,Math.max(1,allies.length)*2)
 // All planar ground decals face the camera from one side; no second translucent pass.
 ringMat.forceSinglePass=lightMat.forceSinglePass=true
 const writeFlat=(m,n,x,y,z,rad,grow=1,twist=0)=>{ob.position.set(x,y,z);ob.quaternion.copy(flat);if(twist)ob.rotateZ(twist);ob.scale.set(rad*grow,rad,1);ob.updateMatrix();m.setMatrixAt(n,ob.matrix)}
 const done=(m,n)=>{m.count=n;m.visible=n>0;m.instanceMatrix.needsUpdate=true}
 function clear(){fort.clear();solar.clear();focus?.clear();for(const o of [echoes,blessing]){o.visible=false;o.count=0}}
 function start(a){clear();focus?.start(a);if(a.kind!==1)return;fort.start(a)
  const legal=a.foes,centres=foes.map(o=>o.root.position),allypos=allies.map(o=>o.root.position)
  // Behind/aside relative to the accepted rear-diagonal view. Choose a dry lane,
  // rather than burying the last wall in the river behind the furthest flower.
  a.wallSites=legal.map((unit,n)=>{const p=unit.root.position;let best=null
   const preset=foes.length===6?SIX_WALL_SITES220[foes.indexOf(unit)]:null
   const options=preset?[preset,...[0,.22,-.22,.48,-.48,.75,-.75,.97,-.97].map(off=>[.65+off,0,.75])]:[0,.22,-.22,.48,-.48,.75,-.75,.97,-.97].map(off=>[.65+off,0,.75])
   for(const [ang,side,back] of options){
    const dx=Math.sin(ang),dz=Math.cos(ang),tx=dz,tz=-dx,x=p.x+dx*back+tx*side,z=p.z+dz*back+tz*side
    let minH=5,near=8;for(const k of [-.55,0,.55])for(const g of [-.1,.46]){const xx=x+tx*k+dx*g,zz=z+tz*k+dz*g;minH=Math.min(minH,hill(xx,zz));for(const b of centres){if(b===p)continue;near=Math.min(near,Math.hypot(xx-b.x,zz-b.z))}for(const b of allypos)near=Math.min(near,Math.hypot(xx-b.x,zz-b.z))}
    const score=Math.min(0,minH+.09)*55+Math.min(0,near-.82)*12-Math.abs(ang-.65)*.45+(preset&&ang===preset[0]&&side===preset[1]&&back===preset[2]&&minH>=-.09&&near>=.82?100:0)
    if(!best||score>best.score)best={unit,n,x,z,tx,tz,dx,dz,yaw:ang,score}
   }
   return best})
 }
 function wall(t,a){fort.frame(t,a);let ne=0;const blow=a.contact
  for(const w of a.wallSites){const f=w.unit.root.position
   // Two open pressure fronts run outwards along the dirt, never through heads.
   for(let j=0;j<2;j++){const u=(t-(j?.73:.39))/(j?.83:.77);if(u>0&&u<1){const converge=j?ramp(t,.73,blow):0,sx=T.MathUtils.lerp(w.x-w.dx*.22,f.x,converge),sz=T.MathUtils.lerp(w.z-w.dz*.22,f.z,converge),r=.13+.61*u;if(j)w.hitIndex=ne;const toward=Math.atan2(-(f.z-sz),f.x-sx)-PI+j*.10;writeFlat(echoes,ne++,sx,hill(sx,sz)+.035,sz,r,1.10,toward)}}
  }
  done(echoes,ne);ringMat.opacity=.36*ramp(t,.39,.52)*(1-ramp(t,1.32,1.59))
 }
 function impact(a){return a.wallSites.map(w=>{echoes.getMatrixAt(w.hitIndex,ob.matrix);return V().setFromMatrixPosition(ob.matrix)})}
 function daylight(t,a){
  solar.frame(t);focus?.frame(t)
  let n=0;const k=ramp(t,a.contact-.04,a.contact+.22)*(1-ramp(t,2.02,2.43)),u=ramp(t,a.contact,2.22)
  // One selected living companion receives the strongest paired daylight cue;
  // the rest retain a weaker single ring. If alone, the commander is selected.
  const selected=Object.prototype.hasOwnProperty.call(a,'recipient')?a.recipient:(focus?.recipient()??a.allies.find(v=>v.hp!==0&&v!==allies[3])??a.allies.find(v=>v.hp!==0))
  if(k>.01&&(!Object.prototype.hasOwnProperty.call(a,'recipient')||selected))for(const v of a.allies)if(v.hp!==0&&(!polish227||v===selected)){
   const p=v.root.position,strong=v===selected
   for(let j=0;j<(strong?2:1);j++){
    blessing.setColorAt(n,strong?strongRing:ambientRing)
    writeFlat(blessing,n++,p.x,hill(p.x,p.z)+.033+j*.006,p.z,(j?.47:strong?.31:.285)+u*(j?.13:strong?.06:.045),1.05)
   }
  }
  if(blessing.instanceColor)blessing.instanceColor.needsUpdate=true
  lightMat.opacity=.50*k*(polish227?ramp(t,1.61,1.955):1);done(blessing,n)
 }
 function dispose(){clear();fort.dispose();solar.dispose();focus?.dispose();pool.removeFromParent();echoes.dispose();blessing.dispose();resources.forEach(r=>r.dispose())}
 return{start,wall,impact,daylight,clear,dispose,pool,fort,solar,focus,stones:fort.stones,dust:fort.dust,echoes,blessing,sky:solar.group}
}
