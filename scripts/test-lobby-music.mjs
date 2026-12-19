import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'
import worker from '../dist/server/index.js'
const valley='the-valley-and-the-way104.mp3',theme='the-calling-theme102.mp3',lobby='grace-in-the-ruins100.mp3',eden='where-the-giants-fall101.mp3'
for(const asset of [lobby,eden,theme,valley]){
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
console.log('PASS four exact original recordings, MIME, HEAD and byte ranges')
const source=readFileSync('web/lobby100.js','utf8')
function page(pref='off',stored=[]){
 const state=new Map([['callingLobbyMusic100',pref],...stored])
 const makeAudio=()=>({paused:true,ended:false,playCount:0,pauseCount:0,currentTime:0,
 get src(){return this.currentSrc},set src(value){this.currentSrc=value;this.currentTime=0;this.ended=false},
 getAttribute(k){return this[k]},play(){this.paused=false;this.playCount++;return Promise.resolve()},pause(){this.paused=true;this.pauseCount++}})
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
assert.equal(first.media.src,theme)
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

assert(first.run('bgmSettings102()').includes('세 곡 번갈아 재생'))
const playlist=page('on')
playlist.run("lobbyMusicContext100('lobby')")
playlist.fire('click',{isTrusted:true})
assert.equal(playlist.media.src,theme)
assert.equal(playlist.media.loop,false)
playlist.media.ended=true;playlist.media.paused=true
playlist.run("bgmLobbyEnded102(document.getElementById('lobbyTrack100'))")
assert.equal(playlist.media.src,lobby)
assert(!playlist.media.paused)
playlist.media.ended=true;playlist.media.paused=true
playlist.run("bgmLobbyEnded102(document.getElementById('lobbyTrack100'))")
assert.equal(playlist.media.src,valley)
assert(!playlist.media.paused)
playlist.media.ended=true;playlist.media.paused=true
playlist.run("bgmLobbyEnded102(document.getElementById('lobbyTrack100'))")
assert.equal(playlist.media.src,theme)
playlist.run("bgmSetList102('valley')")
assert.equal(playlist.media.src,valley);assert(playlist.media.loop)
playlist.media.ended=true
playlist.run("bgmLobbyEnded102(document.getElementById('lobbyTrack100'))")
assert.equal(playlist.media.src,valley)
assert.equal(playlist.state.get('callingLobbyList102'),'valley')
playlist.run("bgmSetList102('grace')")
assert.equal(playlist.media.src,lobby);assert(playlist.media.loop)
playlist.media.ended=true
playlist.run("bgmLobbyEnded102(document.getElementById('lobbyTrack100'))")
assert.equal(playlist.media.src,lobby)
playlist.run("bgmSetList102('theme');bgmSetVolume102('57')")
assert.equal(playlist.media.src,theme);assert(playlist.media.loop);assert.equal(playlist.media.volume,.57)
assert.equal(playlist.state.get('callingBgmVolume102'),'57')
assert.equal(playlist.state.get('callingLobbyList102'),'theme')
playlist.run("bgmSetVolume102('0')")
assert(playlist.media.muted)
playlist.run("bgmSetVolume102('57');bgmSetEnabled102(false)")
assert(playlist.media.paused);assert.equal(playlist.controls['aria-pressed'],'false')
const restored=page('off',[...playlist.state])
restored.run("lobbyMusicContext100('lobby')")
assert(!restored.media.src)
restored.run("soundSwitch()")
assert.equal(restored.media.src,theme);assert.equal(restored.media.volume,.57)
assert(restored.media.loop)
for(const [savedMode,src,loop] of [['alternate',theme,false],['grace',lobby,true],['theme',theme,true],['valley',valley,true]]){
 const upgraded=page('on',[['callingLobbyList102',savedMode],['callingBgmVolume102','57']]);
 upgraded.run("lobbyMusicContext100('lobby')");
 upgraded.fire('click',{isTrusted:true});
 assert.equal(upgraded.media.src,src);assert.equal(upgraded.media.volume,.57);assert.equal(upgraded.media.loop,loop)
}
console.log('PASS rotation through all three tracks, single-track choices, old preferences, music toggle/mute and volume persistence')
