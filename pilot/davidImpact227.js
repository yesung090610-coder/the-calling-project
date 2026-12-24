// Dry stone, wet bark and a glancing steel edge, drawn into the existing pooled
// battle buffer. Every puff splits at the one physical point of contact; the
// loose shock front consists of airborne grit, never a closed halo or a beam.
import * as T from 'three'
const v=()=>new T.Vector3(),P=v(),Q=v(),U=v(),W=v(),A=v(),B=v(),C=v(),D=v(),Z=v(),tau=Math.PI*2
const pair=(a,b)=>[new T.Color(a),new T.Color(b)]
const wood=pair(0x443924,0xbf8151),split=pair(0x775338,0xe1ad75),rock=pair(0x575950,0xdfdaca),sand=pair(0xac8669,0xe8d1a8),chalk=pair(0xbdb4a0,0xf1e7ce),steel=pair(0x738484,0xe6eee9)
const fiss=[.58,.93,.76,1,.66,.94,.82]
// The silhouettes do not change topology. Precompute direction/radius once:
// no tiny closures, trig, new vectors or material per dust sector per frame.
const petals=[6,7].map(mask=>Array.from({length:11},(_,seedIndex)=>{
 const seed=(seedIndex*2.39996+.71)%tau;return Array.from({length:mask},(_,k)=>{
  const a=seed+k*tau/mask,scale=fiss[(k+Math.floor(seed*3))%7];return [Math.cos(a)*scale,Math.sin(a)*scale]})}))
const edge=(target,center,right,up,r,ratio,xy)=>target.copy(center).addScaledVector(right,xy[0]*r).addScaledVector(up,xy[1]*r*ratio)
export function davidImpact227({local,age,u,compact,reduced,base,dir,right,up,line,quad,shard,tone}){
 if(u>=1)return
 const sword=local==='goliath',heavy=local==='ela',scale=(heavy?1.23:sword?.84:.73)*(reduced?.74:1),handed=(dir.dot(right)<0?1:-1),burst=1-Math.exp(-22*age),drift=1-Math.exp(-9*age),fade=(1-u)**1.65
 Z.crossVectors(right,up).normalize()
 function spot(x,y,z){return P.copy(base).addScaledVector(right,x*scale).addScaledVector(up,y*scale).addScaledVector(Z,z).addScaledVector(dir,-.065)}
 // An unconnected pair of graduated shelves gives billowing mineral dust solid
 // middle tones and feathered edges. Center is lower than the asymmetric top.
 function puff(x,y,r,ratio,seedIndex,alpha,colors){
  spot(x,y,.09+.045*drift);U.copy(P);tone(colors)
  const v=petals[compact?0:1][seedIndex],mask=v.length
  for(let i=0;i<mask;i++){
   const a=v[i],b=v[(i+1)%mask];edge(A,U,right,up,r*.46,ratio,a);edge(B,U,right,up,r*.46,ratio,b);edge(C,U,right,up,r,ratio,b);edge(D,U,right,up,r,ratio,a);quad(A,B,C,D,.46,alpha,alpha*.018)
   quad(U,U,B,A,.35,alpha*.92,alpha)
  }
 }
 const N=reduced?3:heavy?(compact?8:11):sword?4:compact?5:7
 for(let j=0;j<N;j++){
  const angle=j*2.39996+.71,mid=j===0,spread=mid?0:(.30+.56*((j*13)%19)/19),shell=.24+.76*drift;
  const x=handed*(mid?.048:.13*shell)+Math.cos(angle)*spread*shell*(heavy?1.03:.82),y=.07+.20*drift+Math.sin(angle)*spread*shell*.69+.068*u
  const rad=scale*(mid?.29:.14+((j*7)%11)*.011)*(heavy?1.12:1)*(.62+.66*burst+.35*u)
  puff(x,y,rad,.58+.24*((j*5)%7)/7,j,(mid?.65:.51)*fade*(sword?.56:1),(j%3===0?chalk:sand))
 }
 // Strong impact: a short, broad pressure lip sloughs off in three uneven,
 // non-concentric ribbons with gaps. This is reflected powder, not light.
 if(heavy&&!reduced){
  tone(sand)
  for(let j=0;j<3;j++){
   const x=handed*((.21+.52*drift)+j*.07),y=(j-1)*.21+.08*drift;spot(x,y,.125);U.copy(P)
   const len=(.13+.11*burst)*scale,w=(.033+.02*burst)*scale
   A.copy(U).addScaledVector(up,-len*.82);B.copy(U).addScaledVector(up,len).addScaledVector(right,-handed*.08);C.copy(B).addScaledVector(right,-handed*w*1.7);D.copy(A).addScaledVector(right,-handed*w*.47);quad(A,B,C,D,.57,fade*.42,fade*.03)
  }
 }
 // Mixed grain: compact central gravel and flat chips with torn irregular
 // edges going off-axis. Nothing cosmetic is spawned on another actor.
 const count=reduced?4:heavy?(compact?13:18):sword?(compact?7:10):compact?7:9
 for(let j=0;j<count;j++){
  const a=j*2.39996+.31,cos=Math.cos(a),sin=Math.sin(a),f=.46+.55*((j*7)%13)/13,dist=(.105+1.03*burst+.22*u)*f,th=(1-u*.65)*scale
  const x=cos*dist*(sword?.74:1)+handed*(.10+.10*burst),y=sin*dist*.70+.12+.23*drift-.71*u*u
  spot(x,y,.1+.065*f);U.copy(P);const elongated=j%3!==0
  tone(sword&&j%3===0?steel:elongated?(j%2?wood:split):rock)
  if(elongated){
   const angle=a+.35*Math.sin(j+u*3),dx=Math.cos(angle),dy=Math.sin(angle),half=(.072+.071*f)*th,w=(.019+.020*f)*th
   A.copy(U).addScaledVector(right,-dx*half-dy*w).addScaledVector(up,-dy*half+dx*w);B.copy(U).addScaledVector(right,-dx*half*.80+dy*w).addScaledVector(up,-dy*half*.80-dx*w);C.copy(U).addScaledVector(right,dx*half+dy*w*.16).addScaledVector(up,dy*half-dx*w*.16);D.copy(U).addScaledVector(right,dx*half*.6-dy*w*.65).addScaledVector(up,dy*half*.6+dx*w*.65);quad(A,B,C,D,.28,.98*fade,.80*fade)
  }else{W.set(Math.cos(a*.73+u*2),0,Math.sin(a*.73+u*2));shard(U,W,(.12+.08*f)*th,(.045+.050*f)*th,.034*th,.96*fade,.56)}
 }
 if(sword){
  // Two oblique, unequal shavings follow through the *same side* of the cut.
  // No opposed cross, sustained light, full-frame flash, or radial explosion.
  const q=Math.max(0,1-age/.145)
  if(q>0){tone(steel);for(let i=0;i<(reduced?1:3);i++){const dx=handed*(i===0?.93:i===1?.66:.74),dy=i===0?.52:i===1?-.10:.79,span=(i===0?.64:i===1?.39:.26)*(.76+.24*burst)*scale;spot(handed*.05*i,0,.12);U.copy(P);A.copy(U).addScaledVector(right,-dx*.07);B.copy(U).addScaledVector(right,-dy*.049*q).addScaledVector(up,dx*.049*q);C.copy(U).addScaledVector(right,dx*span).addScaledVector(up,dy*span);D.copy(U).addScaledVector(right,dy*.036*q).addScaledVector(up,-dx*.036*q);quad(A,B,C,D,.94,.98*q,.28*q)}}
 }
}
