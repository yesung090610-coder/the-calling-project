import assert from 'node:assert/strict'
import vm from 'node:vm'
import {readFileSync as read} from 'node:fs'
import {officialFixture234 as make} from './officialFixture234.mjs'
const plain=x=>JSON.parse(JSON.stringify(x))
const ctx=vm.createContext({formation:()=>[0,11,18,5,28],unitMax:()=>40,meter25:(f,i)=>f.meters[i]||0,allies:Array.from({length:30},(_,i)=>['unit'+i]),edenSwarm83:f=>!!f.swarm,plantCaster126:()=>({k:2}),edenKit93:f=>!f.swarm})
const run=s=>vm.runInContext(s,ctx);run(read('web/edenCinematic234.js','utf8'))
run('let f={cinMode234:true,hp:90,enemy:100,field:{hp:{0:40,11:20,18:25,5:0,28:40},escorts:[20,20,0,0,0,0]},meters:{0:0,11:1,18:0,28:2},edenVenom96:{11:3,18:2},edenGaze84:[18,7],swarm:true,edenGauge93:5};let tags=[]')
run("cinSolomonCast249(f,{logical:'solomonWisdom'},[],0,tags)")
assert.deepEqual(plain(run('f.cinSolomonWisdom249')),{0:2,11:2,18:2,28:2})
run("cinSolomonAge249(f,11,'noahWater',{stopped:false},false,true)");assert.equal(run('cinSolomonBuff249(f,11)'),1)
run("cinSolomonCast249(f,{logical:'solomonThrone'},[],0,tags)");assert.deepEqual(plain(run('f.meters')),{0:0,11:2,18:1,28:2})
run("cinSolomonCast249(f,{logical:'solomonJudgment'},[2],2,tags)");assert(run('cinSolomonBlock249(f,{stopped:false})'));run("cinSolomonAge249(f,0,'solomonJudgment',{stopped:true},true,false)");assert.equal(run('f.cinSolomonJudgment249'),undefined)
run("f.swarm=false;cinSolomonCast249(f,{logical:'solomonJudgment'},[0],0,tags)");assert.equal(run('f.edenGauge93'),3);assert(run('cinSolomonBlock249(f,{stopped:false})'))
run("cinSolomonCast249(f,{logical:'solomonTemple'},[],0,tags)");assert.deepEqual(plain(run('f.edenVenom96')),{});assert.equal(run('f.edenGaze84'),undefined);assert.equal(run('f.field.hp[5]'),0)
let solo=make('.',1,[0],{level:12});let s=solo.send('init').state;assert.equal(solo.src,'/eden184.html?stage=1-1&release=249');assert.equal(s.actor,0);assert.equal(s.units[0].skills.length,5);solo.send('shown')
assert.equal(solo.send('cast',{actor:0,kind:4,target:s.aim}).ok,false)
const seq=[0,0,1,0,0,2,0,0,3,0,0,4],logs=[]
for(const kind of seq){const r=solo.send('cast',{actor:0,kind,target:s.aim});assert(r.ok,JSON.stringify(r));s=r.state;logs.push(r.event.logical);if(kind===4)assert.equal(s.solomon249.charge,0)}
assert.equal(new Set(logs).size,5)
const party=[0,11,18,14,28]
function go(saved){const g=make('.',10,party,{line:party,level:16,saved}),before=g.wallet();let s=g.send('init').state;g.send('shown');let steps=0,ultimate=0
 for(;steps<125&&s.status==='ready';steps++){const u=s.units.find(a=>a.id===s.actor);const kind=u.id===0&&u.skills[4].enabled&&s.wave===3?4:u.id===18&&u.skills[1].enabled?1:0;const r=g.send('cast',{actor:u.id,kind,target:s.aim});assert(r.ok,JSON.stringify(r));s=r.state;if(kind===4){ultimate++;const hits=r.event.hits.filter(h=>!h.poison);assert.equal(new Set(hits.map(h=>h.id)).size,hits.length);assert(r.event.friendlyTargets.every(id=>s.units.some(u=>u.id===id)));assert.equal(s.solomon249?.charge,0)}}
 assert.equal(s.status,'won');assert(ultimate);assert.equal(g.ctxWrites.length,1);const delta=g.wallet().map((v,i)=>v-before[i]);assert.deepEqual(delta,[s.reward.gold,s.reward.xp,s.reward.words]);console.log({steps,ultimate,delta});return {delta,saved:g.ctxWrites[0]}
}
const first=go();assert.deepEqual(first.delta,[25,50,20]);assert.deepEqual(go(first.saved).delta,[0,0,0])
console.log('PASS: all five commands; buff consumption, gauge cap, no revive, exact judgment and boss gauge, ultimate free of duplicate damage, official reward once')
