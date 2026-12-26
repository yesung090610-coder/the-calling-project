// Local fetch of the exact built worker, no server, network, storage, credentials
// or DB. Direct engine integration and immutable media are tested separately.
import fs from 'node:fs/promises'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {normalizedEden222} from './entry222.js'
const source=await fs.readFile('dist/server/index.js','utf8'),entry=await fs.readFile('web/eden184.html','utf8'),js=await fs.readFile('web/eden184.js','utf8'),worker=(await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'))).default
const url='https://calling-test.invalid',paths=['/eden184.html?team=5&enemies=6&roster=221&release=239&fresh=1','/eden184.html?stage=1-10&release=239&fresh=1','/eden184.html?hero=samson&release=203']
const release=entry.match(/name="calling-pilot-candidate" content="(\d+)"/)?.[1];assert(['239','244'].includes(release))
const forbidden=new Proxy({},{get(){throw Error('static entry attempted to touch a service')}})
for(const p of paths){const req=new Request(url+p),res=await worker.fetch(req,forbidden);assert.equal(res.status,200);assert.match(res.headers.get('content-type'),/text\/html/);assert.equal(await res.text(),entry)
 const href=normalizedEden222(req.url);assert.equal(href.searchParams.get('roster'),'221');assert.equal(href.searchParams.get('release'),release);assert.equal(href.searchParams.get('stage'),new URL(req.url).searchParams.get('stage'))
 const u=new URL(entry.match(/<script type="module" src="([^"]+)"/)[1],req.url);assert.equal(u.searchParams.get('v'),release);const r=await worker.fetch(new Request(u),forbidden);assert.equal(r.status,200);assert.equal(await r.text(),js);assert.match(r.headers.get('content-type'),/javascript/);}
const tiny=await worker.fetch(new Request(url+'/edenBoot232.js?v=239'),forbidden);assert.equal(tiny.status,200);assert.equal(await tiny.text(),await fs.readFile('web/edenBoot232.js','utf8'))
console.log('PASS version-matched built Worker exact bytes: three existing 1-1/1-10/stale-menu HTML routes plus each real versioned JS response, no service or DB access; js',createHash('sha256').update(js).digest('hex'))
