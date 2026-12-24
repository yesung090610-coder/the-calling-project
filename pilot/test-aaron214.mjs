import assert from 'node:assert/strict'
import * as T from 'three'
import {load} from './fixture212.mjs'
import {monster} from './botany.js'
import {TEAM_FOE_SLOTS212} from './teamView212.js'
import {TEAM_ALLY_SLOTS213} from './teamView213.js'
import {combatFloor207 as hill} from './terrain207.js'
import {createAaronPilot,AARON_HEIGHT,AARON_DUR,AARON_CONTACT} from './aaron214.js'
const V=(...n)=>new T.Vector3(...n),scene=new T.Scene(),name=process.env.AARON_TEST_RIG||'aaronRig214.glb',model=await load(name)
let slot=process.env.AARON_TEST_SLOT?.split(',').map(Number);if(!slot){try{slot=(await import('./teamView214.js')).TEAM_ALLY_SLOTS214[4]}catch{slot=[-3.94,1.94]}}
const party=[...TEAM_ALLY_SLOTS213,slot].map(([x,z])=>{const root=new T.Group();root.position.set(x,hill(x,z),z);scene.add(root);return {root,hp:100,max:100}}),hero=party[4],j=createAaronPilot(scene,hero,model,hill,{allies:party})
const bones=[],meshes=[];j.rig.traverse(o=>{if(o.isBone)bones.push(o);if(o.isSkinnedMesh)meshes.push(o)});assert(bones.length>=45&&meshes.length)
const bb=new T.Box3().setFromObject(j.rig,true),world=o=>o.getWorldPosition(V()),h=bb.max.y-bb.min.y;assert(Math.abs(h-AARON_HEIGHT)<.075)
const metrics={frames:0,hits:0,maxXYError:0,maxGrip:0,lowestUnderStaff:9,soleMin:9,soleMax:-9,planted:0,largestBloom:0},tmp=V(),m=new T.Matrix4(),scale=V(),pos=V(),quat=new T.Quaternion(),count=()=>{let i=0;scene.traverse(()=>i++);return i},capacity=count(),home=hero.root.position.clone()
for(const k of [0,1,2])for(const sample of [0,1,2,3]){
 party.forEach(u=>u.hp=100);if(sample===0)party[0].hp=34;else if(sample===1){party[0].hp=0;party[3].hp=16}else if(sample===2)party.slice(0,4).forEach(u=>u.hp=0)
 const valid=party.filter(u=>u.hp>0),target=k===1&&sample===3?hero:k===1&&sample===0?party[2]:valid.reduce((a,b)=>a.hp<=b.hp?a:b),a=j.begin(k,target,party),all=k===2?valid:[target]
 assert(a.dur===AARON_DUR[k]&&a.contact===AARON_CONTACT[k]);assert.deepEqual(j.recipients(),all)
 for(let n=0;n<=Math.ceil(a.dur*60);n++){const t=Math.min(a.dur,n/60);j.frame(t);scene.updateMatrixWorld(true);metrics.frames++;assert.equal(count(),capacity);assert(hero.root.position.equals(home))
  const p=world(j.staffFoot),dg=p.y-hill(p.x,p.z);metrics.lowestUnderStaff=Math.min(metrics.lowestUnderStaff,dg)
  if(k!==1)metrics.maxGrip=Math.max(metrics.maxGrip,world(j.staff).distanceTo(j.palm()))
  if(k===1&&t>.28&&t<a.dur-.34){assert(Math.abs(dg-.002)<.008,'staff must rest on actual floor during both-hand support '+dg);metrics.planted++}
  if(k!==2)assert(!j.buds.visible&&!j.flowers.visible&&!j.leaves.visible&&!j.fruit.visible&&!j.healWaves.visible)
  if(k===2&&t>.85&&t<1.88){assert(j.buds.visible&&j.flowers.visible&&j.leaves.visible);j.flowers.getMatrixAt(0,m);m.decompose(pos,quat,scale);metrics.largestBloom=Math.max(metrics.largestBloom,scale.length())}
  if(n%18===0){let lo=10;for(const o of meshes)for(let i=0;i<o.geometry.attributes.position.count;i+=4){o.localToWorld(o.getVertexPosition(i,tmp));lo=Math.min(lo,tmp.y-hill(tmp.x,tmp.z))}metrics.soleMin=Math.min(metrics.soleMin,lo);metrics.soleMax=Math.max(metrics.soleMax,lo)}
 }
 for(const extra of [0,.016,.14]){j.frame(a.contact+extra,true);assert.equal(j.rings.count,all.length);assert(j.rings.visible);if(k===2){assert(j.flowers.visible&&j.buds.visible&&j.leaves.visible);assert.equal(j.flowers.count,20);assert.equal(j.buds.count,4)}
  if(k===1){assert(j.shield.visible&&j.supportBeams.visible&&j.supportBeams.count===16&&all.length===1);const a=j.shield.position,b=j.chestPoint(all[0]);assert(a.distanceTo(b)<.18)}
  if(k===2){assert(j.fruit.visible&&j.fruit.count===4&&j.healWaves.visible&&j.healWaves.count===all.length*2);for(let z=0;z<all.length;z++){j.healWaves.getMatrixAt(2*z,m);pos.setFromMatrixPosition(m);assert(pos.distanceTo(j.chestPoint(all[z]))<.000002)}}
  const got=j.impactPoints();assert.equal(got.length,all.length);assert.equal(j.signs.count,2*all.length)
  got.forEach((v,i)=>{const u=all[i],p=world(u.root);metrics.maxXYError=Math.max(metrics.maxXYError,Math.hypot(v.x-p.x,v.z-p.z));assert(u.hp>0&&Math.abs(v.y-hill(v.x,v.z)-.034)<.00001)})
  metrics.hits++}
 for(const t of [.19,a.contact,a.dur-.18]){j.frame(t);const q=bones.map(o=>o.quaternion.clone().normalize());for(let i=0;i<5;i++)j.frame(t);assert(bones.every((x,i)=>x.quaternion.clone().normalize().angleTo(q[i])<.000001))}
 j.finish();assert(!j.rings.visible&&!j.buds.visible&&!j.flowers.visible&&!j.leaves.visible&&!j.fruit.visible&&!j.shield.visible&&!j.supportBeams.visible&&!j.healWaves.visible&&!j.signs.visible&&j.staff.visible&&j.recipients().length===0)
 j.react(.18);j.idle(3);j.terminal(false,1);assert(!j.staff.visible);j.finish()
}
assert(metrics.maxGrip<.000001&&metrics.maxXYError<.000002);assert(metrics.lowestUnderStaff>-.015&&metrics.soleMin>-.035&&metrics.soleMax<.04,JSON.stringify(metrics));assert(metrics.largestBloom>.06)
// A support-only team member can complete an encounter when isolated. Validate
// both actual enemy sockets and check the continuous staff against the other plant.
const foe=TEAM_FOE_SLOTS212.map(([x,z],i)=>{const o=monster(scene,!!i,{ground:hill,compact:true});o.root.position.set(x,hill(x,z),z);o.hp=100;o.castHeight=i?1.16:.85;return o})
party.forEach(u=>u.hp=100);assert.equal(j.beginFallback(foe[0],foe),null);party.slice(0,4).forEach(u=>u.hp=0)
const fallback={frames:0,hits:0,error:0,wrongEnemy:0,minGround:9,ankleSpread:0,minOther:9}
for(let i=0;i<2;i++){const other=foe[1-i],a=j.beginFallback(foe[i],foe);assert(a.fallback&&j.recipients().length===0)
 const actual=world(foe[i].root).add(V(0,foe[i].castHeight,0));scene.updateMatrixWorld(true)
 for(let n=0;n<=Math.ceil(a.dur*90);n++){const t=Math.min(n/90,a.dur);j.frame(t);scene.updateMatrixWorld(true);fallback.frames++;assert(!j.buds.visible&&!j.flowers.visible&&!j.signs.visible)
  const foot=world(j.staffFoot),upper=world(j.staffContact),dir=upper.clone().sub(foot),len=dir.length(),ray=new T.Raycaster(foot,dir.normalize(),0,len)
  if(ray.intersectObject(other.root,true).some(h=>h.object.isMesh&&!h.object.userData.nonSolid))fallback.wrongEnemy++
  fallback.minGround=Math.min(fallback.minGround,foot.y-hill(foot.x,foot.z),upper.y-hill(upper.x,upper.z))
  const u=hero.root.position,p=other.root.position;fallback.minOther=Math.min(fallback.minOther,Math.hypot(u.x-p.x,u.z-p.z))
 }
 for(const dt of [0,.018,.138]){j.frame(a.contact+dt,true);const err=j.fallbackImpactPoint().distanceTo(actual);fallback.error=Math.max(fallback.error,err);assert(err<.00005,'wrong selected enemy, actual twig endpoint '+err);assert(j.impactPoints().length===1);fallback.hits++}
 j.reset();assert(hero.root.position.distanceTo(home)<1e-8&&!j.active()&&!j.rings.visible&&j.staff.visible&&!j.fallbackImpactPoint())
}
assert(fallback.frames>250&&fallback.hits===6&&fallback.wrongEnemy===0&&fallback.minGround>-.035,JSON.stringify(fallback));console.log('Aaron last-survivor, one short staff hit per enemy',fallback)
j.dispose();assert(!j.mount.parent&&!j.effects.parent);console.log('Aaron support pose QA',name,slot,bones.length+' bones',h.toFixed(4)+'m',metrics)
