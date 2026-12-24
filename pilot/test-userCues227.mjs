// Real shipped PCM + real sound bus and playback lifecycle. Deterministic Web Audio
// API test double; not a browser loudspeaker/physical latency or acoustic listening test.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {createHash} from 'node:crypto'
import {AUDIO_URI227,createUserCues227} from './userCues227.js'
import {CUTS227,RATE227} from './cueOffsets227.js'
import {createSamsonAudio} from './samsonAudio205.js'
import {createPlayback216} from './playback216.js'
const wav=fs.readFileSync('web/eden-cues227.wav'),a=wav.buffer.slice(wav.byteOffset,wav.byteOffset+wav.length),duration=(wav.length-44)/2/RATE227
function metadata(b){const v=new DataView(b);assert.equal(v.getUint32(0,false),0x52494646);assert.equal(v.getUint16(22,true),1);assert.equal(v.getUint16(34,true),16);assert.equal(v.getUint32(24,true),RATE227);return {duration:(b.byteLength-44)/2/RATE227,numberOfChannels:1}}
const reverse=new Map();for(const [id,cuts] of Object.entries(CUTS227))for(const [ix,[s,n]] of cuts.entries()){
 let max=0;for(let i=s;i<s+n;i++)max=Math.max(max,Math.abs(wav.readInt16LE(44+i*2)));assert(max>4000&&max<22500); assert.equal(wav.readInt16LE(44+s*2),0);assert.equal(wav.readInt16LE(44+(s+n-1)*2),0)
 reverse.set(s,[id,ix+1,n])
}
let serial=0;const nodes=[],gains=[];let dmode='ok',fmode='ok',fetchCalls=0,onStart=()=>{}
const response=(buffer=a)=>({ok:true,arrayBuffer:async()=>buffer.slice(0)})
class AC{constructor(){this.state='running';this.currentTime=0;this.destination={name:'device'};AC.last=this}
 createGain(){const param={value:1,cancelScheduledValues(){},setValueAtTime(v){this.value=v},linearRampToValueAtTime(v){this.value=v}};const g={gain:param,connect(to){this.to=to},disconnect(){this.disconnected=true}};gains.push(g);return g}
 createBuffer(ch,len,rate){return{duration:len/rate,numberOfChannels:ch,getChannelData:()=>new Float32Array(len)}}
 decodeAudioData(bytes,ok,fail){return dmode==='ok'?Promise.resolve(metadata(bytes)):Promise.reject(Error('decode unavailable'))}
 createBufferSource(){const n={id:++serial,playbackRate:{value:1},connect(to){this.to=to},disconnect(){this.disconnected=true},start(...args){this.args=args;onStart(this)},stop(t){this.stopAt=t??0;this.onended?.()}};nodes.push(n);return n}
 close(){this.state='closed';return Promise.resolve()}}
globalThis.AudioContext=AC;globalThis.fetch=async u=>{assert.equal(u,AUDIO_URI227);fetchCalls++;return fmode==='ok'?response():{ok:false}}
const tick=()=>new Promise(r=>setTimeout(r,0))
const snd=createSamsonAudio();await snd.stageRecorded227();assert.equal(AC.last,undefined,'no context until gesture');assert.equal(fetchCalls,1);snd.unlock();await tick()
const list={sea:[['225:sea:release','seaLift'],['225:sea:contact','seaCrest']],ela:[['225:ela:release','elaRelease'],['225:ela:contact','elaHit']],pillars:[['pillar','pillarSkin'],['225:pillars:ground','pillarGround']]}
const pcm=()=>new Float32Array(180).fill(.1)
for(const speed of [1,2])for(const [family,rows] of Object.entries(list)){
 snd.beginRecorded227(family,()=>speed)
 for(const [key,expected] of rows){
  const run=()=>key==='pillar'?snd.play('pillar'):snd.playLocal220(key,pcm,speed)
  let n=nodes.length;assert(run());assert.equal(nodes.length,n+1);const v=nodes.at(-1),[code,selectedSpeed,samples]=reverse.get(Math.round(v.args[1]*RATE227));assert.deepEqual([code,selectedSpeed],[expected,speed]);assert.equal(Math.round(v.args[2]*RATE227),samples);assert.equal(v.buffer.duration,duration);assert.equal(v.playbackRate.value,1);assert.equal(v.to.to.gain.value,.67);assert.equal(v.to.to.to,AC.last.destination)
  assert(run());assert.equal(nodes.length,n+1,'duplicate cue must not fall through to synth')
 }
}
const testCtl=createPlayback216({samson:{sound:snd},state:{wave:1},reset:()=>true})
function emit(speed=1){snd.beginRecorded227('ela',()=>speed);assert(snd.playLocal220('225:ela:contact',pcm,speed));return nodes.at(-1)}
for(const fn of [()=>testCtl.setPaused(true),()=>testCtl.setHidden(true),()=>testCtl.retry(),()=>snd.setMuted(true)]){const n=emit();fn();assert(n.stopAt!==undefined);testCtl.setPaused(false);testCtl.setHidden(false);snd.setMuted(false)}
snd.setMuted(true);const n=nodes.length;assert(!snd.playLocal220('225:ela:release',pcm));assert.equal(nodes.length,n);snd.setMuted(false)
const w=emit();snd.clearRecorded227();assert(w.stopAt!==undefined)
const d=emit();testCtl.dispose();assert(d.stopAt!==undefined);snd.close();assert(!snd.play('pillar'))
// A user entering the page too quickly gets the existing complete synth
// phrase, never a freshly decoded sample jumping in 100ms later.
let finish;const delayed=createUserCues227({context:()=>new AC(),output:()=>gains[0],muted:()=>false,fetchAsset:()=>new Promise(r=>finish=r)})
const prep=delayed.stage();await tick();delayed.begin('ela');assert(!delayed.play('225:ela:release'));finish(response());await prep;assert(delayed.ready());assert(!delayed.play('225:ela:contact'));delayed.begin('ela');assert(delayed.play('225:ela:contact'));delayed.close()
for(const failure of ['network','decode']){fmode=failure==='network'?'no':'ok';dmode=failure==='decode'?'no':'ok';const x=createSamsonAudio();x.stageRecorded227();x.unlock();await tick();await tick();x.beginRecorded227('ela',()=>2);assert(x.playLocal220('225:ela:contact',pcm,2));assert.deepEqual(nodes.at(-1).args,[]);x.beginRecorded227('pillars',()=>2);assert(x.play('pillar'));assert.deepEqual(nodes.at(-1).args,[]);x.close()}
console.log('PASS: 12 independent frame-certified PCM cuts, masters+mute and exact 1x/2x, duplicate suppression, no pre-gesture context, single fetch, pause/visibility/retry/mute/exit, no late playback or midcast switch, network/decode synth fallback, source sha',createHash('sha256').update(wav).digest('hex'))

