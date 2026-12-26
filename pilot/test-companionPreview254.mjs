// Data contract: every actual live kit ability maps to a private preview event.
// Run on source only, no account state, storage/API or official match available.
import assert from 'node:assert/strict'
import vm from 'node:vm'
import {readFileSync} from 'node:fs'
const code=readFileSync('web/companion230.js','utf8')
const locked=()=>{throw Error('account API read in preview')}
const V=vm.createContext({allies:Array.from({length:30},(_,i)=>['unit'+i]),journey:locked,mission:locked,act:locked,save:locked,localStorage:{setItem:locked},fetch:locked})
vm.runInContext(readFileSync('web/edenCinematic234.js','utf8'),V)
vm.runInContext(code,V)
const answer=vm.runInContext(`(()=>{
 const out=[]
 for(const hero of [13,26,5,4,28,11,18,14,0,24]){
  const kit=kit231[hero],before=previewState250(hero,0)
  for(let i=0;i<kit.length;i++){
   const r=previewCast250(before,i,1,before.units[1].id),row=kit[i]
   out.push({hero,k:i,name:row[0],logical:r.event.logical,expected:row[1],beforeTurn:before.turn,turn:r.state.turn,nameOk:before.units[0].skills[i].name===row[0],actorOk:r.state.actor===hero,targets:r.event.targets,hits:r.event.hits,heals:r.event.heals,summary:!!r.state.reward,authorized:r.state.units.find(u=>u.id!==hero).skills.every(s=>!s.enabled),replay:previewCast250(r.state,i,1,null)?.state.turn})
  }
 }
 return JSON.stringify(out)
})()`,V)
const rows=JSON.parse(answer);assert.equal(rows.length,36)
assert.deepEqual(new Set(rows.map(x=>x.hero)).size,10)
for(const r of rows){assert.equal(r.logical,r.expected);assert(r.nameOk&&r.actorOk&&!r.summary&&r.authorized);assert.equal(r.beforeTurn,0);assert.equal(r.turn,1);assert.equal(r.replay,2);assert(r.hits.every(h=>r.targets.includes(h.id)))}
assert.equal(vm.runInContext('previewCast250(previewState250(18,3),99,1,null)',V),null)
assert.equal(vm.runInContext('previewCast250(previewState250(18,3),3,4,null)',V),null)
// Source verifies UI uses canonical kit rather than old legacy preview labels.
assert.match(code,/kit\.map\(\(\[title,logical,scope\],k\)/)
assert.match(code,/openCompanionSkillPreview250/);assert.match(code,/function edenPreviewBridge250/)
console.log('PASS 10 heroes / 36 named actual 3D kit slots; all preview-only events map, repeat, reject out of range, no external/real state calls')
