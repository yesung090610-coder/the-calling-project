import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {clearing211,ledges211,syncPartyCards211} from './edenArt211.js'
import {EDEN_SCENERY_YAW} from './battleView207.js'
import {TEAM_ALLY_SLOTS210 as allies,TEAM_FOE_SLOTS210 as foes} from './teamView210.js'
const c=Math.cos(EDEN_SCENERY_YAW),s=Math.sin(EDEN_SCENERY_YAW),openAt=(x,z)=>clearing211(c*x-s*z,s*x+c*z)
for(const [x,z] of [...allies,...foes])assert.equal(openAt(x,z),1)
let checks=0;for(const a of allies)for(const b of foes)for(let i=0;i<=120;i++){
 const q=i/120;assert(openAt(a[0]*(1-q)+b[0]*q,a[1]*(1-q)+b[1]*q)>.999);checks++
}
assert(openAt(5.86,.88)>.78,'opening must continue two units behind rear enemy')
for(const [x,z,w] of ledges211.flat())assert(clearing211(x,z)<.20,'hero rock on central pitch')
const html=readFileSync('web/eden184.html','utf8'),adapter=readFileSync('pilot/teamScene210.js','utf8')
assert(html.includes('id="partyCards211" role="group"'));assert.equal((html.match(/class="partyCard211" role="img"/g)||[]).length,2)
assert(html.includes('.team210 .partyCard211:first-child::before{background-image:url(moses139.webp)'));assert(html.includes('.team210 .partyCard211:last-child::before{background-image:url(legendsB69.webp)'))
assert.equal((adapter.match(/syncPartyCards211\(cards211/g)||[]).length,1)
const nodes=[0,1].map(()=>{const classes=new Set(),bar={style:{}};return {classes,bar,classList:{toggle(k,v){if(v)classes.add(k);else classes.delete(k)}},querySelector(){return bar},setAttribute(k,v){this[k]=v}}})
let n=0
for(const phase of [true,false])for(const id of [0,1])for(const hp0 of [0,1,47,100])for(const hp1 of [0,1,84,100]){
 const state=[{name:'모세',hp:hp0,max:100},{name:'삼손',hp:hp1,max:100}]
 syncPartyCards211(nodes,state,id,phase)
 for(const [i,el] of nodes.entries()){assert.equal(el.classes.has('acting211'),phase&&i===id&&state[i].hp>0);assert.equal(el.classes.has('down211'),state[i].hp===0);assert.equal(el.bar.style.transform,'scaleX('+state[i].hp/100+')');assert(el['aria-label'].includes('체력 '+state[i].hp+' / 100'));n++}
}
console.log('PASS v211:',checks,'unbroken art-space lane samples, all five peripheral rocks, rear depth mask',openAt(5.86,.88).toFixed(3),';',n,'two-portrait/HP/active rendering states. No card buttons.')
