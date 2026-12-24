import assert from 'node:assert/strict'
import * as T from 'three'
import {load} from './fixture212.mjs'
import {createTeamBattle215} from './team215.js'
import {TEAM_ALLY_SLOTS215 as A,TEAM_FOE_SLOTS215 as F,teamCamera215,labelSize215,teamBars215} from './teamView215.js'
import {combatFloor207 as hill} from './terrainB217.js'
import {encounter218} from './encounter218.js'
import {monster} from './botany.js'
import {createJoshua220,JOSHUA_DUR220,JOSHUA_CONTACT220} from './joshua220.js'
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),scene=new T.Scene(),ray=new T.Raycaster(),point=V(),a0=V(),a1=V(),dv=V(),q=V()
const models=await Promise.all(['mosesCast143.glb','samsonRig202.glb','davidRig212.glb','joshuaRig213.glb','aaronRig214.glb'].map(load))
const allies=A.map(([x,z])=>{const root=new T.Group();root.position.set(x,hill(x,z),z);scene.add(root);return {root}}),foes=F.map(([x,z],i)=>{const f=monster(scene,i>=3,{ground:hill,compact:true,roster218:true});f.root.position.set(x,hill(x,z),z);return f})
const battle=createTeamBattle215({scene,allies,foes,models,hill,compact:true,encounter:encounter218});battle.update(.01,844,36);scene.updateMatrixWorld(true)
const hero=allies[3],home=hero.root.position.clone();battle.joshua.dispose()
const rig=await load('joshuaRig213.glb');const j=createJoshua220(scene,hero,rig,hill,{allies,foes});scene.updateMatrixWorld(true)
const stats={poses:0,edgeRays:0,actualHits:0,contactError:0,wrongContacts:[],headBladeChecks:0,headBladeClips:[],screenRail:[],minEdgePx:1e6,wallSamples:0,wallClips:[],wallOnLabels:[],sunMoonSamples:0,sunMoonClips:[],sunMoonLabel:[],wallAreaProbes:0,wallArea70:[],maxWallOcclusion:0,maxFullWallOcclusion:0,minAllyRootGap:1e6,minOtherFoeRootGap:1e6,pressureTargets:[],blessingCounts:[],finiteEffectVertices:0}
const screens=[[320,568],[360,640],[390,844],[430,932],[667,375],[1146,760],[1280,720]]
const conditions=[[0,false,false],[-.12,false,false],[.43,true,false],[.59,true,false],[0,false,true]]
const cam=new T.PerspectiveCamera(36,1,.1,90)
const meshList=(root,tag)=>{const l=[];root.traverseVisible(o=>{if(o.isMesh&&!o.userData.nonSolid){if(o.isSkinnedMesh){o.computeBoundingBox();o.computeBoundingSphere()}l.push([o,new T.Box3().setFromObject(o,true),tag])}});return l}
function intersects(p0,p1,obs){
 dv.subVectors(p1,p0);const distance=dv.length();if(distance<1e-7)return null
 ray.set(p0,dv.multiplyScalar(1/distance));ray.near=0;ray.far=distance
 for(const [o,box,tag]of obs){const at=ray.ray.intersectBox(box,q);if((!at||at.distanceTo(p0)>distance+.00001)&&!box.containsPoint(p0))continue;if(ray.intersectObject(o,false).length)return tag}return null
}
function px(p,w,h){const x=p.clone().project(cam);return {x:(x.x+1)*w/2,y:(1-x.y)*h/2,z:x.z}}
function sample(p,w,h){return Math.min(p.x,w-p.x,p.y,h-p.y)}
function rail(p,w,h){return w<600?p.y>h-121:w<800&&h<470?p.x>w-77&&p.y>h*.18&&p.y<h*.89:p.x>w-101&&p.y>h*.18&&p.y<h*.89}
function prep(wave,index,scenario){
 j.finish();allies.forEach((a,i)=>{a.hp=(scenario==='tank-down'&&i===1)?0:100;a.root.visible=a.hp>0})
 foes.forEach((f,i)=>{encounter218.configure(f,wave,i);f.hp=index>=3&&i<3?0:100;f.root.visible=f.hp>0;f.root.scale.setScalar(.82);f.clearCounter();f.animate(.27,-10,0,hero.root)})
 scene.updateMatrixWorld(true)
}
function hull(points){
 const pts=[...points].sort((a,b)=>a.x-b.x||a.y-b.y),cross=(o,a,b)=>(a.x-o.x)*(b.y-o.y)-(a.y-o.y)*(b.x-o.x),h=[];
 for(const p of pts){while(h.length>1&&cross(h.at(-2),h.at(-1),p)<=0)h.pop();h.push(p)}
 const n=h.length;for(let i=pts.length-2;i>=0;i--){const p=pts[i];while(h.length>n&&cross(h.at(-2),h.at(-1),p)<=0)h.pop();h.push(p)}return h.slice(0,-1)
}
function area(p){let a=0;for(let i=0;i<p.length;i++){const o=p[i],q=p[(i+1)%p.length];a+=o.x*q.y-q.x*o.y}return Math.abs(a)/2}
function rectClip(poly,x0,y0,x1,y1){
 for(const [axis,value,sign] of [['x',x0,1],['x',x1,-1],['y',y0,1],['y',y1,-1]]){
  const out=[];for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length],ina=(a[axis]-value)*sign>=0,inb=(b[axis]-value)*sign>=0;
   if(ina)out.push(a);
   if(ina!==inb){const t=(value-a[axis])/(b[axis]-a[axis]);out.push({x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t})}
  }poly=out;if(!poly.length)break
 }return poly
}
function projectActor(k,t,act,key){
 const hp=allies.concat(foes).map((a,i)=>({p:a.root.position.clone().add(V(0,[2.55,2.55,2.16,2.57,2.50,1.86*.82,1.86*.82,1.86*.82,2.14*.82,2.14*.82,2.14*.82][i],0)),i,hidden:!a.hp,badges:false}))
 const head=j.head.getWorldPosition(V()),tip=j.bladeContact.getWorldPosition(V()),hand=j.palm()
 const effects=[],sky=[],wallGroups=[]
 // Actual visible wall/stone meshes and sun/moon world vertices. The test uses their real projected edges, not a polygon mockup.
 scene.traverseVisible(o=>{
  if(!o.isMesh||!o.geometry?.attributes.position||o===j.blade||o.material?.opacity===0)return
  const ident=[o.name,o.parent?.name,o.material?.name].join(' ').toLowerCase()
  if(!/jericho|gibeon|aijalon/.test(ident))return
  if(o.material?.uniforms?.progress&&o.geometry.attributes.luminary){sky.push(o);return}
  if(!/dry-laid|foundations/.test(ident))return
  const p=o.geometry.attributes.position,mx=new T.Matrix4()
  const category=/sun|moon|solar|lunar/.test(ident)?'celestial':'wall'
  const meshPoints=[],groups=Array.from({length:Math.ceil((o.isInstancedMesh?o.count:1)/9)},()=>[])
  for(let i=0;i<(o.isInstancedMesh?o.count:1);i++){
   if(o.isInstancedMesh)o.getMatrixAt(i,mx)
   for(let a=0;a<p.count;a+=Math.max(1,Math.floor(p.count/28))){
    const pt=V().fromBufferAttribute(p,a);if(o.isInstancedMesh)pt.applyMatrix4(mx);pt.applyMatrix4(o.matrixWorld)
    assert(pt.toArray().every(Number.isFinite));stats.finiteEffectVertices++;meshPoints.push(pt);groups[Math.floor(i/9)].push(pt)
   }
  }
  effects.push([category,o.name,meshPoints]);wallGroups.push(...groups)
 })
 for(const [w,h]of screens){
  cam.aspect=w/h;cam.updateProjectionMatrix()
  for(const [input,manual,reduced]of conditions){
   teamCamera215(cam,{input,manual,reduced,t,dur:act.dur,kind:k,samson:false,active:3})
   for(const [what,v]of [['head',head],['tip',tip],['grip',hand]]){if(what!=='head'&&!j.blade.visible)continue
    const p=px(v,w,h),edge=sample(p,w,h);stats.headBladeChecks++;stats.minEdgePx=Math.min(edge,stats.minEdgePx)
    if(edge<0||p.z<-1||p.z>1)record(stats.headBladeClips,[key,t,w,h,input,what,p])
    if(rail(p,w,h))record(stats.screenRail,[key,t,w,h,input,what,p])
   }
   if(!effects.length&&!sky.length)continue
   const points=hp.map(o=>({i:o.i,...px(o.p,w,h),hidden:o.hidden,badges:o.badges})),bars=teamBars215(points,w,h,w<600?90:h<470?58:65)
   for(const [idx,grp] of wallGroups.entries()){
    const p=hull(grp.map(x=>px(x,w,h))),size=area(p);if(size<20)continue;
    let covered=0;for(const pt of points){if(pt.hidden)continue;const b=bars[pt.i],{width:bw,height:bh}=labelSize215(pt.i,w,h);covered+=area(rectClip(p,b.x-bw/2,b.y-bh,b.x+bw/2,b.y))}
    const r=covered/size;stats.wallAreaProbes++;stats.maxWallOcclusion=Math.max(stats.maxWallOcclusion,r);if(t>=.49&&t<act.contact)stats.maxFullWallOcclusion=Math.max(stats.maxFullWallOcclusion,r);if(r>.7)record(stats.wallArea70,[key,t,w,h,input,idx,size,r])
   }
   for(const o of sky){
    const aspect=w/h,S=(a,b,x)=>T.MathUtils.smoothstep(x,a,b),mix=(a,b,t)=>a*(1-t)+b*t,portrait=1-S(.82,1.14,aspect),progress=o.material.uniforms.progress.value
    for(let lum=0;lum<2;lum++){
     const cx=mix(mix(.625,-.725,lum),mix(.80,-.70,lum),portrait)+(progress-1)*.072,cy=mix(mix(.45,.40,lum),mix(.575,.625,lum),portrait)+(progress-1)*.056,r=mix(.076,.050,lum)*mix(1,.84,portrait)
     for(const [x,y]of [[-1,0],[1,0],[0,-1],[0,1],[0,0]]){
      const p={x:(1+cx+x*r/Math.max(.32,aspect))*w/2,y:(1-cy-y*r)*h/2}
      stats.sunMoonSamples++
      if(sample(p,w,h)<0||rail(p,w,h))record(stats.sunMoonClips,[key,t,w,h,input,lum,p])
      // The sky shader intentionally overlays scene geometry but should not cover top menu or names.
      if(p.y<(w<600?90:h<470?58:65))record(stats.sunMoonClips,[key,t,w,h,input,'header',lum,p])
      for(const pt of points){if(pt.hidden)continue;const b=bars[pt.i],{width:bw,height:bh}=labelSize215(pt.i,w,h);if(p.x>b.x-bw/2&&p.x<b.x+bw/2&&p.y>b.y-bh&&p.y<b.y)record(stats.sunMoonLabel,[key,t,w,h,input,lum,pt.i,p])}
     }
    }
   }
   for(const [kind,name,pts]of effects){
    for(const v of pts){const p=px(v,w,h),edge=sample(p,w,h)
     if(kind==='wall'){stats.wallSamples++;if(edge<0||p.z<-1||p.z>1)record(stats.wallClips,[key,t,w,h,input,name,p])
      for(const pt of points){if(pt.hidden)continue;const b=bars[pt.i],{width:bw,height:bh}=labelSize215(pt.i,w,h)
       if(p.x>b.x-bw/2&&p.x<b.x+bw/2&&p.y>b.y-bh&&p.y<b.y)record(stats.wallOnLabels,[key,t,w,h,input,name,pt.i])
      }
     }else {stats.sunMoonSamples++;if(edge<0||p.z<-1||p.z>1)record(stats.sunMoonClips,[key,t,w,h,input,name,p])}
    }
   }
  }
 }
}
const count={};function record(list,item){const x=Object.keys(stats).find(k=>stats[k]===list);count[x]=(count[x]||0)+1;if(list.length<12)list.push(item)}
const rows=[[.055,.059],[.18,.070],[.65,.058],[.81,.043],[.92,0]]
for(const wave of [1,2,3])for(const index of [0,1,2,3,4,5])for(const scenario of ['healthy','tank-down']){
 prep(wave,index,scenario)
 const target=foes[index],obs=allies.flatMap((a,i)=>i!==3&&a.hp?meshList(a.root,'ally'+i):[]).concat(allies[1].hp?meshList(battle.samson.weapon,'samson blade'):[],meshList(battle.aaron.staff,'Aaron staff'),foes.flatMap((f,i)=>i!==index&&f.hp?meshList(f.root,'foe'+i):[])),chosen=meshList(target.root,'target'),act=j.begin(0,target,foes)
 let actual=false
 for(const t of [...new Set([...Array.from({length:Math.ceil(act.dur*60)+1},(_,n)=>Math.min(n/60,act.dur)),act.contact])].sort((a,b)=>a-b)){
  j.frame(t);scene.updateMatrixWorld(true);stats.poses++
  for(const a of allies)if(a!==hero&&a.hp)stats.minAllyRootGap=Math.min(stats.minAllyRootGap,Math.hypot(a.root.position.x-hero.root.position.x,a.root.position.z-hero.root.position.z))
  for(const f of foes)if(f!==target&&f.hp)stats.minOtherFoeRootGap=Math.min(stats.minOtherFoeRootGap,Math.hypot(f.root.position.x-hero.root.position.x,f.root.position.z-hero.root.position.z))
  if(j.blade.visible)for(const side of [-1,-.5,0,.5,1])for(let i=1;i<rows.length;i++){
   const [lo,w0]=rows[i-1],[hi,w1]=rows[i];j.blade.localToWorld(a0.set(w0*side,lo,0));j.blade.localToWorld(a1.set(w1*side,hi,0));stats.edgeRays++
   const unwanted=intersects(a0,a1,obs);if(unwanted)record(stats.wrongContacts,[wave,index,scenario,t,unwanted]);if(Math.abs(t-act.contact)<1e-5&&intersects(a0,a1,chosen))actual=true
  }
  if(wave===1&&scenario==='healthy'&&(Math.round(t*60)%4===0||Math.abs(t-act.contact)<1e-5))projectActor(0,t,act,[wave,index])
 }
 j.frame(act.contact,true);scene.updateMatrixWorld(true);const aim=target.root.getWorldPosition(V()).add(V(0,target.castHeight,0)),err=j.bladeContact.getWorldPosition(V()).distanceTo(aim);stats.contactError=Math.max(stats.contactError,err);if(actual)stats.actualHits++;else record(stats.wrongContacts,['miss',wave,index,scenario,err]);j.finish();assert(hero.root.position.distanceTo(home)<1e-6)
}
for(const k of [1,2])for(const index of [0,3]){
 prep(1,index,'healthy');const act=j.begin(k,foes[index],foes);assert(act);const pressure=Array(6).fill(Infinity),mx=new T.Matrix4(),vp=V()
 for(const t of [...new Set([...Array.from({length:Math.ceil(act.dur*30)+1},(_,i)=>Math.min(i/30,act.dur)),act.contact])].sort((a,b)=>a-b)){
  j.frame(t);scene.updateMatrixWorld(true);stats.poses++;
  if(k===1&&j.rite.echoes.visible){const e=j.rite.echoes,at=e.geometry.attributes.position;for(let n=0;n<e.count;n++){e.getMatrixAt(n,mx);for(let x=0;x<at.count;x++){vp.fromBufferAttribute(at,x).applyMatrix4(mx).applyMatrix4(e.matrixWorld);foes.forEach((f,i)=>{if(f.hp)pressure[i]=Math.min(pressure[i],Math.hypot(f.root.position.x-vp.x,f.root.position.z-vp.z))})}}}
  if(k===2&&j.rite.blessing.visible&&t>=act.contact+.22&&t<2){stats.blessingCounts.push(j.rite.blessing.count);assert.equal(j.rite.blessing.count,6,'five live companions, selected double rest single')}
  if(Math.round(t*30)%4===0||Math.abs(t-act.contact)<1e-5)projectActor(k,t,act,[k,index]);
 }
 if(k===1){stats.pressureTargets.push([index,pressure.map((x,i)=>foes[i].hp?x:null)]);for(let i=0;i<6;i++)if(foes[i].hp)assert(pressure[i]<.055,'pressure front missed actual target footprint '+[index,i,pressure[i]])}
 j.finish();assert(hero.root.position.distanceTo(home)<1e-6)
}
console.log(JSON.stringify({stats,count},null,2));assert.equal(stats.actualHits,36,'every target and wave must have real mesh contact');assert.equal(count.wrongContacts||0,0,'nonselected actor contacts');assert.equal(count.headBladeClips||0,0,'head/weapon camera clips');assert.equal(count.screenRail||0,0,'head/weapon invades controls')
assert.equal(count.sunMoonClips||0,0,'no sun or moon cut by protected controls or viewport')
assert.equal(count.sunMoonLabel||0,0,'no solar disc or moon occluded by a nameplate')
