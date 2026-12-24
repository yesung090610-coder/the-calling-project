import assert from 'node:assert/strict'
import * as T from 'three'
import {createSerpentMist224} from './serpentMist224.js'
const group=new T.Group();group.position.set(4.6,.1,2.4);group.rotation.y=-1.9;group.scale.setScalar(.82)
const victim=new T.Group(),actualFrom=new T.Vector3(3.0,3.5,2.3),actualTo=new T.Vector3(-1.6,1.5,.4)
const pack={group,impact(o,kind){assert.equal(kind,'muzzle');return o.copy(actualFrom)},victimSurface224:o=>o.copy(actualTo)}
const puff=createSerpentMist224(pack),m=puff.cloud,geo=m.geometry,n=geo.instanceCount
assert.equal(n,34);assert.equal(group.children.length,1);group.updateMatrixWorld(true)
const point=i=>new T.Vector3().fromBufferAttribute(geo.attributes.at224,i).applyMatrix4(group.matrixWorld)
let exact=0,frames=0
for(const phase of [1,2])for(const speed of [1,2]){const move={id:'venom',contact:.65,phase},step=speed/60/1.6;let hit=false
 for(let p=0;p<1;p+=step){const force=!hit&&p>=move.contact;hit||=force;puff.frame(p,victim,move,force,true);frames++
  if(!m.visible)continue;assert.equal(m.material.uniforms.p2.value,phase===2?1:0)
  for(const v of geo.attributes.r224.array)assert(v>0&&v<.6)
  for(const v of geo.attributes.at224.array)assert(Number.isFinite(v))
  if(force){assert(point(0).distanceTo(actualFrom)<1e-6);assert(point(n-1).distanceTo(actualTo)<1e-6);exact++}
 }assert(!m.visible);puff.clear();assert(!m.visible)}
for(const id of ['bite','tail',null]){puff.frame(.65,victim,{id,contact:.65},true,true);assert(!m.visible)}
puff.frame(.65,victim,{id:'venom',contact:.65},true,false);assert(!m.visible);puff.dispose();assert.equal(group.children.length,0)
assert.equal(exact,4);console.log('PASS',frames,'venom phase/1×/2× poses, registered 4/4 mouth to designated skin, single pooled 34-quad draw, recovery reset/death/other patterns leave no FX')
