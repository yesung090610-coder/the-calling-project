// Exercise the actual location/menu selection and asynchronous startup block.
// Asset geometry is tested separately. An unavailable boss must never show a
// plant, blank slot, or synthetic object and call it a playable boss.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {normalizedEden222} from './entry222.js'
const source=fs.readFileSync('pilot/eden.js','utf8'),html=fs.readFileSync('web/eden184.html','utf8')
assert(html.includes('id="bossEntry224" href="?stage=1-10"'));assert(html.includes('eden184.js?v=230'))
const setup=source.split('const teamQuery218=')[1].split('if(largeTeam215)foeOptions.cache215')[0]
const block=source.split('if(largeTeam215){')[1].split('\n}else if(')[0].replace("import('./bossScene224.js')","bossModule()").replace("import('./teamScene215.js')","teamModule()").replace("import('./plantRig223.js')","plantModule()")
const expected=['mosesCast143.glb','samsonRig202.glb','davidRig212.glb','joshuaRig213.glb','aaronRig214.glb']
for(const q of ['','?stage=1-1','?stage=1-10','?stage=1-10&release=194&hero=samson','?stage=other'])for(const failure of [false,true]){
 const search=normalizedEden222('https://example.invalid/eden184.html'+q).search,on=new URLSearchParams(q).get('stage')==='1-10',nodes=new Map(),$=k=>{if(!nodes.has(k))nodes.set(k,{textContent:'',hidden:true,style:{},setAttribute(a,b){this[a]=b}});return nodes.get(k)}
 const body={dataset:{},classList:{add(){}}},document={body},requests=[],battle=[],errors=[]
 const ctx={battleSearch222:search,document,$,URLSearchParams,plantModule:async()=>({loadPlantPack223:async()=>({pack:1})}),bossModule:async()=>({loadBossModel224:async l=>{await l.loadAsync('serpentBoss224.glb');return 'actual'},installBossModel224:()=>({ready:()=>false,dispose(){}})}),teamModule:async()=>({mountTeamScene215:v=>battle.push(v)}),GLTFLoader:class{async loadAsync(file){requests.push(file);if(failure&&file==='serpentBoss224.glb'){const e=new Error('missing');e.name='BossAsset224';throw e}return file}},console:{error (...a){errors.push(a)},warn(){}},scenery:{rotation:{}},EDEN_SCENERY_YAW:0,scene:{},hero:{},foes:Array.from({length:6},()=>({setPlantPack223(){}})),foeOptions:{roster218:true},readyTree:null,readyMeadow:null,readyHorizon:null,hill(){},spells:{},snake:{},hail:{},venom:{},camera:{},canvas:{},renderer:{},breeze:{},pollen:{},sun:{},sunStrength:0,ring:{},reduceMotion:false,error(){},location:{reload(){}}}
 new Function(...Object.keys(ctx),'const teamQuery218='+setup+'\n'+block)(...Object.values(ctx));await new Promise(setImmediate)
 assert.deepEqual(requests.filter(f=>f!=='serpentBoss224.glb'),expected);assert.equal(requests.includes('serpentBoss224.glb'),on)
 if(on){assert.equal($('#bossEntry224').href,'?stage=1-1');assert.equal($('.route207 h1').textContent,'유혹의 뱀')}
 if(on&&failure){assert.equal(battle.length,0);assert.equal(errors.length,1);assert.equal($('#veil a').href,'?stage=1-1');assert.equal($('#again').textContent,'다시 불러오기');assert.match($('#title').textContent,/유혹의 뱀/)}
 else{assert.equal(errors.length,0);assert.equal(battle.length,1);assert.equal(!!battle[0].bossVisual224,on);assert.equal(battle[0].foes.length,6)}
}
console.log('PASS 10 normal/boss/old/unknown entry and model failure cases: same page, boss fetched once only on exact 1-10, no placeholder mount, visible return and retry on failure')
