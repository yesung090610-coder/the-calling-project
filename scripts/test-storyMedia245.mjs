// Exact approved Story assets & immutable R2 migration on local synthetic worker.
// No DB, network, user account, audio, actual bucket writes or external sources.
import A from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {createHash} from 'node:crypto'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
const base=resolve(process.env.BASELINE244||'../v244-combat-polish','dist/server/index.js'),candidate=resolve(process.env.ARTIFACT245||'dist/server/index.js'),sha=b=>createHash('sha256').update(b).digest('hex')
const unpack=path=>{const t=read(path,'utf8'),i=t.indexOf(';\n'),j=t.indexOf(';\n',i+2);return {assets:JSON.parse(t.slice('const assets='.length,i)),meta:JSON.parse(t.slice(i+2+'const mediaIndex='.length,j)),code:t.slice(j+2)}}
const old=unpack(base),cur=unpack(candidate),names=['story-world245.webp',...Array.from({length:12},(_,i)=>'story-chapter245-'+String(i+1).padStart(2,'0')+'.webp')],keys=names.map(n=>'/'+n)
const records=JSON.parse(read('docs/story-art245-provenance.json','utf8')).records,Akeys=new Set(Object.keys(old.meta)),priorKeys=Object.keys(cur.meta).filter(k=>Akeys.has(k))
A.equal(priorKeys.length,115);A.equal(Object.keys(cur.meta).length,128);A.deepEqual(Object.fromEntries(priorKeys.map(k=>[k,cur.meta[k]])),old.meta);A.deepEqual(Object.keys(cur.meta).filter(k=>!Akeys.has(k)).sort(),keys.slice().sort())
A.equal(cur.code,old.code,'unchanged worker auth/media API')
const fallback=keys.filter(k=>Object.hasOwn(cur.assets,k)),seed=fallback.length>0;A.equal(fallback.length,seed?13:0,'all 13 or verified cutover none')
A.deepEqual(Object.keys(old.assets).filter(k=>old.assets[k]!==cur.assets[k]).sort(),['/index.html'])
A.deepEqual(Object.keys(cur.assets).filter(k=>!Object.hasOwn(old.assets,k)).sort(),['/storyIslands245.css','/storyIslands245.js','/storyStageArt245.css','/storyStageArt245.js',...(seed?keys:[])].sort())
const normalized=cur.assets['/index.html'].replace('<link rel="stylesheet" href="storyIslands245.css?v=245"><link rel="stylesheet" href="storyStageArt245.css?v=245">','').replace('<script src="storyIslands245.js?v=245"></script><script src="storyStageArt245.js?v=245"></script>','');A.equal(normalized,old.assets['/index.html'],'same actual game entry outside two presentation modules')
for(const k of ['/eden184.js','/eden184.html','/edenBoot232.js','/edenLive234.js','/edenStoryKernel229.js','/roads.js','/roads.css','/regionStages110.js','/edenStages106.js','/edenCinematic234.js','/map.js','/fellowship.js','/app.js','/flameAdventure242.js','/flameBattle2D242.css'])A.equal(cur.assets[k],old.assets[k],k)
// WebP dimensions, exact approved derivative checksums and R2 immutable key.
function sizeWebp(b){A.equal(b.toString('ascii',0,4),'RIFF');A.equal(b.toString('ascii',8,12),'WEBP');A.equal(b.readUInt32LE(4)+8,b.length);for(let i=12;i+8<=b.length;){const type=b.toString('ascii',i,i+4),len=b.readUInt32LE(i+4),off=i+8;A(off+len<=b.length);if(type==='VP8X')return [1+b.readUIntLE(off+4,3),1+b.readUIntLE(off+7,3)];if(type==='VP8 '){A.deepEqual([...b.subarray(off+3,off+6)],[0x9d,0x01,0x2a]);return [b.readUInt16LE(off+6)&0x3fff,b.readUInt16LE(off+8)&0x3fff]}i=off+len+(len&1)}throw Error('No actual WebP image')}
const bytes=new Map();for(const n of names){const b=read('web/'+n),r=records.find(x=>x.derivative===n),k='/'+n,s=sha(b),m=cur.meta[k];A(r);A.deepEqual(sizeWebp(b),[2560,1440]);A.equal(b.length,r.bytes);A.equal(s,r.sha256);A.equal(m.size,b.length);A.equal(m.sha,s);A.equal(m.object,'calling-assets/'+s+'/'+n);A.equal(m.type,'image/webp');A.equal(m.range,false);if(seed)A.equal(sha(Buffer.from(cur.assets[k],'base64')),s);bytes.set(k,b)}
const bucket=new Map(),writes=[],r2={async head(k){const x=bucket.get(k);return x?{size:x.bytes.length,customMetadata:x.metadata}:null},async get(k){const x=bucket.get(k);return x?{...await this.head(k),body:new Response(x.bytes).body}:null},async put(k,b,opts){A.equal(opts.onlyIf.etagDoesNotMatch,'*');A(!bucket.has(k));A.equal(opts.httpMetadata.contentType,'image/webp');writes.push(k);bucket.set(k,{bytes:Buffer.from(b),metadata:opts.customMetadata})}}
const worker=(await import(pathToFileURL(candidate).href)).default,env={CALLING_MEDIA:r2,get DB(){throw Error('DB access prohibited')}}
const req=(k,method='GET')=>worker.fetch(new Request('https://site-test.invalid'+k,{method}),env)
for(const k of keys){const m=cur.meta[k],beforeWrites=writes.length,head=await req(k,'HEAD');A.equal(writes.length,beforeWrites);if(seed){A.equal(head.status,200);A.equal(head.headers.get('x-calling-asset-store'),'embedded');const r=await req(k);A.equal(r.status,200);A.equal(r.headers.get('x-calling-asset-store'),'embedded');A.equal(sha(Buffer.from(await r.arrayBuffer())),m.sha);A(bucket.has(m.object))}else{A.equal(head.status,503);A.equal((await req(k)).status,503);bucket.set(m.object,{bytes:bytes.get(k),metadata:{sha256:m.sha}})}
 const count=writes.length,reply=await req(k);A.equal(reply.status,200);A.equal(reply.headers.get('content-type'),'image/webp');A.equal(reply.headers.get('x-calling-asset-store'),'r2');A.equal(sha(Buffer.from(await reply.arrayBuffer())),m.sha);const h=await req(k,'HEAD');A.equal(h.status,200);A.equal(h.headers.get('content-length'),String(m.size));A.equal((await req(k,'POST')).status,405);A.equal(writes.length,count)
}
A.equal(writes.length,seed?13:0)
const root=await req('/?release=245&fresh=1');A.equal(root.status,200);A.equal(await root.text(),cur.assets['/index.html'])
for(const k of ['/storyIslands245.css','/storyIslands245.js','/storyStageArt245.css','/storyStageArt245.js']){const r=await req(k+'?v=245');A.equal(r.status,200);A.equal(await r.text(),read('web'+k,'utf8'));}
console.log('PASS '+(seed?'13 exact approved transition seeds (only immutable absent-key puts)':'13 exact verified-cutover mock reads (no embedded media writes)')+'; 115 old media metadata exact, actual image sizes 2560x1440 and immutable hashes, same auth/worker/3D/canonical/Bible map; current root + actual four presentation routes, no real data/remote writes or audio')
