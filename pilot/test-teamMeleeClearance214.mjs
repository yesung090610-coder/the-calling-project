// Additional body/prop clearance check. Uses posed real player skins and the
// real nonselected enemy's leaf/branch triangles, not cylindrical colliders.
import assert from 'node:assert/strict'
import * as T from 'three'
import {createTeamBattle214} from './team214.js'
import {TEAM_ALLY_SLOTS214 as A,TEAM_FOE_SLOTS214 as F} from './teamView214.js'
import {load} from './fixture212.mjs'
import {combatFloor207 as hill} from './terrain207.js'
import {monster} from './botany.js'
const opt=process.env.JOSHUA_TEST_SLOT?.split(',').map(Number),sc=new T.Scene(),V=(...a)=>new T.Vector3(...a)
const allies=A.map((v,i)=>{const [x,z]=i===0&&process.env.MOSES_TEST_SLOT?process.env.MOSES_TEST_SLOT.split(',').map(Number):i===4&&process.env.AARON_TEST_SLOT?process.env.AARON_TEST_SLOT.split(',').map(Number):i===3&&opt?opt:v,root=new T.Group();sc.add(root);root.position.set(x,0,z);return {root}})
const foes=F.map(([x,z],i)=>{const a=monster(sc,!!i,{ground:hill,compact:true});a.root.position.set(x,0,z);return a}),models=await Promise.all(['mosesCast143.glb','samsonRig202.glb','davidRig212.glb','joshuaRig213.glb','aaronRig214.glb'].map(load))
const g=createTeamBattle214({scene:sc,allies,foes,models,hill,compact:true});g.update(.01);sc.updateMatrixWorld(true)
function obstacles(o,label){const list=[];o.traverseVisible(m=>{if(m.isMesh&&!m.userData.nonSolid){if(m.isSkinnedMesh){m.computeBoundingBox();m.computeBoundingSphere()}list.push([m,new T.Box3().setFromObject(m,true),label])}});return list}
const priest=obstacles(allies[4].root,'Aaron skin').concat(obstacles(g.aaron.staff,'Aaron staff')),alliesObs=allies.slice(0,3).flatMap((a,i)=>obstacles(a.root,'ally'+i)).concat(priest),j=g.joshua,bladeRows=[[.055,.059],[.18,.070],[.65,.058],[.81,.043],[.92,0]],stats={poses:0,segments:0,needleChecks:0,wrong:0},errors=[]
for(const target of [0,1]){const obs=alliesObs.concat(obstacles(foes[1-target].root,'unselected enemy')),act=j.begin(0,foes[target],foes)
 for(let n=0;n<=Math.ceil(act.dur*90);n++){const t=Math.min(n/90,act.dur);j.frame(t);sc.updateMatrixWorld(true);stats.poses++
  for(const side of [-1,-.5,0,.5,1])for(let i=1;i<bladeRows.length;i++){const [a,wa]=bladeRows[i-1],[b,wb]=bladeRows[i],p=j.blade.localToWorld(V(wa*side,a,0)),q=j.blade.localToWorld(V(wb*side,b,0)),d=q.clone().sub(p),len=d.length(),ray=new T.Raycaster(p,d.normalize(),0,len);stats.segments++
   for(const [ob,box,desc] of obs){let x=ray.ray.intersectBox(box,V());if((!x||x.distanceTo(p)>len+.00002)&&!box.containsPoint(p))continue;stats.needleChecks++;if(ray.intersectObject(ob,false).length){stats.wrong++;if(errors.length<8)errors.push([target,t,desc,ob.name])}}}
 }j.finish()}
const d=g.david,davidStats={poses:0,wrong:0,gap:20,aaronGap:20,sling:0},jos=obstacles(allies[3].root,'Joshua skin').concat(obstacles(j.blade,'Joshua blade'),priest)
for(const target of [0,1]){const obs=jos.concat(obstacles(foes[1-target].root,'unselected enemy')),a=d.begin(2,foes[target],foes);for(let n=0;n<=Math.ceil(a.dur*90);n++){const t=Math.min(n/90,a.dur);d.frame(t);sc.updateMatrixWorld(true);davidStats.poses++
 const x=allies[2].root.position,o=allies[3].root.position;davidStats.gap=Math.min(davidStats.gap,Math.hypot(x.x-o.x,x.z-o.z));davidStats.aaronGap=Math.min(davidStats.aaronGap,Math.hypot(x.x-allies[4].root.position.x,x.z-allies[4].root.position.z));if(!d.sword.visible)continue
 const rows=[[.075,.079],[.26,.116],[.85,.097],[1.15,.079],[1.38,0]];for(const side of [-1,-.5,0,.5,1])for(let i=1;i<rows.length;i++){const [a,wa]=rows[i-1],[b,wb]=rows[i],p=d.sword.localToWorld(V(wa*side,a,0)),q=d.sword.localToWorld(V(wb*side,b,0)),v=q.clone().sub(p),len=v.length(),ray=new T.Raycaster(p,v.normalize(),0,len)
  for(const [ob,box,desc] of obs){const hit=ray.ray.intersectBox(box,V());if((!hit||hit.distanceTo(p)>len+.0001)&&!box.containsPoint(p))continue;if(ray.intersectObject(ob,false).length){davidStats.wrong++;if(errors.length<8)errors.push([target,t,desc])}}}
 }d.finish()}
for(const k of [0,1])for(const i of [0,1]){const a=d.begin(k,foes[i],foes);for(let f=0;f<=Math.ceil((a.contact-a.release)*90);f++){d.frame(Math.min(a.contact,a.release+f/90));for(const [o,box,label] of priest){assert(box.distanceToPoint(d.stone.position)>.096,'stone overlapping Aaron '+label)}davidStats.sling++}d.finish()}
assert.equal(stats.wrong+davidStats.wrong,0,JSON.stringify(errors));console.log('David greatsword and sling vs Joshua, Aaron and his staff, nonselected foe',davidStats);g.dispose();console.log('PASS team5 Joshua blade across original four ally skins, Aaron staff and unselected enemy',opt||A[3],stats)
