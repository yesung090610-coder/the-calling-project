// Account-free public map → real parent Authority → original arena address/charged Jericho.
import {officialFixture234} from './officialFixture234.mjs';import assert from 'node:assert/strict';import {readFileSync as read} from 'node:fs';import {resolve} from 'node:path'
const src=process.env.MOBILE_SOURCE229||'.',cases=[],release=read(resolve(src,'web/eden184.html'),'utf8').match(/name="calling-pilot-candidate" content="(\d+)"/)?.[1];assert(['239','244'].includes(release))
for(const party of [[26,4,13,5,28],[4]]){
 const g=officialFixture234(src,1,party);assert.equal(g.src,'/eden184.html?stage=1-1&release='+release)
 const init=g.send('init');assert.equal(init.ok,true);let s=init.state;assert(g.send('shown').ok)
 let seen=false
 for(let n=0;n<120&&s.status==='ready';n++){
  const u=s.units.find(u=>u.id===s.actor),k=u.id===4&&u.skills[1].enabled?1:0,target=s.foes.find(e=>e.canAim).id
  const legalBefore=s.foes.filter(e=>e.hp>0).map(e=>e.id)
  const r=g.send('cast',{actor:u.id,kind:k,target});assert(r.ok,'parent refused legal command '+n+' '+JSON.stringify(r));s=r.state
  if(!k)continue
  assert.equal(r.event.logical,'joshuaJericho');assert.equal(r.event.tag,'여호수아 · 여리고 성벽 붕괴');assert.deepEqual(r.event.targets.sort(),legalBefore.sort())
  assert(r.event.hits.length>0);seen=true;cases.push({party,entry:g.src,afterTurn:s.turn,targets:r.event.targets,stage:s.stage});break
 }assert(seen,'no authorized Jericho')
}
console.log('PASS actual menu launch function → /eden184.html → same-origin parent API → legal charged Joshua cast (synthetic data; child renderer is an independent test)',JSON.stringify(cases))
