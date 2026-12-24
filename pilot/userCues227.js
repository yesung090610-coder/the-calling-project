// The sole asset is a same-origin game-only audio sprite. Nothing is fetched for old
// routes. Never starts an AudioContext, writes a setting, or schedules a battle/hit.
import {CUTS227,RATE227} from './cueOffsets227.js'
export const AUDIO_URI227='/eden-cues227.wav'
const keys={pillar:'pillarSkin','225:pillars:ground':'pillarGround','225:sea:release':'seaLift','225:sea:contact':'seaCrest','225:ela:release':'elaRelease','225:ela:contact':'elaHit'}
const family={pillarSkin:'pillars',pillarGround:'pillars',seaLift:'sea',seaCrest:'sea',elaRelease:'ela',elaHit:'ela'}
const lastFrame=Math.max(...Object.values(CUTS227).flat().map(([s,n])=>s+n))
export function createUserCues227({context,output,muted,fetchAsset=(...args)=>globalThis.fetch(...args),clock=()=>globalThis.performance?.now?.()??Date.now()}){
 let enabled=false,done=false,bytes=null,buf=null,fetching=null,decoding=null,tried=0,lastTry=-1e10,ctrl=null,which=null,can=false,lastVoice=null
 const active=new Set(),sent=new Set()
 const valid=()=>!done&&enabled&&!muted()
 function decode(){
  const ctx=context();if(!valid()||!ctx||!bytes||buf||decoding)return decoding
  const input=bytes;bytes=null
  // Both callback-only older Safari and Promise-returning decodeAudioData. We
  // consume the detached ArrayBuffer once, and never auto-play on completion.
  decoding=new Promise((ok,no)=>{try{const p=ctx.decodeAudioData(input,ok,no);if(p?.then)p.then(ok,no)}catch(e){no(e)}})
   .then(b=>{if(!done&&b?.numberOfChannels===1&&Math.abs(b.duration-lastFrame/RATE227)<.04)buf=b}).catch(()=>{}).finally(()=>{decoding=null})
  return decoding
 }
 function prime(){
  if(!valid()||buf||decoding)return decoding
  if(bytes)return decode()
  if(fetching)return fetching
  if(tried>=2||clock()-lastTry<3500)return
  tried++;lastTry=clock();ctrl=typeof AbortController==='function'?new AbortController():null
  fetching=Promise.resolve().then(()=>fetchAsset(AUDIO_URI227,{credentials:'same-origin',cache:'force-cache',signal:ctrl?.signal}))
   .then(r=>{if(!r?.ok)throw Error('optional cue unavailable');return r.arrayBuffer()})
   .then(b=>{if(done||b.byteLength<44||b.byteLength>600000)return;bytes=b;return decode()})
   .catch(()=>{}).finally(()=>{fetching=null})
  return fetching
 }
 function stage(){enabled=true;return prime()}
 function begin(id){which=id;can=!!buf&&valid();sent.clear()}
 function stopItem(v,soft){
  if(!v||!active.has(v))return
  active.delete(v);if(lastVoice===v)lastVoice=null
  try{const t=context()?.currentTime??0;if(soft&&v.gain.gain.setValueAtTime){
   v.gain.gain.cancelScheduledValues(t);v.gain.gain.setValueAtTime(v.gain.gain.value,t);v.gain.gain.linearRampToValueAtTime(0,t+.009);v.node.stop(t+.010)
  }else v.node.stop()}catch{}
 }
 function stop(soft=true){for(const v of [...active])stopItem(v,soft)}
 function play(key,speed=1){
  const id=keys[key],ctx=context();if(!id||!can||family[id]!==which||!buf||!valid()||ctx?.state!=='running'||!output())return false
  // A repeated callback must neither duplicate the sample nor trigger the synth.
  if(sent.has(id))return true
  const ix=speed===2?1:0,[first,len]=CUTS227[id][ix]
  let node,gain,v
  try{node=ctx.createBufferSource();gain=ctx.createGain();gain.gain.value=1;gain.connect(output());node.buffer=buf;node.connect(gain)
   // Phase clips take their own authoritative callbacks. Never stack the sampled
   // skin knock/sling release with a second synthesized or stale source.
   if(lastVoice&&lastVoice.family===which)stopItem(lastVoice,true)
   v={node,gain,family:which};node.onended=()=>{active.delete(v);if(lastVoice===v)lastVoice=null;try{node.disconnect();gain.disconnect()}catch{}}
   node.start(0,first/RATE227,len/RATE227);active.add(v);lastVoice=v;sent.add(id);return true
  }catch{try{node?.disconnect();gain?.disconnect()}catch{}return false}
 }
 function close(){done=true;ctrl?.abort();stop(false);bytes=buf=null;sent.clear();which=null}
 return {stage,prime,begin,play,stop,close,ready:()=>!!buf}
}
