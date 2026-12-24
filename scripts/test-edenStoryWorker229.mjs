import assert from 'node:assert/strict'
import {Worker as NodeWorker} from 'node:worker_threads'
import {readFile} from 'node:fs/promises'
const bridge=(url,error=false)=>`
 import {parentPort} from 'node:worker_threads'
 Object.defineProperty(globalThis,'localStorage',{get:()=>{throw Error('Worker must not read real storage')}})
 Object.defineProperty(globalThis,'sessionStorage',{get:()=>{throw Error('Worker must not read real storage')}})
 Object.defineProperty(globalThis,'indexedDB',{get:()=>{throw Error('Worker must not read IndexedDB')}})
 globalThis.fetch=()=>{throw Error('Worker must not access renderer or account endpoints')}
 globalThis.addEventListener=(name,cb)=>{
   if(name!=='message')throw Error(name);
   parentPort.addListener(name,data=>cb({data}))
 }
 globalThis.postMessage=value=>parentPort.postMessage(value)
 globalThis.close=()=>parentPort.close()
 ${error ? 'throw Error("mock lost network from Worker import")' : 'await import(' + JSON.stringify(url) + ')'}
`
class BrowserWorkerShim{
  constructor(url,options){
    assert.deepEqual(options,{type:'module',name:'EdenStoryFixture229'})
    this.handlers=new Map()
    this.worker=new NodeWorker(new URL('data:text/javascript;base64,'+Buffer.from(bridge(String(url),BrowserWorkerShim.broken)).toString('base64')))
    this.worker.on('message',data=>this.emit('message',{data}))
    this.worker.on('error',error=>this.emit('error',{error,preventDefault(){}}))
    this.worker.on('messageerror',data=>this.emit('messageerror',{data}))
  }
  emit(k,value){for(const cb of this.handlers.get(k)||[])cb(value)}
  addEventListener(k,cb){(this.handlers.get(k)||this.handlers.set(k,new Set()).get(k)).add(cb)}
  removeEventListener(k,cb){this.handlers.get(k)?.delete(cb)}
  postMessage(value){this.worker.postMessage(value)}
  terminate(){this.worker.terminate()}
}
globalThis.Worker=BrowserWorkerShim
const {connectEdenStory229,compatibleEdenStory229}=await import('../web/edenStoryClient229.js')
assert(compatibleEdenStory229([26,4,13,5,28]))
assert(compatibleEdenStory229([4,26,13,5,28]))
assert(!compatibleEdenStory229([4,4,13,5,28]))
const waiting=new Map()
let client=connectEdenStory229(data=>{
  if(!waiting.has(data.id))throw Error('late result')
  const resolve=waiting.get(data.id)
  waiting.delete(data.id);resolve(data)
})
const cmd=(id,type,args={})=>new Promise((resolve,reject)=>{
  waiting.set(id,resolve)
  if(client.send({id,type,...args})!==id)reject(Error(type))
})
const bad=await cmd(1,'init',{stage:1,roster:[26,4,13,5,1]})
assert.equal(bad.reason,'unsupported-roster')
let id=2,r=await cmd(id,'init',{stage:1})
assert.deepEqual(r.state.allies.map(a=>a.hp),[26,26,26,26,30])
assert.equal((await cmd(++id,'aim',{target:5})).reason,'target-unavailable')
const waves=[r.state.enemies.length]
while(r.state.status==='active'){
  r=await cmd(++id,'autoStep')
  if(r.event.waveChanged)waves.push(r.state.enemies.length)
}
assert.equal(r.state.turn,15)
assert.deepEqual(waves,[6,6,6]);assert.equal(r.state.syntheticOutcome.credited,false)
assert.equal(r.state.next,2)
r=await cmd(++id,'next')
assert.deepEqual([r.state.stage,r.state.wave,r.state.turn],[2,1,0])
assert.equal((await cmd(++id,'exit')).state,null)
client.close()
assert.equal(client.send({type:'autoStep'}),null)
assert.equal(waiting.size,0)
BrowserWorkerShim.broken=true
const fail=await new Promise(resolve=>{
  client=connectEdenStory229(resolve)
  assert.equal(client.send({type:'init',stage:1}),1)
})
assert.deepEqual(fail,{id:1,type:'fallback',reason:'worker-unavailable'})
assert.equal(client.send({type:'autoStep'}),null)
const artifact=await readFile(new URL('../dist/server/index.js',import.meta.url),'utf8')
const {default:site}=await import('data:text/javascript;base64,'+Buffer.from(artifact).toString('base64'))
for(const page of ['edenPartyProjection229','edenStoryClient229','edenStoryWorker229','edenStoryKernel229']){
  const env=new Proxy({}, {get(){throw Error('Static assets must not access account or any binding')}})
  const reply=await site.fetch(new Request('http://localhost/'+page+'.js?v=229'),env)
  assert.equal(reply.status,200);assert.equal(reply.headers.get('content-type'),'text/javascript; charset=utf-8')
  const expected=await readFile(new URL('../web/'+page+'.js',import.meta.url),'utf8')
  assert.equal(await reply.text(),expected)
}
console.log('PASS real isolated module Worker thread with message bridge; 15 actions, 3 waves, 1-2 next, fallback, no ambient storage/network; built routes byte match and touch no binding')
