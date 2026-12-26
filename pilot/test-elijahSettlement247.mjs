// Only the actual main authoritative story in a fresh synthetic realm. No
// external network, account or filesystem save. First reward + serialized replay.
import {officialFixture234 as make} from './officialFixture234.mjs'
import assert from 'node:assert/strict'
const party=[18,11,26,28],line=[18,11,26,null,28],runs=[]
function win(saved){
 const g=make('.',10,party,{line,elijahLocal247:true,level:16,saved}),w0=g.wallet(),init=g.send('init');assert(init.ok);g.send('shown');let s=init.state,turns=0,ul=0,firstUl=null,wave2=false
 for(;turns<120&&s.status==='ready';turns++){const u=s.units.find(x=>x.id===s.actor),target=s.foes.find(f=>f.canAim&&f.id===s.aim)??s.foes.find(f=>f.canAim);if(s.wave===2)wave2=true
  const k=u.id===18&&u.skills[3].enabled&&s.wave===3?3:0,before=s;const r=g.send('cast',{actor:s.actor,kind:k,target:target.id});assert(r.ok,JSON.stringify(r));s=r.state
  if(k===3){ul++;const direct=r.event.hits.filter(x=>!x.poison);assert.equal(new Set(direct.map(x=>x.id)).size,direct.length);assert(direct.every(x=>r.event.targets.includes(x.id)));assert.equal(r.state.elijahCharge247,0);firstUl??={wave:before.wave,targets:r.event.targets,direct}}
 }
 assert.equal(s.status,'won');assert(ul>0);assert(wave2);const delta=g.wallet().map((x,i)=>x-w0[i]);assert.deepEqual(delta,[s.reward.gold,s.reward.xp,s.reward.words]);assert.equal(g.ctxWrites.length,1)
 const ledger=g.wallet(),prior=g.ctxWrites.length;assert.equal(g.send('cast',{actor:18,kind:3,target:1}).ok,false);assert.deepEqual(g.wallet(),ledger);assert.equal(g.ctxWrites.length,prior)
 const latest=g.ctxWrites.at(-1);assert(!JSON.parse(latest).journey.fight)
 runs.push({turns,ul,firstUl,delta,syntheticCommits:prior});return latest
}
const saved=win();win(saved)
assert.deepEqual(runs[0].delta,[25,50,20]);assert.deepEqual(runs[1].delta,[0,0,0]);console.log(JSON.stringify(runs))
