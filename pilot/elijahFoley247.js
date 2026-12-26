// Original procedural non-musical fire/chariot foley; no sampled music,
// network access or new audio preference. Runtime uses existing SFX mixer.
export function elijahFoley247(key,rate=24000){
 const contact=key.endsWith(':contact'),seconds=contact?.48:.30,out=new Float32Array(Math.ceil(rate*seconds))
 let seed=275741,low=0,slow=0,fast=0,phase=0
 for(let i=0;i<out.length;i++){
  const t=i/rate,q=t/seconds,n=((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2147483648-1)
  low+=(n-low)*.10;slow+=(low-slow)*.019;fast+=(n-fast)*.35
  phase+=Math.PI*2*(contact?49+92*Math.exp(-t*27):78+69*q)/rate
  const envelope=Math.min(1,t*(contact?1900:30))*Math.max(0,Math.min(1,(1-q)*13))*Math.exp(-q*(contact?3.9:1.4))
  const body=(Math.sin(phase)*.44+slow*.45+low*.42)*(contact?1.0:.46),spark=(n-fast)*.30*(contact?Math.exp(-t*18):(.3+.7*q))
  const crack=contact?Math.exp(-t*70)*n*.28:0
  out[i]=Math.tanh((body+spark+crack)*1.3)*envelope*.69
 }
 return out
}
