// Run genuine module Worker + client through the built artifact on local
// Chromium, in a new temporary profile. No user data, remote account, or DB.
import assert from 'node:assert/strict'
import {createServer} from 'node:http'
import {mkdtemp,readFile,rm} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {spawn} from 'node:child_process'
import {join} from 'node:path'
// On a managed Site use its official preview only; never start a second server.
if(process.env.SITES_MANAGED_LINUX_CONTAINER==='1'){console.log('SKIP standalone browser fixture: use the official managed Sites preview.');process.exit(0)}
const artifact=await readFile(new URL('../dist/server/index.js',import.meta.url),'utf8')
const worker=(await import('data:text/javascript;base64,'+Buffer.from(artifact).toString('base64'))).default
const paths=new Map()
const html=`<!doctype html><meta charset=utf-8><pre id="result">pending</pre><script type=module>
import {connectEdenStory229,compatibleEdenStory229} from '/edenStoryClient229.js?v=229'
const output=document.getElementById('result')
const check=(test,reason)=>{if(!test)throw Error(reason)}
const snapshot=()=>JSON.stringify(Object.keys(localStorage).sort().map(k=>[k,localStorage[k]]))
const session=()=>JSON.stringify(Object.keys(sessionStorage).sort().map(k=>[k,sessionStorage[k]]))
localStorage.callingLabV1='isolated sentinel, not actual account'
localStorage.callingSync10='no touch'
sessionStorage.foo='no touch'
const starting=[snapshot(),session()]
// The synthetic values above are test harness canaries, not game reads/writes.
let storageEvents=0
window.addEventListener('storage',()=>storageEvents++)
let waits=new Map()
const client=connectEdenStory229(m=>{const resolve=waits.get(m.id);waits.delete(m.id);resolve?.(m)})
function cmd(id,type,args={}){
 return new Promise((resolve,reject)=>{
   waits.set(id,resolve)
   if(client.send({id,type,...args})==null)reject(Error('send failed: '+type))
 })
}
try{
 check(!compatibleEdenStory229([26,4,13,5,1]),'unknown party must be incompatible')
 const denied=await cmd(1,'init',{stage:1,roster:[26,4,13,5,1]})
 check(denied.type==='fallback'&&denied.reason==='unsupported-roster','unknown party must fallback')
 let id=2,r=await cmd(id,'init',{stage:1})
 check(r.state.allies.map(a=>a.hp).join()==='26,26,26,26,30','fixed synthetic 1-1 ally stats')
 check(r.state.allies.map(a=>a.row).join()==='front,front,rear,rear,rear','formation')
 check(r.state.enemies.length===6&&!r.state.boss,'six enemies and no sentinel')
 check((await cmd(++id,'aim',{target:4})).reason==='target-unavailable','row lock')
 const waveCounts=[r.state.enemies.length]
 while(r.state.status==='active'&&id<200){
   r=await cmd(++id,'autoStep')
   if(r.event.waveChanged)waveCounts.push(r.state.enemies.length)
 }
 check(waveCounts.join()==='6,6,6'&&r.state.turn===15&&r.state.status==='win'&&r.state.next===2,'3-wave progression and next')
 check(r.state.syntheticOutcome.credited===false&&r.state.syntheticOutcome.gold===0,'zero real credit')
 const next=await cmd(++id,'next')
 check(next.state.stage===2&&next.state.turn===0&&next.state.wave===1,'canonical next')
 const exit=await cmd(++id,'exit')
 check(exit.state===null,'close synthetic fight')
 client.close()
 check(client.send({type:'autoStep'})===null,'closed worker rejected')
 check(JSON.stringify([snapshot(),session()])===JSON.stringify(starting)&&storageEvents===0,'no writes to visible local/session values')
 output.textContent='PASS actual Chromium module Worker | 15 turns, 3 waves, 1-2 transition, unsupported fallback, close, storage canaries preserved'
}catch(e){
 client.close()
 output.textContent='FAIL '+e.stack
}
</script>`
const server=createServer(async (req,res)=>{
 try{
  const url=new URL(req.url,'http://127.0.0.1')
  paths.set(url.pathname,(paths.get(url.pathname)||0)+1)
  if(url.pathname==='/local-story-fixture229'){
    res.writeHead(200,{'Content-Type':'text/html'});res.end(html);return
  }
  if(url.pathname==='/api/save')throw Error('Fixture requested an account endpoint')
  const headers=new Headers(req.headers)
  const result=await worker.fetch(new Request(url,{method:req.method,headers}),{})
  res.writeHead(result.status,Object.fromEntries(result.headers))
  res.end(Buffer.from(await result.arrayBuffer()))
 }catch(e){res.writeHead(500);res.end(e.message)}
})
const profile=await mkdtemp(join(tmpdir(),'eden229-test-'))
await new Promise((finish,reject)=>{server.once('error',reject);server.listen(0,'127.0.0.1',finish)})
try{
 const url='http://127.0.0.1:'+server.address().port+'/local-story-fixture229'
 const exe=process.env.CHROME_BIN||'chromium'
 const child=spawn(exe,['--headless','--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--disable-background-networking','--no-first-run',
   '--virtual-time-budget=15000','--user-data-dir='+profile,'--dump-dom',url],{stdio:['ignore','pipe','pipe']})
 let stdout='',stderr=''
 child.stdout.on('data',b=>stdout+=b)
 child.stderr.on('data',b=>stderr+=b)
 const timeout=setTimeout(()=>child.kill('SIGKILL'),30000)
 const code=await new Promise((done,reject)=>{child.on('error',reject);child.on('close',done)})
 clearTimeout(timeout)
 const msg=stdout.match(/<pre id="result">([^<]*)<\/pre>/)?.[1]
 assert.equal(code,0,stderr)
 assert.ok(msg?.startsWith('PASS'),(msg||stdout.slice(0,1600))+'\n'+stderr.slice(-1600))
 assert.equal(paths.has('/api/save'),false)
 assert.deepEqual([...paths.keys()].filter(p=>p.endsWith('.js')).sort(),['/edenPartyProjection229.js','/edenStoryClient229.js','/edenStoryKernel229.js','/edenStoryWorker229.js'])
 console.log(msg+'; no account request; loaded only the 4 local JS modules')
}finally{
 server.close()
 await rm(profile,{force:true,recursive:true,maxRetries:4})
}
