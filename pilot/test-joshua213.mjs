import assert from 'node:assert/strict'
import * as T from 'three'
import {load} from './fixture212.mjs'
import {TEAM_ALLY_SLOTS212,TEAM_FOE_SLOTS212} from './teamView212.js'
import {createJoshuaPilot,JOSHUA_HEIGHT,JOSHUA_DUR,JOSHUA_CONTACT} from './joshua213.js'
import {combatFloor207 as hill} from './terrain207.js'
const V=(...p)=>new T.Vector3(...p),scene=new T.Scene(),unit=([x,z],i)=>{const root=new T.Group();scene.add(root);root.position.set(x,hill(x,z),z);return {root,hp:100,castHeight:i?.85:1.16}}
let slot=process.env.JOSHUA_TEST_SLOT?.split(',').map(Number)
if(!slot){try{slot=(await import('./teamView213.js')).TEAM_ALLY_SLOTS213[3]}catch{slot=[-1.05,-1.78]}}
const allies=[...TEAM_ALLY_SLOTS212,slot].map(unit),hero=allies[3],foes=TEAM_FOE_SLOTS212.map(unit),name=process.env.JOSHUA_TEST_RIG||'joshuaRig213.glb'
const model=await load(name),j=createJoshuaPilot(scene,hero,model,hill,{allies,foes}),home=hero.root.position.clone(),bones=[],world=o=>o.getWorldPosition(V()),expected=o=>world(o.root).add(V(0,o.castHeight,0))
j.rig.traverse(o=>{if(o.isBone)bones.push(o)});assert(bones.length>=45&&j.rig.getObjectsByProperty('isSkinnedMesh',true).length)
assert.equal(j.mount.parent,hero.root);const bb=new T.Box3().setFromObject(j.rig,true);assert(Math.abs(bb.max.y-bb.min.y-JOSHUA_HEIGHT)<.075)
const nodeCount=()=>{let n=0;scene.traverse(()=>n++);return n},capacity=nodeCount(),stats={poses:0,tests:0,bladeError:0,ringError:0,guardError:0,clearance:10,other:10,lowBlade:10,minGround:10,maxGround:-10,stoneContacts:0,echoContacts:0}
const skin=j.rig.getObjectsByProperty('isSkinnedMesh',true),tmp=V(),m=new T.Matrix4(),s=V(),p=V(),q=new T.Quaternion()
for(const k of [0,1,2])for(const target of [0,1])for(const solo of [false,true]){
 hero.hp=100;for(const o of allies)o.hp=100;for(const o of foes)o.hp=100
 if(solo){foes[1-target].hp=0;allies[1].hp=0}
 const a=j.begin(k,foes[target],foes);assert(a&&a.dur===JOSHUA_DUR[k]&&a.contact===JOSHUA_CONTACT[k]);assert.equal(j.active(),a)
 for(let n=0;n<=Math.ceil(a.dur*60);n++){const t=Math.min(a.dur,n/60);j.frame(t);scene.updateMatrixWorld(true);stats.poses++
  assert.equal(nodeCount(),capacity);assert(j.palm().distanceTo(j.blade.position)<1e-6);assert.equal(j.guards.visible&&k!==1,false);assert.equal(j.waves.visible&&k!==2,false)
  if(k===0){const rp=world(hero.root);for(const o of allies.filter(x=>x!==hero&&x.hp)){const pt=world(o.root);stats.clearance=Math.min(stats.clearance,Math.hypot(rp.x-pt.x,rp.z-pt.z))}
   const other=foes[1-target];if(other.hp){const pt=world(other.root);stats.other=Math.min(stats.other,Math.hypot(rp.x-pt.x,rp.z-pt.z))}
   const bladeVerts=j.blade.geometry.attributes.position;for(let i=0;i<bladeVerts.count;i+=5){j.blade.localToWorld(tmp.fromBufferAttribute(bladeVerts,i));stats.lowBlade=Math.min(stats.lowBlade,tmp.y-hill(tmp.x,tmp.z))}
  }else assert(hero.root.position.distanceTo(home)<1e-10)
  if(n%11===0){let low=Infinity;for(const mesh of skin){for(let i=0;i<mesh.geometry.attributes.position.count;i+=5){mesh.localToWorld(mesh.getVertexPosition(i,tmp));low=Math.min(low,tmp.y-hill(tmp.x,tmp.z))}}
   stats.minGround=Math.min(stats.minGround,low);stats.maxGround=Math.max(stats.maxGround,low)}
 }
 for(const x of [a.contact,a.contact+.015,a.contact+.115]){j.frame(x,true);const hits=j.impactPoints();stats.tests++
  if(k===0){assert.equal(hits.length,1);let d=world(j.bladeContact).distanceTo(expected(foes[target]));stats.bladeError=Math.max(stats.bladeError,d);assert(d<.00012,'wrong blade target '+d)}
  if(k===1){assert.equal(hits.length,solo?3:4);assert(j.stones.visible&&j.stones.count===12&&j.guards.count===hits.length)
   const pts=[];for(let i=0;i<12;i++){j.stones.getMatrixAt(i,m);m.decompose(p,q,s);assert(s.x>.1&&s.y>.08&&!pts.some(w=>w.distanceTo(p)<.02));pts.push(p.clone());stats.stoneContacts++}
   allies.filter(a=>a.hp).forEach((u,i)=>{j.guards.getMatrixAt(i,m);p.setFromMatrixPosition(m);const want=world(u.root);stats.guardError=Math.max(stats.guardError,Math.hypot(want.x-p.x,want.z-p.z));assert(p.y>=hill(p.x,p.z)-.001)})}
  if(k===2){assert.equal(hits.length,solo?1:2);assert(j.waves.visible&&j.waves.count===2*hits.length);foes.filter(f=>f.hp).forEach((u,i)=>{let d=hits[i].distanceTo(expected(u));stats.ringError=Math.max(d,stats.ringError);assert(d<.000002);stats.echoContacts++})}
 }
 for(const time of [a.contact*.75,a.contact,a.dur-.25]){j.frame(time);const qs=bones.map(o=>o.quaternion.clone().normalize()),x=hero.root.position.clone();for(let i=0;i<4;i++)j.frame(time);for(let i=0;i<bones.length;i++)assert(bones[i].quaternion.clone().normalize().angleTo(qs[i])<.000001);assert(x.distanceTo(hero.root.position)<1e-8)}
 j.finish();assert(!j.active()&&hero.root.position.equals(home)&&!j.stones.visible&&!j.guards.visible&&!j.waves.visible&&!j.flare.visible)
 for(const age of [.1,.33]){j.react(age);j.idle(age)}j.terminal(false,.8);assert(!j.blade.visible);j.finish()
}
assert(stats.guardError<.000002&&stats.lowBlade>-.012&&stats.minGround>-.035&&stats.maxGround<.07,'ground penetration/hover '+JSON.stringify(stats))
j.dispose();assert(!j.mount.parent&&!j.effects.parent)
console.log('Joshua animation QA',name,slot,bones.length+' joints',stats,'adult posed height',(bb.max.y-bb.min.y).toFixed(4))
