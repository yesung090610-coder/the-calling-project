// Execute the exact production mode branch with an instrumented loader; no WebGL emulation
// and no accidental aliased David: each loaded rig is identifiable by its original URL.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const e=readFileSync('pilot/eden.js','utf8'),source=e.slice(e.indexOf('if(largeTeam215){')).replace(/import\(('.\/teamScene(?:210|212|213|214|215)\.js')\)/g,'getModule($1)')
assert(source.startsWith('if(')&&source.length<9500)
async function route(search,reject=false){
 const files=[],modules=[],calls=[],classes=[],ctx={battleSearch222:search,largeTeam215:new URLSearchParams(search).get('team')==='5'&&new URLSearchParams(search).get('enemies')==='6',scene:{},hero:{},foes:[{},{}],camera:{},renderer:{},breeze:{},pollen:{},sun:{},sunStrength:2,ring:{},hill(){},reduceMotion:false,spells:{},snake:{},hail:{},venom:{},canvas:{},readyTree:Promise.resolve(),readyMeadow:Promise.resolve(),readyHorizon:Promise.resolve(),EDEN_SCENERY_YAW:-2.24,scenery:{rotation:{}},location:{search},samsonMode:search.includes('hero=samson'),document:{body:{classList:{add(...s){classes.push(...s)}}}},console:{error(){}},error(){calls.push('error')},$(){return {}}}
 ctx.GLTFLoader=class{load(url){files.push(url)}loadAsync(url){files.push(url);return reject===url?Promise.reject(Error('missing')):Promise.resolve({url})}}
 ctx.getModule=path=>{modules.push(path);return Promise.resolve({mountTeamScene210:o=>calls.push(o.models.map(m=>m.url)),mountTeamScene212:o=>calls.push(o.models.map(m=>m.url)),mountTeamScene213:o=>calls.push(o.models.map(m=>m.url)),mountTeamScene214:o=>calls.push(o.models.map(m=>m.url)),mountTeamScene215:o=>calls.push(o.models.map(m=>m.url))})}
 new Function(...Object.keys(ctx),source)(...Object.values(ctx));await new Promise(resolve=>setImmediate(resolve));return {files,modules,calls,classes}
}
const m='mosesCast143.glb',s='samsonRig202.glb',d='davidRig212.glb',j='joshuaRig213.glb',a='aaronRig214.glb'
for(const q of ['','?team=0','?team=2','?team=6','?team=bogus'])assert.deepEqual(await route(q),{files:[m],modules:[],calls:[],classes:[]})
assert.deepEqual(await route('?hero=samson'),{files:[s],modules:[],calls:[],classes:[]})
assert.deepEqual(await route('?team=1'),{files:[m,s],modules:['./teamScene210.js'],calls:[[m,s]],classes:['team210']})
assert.deepEqual(await route('?team=3'),{files:[m,s,d],modules:['./teamScene212.js'],calls:[[m,s,d]],classes:['team210','team212']})
assert.deepEqual((await route('?team=3',d)).calls,['error'])
assert.deepEqual(await route('?team=4'),{files:[m,s,d,j],modules:['./teamScene213.js'],calls:[[m,s,d,j]],classes:['team210','team212','team213']})
assert.deepEqual((await route('?team=4',j)).calls,['error'])
assert.deepEqual(await route('?team=5'),{files:[m,s,d,j,a],modules:['./teamScene214.js'],calls:[[m,s,d,j,a]],classes:['team210','team212','team213','team214']})
assert.deepEqual((await route('?team=5',a)).calls,['error'])
console.log('PASS historical internal loader: solo/2/3 preserved; 4 requests only Joshua in addition; 5 additionally requests Aaron. Missing models stop only that route.')

assert.deepEqual(await route('?team=5&enemies=6'),{files:[m,s,d,j,a],modules:['./teamScene215.js'],calls:[[m,s,d,j,a]],classes:['team210','team212','team213','team214','team215']});assert.deepEqual((await route('?team=5&enemies=6',a)).calls,['error']);assert.deepEqual(await route('?team=3&enemies=6'),await route('?team=3'));assert.deepEqual(await route('?team=5&enemies=0'),await route('?team=5'))
