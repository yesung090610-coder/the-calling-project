// Verify exact ranges of existing user audio, no synthesis. Web Audio boundary
// only is mocked. No physical speaker quality/latency claim.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {storyAudio229} from './storyAudio229.js'
import {CUTS227,RATE227} from './cueOffsets227.js'
import {AUDIO_URI227} from './userCues227.js'
const wav=readFileSync('web/eden-cues227.wav'),data=wav.buffer.slice(wav.byteOffset,wav.byteOffset+wav.byteLength)
const starts=[],sources=[],gain=()=>({gain:{value:1,cancelScheduledValues(){},setValueAtTime(){},linearRampToValueAtTime(){}},connect(){},disconnect(){}})
let fetches=0,contexts=0
globalThis.fetch=async url=>{assert.equal(url,AUDIO_URI227);fetches++;return {ok:true,arrayBuffer:async()=>data.slice(0)}}
globalThis.AudioContext=class{
 constructor(){contexts++;this.state='running';this.currentTime=0;this.destination={}}
 createGain(){return gain()}
 decodeAudioData(bytes){assert.deepEqual(Buffer.from(bytes),wav);return Promise.resolve({numberOfChannels:1,duration:(bytes.byteLength-44)/2/RATE227})}
 createBuffer(){throw Error('Must not synthesize any audio')}
 createBufferSource(){const src={connect(){},disconnect(){},start(...args){starts.push(args)},stop(){this.stopped=true;this.onended?.()}};sources.push(src);return src}
 close(){this.state='closed';return Promise.resolve()}
}
const player=storyAudio229(true);assert.equal(contexts,0);assert.equal(fetches,0);player.unlock()
for(let i=0;i<5;i++)await Promise.resolve()
await new Promise(r=>setImmediate(r));assert.equal(fetches,1);assert.equal(contexts,1)
const cues=[['sea',1.22,.59,'seaLift','seaCrest'],['ela',1.23,.85,'elaRelease','elaHit'],['pillars',2.04,2.04,'pillarSkin','pillarGround']]
for(const speed of [1,2])for(const [v,contact,release,k0,k1] of cues){
 player.speed(speed);player.begin(v);const m={contact},n=starts.length
 player.sample(release-.001,m);assert.equal(starts.length,n)
 player.sample(release,m);player.sample(release,m);assert.equal(starts.length,n+1)
 const second=v==='pillars'?contact+.115:contact
 player.sample(second,m);player.sample(second+.01,m);assert.equal(starts.length,n+2)
 for(const [a,k] of [[starts[n],k0],[starts[n+1],k1]]){const [start,len]=CUTS227[k][speed-1];assert.deepEqual(a,[0,start/RATE227,len/RATE227])}
}
for(const v of ['snake','wind','hail','jaw','gate','sword','blade','jericho','sun','heal','ward','budding','staff','duo']){
 const n=starts.length;player.begin(v);player.sample(10,{contact:1});assert.equal(starts.length,n)
}
player.begin('sea');player.sample(.59,{contact:1.22});const src=sources.at(-1);player.pause(true);assert(src.stopped);player.pause(false)
player.mute(true);player.begin('ela');const n=starts.length;player.sample(1.23,{contact:1.23});assert.equal(starts.length,n);player.close()
console.log('PASS v231 Story source-only audio: 12 exact existing PCM regions, correct release/contact/ground timings, duplicates suppressed, no audio for unmatched skills, pause/mute/close, no synthetic sound or new asset')
