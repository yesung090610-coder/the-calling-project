// Run after npm run build with the pilot asset present.
import { strict as a } from 'node:assert'
import { readFileSync } from 'node:fs'
import worker from '../dist/server/index.js'
const get=(p,init)=>worker.fetch(new Request('https://test.invalid/'+p,init),{})
const glb=readFileSync('web/mosesCast143.glb'),gl=JSON.parse(glb.subarray(20,20+glb.readUInt32LE(12)))
const names=['Moses_Staff','Moses_Sea','Moses_Plague'],times=[2.24,3.6,3.22]
a.deepEqual(gl.animations.map(v=>v.name),names)
gl.animations.forEach((v,i)=>{a.ok(v.channels.length>=10);a.ok(v.channels.every(({target:t})=>(t.path==='rotation'&&(gl.skins[0].joints.includes(t.node)||i===0&&t.node===68))||(t.path==='translation'&&(t.node===65||i===0&&t.node===68))));a.ok(Math.abs(Math.max(...v.samplers.map(s=>gl.accessors[s.input].max[0]))-times[i])<.002)})
a.equal(gl.nodes[68].mesh,1);a.ok(gl.nodes.find(n=>n.children?.includes(68))?.name.includes('Hand'));a.ok(gl.meshes[1].primitives[0]);a.ok(gl.accessors[gl.meshes[1].primitives[0].attributes.POSITION].count>201)
const r=await get('mosesCast143.glb');a.equal(r.headers.get('content-type'),'model/gltf-binary');a.equal(Number(r.headers.get('content-length')),glb.length);a.deepEqual(Buffer.from(await r.arrayBuffer()),glb)
a.equal((await (await get('mosesCast143.glb',{method:'HEAD'})).arrayBuffer()).byteLength,0);a.equal((await get('mosesCast143.glb',{method:'POST'})).status,405)
const html=await (await get('')).text();a.match(html,/mosesView143\.js/);a.doesNotMatch(html,/<(?:script|link)[^>]+(?:mosesViewer143|mosesLite143|mosesCast143)/)
const loader=await (await get('mosesView143.js')).text();a.match(loader,/const MosesRigReady143=true/);for(const k of ['mosesViewer143.js','mosesLite143.js'])a.equal((await get(k)).status,200)
a.equal((await get('api/save')).status,401);console.log('PASS three real skeleton clips, phase durations, staff anchor, byte-exact GLB, no eager renderer/GLB, unchanged save gate')
