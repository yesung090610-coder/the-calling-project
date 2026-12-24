// No deployment/bucket/secrets. Exercise the built static worker with in-memory
// R2 reads, including correctly missing data rather than a fraudulent 200.
import fs from 'node:fs/promises'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
const wav=await fs.readFile('web/eden-cues227.wav'),sha=createHash('sha256').update(wav).digest('hex'),key='calling-assets/'+sha+'/eden-cues227.wav',script=await fs.readFile('dist/server/index.js','utf8'),worker=(await import('data:text/javascript;base64,'+Buffer.from(script).toString('base64'))).default
const uri='https://local.invalid/eden-cues227.wav',request=(extra={})=>new Request(uri,extra),meta={size:wav.byteLength,customMetadata:{sha256:sha}}
const cup={get:async k=>{assert.equal(k,key);return{...meta,body:wav}},head:async k=>{assert.equal(k,key);return meta},put:()=>{throw Error('no write needed')}}
const shipping={CALLING_MEDIA:cup}
let r=await worker.fetch(request(),shipping);assert.equal(r.status,200);assert.equal(r.headers.get('content-type'),'audio/wav');assert.equal(r.headers.get('x-calling-asset-store'),'r2');assert.equal(r.headers.get('content-length'),String(wav.length));assert.equal(createHash('sha256').update(Buffer.from(await r.arrayBuffer())).digest('hex'),sha)
r=await worker.fetch(request({method:'HEAD'}),shipping);assert.equal(r.status,200);assert.equal((await r.arrayBuffer()).byteLength,0)
r=await worker.fetch(request({method:'POST'}),shipping);assert.equal(r.status,405)
if(!script.match(/"\/eden-cues227.wav":"UklGR/)){r=await worker.fetch(request(),{});assert.equal(r.status,503)}
console.log('PASS built worker immutable asset GET/HEAD/MIME/SHA, reads only, unknown bucket without embedded fallback = 503; fixtures do not publish or verify live R2.',key,wav.length)

