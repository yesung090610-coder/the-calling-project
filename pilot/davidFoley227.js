// Original deterministic short studio-style Foley, game sound bus only. The
// two stones hit with different attacks; no pitched spell chord or music bed.
export function davidPcm227(id,part,rate){
 const ela=id==='ela',metal=id==='goliath',lead=part==='release',dur=lead?(metal?.17:ela?.145:.092):(metal?.237:ela?.166:.106),a=new Float32Array(Math.ceil(dur*rate))
 let z=metal?0x448aa1:ela?0xc21229:0xb7b457,lp=0,lp2=0,old=0,phase=0
 for(let i=0;i<a.length;i++){const t=i/rate,u=t/dur,r=((z=(Math.imul(z,1664525)+1013904223)>>>0)/2147483648)-1;lp+=(r-lp)*(.16+.055*(1-u));lp2+=(lp-lp2)*.083
  const band=lp-lp2,diff=lp-old;old=lp;let s=0
  if(lead){const cloth=Math.sin(Math.PI*u)**1.5,bite=Math.exp(-((u-.69)**2)/.004)
   s=(metal?.50:ela?.66:.41)*band*cloth+(.14+.65*bite)*diff*cloth
  }else{const at=1-Math.exp(-t*2700),base=metal?880:ela?162:325;phase+=2*Math.PI*(base*(metal?1:.70)+base*.78*Math.exp(-t*98))/rate
   const dry=at*(Math.sin(phase)*(metal?.14:ela?.46:.24)*Math.exp(-(metal?39:ela?39:68)*t)+band*(ela?1.38:.93)*Math.exp(-t*(ela?66:91))+diff*.63*Math.exp(-t*130))
   const echo=metal?.19*Math.sin(2*Math.PI*1721*t)*Math.exp(-43*t)+.10*Math.sin(2*Math.PI*2337*t)*Math.exp(-57*t):.12*band*Math.exp(-Math.abs(t-(ela?.056:.031))*76)
   s=dry+at*echo}
  a[i]=.83*Math.tanh(s*1.45)*Math.min(1,(1-u)*17)
 }return a
}
