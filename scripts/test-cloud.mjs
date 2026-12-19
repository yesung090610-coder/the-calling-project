import {DatabaseSync} from 'node:sqlite'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import worker from '../dist/server/index.js'
const database=new DatabaseSync(':memory:')
database.exec(readFileSync('drizzle/0000_journey.sql','utf8'))
const env={DB:{prepare(sql){const stmt=database.prepare(sql);return {bind(...args){return {first:()=>stmt.get(...args),run:()=>({meta:stmt.run(...args)})}}}}}}
const call=(id,body,origin='https://example.test')=>worker.fetch(new Request('https://example.test/api/save',{method:body?'POST':'GET',headers:{origin,'content-type':'application/json',...(id?{'oai-authenticated-user-id':id}:{})},body:body?JSON.stringify(body):undefined}),env)
const data={owner:'userA',rev:0,payload:JSON.stringify({game:{days:{}},clock:{days:{}},format:'calling-lab-1'})}
assert.equal((await call(null)).status,401)
assert.equal((await call('userB',data)).status,403)
assert.equal((await call('userA',data,'https://other.test')).status,403)
assert.equal((await call('userA',data)).status,200)
assert.equal((await call('userA',data)).status,409)
assert.equal((await (await call('userB')).json()).payload,null)
assert.equal((await (await call('userA')).json()).payload,data.payload)
const both=await Promise.all([call('userA',{...data,rev:1}),call('userA',{...data,rev:1})])
assert.deepEqual(both.map(r=>r.status).sort(),[200,409])
const page=await worker.fetch(new Request('https://example.test/'),env)
for(const [,file] of (await page.text()).matchAll(/(?:src|href)="([^"]+)"/g))assert.equal((await worker.fetch(new Request('https://example.test/'+file),env)).status,200)
console.log('PASS: authenticated ownership, cross-origin rejection, conflict, bundled assets')
for(const name of ['temple74','throne74','jericho','jerusalem','lands','roads','faces','heroesA','heroesB','rooms']){
 const art=await worker.fetch(new Request('https://example.test/'+name+'.webp?v=20'),env)
 assert.equal(art.status,200)
 assert.equal(art.headers.get('content-type'),'image/webp')
 const bytes=Buffer.from(await art.arrayBuffer())
 assert.equal(bytes.toString('ascii',0,4),'RIFF')
 assert.equal(bytes.toString('ascii',8,12),'WEBP')
 assert.equal(bytes.readUInt32LE(4)+8,bytes.length)
}
console.log('PASS: all ten versioned WebP responses')
