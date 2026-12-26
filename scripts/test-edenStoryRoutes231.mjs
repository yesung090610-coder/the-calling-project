// Exact built local Worker route test; no account/server/DB bindings.
// Run AFTER the parent has bundled pilot/storyApp229.js and npm run build.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {createHash} from 'node:crypto'
const root=new URL('..',import.meta.url),read=n=>readFile(new URL(n,root),'utf8')
const code=await read('dist/server/index.js'),{default:site}=await import('data:text/javascript;base64,'+Buffer.from(code).toString('base64'))
const origin='https://calling-fixture.invalid',forbidden=new Proxy({},{get(_,key){throw Error('Static Story route attempted binding '+String(key))}})
let fetched=[]
async function get(path){const r=await site.fetch(new Request(origin+path),forbidden);assert.equal(r.status,200,path);const value=await r.text();fetched.push([path,value.length]);return value}
const index=await get('/?release=239');const release=(await read('web/eden184.html')).match(/name="calling-pilot-candidate" content="(\d+)"/)?.[1];assert(['239','244'].includes(release));assert(index.includes('edenLive234.js?v='+release));assert.match(index,/edenCinematic234\.js\?v=239/);assert(!index.includes('edenStoryEntry229.js'));assert.match(index,/edenStages106/);assert.equal(await get('/edenLive234.js?v='+release),await read('web/edenLive234.js'));assert.equal(await get('/edenCinematic234.js?v=239'),await read('web/edenCinematic234.js'))
// New official intro/redirect logic must be on the same cache edition as the iframe.
for(const f of ['eden84.js','edenStory130.js']){
 assert(index.includes(f+'?v=239'),f);assert.equal(await get('/'+f+'?v=239'),await read('web/'+f))
}
const entry=await get('/edenStoryEntry229.js?v=233');assert.equal(entry,await read('web/edenStoryEntry229.js'));assert.match(entry,/storyViewport229\.js\?v=232/);assert.match(entry,/storyPreview229\.css\?v=233/);assert.match(entry,/skillSet:'cinematic231'/)
const viewport=await get('/storyViewport229.js?v=232');assert.equal(viewport,await read('web/storyViewport229.js'));assert.match(viewport,/edenStoryWorker229\.js\?v=232/);assert.match(viewport,/svWard231/)
const worker=await get('/edenStoryWorker229.js?v=232');assert.equal(worker,await read('web/edenStoryWorker229.js'));assert.match(worker,/edenStoryKernel229\.js\?v=232/)
const kernel=await get('/edenStoryKernel229.js?v=232');assert.equal(kernel,await read('web/edenStoryKernel229.js'));assert.match(kernel,/cinematic231/)
assert.equal(await get('/edenPartyProjection229.js?v=229'),await read('web/edenPartyProjection229.js'))
const css=await get('/storyPreview229.css?v=233');assert.equal(css,await read('web/storyPreview229.css'))
assert.match(index,/canvas\{[^}]*z-index:-2/)
assert.match(css,/#story229 \.svField229\{isolation:isolate\}/)
assert.match(css,/#story229 \.svField229>canvas\{z-index:0;display:block;object-fit:fill;object-position:center;image-rendering:auto\}/)
assert.match(css,/#story229 \.svField229>\.svLabels229\{z-index:1\}/)
assert.match(css,/#story229 \.svField229>\.svWait232\{z-index:2\}/)
console.log('PASS version-matched official entry + exact retained v233 test CSS / v232 preview bundle, worker/kernel URLs with byte matches; no storage/network/binding access:',JSON.stringify(fetched),'preview sha256',createHash('sha256').update(viewport).digest('hex'))
