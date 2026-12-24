// Short damped metal/cuirass resonance, only when the game actually consumes
// Aaron's ward. Goes through the existing mute/gesture/volume/voice lifecycle.
let atRate=0,cached
export function absorbTone228(key,sampleRate=24000){
 if(cached&&atRate===sampleRate)return cached
 atRate=sampleRate;const n=Math.round(sampleRate*.205),pcm=new Float32Array(n),tau=2*Math.PI
 for(let i=0;i<n;i++){
  const t=i/sampleRate,attack=1-Math.exp(-t*630),fade=Math.min(1,(n-1-i)/(.019*sampleRate))
  const low=.42*Math.sin(tau*(292*t+.62*(1-Math.exp(-t*27))))*Math.exp(-t*20)
  const ping=.21*Math.sin(tau*673*t)*Math.exp(-t*25)+.10*Math.sin(tau*1091*t)*Math.exp(-t*33)
  pcm[i]=.46*attack*fade*(low+ping)
 }
 cached=pcm;return pcm
}
