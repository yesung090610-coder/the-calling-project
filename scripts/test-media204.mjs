import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import {pathToFileURL} from 'node:url'
const source=fs.readFileSync('dist/server/index.js','utf8'),end1=source.indexOf(';\n'),end2=source.indexOf(';\n',end1+2)
const assets=JSON.parse(source.slice('const assets='.length,end1)),metadata=JSON.parse(source.slice(end1+2+'const mediaIndex='.length,end2))
assert.equal(Object.keys(metadata).length,98)
const sha=b=>crypto.createHash('sha256').update(b).digest('hex')
class MemoryR2{
 constructor(){this.data=new Map();this.puts=0}
 async head(k){const o=this.data.get(k);return o?{size:o.bytes.length,customMetadata:o.metadata}:null}
 async get(k,opts){const o=this.data.get(k);if(!o)return null;const r=opts?.range,b=r?o.bytes.subarray(r.offset,r.offset+r.length):o.bytes;return {...await this.head(k),body:new Response(b).body}}
 async put(k,bytes,opts){if(this.data.has(k))return null;assert.equal(opts.onlyIf.etagDoesNotMatch,'*');this.puts++;this.data.set(k,{bytes:Buffer.from(bytes),metadata:opts.customMetadata});return this.head(k)}
}
const bucket=new MemoryR2(),env={CALLING_MEDIA:bucket,get DB(){throw Error('DB prohibited')}}
const oldfile=process.env.OLD_WORKER_PATH
const old=oldfile?(await import(pathToFileURL(path.resolve(oldfile)))).default:null
const current=(await import(pathToFileURL(path.resolve('dist/server/index.js')))).default
const worker=process.env.MIGRATION_WORKER_PATH?(await import(pathToFileURL(path.resolve(process.env.MIGRATION_WORKER_PATH)))).default:current
const call=(w,key,method='GET',range,ee=env)=>w.fetch(new Request('https://test.invalid'+key,{method,headers:range?{range}:undefined}),ee)
let checked=0
for(const [key,m] of Object.entries(metadata)){
 const original=fs.readFileSync('web'+key);assert.equal(sha(original),m.sha);assert.equal(original.length,m.size)
 const first=await call(worker,key)
 assert.equal(first.status,200);assert.equal(first.headers.get('content-type'),m.type)
 assert.equal(sha(Buffer.from(await first.arrayBuffer())),m.sha);assert.equal(first.headers.get('x-calling-asset-store'),'embedded')
 const second=await call(worker,key)
 assert.equal(second.status,200);assert.equal(second.headers.get('x-calling-asset-store'),'r2')
 assert.equal(sha(Buffer.from(await second.arrayBuffer())),m.sha)
 const head=await call(worker,key,'HEAD');assert.equal(head.status,200);assert.equal(head.headers.get('content-length'),String(m.size));assert.equal(head.headers.get('x-calling-asset-store'),'r2');assert.equal((await head.arrayBuffer()).byteLength,0)
 checked++
 if(m.range){
  for(const r of ['bytes=0-4095','bytes=27-135','bytes=-1024','bytes=1024-','bytes=999999999-','bytes=200-100','bytes=0-3,8-11','bytes=bad']){
   const a=await call(worker,key,'GET',r)
   if(old){const b=await call(old,key,'GET',r,{});assert.equal(a.status,b.status);assert.equal(a.headers.get('content-range'),b.headers.get('content-range'));assert.deepEqual(Buffer.from(await a.arrayBuffer()),Buffer.from(await b.arrayBuffer()))}
   else {const bb=Buffer.from(await a.arrayBuffer());if(a.status===206){const m=a.headers.get('content-range').match(/bytes (\d+)-(\d+)\//);assert.deepEqual(bb,original.subarray(+m[1],+m[2]+1))}else if(a.status===200)assert.deepEqual(bb,original);else assert.equal(a.status,416)}
  }
 }
}
assert.equal(bucket.puts,98)
const reject=await call(worker,'/not-an-existing-file.glb');assert.equal(reject.status,404);assert.equal(bucket.puts,98)
const post=await call(worker,Object.keys(metadata)[0],'POST');assert.equal(post.status,405);assert.equal(bucket.puts,98)
const key=Object.keys(metadata)[0],fallback=await call(worker,key,'GET',undefined,{CALLING_MEDIA:{get(){throw Error('unavailable')},put(){throw Error('unavailable')}}})
assert.equal(fallback.status,200);assert.equal(sha(Buffer.from(await fallback.arrayBuffer())),metadata[key].sha)
if(old){for(const k of ['/','/index.html','/eden184.html','/eden184.js','/app.js']){const a=await call(worker,k),b=await call(old,k);assert.equal(a.status,b.status);assert.deepEqual(Buffer.from(await a.arrayBuffer()),Buffer.from(await b.arrayBuffer()))}}
const cutAssets={...assets};for(const k of Object.keys(metadata))delete cutAssets[k]
const cut='const assets='+JSON.stringify(cutAssets)+';\n'+source.slice(end1+2)
const cutFile=path.resolve('dist/server/media-cutover-test.mjs');fs.writeFileSync(cutFile,cut)
try{
 const final=process.env.MIGRATION_WORKER_PATH?current:(await import(pathToFileURL(cutFile))).default
 for(const [k,m] of Object.entries(metadata)){const r=await call(final,k);assert.equal(r.status,200);assert.equal(r.headers.get('x-calling-asset-store'),'r2');assert.equal(sha(Buffer.from(await r.arrayBuffer())),m.sha)}
 const missing=await call(final,key,'GET',undefined,{CALLING_MEDIA:new MemoryR2()});assert.equal(missing.status,503);assert.equal(bucket.puts,98)
 console.log('PASS',checked,'binary assets, all byte hashes, GET/HEAD, 32 MP3 range cases, fallback, no writes on unknown or POST, hypothetical final bytes',Buffer.byteLength(cut))
}finally{fs.rmSync(cutFile)}
