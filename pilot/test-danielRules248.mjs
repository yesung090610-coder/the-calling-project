// Actual canonical Story rule source with a tiny deterministic pure fixture
// plus one full boss settlement/replay. No account/network/storage writes.
import assert from 'node:assert/strict';import vm from 'node:vm';import {readFileSync as read} from 'node:fs';import {officialFixture234 as make} from './officialFixture234.mjs'
const plain=x=>JSON.parse(JSON.stringify(x))
const ctx=vm.createContext({formation:()=>[14,11,18,5,28],unitMax:()=>40,meter25:(f,i)=>f.meters[i]||0,allies:Array.from({length:30},(_,i)=>['unit'+i]),edenSwarm83:f=>!!f.swarm,plantCaster126:()=>({k:2}),weakenAil46:(_,n)=>n,threatened35:()=>false})
const run=s=>vm.runInContext(s,ctx)
run(read('web/edenCinematic234.js','utf8'))
const tactics=read('web/tactics35.js','utf8');run(tactics.slice(tactics.indexOf('function counterFx35('),tactics.indexOf('function badges35(')))
run('let f={cinMode234:true,hp:90,enemy:100,field:{hp:{14:40,11:20,18:25,5:0,28:40},escorts:[20,20,0,0,0,0]},meters:{14:0,11:1,18:0,28:2},edenVenom96:{11:3,18:2},edenGaze84:[18,7],swarm:true};let tags=[]')
run("cinDanielCast248(f,{logical:'danielPrayer'},[],0,tags)");assert.equal(run('f.meters[18]'),1);assert.equal(run('f.meters[14]'),0)
run("cinDanielCast248(f,{logical:'danielSeal'},[2],2,tags)");assert.equal(run('counterFx35(f,20,0).counter'),14);assert(run('cinDanielBlock248(f,{stopped:false},20)'));assert(!run('cinDanielBlock248(f,{stopped:true},20)'))
run('f.cinNoah246={weaken:2,shieldTurns:0,shields:{}}');assert.equal(run('counterFx35(f,20,0).counter'),14,'Noah and Daniel do not multiply ATK reduction')
run("cinDanielAge248(f,14,'danielSeal',{stopped:true},true)");assert.equal(run('f.cinDanielSeal248.turns'),1)
run("cinDanielAge248(f,11,'noahWater',{stopped:false},false)");assert.equal(run('f.cinDanielSeal248'),undefined)
run("cinDanielCast248(f,{logical:'danielAngel'},[],0,tags)");assert.deepEqual(plain(run('f.edenVenom96')),{});assert.equal(run('f.edenGaze84'),undefined);assert.equal(run('cinShield231(f,11,10)'),4);assert.equal(run('f.field.hp[5]'),0);assert.equal(run('cinShield231(f,18,5)'),2)
run("cinDanielAge248(f,14,'danielAngel',{stopped:false},false)");assert.equal(run('f.cinDanielProtection248'),undefined);assert.equal(run('cinDanielReady248(f)'),false)
run("cinDanielAge248(f,14,'danielLight',{stopped:false},false);cinDanielAge248(f,14,'danielPrayer',{stopped:false},false);cinDanielAge248(f,14,'danielSeal',{stopped:false},false)");assert(run('cinDanielReady248(f)'))
const party=[14,11,18,5,28],line=party
const go=(saved)=>{const g=make('.',10,party,{line,level:16,saved}),before=g.wallet();let s=g.send('init').state;assert.equal(g.src,'/eden184.html?stage=1-10&release=248');g.send('shown')
 assert.equal(g.send('cast',{actor:14,kind:3,target:s.aim}).ok,false)
 let ultimate=0,guards=0,steps=0;for(;steps<100&&s.status==='ready';steps++){
 const u=s.units.find(a=>a.id===s.actor),kind=u.id===14&&u.skills[3].enabled&&s.wave===3?3:0,r=g.send('cast',{actor:u.id,kind,target:s.aim});assert(r.ok,JSON.stringify(r));s=r.state
 if(kind===3){ultimate++;assert.equal(r.event.logical,'danielAngel');assert(r.event.hits.every(h=>h.poison));assert.equal(r.state.daniel248.charge,0);assert(r.event.friendlyTargets.every(i=>r.state.units.some(u=>u.id===i)));guards+=r.event.guards.filter(g=>g.daniel248).length}
 }
 assert.equal(s.status,'won');assert(ultimate);assert.equal(g.ctxWrites.length,1);const delta=g.wallet().map((x,i)=>x-before[i]);assert.deepEqual(delta,[s.reward.gold,s.reward.xp,s.reward.words]);assert.equal(g.send('cast',{actor:14,kind:3,target:1}).ok,false);assert.equal(g.ctxWrites.length,1)
 console.log({steps,ultimate,guards,delta});return{saved:g.ctxWrites[0],delta}
}
const first=go();assert.deepEqual(first.delta,[25,50,20]);assert.deepEqual(go(first.saved).delta,[0,0,0]);console.log('PASS: prayer gauge, poison/temptation cleanse, nonstacking suppression, exact selected counter block, one-hit mitigation; canonical boss reward once')
