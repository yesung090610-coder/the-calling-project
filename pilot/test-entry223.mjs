import assert from 'node:assert/strict'
import fs from 'node:fs'
import {normalizedEden222,enterEden222} from './entry222.js'
import {queuedModels232} from './startup232.js'
import {terrainProfile217} from './terrainB217.js'
import {PLANT_FILES223} from "./plantRig223.js"
const plantFiles=Object.values(PLANT_FILES223)
const html=fs.readFileSync('web/eden184.html','utf8'),index=fs.readFileSync('web/index.html','utf8'),stage=fs.readFileSync('web/edenStages106.js','utf8'),script=fs.readFileSync('pilot/eden.js','utf8')
assert(index.includes('edenStages106.js?'));assert(stage.includes('startOfficialStory234(n)'));assert(!stage.includes('3D 체험</a>'))
const release=html.match(/name="calling-pilot-candidate" content="(\d+)"/)?.[1];assert.equal(release,'248');assert(html.includes('src="eden184.js?v='+release+'"'))
const menu=html.match(/<nav id="menuPanel"[^>]*>(.*?)<\/nav>/s)[1]
assert.equal((menu.match(/<a /g)||[]).length,2);assert(menu.includes('id="bossEntry224" href="?stage=1-10"'));assert(menu.includes('<a href="/">게임으로 나가기</a>'));assert(!html.includes('href="?team='))
assert(menu.includes('5인 대 6 · 3웨이브'));assert(!html.includes('id="teamEntry210"')&&!html.includes('id="heroSelect"'));for(const id of ['camera','samsonSfx','reset'])assert(menu.includes('id="'+id+'"'))
assert(script.includes('terrainProfile217(battleSearch222)'));assert(script.includes('const teamQuery218=new URLSearchParams(battleSearch222)'))
const branch=script.split('if(largeTeam215){')[1].split("\n}else if(")[0].replace("import('./teamScene215.js')","fetchTeam()").replace("import('./plantRig223.js')","fetchPlants()")
const read=(src,ctx)=>new Function(...Object.keys(ctx),src)(...Object.values(ctx))
const combos=['','?stage=1-1&release=248#story234=fixture','?hero=samson','?release=194&fresh=1#eden','?team=1','?team=2','?team=3','?team=4','?team=5','?team=5&enemies=6','?team=5&enemies=6&playback=216',...['218','220','221','222','223'].map(n=>'?team=5&enemies=6&roster='+n),'?team=1&team=4&roster=220&roster=218','?team=4&enemies=0&hero=samson&playback=216&v=194','?stage=1-1&fresh=1#here']
for(const q of combos)for(const blocked of [false,true]){
 const loc={href:'https://example.invalid/eden184.html'+q},seen=[],state={mark:7},history={state,replaceState(s,title,path){if(blocked)throw Error('unavailable');assert.equal(s,state);assert.equal(title,'');seen.push(path);loc.href=new URL(path,loc.href).href}}
 const old=new URL(loc.href),search=enterEden222(loc,history),u=normalizedEden222(old.href),p=new URLSearchParams(search)
 assert.equal(search,u.search);assert.equal(u.hash,old.hash);assert.equal(u.pathname,old.pathname);for(const k of ['stage','fresh'])assert.equal(p.get(k),old.searchParams.get(k));for(const k of ['release','v'])if(old.searchParams.has(k))assert.equal(p.get(k),release)
 assert.equal(p.getAll('team').join(','),'5');assert.equal(p.getAll('enemies').join(','),'6');assert.equal(p.getAll('roster').join(','),'221');assert(!p.has('hero')&&!p.has('playback'));assert(terrainProfile217(search).battleB);assert.equal(normalizedEden222(u.href).href,u.href);enterEden222(loc,history);assert(seen.length<=1)
 // Execute the actual selected production block, not an imitation of its loader.
 const files=[],calls=[],mapped=[],notes=[],ctx={retired239:false,loading239:null,game239:null,queuedModels232,innerWidth:390,innerHeight:844,boot232:null,authority234:null,bossStage224:false,battleSearch222:search,document:{body:{dataset:{},classList:{add(){}}},createElement:()=>({setAttribute(){},style:{}}),querySelector:()=>({append(node){notes.push(node.textContent)}})},GLTFLoader:class{loadAsync(n){files.push(n);return Promise.resolve(n)}},fetchPlants:()=>Promise.resolve({loadPlantPack223:async loader=>{await Promise.all(plantFiles.map(n=>loader.loadAsync(n)));return blocked?{pack:null,why:'deliberate controlled failure'}:{pack:'complete'}}}),fetchTeam:()=>Promise.resolve({mountTeamScene215:o=>calls.push(o)}),scenery:{rotation:{}},EDEN_SCENERY_YAW:0,scene:{},hero:{},foes:Array.from({length:6},()=>({setPlantPack223:p=>mapped.push(p)})),foeOptions:{roster218:true},console:{warn(){},error(){}},readyTree:null,readyMeadow:null,readyHorizon:null,hill(){},spells:{},snake:{},hail:{},venom:{},camera:{},canvas:{},renderer:{},breeze:{},pollen:{},sun:{},sunStrength:0,ring:{},reduceMotion:false}
 read(branch,ctx);await new Promise(setImmediate);assert.deepEqual(files.filter(n=>!plantFiles.includes(n)),['mosesCast143.glb','samsonRig202.glb','davidRig212.glb','joshuaRig213.glb','aaronRig214.glb']);assert.equal(calls.length,1);assert.equal(calls[0].foes.length,6);assert.equal(calls[0].battleSearch222,search);assert.deepEqual(calls[0].models,files.filter(n=>!plantFiles.includes(n)));assert.deepEqual(files.filter(n=>plantFiles.includes(n)),plantFiles);assert.equal(mapped.length,blocked?0:6);assert.equal(notes.length,blocked?1:0);assert.equal(ctx.document.body.dataset.plants223,blocked?'fallback':'ready')
}
console.log('PASS',combos.length*2,'public entry cases: main game/direct/stale/duplicate/blocked history; five ally rigs, four unique plant URLs, six mounted enemies or visible single atomic fallback; no extra history, no legacy menu links, v223 unified entry -> roster 221')
