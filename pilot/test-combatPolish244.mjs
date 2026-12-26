import {storyMediaContract245} from '../scripts/storyMediaContract245.mjs'
// Account-free v243/v244 source, asset and native Worker release boundary.
// Only exact approved rendering/recipient/cue-routing seams may differ;
// authority, original media, gameplay and the historic 2D fallback stay pinned.
import A from 'node:assert/strict'
import {readFileSync as read,readdirSync} from 'node:fs'
import {resolve} from 'node:path'
import {createHash} from 'node:crypto'
import {pathToFileURL} from 'node:url'
import {createCombatFeedback244} from './combatFeedback244.js'
const base=resolve(process.env.BASELINE243||'../v243-flame-complete'),now=resolve('.'),sha=b=>createHash('sha256').update(b).digest('hex')
const changes=['/eden184.html','/eden184.js','/edenLive234.js','/index.html']
const unpack=root=>{const t=read(resolve(root,'dist/server/index.js'),'utf8'),i=t.indexOf(';\n'),j=t.indexOf(';\n',i+2);return {assets:JSON.parse(t.slice('const assets='.length,i)),meta:JSON.parse(t.slice(i+2+'const mediaIndex='.length,j))}}
const old=unpack(base),cur=unpack(now),extension245=storyMediaContract245(cur.assets,cur.meta);A.deepEqual(Object.keys(cur.assets).sort(),Object.keys(old.assets).concat(extension245.addedAssets).sort());A.deepEqual(extension245.oldMeta,old.meta);A.equal(Object.keys(extension245.oldMeta).length,115)
for(const [k,m]of Object.entries(cur.meta)){A.equal(sha(read('web'+k)),m.sha,k);if(Object.hasOwn(old.meta,k))A.equal(sha(read(resolve(base,'web'+k))),m.sha,k)}
A.deepEqual(Object.keys(old.assets).filter(k=>old.assets[k]!==cur.assets[k]).sort(),changes)
A.equal(extension245.index.replace('edenLive234.js?v=244','edenLive234.js?v=239'),old.assets['/index.html'])
A.equal(cur.assets['/edenLive234.js'].replace('&release=244#story234=','&release=239#story234='),old.assets['/edenLive234.js'])
const html=cur.assets['/eden184.html'].replace('name="calling-pilot-candidate" content="244"','name="calling-pilot-candidate" content="239"').replace('eden184.js?v=244','eden184.js?v=239').replace(/\/\* Native co-timed impact detail, below the total: no extra target hit area\. \*\/\n[\s\S]*?(?=<\/style><\/head><body>)/,'')
A.equal(html,old.assets['/eden184.html'],'v243 battle HUD exact outside approved impact detail and version')
const reviewed=new Set(['authority234.js','teamScene210.js','team212.js','impactScene225.js','entry222.js','david212.js'])
let protectedN=0
for(const f of readdirSync(resolve(base,'pilot')).filter(f=>f.endsWith('.js'))){if(reviewed.has(f))continue;A.equal(sha(read('pilot/'+f)),sha(read(resolve(base,'pilot',f))),f);protectedN++}
for(const f of ['edenStoryKernel229.js','edenBoot232.js','app.js','fellowship.js','edenCinematic234.js','elah.js','eden-cues227.wav'])A.equal(sha(read('web/'+f)),sha(read(resolve(base,'web',f))),f)
const f=createCombatFeedback244(),u={hp:37},v={hp:20},record=(type,data,t=1,unit=u)=>f.record({unit,type,...data},t)
A.deepEqual(record('damage',{amount:16}),{label:'−16',detail:'',poison:false,healing:false})
A.deepEqual(record('damage',{amount:2,source:'enemy-toxin218',poison:true}),{label:'−18',detail:'공격 16 · 독 2',poison:false,healing:false})
A.deepEqual(record('damage',{amount:2,poison:true},1,v),{label:'독 −2',detail:'',poison:true,healing:false})
A.deepEqual(record('personalGuard',{absorbed:9},2),{label:'방패 9',detail:'',poison:false,healing:false})
A.deepEqual(record('guard',{absorbed:0},2),{label:'방패 9',detail:'',poison:false,healing:false})
A.deepEqual(record('damage',{amount:4},2),{label:'−4',detail:'방패 9',poison:false,healing:false})
A.deepEqual(record('heal',{amount:5},3),{label:'+5',detail:'',poison:false,healing:true})
f.clear([u]);A.deepEqual(record('damage',{amount:6},3),{label:'−6',detail:'',poison:false,healing:false})
A.equal(u.hp,37);A.equal(v.hp,20)
const worker=(await import(pathToFileURL(resolve('dist/server/index.js')))).default,forbidden=new Proxy({},{get(){throw Error('static build touched a service')}})
for(const [route,key]of [['/?release=244','/index.html'],['/edenLive234.js?v=244','/edenLive234.js'],['/eden184.html?stage=1-1&release=244','/eden184.html'],['/eden184.html?stage=1-10&release=244','/eden184.html'],['/eden184.html?release=239&hero=samson','/eden184.html'],['/eden184.js?v=244','/eden184.js'],['/edenBoot232.js?v=239','/edenBoot232.js']]){
 const r=await worker.fetch(new Request('https://test.invalid'+route),forbidden);A.equal(r.status,200,route);A.equal(await r.text(),read('web'+key,'utf8'),route)
}
console.log('PASS '+protectedN+' exact original native source files, 115 unchanged original media, exact UI/canonical kernel/boot/route contract outside approved release and visual seams; native Worker old/new direct URLs, co-timed hit/guard/DOT/heal/cleanup, no storage/network/audio.')
