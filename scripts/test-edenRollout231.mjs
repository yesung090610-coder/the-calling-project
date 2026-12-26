// Run deterministic isolated Stages, never load or write a real save.
import assert from 'node:assert/strict'
import {createEdenStoryKernel229 as create} from '../web/edenStoryKernel229.js'
import {projectParty229} from '../web/edenPartyProjection229.js'
import {validSnapshot229} from '../pilot/storyProtocol229.js'
const skillSet='cinematic231',shapes=[[26,4,13,5,28],[null,28,4,null,5],[13,null,null,null,null]],result=[]
let turns=0,waves=0,wins=0,defeats=0
const freeze=o=>{if(o&&typeof o==='object'&&!Object.isFrozen(o)){Object.freeze(o);for(const v of Object.values(o))freeze(v)}return o}
for(const [j,roster] of shapes.entries())for(let stage=1;stage<=10;stage++){
 const order=roster.filter(x=>x!==null).reverse(),native=freeze({journey:{line:roster,met:[...order],party:order},progress:{fellow25:{levels:Object.fromEntries(order.map((id,i)=>[id,8+stage+i])),stars:Object.fromEntries(order.map(id=>[id,2]))}},bag:[{n:'무기 비공개 이름',k:4,l:6},{n:'갑옷 테스트',k:2,l:3}],equip:0,armor:1,load59:{[order[0]]:{0:0,3:1}},g:421,notes:['NOT-A-WORKER-FIELD']})
 const orig=JSON.stringify(native),party=freeze(projectParty229(native,[1,2,0,1,1,0]));assert(party);assert(!JSON.stringify(party).includes('NOT-A-WORKER-FIELD'));assert(!JSON.stringify(party).includes('무기 비공개'))
 const args={stage,seed:0xa031+stage*3+j,party,roster}
 const classic=create()({id:1,type:'init',...args}).state
 const mk=()=>{let n=0;const run=create();return (type,opt={})=>run({id:++n,type,...opt})}
 const ask=mk();let r=ask('init',{...args,skillSet}),s=r.state
 assert.deepEqual(s.allies.map(a=>[a.id,a.row,a.slot,a.lv,a.basic,a.maxHp]),classic.allies.map(a=>[a.id,a.row,a.slot,a.lv,a.basic,a.maxHp]))
 assert.deepEqual(s.enemies,classic.enemies);assert.deepEqual(s.allies.map(a=>a.id),roster)
 for(const a of s.allies.filter(a=>a.id!==null)){assert.equal(a.lv,8+stage+order.indexOf(a.id));assert.equal(a.skills.length,a.id===13?3:2)}
 const seen=new Set(),sigs=[],page=()=>{assert(validSnapshot229(s));assert.equal(s.skillSet,skillSet);seen.add(s.wave);sigs.push(s.enemies.map(a=>a.id).join(','));if(stage===10&&s.wave===3){assert.equal(s.boss!=null,true);assert.deepEqual(s.enemies.map(a=>a.id).sort((a,b)=>a-b),[0,1,2,3,4,5])}}
 page();let actions=0
 while(s.status==='active'&&actions++<250){const prev=s;r=ask('autoStep');assert.equal(r.type,'turn',JSON.stringify(r));assert.equal(r.before.turn,prev.turn);s=r.state;assert.equal(s.turn,prev.turn+1);assert(s.wave===prev.wave||s.wave===prev.wave+1);page()}
 assert.notEqual(s.status,'active');if(s.status==='win'){++wins;assert.deepEqual([...seen],[1,2,3]);assert.equal(s.syntheticOutcome.credited,false);if(stage<10){const next=ask('next').state;assert.equal(next.stage,stage+1);assert.equal(next.turn,0);assert.equal(next.skillSet,skillSet);assert.deepEqual(next.allies.map(a=>a.id),roster)}}else{++defeats;const again=ask('retry').state;assert.equal(again.turn,0);assert.equal(again.skillSet,skillSet)}
 assert.equal(ask('exit').state,null);assert.equal(ask('autoStep').type,'rejected');assert.equal(JSON.stringify(native),orig)
 waves+=seen.size;turns+=actions;result.push([j,stage,s.status,actions])
}
assert.deepEqual(result.slice(0,10).map(x=>x[2]),Array(10).fill('win'))
console.log(JSON.stringify({stages:10,partyProfiles:3,completed:result.length,turns,waves,wins,defeats}))
