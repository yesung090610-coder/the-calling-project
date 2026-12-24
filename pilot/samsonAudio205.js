// Self-contained synth fallback; optional on-stage recorded cues use this same SFX bus.
import {createUserCues227} from './userCues227.js'
export const SAMSON_CUES={
 ready:[.26,98,42,.12,.21], lift:[.43,73,33,.18,.30],
 swing:[.25,190,70,.07,.48], throw:[.34,118,41,.14,.45],
 jaw:[.26,146,49,.55,.27], pillar:[.72,75,28,.66,.47],
 gate:[.51,104,38,.57,.39], hurt:[.22,116,49,.38,.17],
 victory:[.72,196,196,.12,.04], defeat:[.56,64,31,.20,.13]
}
export function synthCue(name,rate=24000){
 const [duration,f0,f1,bass,noise]=SAMSON_CUES[name],a=new Float32Array(Math.floor(rate*duration))
 let seed=54321,low=0,prev=0,phase=0
 for(let i=0;i<a.length;i++){
  const t=i/rate,k=t/duration,attack=Math.min(1,t/.009),fade=Math.pow(1-k,2.5),white=((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)*2-1
  low+=(white-low)*.12;const grit=white-low*.68,delta=low-prev;prev=low
  phase+=2*Math.PI*(f1+(f0-f1)*Math.exp(-t*12))/rate
  const tail=name==='pillar'?.21*Math.sin(2*Math.PI*42*t)*Math.exp(-t*4):0
  const tone=name==='victory'?.15*(Math.sin(2*Math.PI*293.66*t)+Math.sin(2*Math.PI*392*t)):0
  const shape=name==='swing'||name==='throw'?Math.sin(Math.PI*k)**1.4:1
  // Material transients share the same single registered cue, not a second hit.
  // Short, mid-band bone rasp; compressive limestone knock; resonating planks
  // with a very short latch buzz. The original BGM and other voices are unaffected.
  const transient=name==='jaw'?(.22*(white-low)*Math.exp(-t*74)+.14*Math.sin(2*Math.PI*(655*t+95*t*t))*Math.exp(-t*47)):
   name==='pillar'?(.15*(Math.sin(2*Math.PI*151*t)+.44*Math.sin(2*Math.PI*246*t))*Math.exp(-t*13)+.14*grit*Math.exp(-t*29)):
   name==='gate'?(.19*Math.sin(2*Math.PI*224*t)*Math.exp(-t*20)+.13*Math.sin(2*Math.PI*412*t)*Math.exp(-t*38)+.075*Math.sin(2*Math.PI*916*t)*Math.exp(-t*19)):0
  const value=attack*fade*shape*(bass*(Math.sin(phase)*.72+.20*Math.sin(phase*2))+noise*(.85*low+.25*grit+.06*delta)+tail+tone+transient)
  a[i]=i===0?0:Math.tanh(value*.88)*.85
 }
 return a
}
export function createSamsonAudio(){
 let ctx=null,master=null,muted=false,disposed=false
 const banks=new Map(),pcmBank=new Map(),voices=new Set()
 const recorded=createUserCues227({context:()=>ctx,output:()=>master,muted:()=>muted||disposed});let speed227=()=>1
 let preparing=null,wake=null,gestureSerial=0
 const rate=24000,wall=()=>globalThis.performance?.now?.()??Date.now()
 // After the first user gesture, prepare one short mono cue per task, so
 // impact frames only copy ready PCM. No AudioContext before a gesture.
 function prepare(){
  if(disposed||!(globalThis.AudioContext||globalThis.webkitAudioContext))return Promise.resolve()
  if(!preparing)preparing=(async()=>{
   for(const name of Object.keys(SAMSON_CUES)){
    await new Promise(resolve=>setTimeout(resolve,0))
    if(disposed)return
    if(!banks.has(name)&&!pcmBank.has(name))pcmBank.set(name,synthCue(name,rate))
   }
  })().catch(()=>{})
  return preparing
 }
 function unlock(){
  if(disposed||muted)return
  try{
   const C=globalThis.AudioContext||globalThis.webkitAudioContext;if(!C)return
   if(!ctx){ctx=new C();master=ctx.createGain();master.gain.value=.67;master.connect(ctx.destination)}
   if(ctx.state!=='running'&&ctx.state!=='closed'&&typeof ctx.resume==='function'&&!wake){
    wake=Promise.resolve(ctx.resume()).catch(()=>{}).finally(()=>{wake=null})
   }
   recorded.prime();return wake
  }catch{}
 }
 function play(name){
  if(disposed||muted||!ctx||ctx.state!=='running'||!SAMSON_CUES[name])return false
  if(recorded.play(name,speed227()))return true
  try{
   if(!banks.has(name)){const pcm=pcmBank.get(name)||synthCue(name,rate),b=ctx.createBuffer(1,pcm.length,rate);b.getChannelData(0).set(pcm);banks.set(name,b);pcmBank.delete(name)}
   const source=ctx.createBufferSource();source.buffer=banks.get(name);source.connect(master);voices.add(source)
   source.onended=()=>{voices.delete(source);source.disconnect()};source.start()
   return true
  }catch{return false}
 }
 function gestureCue(name){
  const seq=++gestureSerial,since=wall(),pending=unlock()
  if(!muted&&!disposed)prepare()
  if(play(name))return true
  // An initially suspended context resumes asynchronously on e.g. iOS.
  // Replay just this opener, never late or after mute/exit/another gesture.
  if(pending)pending.then(()=>{if(seq===gestureSerial&&wall()-since<=160)play(name)})
  return false
 }
 function setMuted(v){gestureSerial++;muted=!!v;if(muted)recorded.stop(false);if(master)master.gain.value=muted?0:.67;if(muted)for(const node of voices){try{node.stop()}catch{}}else unlock();return muted}
 // Optional pilot PCM uses the existing master and active-voice set only.
 function playLocal220(key,makePcm,speed=1){
  if(disposed||muted||!ctx||ctx.state!=='running')return false
  if(recorded.play(key,speed))return true
  try{const k='local220:'+key;if(!banks.has(k)){const pcm=makePcm(key,rate),buffer=ctx.createBuffer(1,pcm.length,rate);buffer.getChannelData(0).set(pcm);banks.set(k,buffer)}
   const source=ctx.createBufferSource();source.buffer=banks.get(k);if(source.playbackRate)source.playbackRate.value=Math.min(1.55,Math.max(1,speed));source.connect(master);voices.add(source);source.onended=()=>{voices.delete(source);source.disconnect()};source.start();return true
  }catch{return false}
 }
 function stopTransient(){gestureSerial++;recorded.stop();for(const node of voices){try{node.stop()}catch{}}voices.clear()}
 function close(){gestureSerial++;disposed=true;recorded.close();for(const node of voices){try{node.stop()}catch{}}voices.clear();if(ctx)ctx.close().catch(()=>{});banks.clear();pcmBank.clear()}
 return {stageRecorded227:()=>(globalThis.AudioContext||globalThis.webkitAudioContext)?recorded.stage():undefined,beginRecorded227:(id,speed)=>{speed227=speed;recorded.begin(id)},clearRecorded227:()=>recorded.stop(),prepare,unlock,gestureCue,play,setMuted,playLocal220,stopTransient,close,muted:()=>muted}
}
