// Original, synthetic production cues for the Joshua pilot. No audio asset or
// external network request. The existing master/mute/voice lifecycle owns playback.
export function cuePcm220(name,rate=24000){
 const horn=name==='shofar',seconds=horn?.56:.52,pcm=new Float32Array(Math.ceil(seconds*rate))
 let p=0,n=682734,lo=0,sl=0
 for(let i=0;i<pcm.length;i++){const t=i/rate,u=t/seconds,env=Math.min(1,t/.018,(seconds-t)/.055),tau=2*Math.PI
  n=(Math.imul(n,1664525)+1013904223)>>>0;const white=n/2147483648-1;lo+=.12*(white-lo);sl+=.045*(white-sl)
  if(horn){const f=204+30*Math.min(1,t/.19)+4*Math.sin(t*29);p+=tau*f/rate
   const brass=Math.sin(p)+.37*Math.sin(p*2+.11)+.19*Math.sin(p*3)+.06*Math.sin(4*p)
   pcm[i]=env*(.2+.09*Math.sin(Math.PI*u))*(brass*.66+lo*.13)
  }else{const ch=(1-u)**1.4,rumble=Math.sin(tau*(55*t+1.8*(1-Math.exp(-t*8))))*Math.exp(-t*8)
   pcm[i]=env*ch*(rumble*.34+sl*.9+Math.sin(tau*282*t)*lo*.36+Math.sin(tau*650*t)*lo*.18+white*.12*Math.exp(-t*15))}
 }return pcm
}
