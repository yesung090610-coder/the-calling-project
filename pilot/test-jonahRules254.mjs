import assert from 'node:assert/strict'
import vm from 'node:vm'
import {readFileSync as read} from 'node:fs'
import {officialFixture234 as make} from './officialFixture234.mjs'
const ctx=vm.createContext({formation:()=>[24,0,11,14,28],unitMax:()=>40})
const run=s=>vm.runInContext(s,ctx);run(read('web/edenCinematic234.js','utf8'))
run('let f={cinMode234:true,enemy:100,field:{hp:{24:30,0:20,11:0,14:15,28:40}},edenVenom96:{0:2,14:3},edenGaze84:[14,1],edenBleed93:{0:2}};let t=[], c={logical:"jonahPrayer"};cinJonahCast254(f,c,[],t)')
assert.equal(run('f.cinJonahWeak254'),1);assert.equal(run('Object.keys(f.edenVenom96).length'),0);assert.equal(run('f.edenGaze84'),undefined);assert.equal(run('cinHeal231(f,c,10).some(x=>x.n===11)'),false)
run('cinJonahAge254(f,{stopped:true})');assert.equal(run('f.cinJonahWeak254'),1)
run('cinJonahAge254(f,{stopped:false})');assert.equal(run('f.cinJonahWeak254'),undefined)
run('cinJonahCast254(f,{logical:"jonahFish"},[1,2,3],t)');assert.equal(run('f.cinJonahWeak254'),2)
run('cinJonahAge254(f,{stopped:false})');assert.equal(run('f.cinJonahWeak254'),1)
run('cinJonahAge254(f,{stopped:false})');assert.equal(run('f.cinJonahWeak254'),undefined)
const solo=make('.',1,[24],{level:12});let s=solo.send('init').state;assert.equal(solo.src,'/eden184.html?stage=1-1&release=254');assert.equal(s.actor,24);assert.equal(s.units[0].skills.length,3);assert.equal(s.units[0].element,'물');solo.send('shown')
assert.equal(solo.send('cast',{actor:24,kind:3,target:s.aim}).ok,false)
const seq=[0,0,1,0,0,2],logs=[];let fish=0
for(const kind of seq){const r=solo.send('cast',{actor:24,kind,target:s.aim});assert(r.ok,JSON.stringify(r));s=r.state;logs.push(r.event.logical)
 if(kind===1)assert(r.event.friendlyTargets.includes(24))
 if(kind===2){fish++;const hits=r.event.hits.filter(h=>!h.poison);assert.equal(new Set(hits.map(h=>h.id)).size,hits.length);assert(hits.length>=1);assert(s.jonah254.weaken<=1)}
}
assert.equal(new Set(logs).size,3);assert.equal(fish,1);assert.equal(solo.ctxWrites.length,0)
const party=[24,0,11,18,14]
function go(saved){const g=make('.',10,party,{line:party,level:16,saved}),before=g.wallet();let s=g.send('init').state;g.send('shown');let steps=0,fish=0,heal=0,trace=[]
 for(;steps<125&&s.status==='ready';steps++){
 const u=s.units.find(a=>a.id===s.actor),kind=u.id===24&&u.skills[2].enabled?2:u.id===18&&u.skills[1].enabled?1:u.id===0&&u.skills[4].enabled&&s.wave===3?4:0
 const r=g.send('cast',{actor:u.id,kind,target:s.aim});assert(r.ok,JSON.stringify(r));s=r.state
 if(u.id===24&&kind===2){fish++;const hits=r.event.hits.filter(h=>!h.poison);assert.equal(new Set(hits.map(h=>h.id)).size,hits.length);assert(r.event.targets.every(id=>id!==0||hits.some(h=>h.id===0)||s.boss));}
 if(u.id===24&&kind===1)heal++
 trace.push([u.id,kind,s.turn,s.wave,s.status,s.units.map(x=>x.hp),s.foes.map(x=>x.hp)])
 }
 assert.equal(s.status,'won');assert(fish);assert.equal(g.ctxWrites.length,1);const delta=g.wallet().map((v,i)=>v-before[i]);assert.deepEqual(delta,[s.reward.gold,s.reward.xp,s.reward.words]);console.log({steps,fish,heal,delta});return {delta,saved:g.ctxWrites[0],trace}
}
const first=go();assert.deepEqual(first.delta,[25,50,20]);assert.deepEqual(go(first.saved).delta,[0,0,0])
const fallback=make('.',1,[24],{level:12,force2D:true,expect2D:true});assert.equal(fallback.inspect().official,false)
console.log('PASS: Jonah 3 legal commands only, real affinity, alive-only healing+cleanse, two-counter expiry, duplicate-free AoE, mixed boss party and one reward, legacy 2D fallback')
