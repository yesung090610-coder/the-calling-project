// Material accents for Aaron. Draw into the existing v225 shared pool only;
// these meshes never participate in picking, turns, healing or shielding.
// Five curved almond petals and a pair of leaves, not a five-point UI symbol.
import {Color,Vector3} from 'three'
const V=()=>new Vector3(),P=(a,b)=>[new Color(a),new Color(b)],TAU=Math.PI*2,C=(v,a=0,b=1)=>Math.max(a,Math.min(b,v))
const surface=P(0x52b8af,0xece8b1),metal=P(0xd29d4c,0xffe897),leaf=P(0x459556,0xc4db79),blossom=P(0xf2b7ad,0xfffae8),core=P(0xc8a23d,0xffe79a)
export function createBlessing225({quad,line,ring,tone,compact,reduced}){
 const p=V(),a=V(),b=V(),c=V(),d=V(),u=V(),v=V(),other=V(),width=V(),up=new Vector3(0,1,0),view=V(),center=V(),flower=V(),axis=V(),tan=V(),stem=V(),elbow=V(),base=V()
 function ward(k,age,R,U){
  const life=C(age/.68),fade=(1-life)**.73,draw=C(.27+age/.14),who=k.unit,feet=k.floor
  const h=who.root.userData?.height225??(who.name==='다윗'?2.30:2.73),rx=who.name==='다윗'?.75:.91,rz=rx*.88,az=Math.atan2(view.crossVectors(R,U).x,view.z)
  const shape=(out,phi,theta,extra=0)=>{const rot=Math.cos(theta),rh=(Math.max(0,rot))**.65*(1+.043*Math.sin(theta*3));return out.set(feet.x+Math.sin(phi)*(rx+extra)*rh,feet.y+Math.sin(theta)*h,feet.z+Math.cos(phi)*(rz+extra)*rh)}
  // Near-facing panes remain transparent in the middle. The brighter angular
  // rim, foot ellipse and two structural half ribs convey real depth instead.
  const N=compact?18:24,H=compact?6:8,maxT=draw*Math.PI*.493;tone(surface)
  for(let i=0;i<N;i++){const ph=az-Math.PI*.67+1.34*Math.PI*i/N,ph2=ph+1.34*Math.PI/N,tangent=1-Math.max(0,Math.cos((ph+ph2)/2-az));
   for(let j=0;j<H;j++){const s=maxT*j/H,t=maxT*(j+1)/H,glance=.085+.24*tangent*tangent+.065*(j/H)**2;
    shape(a,ph,s);shape(b,ph2,s);shape(c,ph2,t);shape(d,ph,t);
    quad(a,b,c,d,.18+.47*tangent+.14*j/H,glance*fade,glance*fade*.83)}}
  tone(metal);ring(feet,rx,rz,.040,0,TAU,.58,.91*fade,compact?28:36);ring(feet,rx+.062,rz+.048,.013,az*.2,TAU+az*.2,.82,.54*fade,compact?22:28)
  for(const f of [-1.54,1.54,-.67,.67]){const phi=az+f,side=Math.abs(f)>1.5,rad=side?.044:.019;
   for(let j=0;j<10;j++){const th=maxT*j/10,th2=maxT*(j+1)/10;shape(a,phi-rad,th,.014);shape(b,phi+rad,th,.014);shape(c,phi+rad,th2,.014);shape(d,phi-rad,th2,.014);quad(a,b,c,d,side?.69:.44,(side?.91:.49)*fade,(side?.87:.44)*fade)}}
  // Thin honeyed crest travels from ankle to crown. It is NOT a white flash.
  if(age<.29){const th=C(age/.28)*Math.PI*.485;for(let i=0;i<16;i++){const ph=az-Math.PI*.65+i*1.30*Math.PI/16,ph2=ph+1.30*Math.PI/16;shape(a,ph,th,.011);shape(b,ph2,th,.011);shape(c,ph2,th+.018,.011);shape(d,ph,th+.018,.011);quad(a,b,c,d,.68,.60*(1-age/.29),.22*(1-age/.29))}}
 }
 function petalVertex(out,p,r,t,sign,A,N,View){const ext=.13+.80*t,w=(Math.sin(Math.PI*t)**.60)*.35;return out.copy(p).addScaledVector(A,ext*r).addScaledVector(N,sign*w*r).addScaledVector(View,(.04+.17*Math.sin(Math.PI*t)-.055*t)*r)}
 function almond(k,index,age,R,U){
  const u0=C(age/.72),fade=(1-u0)**.94,open=.48+.52*C(age/.11),root=k.floor,radius=.46+ .34*(1-(1-u0)**2)
  view.crossVectors(R,U).normalize();tone(leaf);ring(root,radius,radius*.87,.047*(1-.65*u0),.18,TAU-.08,.62,.69*fade,compact?20:26);ring(root,radius+.12,radius*.87+.09,.023,.52,4.57,.38,.47*fade,compact?13:20)
  // Leaves and flowers turn toward the ally with small variations rather
  // than billboarding five stars at identical heights. The stem is continuous.
  const sign=index%2?1:-1,side=.46+.08*Math.sin(index*2.4);base.copy(k.p).addScaledVector(R,sign*side).addScaledVector(U,-.19+.25*u0).addScaledVector(view,.13)
  elbow.copy(base).addScaledVector(R,sign*.14).addScaledVector(U,.19);flower.copy(elbow).addScaledVector(R,-sign*.06).addScaledVector(U,.23+.08*u0)
  line(base,elbow,.018,.14,fade,.92*fade,R);line(elbow,flower,.013,.4,fade,.78*fade,R)
  for(let i=0;i<2;i++){const flip=i?sign:-sign;center.lerpVectors(base,flower,i?.49:.29);a.copy(center);b.copy(a).addScaledVector(R,flip*.14).addScaledVector(U,.011);c.copy(a).addScaledVector(R,flip*.24).addScaledVector(U,.105);d.copy(a).addScaledVector(R,flip*.098).addScaledVector(U,.095);quad(a,b,c,d,.07,fade,.78*fade)}
  const rad=.155*open,phase=.38*index+.13*Math.sin(3*u0);tone(blossom)
  for(let j=0;j<5;j++){const phi=phase+j*TAU/5,cs=Math.cos(phi),sn=Math.sin(phi);axis.copy(R).multiplyScalar(cs).addScaledVector(U,sn);tan.copy(R).multiplyScalar(-sn).addScaledVector(U,cs);
   for(let i=0;i<4;i++){const t=i/4,t2=(i+1)/4;petalVertex(a,flower,rad,t,-1,axis,tan,view);petalVertex(b,flower,rad,t,1,axis,tan,view);petalVertex(c,flower,rad,t2,1,axis,tan,view);petalVertex(d,flower,rad,t2,-1,axis,tan,view);quad(a,b,c,d,.29+.61*t,fade,.92*fade)}}
  tone(core);const g=.029*open;p.copy(flower).addScaledVector(view,.014);a.copy(p).addScaledVector(R,-g);b.copy(p).addScaledVector(U,g*.84);c.copy(p).addScaledVector(R,g);d.copy(p).addScaledVector(U,-g*.84);quad(a,b,c,d,.42,fade,fade)
  // One small oval almond at the leaf axil, kept subordinate to the flower.
  p.copy(elbow).addScaledVector(U,-.026);a.copy(p).addScaledVector(R,-.027);b.copy(p).addScaledVector(U,.055);c.copy(p).addScaledVector(R,.027);d.copy(p).addScaledVector(U,-.055);quad(a,b,c,d,.13,.70*fade,.54*fade)
 }
 return {ward,almond}
}
