import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'
import worker from '../dist/server/index.js'
const lobby='grace-in-the-ruins100.mp3',eden='where-the-giants-fall101.mp3'
for(const asset of [lobby,eden]){
const recording=readFileSync('web/'+asset)
const audio=(method='GET',range)=>worker.fetch(new Request('https://dev.test/'+asset,{method,headers:range?{range}:{}}),{})
const head=await audio('HEAD')
assert.equal(head.status,200);assert.equal(head.headers.get('content-type'),'audio/mpeg')
assert.equal(+head.headers.get('content-length'),recording.length)
assert.equal(head.headers.get('accept-ranges'),'bytes')
assert.equal((await head.arrayBuffer()).byteLength,0)
const full=await audio()
assert.equal(full.status,200);assert(Buffer.from(await full.arrayBuffer()).equals(recording))
for(const [range,start,end] of [['bytes=0-1',0,1],['bytes=1-9',1,9],['bytes=8093-8119',8093,8119],['bytes=-14',recording.length-14,recording.length-1],['bytes='+(recording.length-18)+'-',recording.length-18,recording.length-1]]){
 const response=await audio('GET',range)
 assert.equal(response.status,206)
 assert.equal(response.headers.get('content-range'),`bytes ${start}-${end}/${recording.length}`)
 assert(Buffer.from(await response.arrayBuffer()).equals(recording.subarray(start,end+1)))
}
assert.equal((await audio('GET','bytes=9999999999-')).status,416)
assert.equal((await audio('POST')).status,405)
}
console.log('PASS both exact original recordings, MIME, HEAD and byte ranges')
const source=readFileSync('web/lobby100.js','utf8')
function page(pref='off'){
 const state=new Map([['callingLobbyMusic100',pref]])
 const makeAudio=()=>({paused:true,playCount:0,pauseCount:0,currentTime:0,getAttribute(k){return this[k]},play(){this.paused=false;this.playCount++;return Promise.resolve()},pause(){this.paused=true;this.pauseCount++}})
 const media=makeAudio(),battle=makeAudio()
 const events={},controls={}
 const doc={hidden:false,addEventListener:(e,fn)=>events[e]=fn,getElementById:id=>id==='lobbyTrack100'?media:id==='edenTrack101'?battle:id==='song20'?{setAttribute:(name,value)=>controls[name]=value}:null}
 const context=vm.createContext({document:doc,window:{addEventListener:(e,fn)=>events[e]=fn},localStorage:{getItem:k=>state.get(k),setItem:(k,v)=>state.set(k,v)},msg:assert.fail})
 vm.runInContext(source,context)
 return {state,media,battle,doc,controls,fire:(e,data)=>events[e](data),run:s=>vm.runInContext(s,context)}
}
const first=page()
first.run("lobbyMusicContext100('lobby')")
assert(!first.media.src,'no audio asset loaded before a gesture')
first.fire('click',{isTrusted:false})
assert(first.media.paused)
first.fire('click',{isTrusted:true,target:{closest:()=>true}})
assert(first.media.paused)
first.run('soundSwitch()')
assert.equal(first.state.get('callingLobbyMusic100'),'on')
assert.equal(first.controls['aria-pressed'],'true')
assert.equal(first.media.src,lobby)
assert(!first.media.paused)
first.run('lobbyMusicContext100(null)')
assert(first.media.paused,'leave lobby')
first.run("lobbyMusicContext100('lobby')")
assert(!first.media.paused,'return to lobby')
first.doc.hidden=true;first.fire('visibilitychange')
assert(first.media.paused)
first.doc.hidden=false;first.fire('visibilitychange')
assert(!first.media.paused)
first.run('soundSwitch()')
assert(first.media.paused)
assert.equal(first.controls['aria-pressed'],'false')
assert.equal(first.state.get('callingLobbyMusic100'),'off')
const returning=page('on')
returning.run("lobbyMusicContext100('lobby')")
assert(!returning.media.src,'persisted opt-in still waits for a real gesture')
returning.fire('click',{isTrusted:true})
assert(!returning.media.paused)
console.log('PASS opt-in, trusted gesture, controls, saved preference, lobby isolation and visibility')

returning.media.currentTime=14
returning.run(`const ed={mode:'story',chapter:0,hp:26,enemy:12,front44:{wave:1}};
 lobbyMusicContext100(bgmSceneFor101(8,ed),ed)`)
assert(returning.media.paused)
assert(!returning.battle.paused)
assert.equal(returning.battle.src,eden)
returning.battle.currentTime=7
for(const w of [2,3]){
 returning.run(`ed.front44.wave=${w};lobbyMusicContext100(bgmSceneFor101(8,ed),ed)`)
 assert.equal(returning.battle.currentTime,7)
 assert.equal(returning.battle.playCount,1)
}
returning.run(`ed.enemy=0;lobbyMusicContext100(bgmSceneFor101(8,ed),ed)`)
assert(returning.battle.paused)
for(const other of ['dungeon','tower','raid','boss','trip','practice','story']){
 returning.run(`lobbyMusicContext100(bgmSceneFor101(8,{mode:'${other}',chapter:1,hp:26,enemy:12}))`)
 assert(returning.battle.paused)
 assert(returning.media.paused)
}
returning.run("lobbyMusicContext100(bgmSceneFor101(9))")
assert.equal(returning.media.currentTime,14)
assert(!returning.media.paused)
assert(returning.battle.paused)
returning.run(`const newFight={...ed,enemy:17};lobbyMusicContext100(bgmSceneFor101(8,newFight),newFight)`)
assert.equal(returning.battle.currentTime,0)
assert(returning.media.paused)
assert(!returning.battle.paused)
console.log('PASS Eden only, continuous across all three waves, battle result, no overlap, fresh replay and resumed lobby')
