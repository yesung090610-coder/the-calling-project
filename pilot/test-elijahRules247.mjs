// No network or user account; exact canonical source and original Story UI lease.
import assert from 'node:assert/strict';import vm from 'node:vm';import {readFileSync as read} from 'node:fs';import {officialFixture234} from './officialFixture234.mjs'
const plain=x=>JSON.parse(JSON.stringify(x));const ctx=vm.createContext({formation:()=>[18,13,26,11,4],basic25:()=>14,guardArmor36:()=>5,cover30:()=>0,isBoss:f=>!!f.testBoss,tower27:()=>false,escortPower:()=>0,canAim32:(f,k)=>k!==0||f.allowBoss,front32:k=>k<=3,unitMax:()=>40});const run=s=>vm.runInContext(s,ctx);run(read('web/edenCinematic234.js','utf8'));const tactics=read('web/tactics35.js','utf8');run(tactics.slice(tactics.indexOf('const hitArmor35='),tactics.indexOf('const enemyFx35=')))
run('let f={cinMode234:true,enemy:100,hp:120,max:100,front44:{wave:1},field:{hp:{18:40,13:20,26:20,11:25,4:15},escorts:[30,20,0,30,20,10]}}')
assert.deepEqual(plain(run("cinTargets231(f,1,{scope:'enemies'})")),[1,2,4,5,6]);run("cinDroughtCast247(f,cinTargets231(f,1,{scope:'enemies'}))")
assert.equal(run('strike35(f,1,12,0,true).damage'),9);assert.equal(run('strike35(f,1,12,0,false).damage'),7,'non-direct unchanged');assert.equal(run('f.cinDrought247.actions'),2)
run("cinDroughtAge247(f,13,'mosesWind')");assert.equal(run('f.cinDrought247.actions'),2);run("cinDroughtAge247(f,18,'elijahEmber')");assert.equal(run('f.cinDrought247.actions'),1)
run('cinDroughtCast247(f,[1,2]);cinDroughtCast247(f,[1,2])');assert.equal(run('f.cinDrought247.actions'),2);run("cinDroughtAge247(f,18,'elijahEmber');cinDroughtAge247(f,18,'elijahCarmel')");assert.equal(run('f.cinDrought247'),undefined)
run('f.testBoss=true;f.allowBoss=true;f.enemy=54;cinDroughtCast247(f,[0])');assert.equal(run('strike35(f,0,24,0,true).damage'),4,'phase floor intact')
run("f.front44.wave=2;cinFinish231(f,{i:18},{wave:1})");assert.equal(run('f.cinDrought247'),undefined)
run("cinDroughtCast247(f,[1]);f.field.hp[18]=0;cinDroughtAge247(f,13,'mosesWind')");assert.equal(run('f.cinDrought247'),undefined)
const old=officialFixture234('.',1,[18],{expect2D:true,force2D:true});assert.equal(old.inspect().official,false);assert.equal(old.inspect().turn,0);assert.equal(old.ctxWrites.length,0)
const std=officialFixture234('.',1,[11,13,5,26,28]);assert.equal(std.inspect().official,true);const n=std.send('init').state;assert.equal(n.units.find(u=>u.id===11).skills.length,4)
const qa=officialFixture234('.',1,[18],{level:15});const base=qa.send('init').state;assert.equal(qa.inspect().official,true);assert.equal(qa.src,'/eden184.html?stage=1-1&release=247');assert.deepEqual(Array.from(base.units[0].skills,x=>x.logical),['elijahEmber','elijahCarmel','elijahDrought','elijahChariot']);assert.equal(qa.send('cast',{actor:18,kind:3,target:base.aim}).ok,false);assert.equal(qa.inspect().turn,0);assert.equal(qa.ctxWrites.length,0)
console.log('PASS: protected boss exclusion and phase floor; canonical 5 DEF → 3, 12 damage power → 9 instead of 7, no DOT bonus; two Elijah turns, no stacking/leak, clears on wave transition/death; explicit 2D opt-out and normal Story gate, Noah 4 skills, unready ultimate rejected without a turn/save.')

const {planAuto216}=await import('./playback216.js');function auto(armor,drought,cd=[0,0,0]){const actor={storyId246:18,hp:30,cooldown:cd},foes=[{hp:20,row:0}],g={allies:[{}, {}, {}, {}, {},actor],foes,targetable:()=>true,state:{phase:'ready',active:5,story234:{foes:[{id:1,hp:20,canAim:true,elijahFlatArmor247:armor}]},elijah247:drought}};return planAuto216(g).kind}
assert.equal(auto(4,null),2);assert.equal(auto(4,{actions:1}),1);assert.equal(auto(0,null),1);assert.equal(auto(4,null,[0,1,1]),0);assert.equal(auto(4,{actions:1},[0,0,0,0]),3);console.log('PASS: AUTO uses revealed actual armor, avoids useless drought/reapplication, falls back to basic on empty gauge')

// Genuine four-skill canonical role: 3 own actions charge; ordinary gauge still
// required. Adversarial use, inadequate charge and stale replay are rejected.
assert.equal(run('cinElijahReady247(f)'),false)
run("f.field.hp[18]=40;cinElijahAge247(f,18,'elijahEmber');cinElijahAge247(f,13,'mosesWind');cinElijahAge247(f,18,'elijahEmber')")
assert.equal(run('cinElijahReady247(f)'),false)
run("cinElijahAge247(f,18,'elijahCarmel')");assert.equal(run('cinElijahReady247(f)'),true)
run("cinElijahAge247(f,18,'elijahChariot')");assert.equal(run('cinElijahReady247(f)'),false)
let s=base
function hit(k){const r=qa.send('cast',{actor:18,kind:k,target:s.aim});assert(r.ok,JSON.stringify(r));s=r.state;return r}
hit(0);hit(0);assert.equal(s.units[0].skills[3].enabled,false);hit(0)
assert.equal(s.units[0].skills[3].enabled,true);const before=s,cast=hit(3),direct=cast.event.hits.filter(h=>!h.poison)
assert.equal(cast.event.logical,'elijahChariot');assert.equal(s.turn,before.turn+1);assert.equal(new Set(direct.map(h=>h.id)).size,direct.length)
assert(direct.length>0&&direct.every(h=>cast.event.targets.includes(h.id)));assert.equal(s.elijahCharge247,0);assert.equal(qa.send('cast',{actor:18,kind:3,target:s.aim}).ok,false)
assert.equal(qa.ctxWrites.length,0);console.log('PASS: charged ultimate is one canonical action and one direct hit per eligible enemy; reset and rejection do not write synthetic save.')
