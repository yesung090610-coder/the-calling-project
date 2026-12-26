import {storyMediaContract245} from './storyMediaContract245.mjs'
// Native lobby presentation contract and immutable media checks. Synthetic
// in-memory inputs only; no live storage, user account, network or audio.
import assert from 'node:assert/strict'
import vm from 'node:vm'
import {readFileSync as read,existsSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const state={party:[],line:[null,null,null,null,null]},values={g:12450,title:'<순례자 "빛">',xp:4000}
const ctx=vm.createContext({
 s:values,esc,journey:()=>state,allies:Array.from({length:32},(_,i)=>['동료'+i]),
 progression:()=>({energy:8,chapter:0,halo:false}),ledger25:()=>({words:320}),levelAt:()=>5,progressXP:()=>120,need:()=>900,earned32:()=>4,
 avatar:()=>'<svg id="player-original"></svg>',figure:i=>'<svg id="hero-original-'+i+'"></svg>',
 icon20:k=>'<svg data-icon20="'+k+'"></svg>',icon32:k=>'<svg class="mat32" data-icon32="'+k+'"></svg>',
 emblem75:i=>'<b class="art75" data-art75="'+i+'"></b>',bgmButton101:(id,c,body)=>'<button id="'+id+'" class="'+c+'">'+body+'</button>',
 scroll20:(id,label,body)=>'<div id="'+id+'" popover="auto"><button popovertarget="'+id+'" popovertargetaction="hide">×</button>'+label+body+'</div>',
 chapters:[['에덴동산']],verses:['시편 119:105|주의 말씀'],tasks:Array(33),day:{v:0,done:[14,0]},nextQuest:()=>1,doneCount:()=>2,activeCount:()=>3,
 power27:()=>1056,study24:()=>({level:2}),lamps22:()=>'',weather19:()=>'<i>weather</i>',petArt:()=>'<svg id="pet-original"></svg>',
 lobbyBar19:()=>'<select>풍경</select>',linkStrip:()=>'<i>link</i>',rewardsPanel:()=>'<button>reward</button>',timeText20:()=>'1:23',
 gameFrame20:t=>'legacy-'+t,court20:()=>'legacy-home',tickHud20:()=>{},byId:()=>null,document:{querySelector:()=>null}
})
ctx.tasks[0]=[0,'보카 Day 1',30];ctx.tasks[1]=[0,'Reading <복습>',30];ctx.tasks[14]=[3,'오늘의 말씀 묵상',30]
vm.runInContext(read('web/lobby240.js','utf8'),ctx)
const run=x=>vm.runInContext(x,ctx)
const full=[26,4,13,5,28],perms=a=>!a.length?[[]]:a.flatMap((v,i)=>perms(a.filter((_,j)=>i!==j)).map(p=>[v,...p]))
let cases=0
function roster(ids,line){
 state.party=ids.slice();state.line=line.slice()
 const before=JSON.stringify(state),m=run('lobbyParty240()')
 assert.equal(JSON.stringify(state),before,'render mutated roster')
 const seen=[...m.matchAll(/data-lobby-ally="(\d+)"/g)].map(x=>+x[1])
 const expected=line.filter(x=>x!==null).length===ids.length&&ids.every(x=>line.includes(x))?line.filter(x=>x!==null):ids
 assert.deepEqual(seen,expected)
 for(const id of ids){
  assert(m.includes('greet27('+id+',this)'))
  if(full.includes(id))assert(m.includes('lobby240-'+({13:'moses',26:'samson',5:'david',4:'joshua',28:'aaron'})[id]+'.webp?v=240'))
  else assert(m.includes('hero-original-'+id))
 }
 if(!ids.length){assert.match(m,/player-original/);assert.match(m,/summon25\(\)/);assert.match(m,/openPage\(12\)/)}
 assert.equal([...m.matchAll(/class="seat240 /g)].length,ids.length);cases++
}
for(const line of perms(full))roster(full,line)
for(let id=0;id<32;id++)for(let slot=0;slot<5;slot++){const line=Array(5).fill(null);line[slot]=id;roster([id],line)}
for(let mask=0;mask<32;mask++){const line=full.map((v,i)=>mask&(1<<i)?v:null);roster(line.filter(x=>x!==null),line)}
roster([16,13,29],[null,13,null,16,29]);roster([13,16],[4,13,null,null,null])
const before=JSON.stringify([state,values]),frame=run('gameFrame20(9)'),court=run('court20()')
assert.equal(JSON.stringify([state,values]),before)
for(let page=0;page<13;page++)if(page!==9)assert.equal(run('gameFrame20('+page+')'),'legacy-'+page)
for(const piece of ['12,450','행동력 8','말씀 320','Lv. 5','&lt;순례자 &quot;빛&quot;>','progress','launch59(\'timer\')','optionsOpen()','route32()'])assert(frame.includes(piece),piece)
for(const piece of ['1,056','2 / 3','Reading &lt;복습>','timeMobile240','depart21()','openRoute21(10)','openPage(12)','openPage(8)','openPage(11)','openPage(5)','openPage(2)','summon25()','verse20','loot20','sky20','lobbyMore240','pet-original'])assert(court.includes(piece),piece)
assert(court.includes('popovertargetaction="hide" onclick="lobbyPopoverFallback240(event,\'verse20\')"'))
const oldImg={isConnected:true,replaceWith(x){this.replacement=x}}
ctx.img=oldImg;ctx.document.createElement=()=>({setAttribute(){}})
run('lobbyHeroFallback240(img,13)');assert.equal(oldImg.replacement.className,'heroFallback240');assert.equal(oldImg.replacement.innerHTML,'<svg id="hero-original-13"></svg>')
const pop={open:false,toggleAttribute(){this.open=!this.open}};ctx.byId=()=>pop;ctx.e={preventDefault(){this.called=true}}
run("lobbyPopoverFallback240(e,'box')");assert(pop.open&&ctx.e.called);run("lobbyPopoverFallback240(e,'box')");assert(!pop.open)
console.log('PASS',cases,'roster/order/partial/fallback cases; exact resource and existing route markup; every non-home frame delegated; escaping; no state writes')
const sha=b=>createHash('sha256').update(b).digest('hex'),unpack=path=>{
 const txt=read(path,'utf8'),a=txt.indexOf(';\n'),b=txt.indexOf(';\n',a+2)
 return {assets:JSON.parse(txt.slice('const assets='.length,a)),meta:JSON.parse(txt.slice(a+2+'const mediaIndex='.length,b))}
}
const oldPath=process.env.BASELINE_WORKER240||'../v239-mobile-performance/dist/server/index.js'
const cur=unpack('dist/server/index.js')
const extension245=storyMediaContract245(cur.assets,cur.meta);assert.equal(Object.keys(extension245.oldMeta).length,115)
const newNames=['lobby240-moses.webp','lobby240-samson.webp','lobby240-david.webp','lobby240-joshua.webp','lobby240-aaron.webp','calling240-kr-bold.woff2','calling240-condensed.woff2','calling240-display.woff2']
const keys=newNames.map(n=>'/'+n),oldNames=Object.keys(extension245.oldMeta).filter(k=>!keys.includes(k));assert.equal(oldNames.length,107)
for(const k of oldNames){assert(!cur.assets[k],k+' legacy media re-embedded');const b=read('web'+k);assert.equal(sha(b),cur.meta[k].sha)}
if(existsSync(oldPath)){const old=unpack(oldPath);assert.deepEqual(Object.fromEntries(oldNames.map(k=>[k,cur.meta[k]])),old.meta);const touched=Object.keys(old.assets).filter(k=>old.assets[k]!==cur.assets[k]);const expected=cur.assets['/index.html'].includes('edenLive234.js?v=244')?['/eden184.html','/eden184.js','/edenLive234.js','/elah.html','/index.html','/world59.js']:cur.assets['/index.html'].includes('flameMain243.js?v=243')?['/eden184.html','/elah.html','/index.html','/world59.js']:cur.assets['/index.html'].includes('flameAdventure242.js?v=242')?['/eden184.html','/index.html','/world59.js']:cur.assets['/index.html'].includes('flameCanvas241.js?v=241')?['/index.html','/world59.js']:['/index.html'];assert.deepEqual(touched.sort(),expected.sort());console.log('PASS 107 original assets plus all pre-existing text/battle files except reviewed UI entries exactly equal v239 static artifact')}
const worker=(await import(pathToFileURL(resolve('dist/server/index.js')))).default
const bucket=new Map(),writes=[],R2={async head(k){const x=bucket.get(k);return x?{size:x.bytes.length,customMetadata:x.metadata}:null},async get(k){const x=bucket.get(k);return x?{...await this.head(k),body:new Response(x.bytes).body}:null},async put(k,bytes,opts){assert.equal(opts.onlyIf.etagDoesNotMatch,'*');assert(!bucket.has(k));bucket.set(k,{bytes:Buffer.from(bytes),metadata:opts.customMetadata});writes.push(k)}}
const env={CALLING_MEDIA:R2,get DB(){throw Error('DB access prohibited')}}
const call=(path,method='GET',ee=env)=>worker.fetch(new Request('https://test.invalid'+path,{method}),ee)
for(const k of keys){
 const bytes=read('web'+k),m=cur.meta[k];assert.equal(sha(bytes),m.sha);assert.equal(m.type,k.endsWith('.woff2')?'font/woff2':'image/webp')
 const n=writes.length,head=await call(k+'?v=240','HEAD');assert.equal(head.status,200);assert.equal(head.headers.get('content-length'),String(m.size));assert.equal(writes.length,n)
 const first=await call(k+'?v=240');assert.equal(first.status,200);assert.equal(first.headers.get('content-type'),m.type);assert.equal(sha(Buffer.from(await first.arrayBuffer())),m.sha);assert.equal(writes.length,n+1)
 const second=await call(k+'?v=240');assert.equal(second.status,200);assert.equal(second.headers.get('x-calling-asset-store'),'r2');assert.equal(sha(Buffer.from(await second.arrayBuffer())),m.sha);assert.equal(writes.length,n+1)
 const absent=await call(k+'?v=240','GET',{});assert.equal(sha(Buffer.from(await absent.arrayBuffer())),m.sha)
 assert.equal((await call(k+'?v=240','POST')).status,405);assert.equal(writes.length,n+1)
}
assert.equal(writes.length,8);assert.equal((await call('/missing-lobby.webp')).status,404)
const index=await(await call('/?release=240')).text();assert.match(index,/lobby240\.css\?v=240/);assert.match(index,/lobby240\.js\?v=240/)
assert(index.indexOf('lobby240.js?v=240')<index.indexOf('app.js?v=239'))
for(const k of ['/lobby240.js','/lobby240.css','/lobby240-font-license.html']){const got=await call(k+'?v=240');assert.equal(got.status,200);assert.equal(await got.text(),read('web'+k,'utf8'))}
console.log('PASS eight exact new media fallback/immutable seeding/GET-HEAD-MIME/POST reject, no DB, main release 240 and licenses loaded; '+(cur.assets['/index.html'].includes('edenLive234.js?v=244')?'v244 presentation-only bundle/entry explicitly allowed, kernel unchanged':'original combat artifact unchanged'))
