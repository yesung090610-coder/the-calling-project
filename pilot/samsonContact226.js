// Short, material-specific accents at real prop/terrain contacts. No damage, camera or event emission.
import * as T from 'three'
const sat=x=>Math.max(0,Math.min(1,x)),TAU=2*Math.PI,N=2304
const col=h=>new T.Color(h).toArray(),palette={
 bone:col(0xffdaa1),cut:col(0xf2c488),earth:col(0xb38a61),dark:col(0x81663f),cream:col(0xe2cba1),
 bark:col(0x8f6740),leaf:col(0x8c9d53),scale:col(0x79734c),wood:col(0xd79e61),iron:col(0x8c9391)}
const rng=k=>{const s=Math.sin(k*43.47+15.3)*9731.61;return s-Math.floor(s)}
export function createSamsonContact226(scene,jaw,hand,hill,opts={}){
 const p=new Float32Array(N*3),c=new Float32Array(N*4),geo=new T.BufferGeometry()
 const attr=(a,n)=>new T.BufferAttribute(a,n).setUsage(T.DynamicDrawUsage)
 geo.setAttribute('position',attr(p,3));geo.setAttribute('color',attr(c,4));geo.setDrawRange(0,0)
 const m=new T.MeshBasicMaterial({color:0xffffff,vertexColors:true,transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,toneMapped:false})
 const mesh=new T.Mesh(geo,m);mesh.name='226 / Samson tooth arc and fracture atmosphere';mesh.userData.nonSolid=true;mesh.frustumCulled=false;mesh.renderOrder=4;scene.add(mesh)
 const reduced=opts.reduced??(typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches)
 const tmp=new T.Vector3(),handPos=new T.Vector3(),tip=new T.Vector3(),V=()=>new T.Vector3()
 const tape=Array.from({length:13},()=>({near:V(),far:V(),time:-5})),contact=V();let count=0,head=0,n=0,last=-1,matched=false,k=-1,groundCount=0
 // Authored tooth with the largest radius from actual grip, measured once in bind pose.
 hand.getWorldPosition(handPos);let best=-1,edge=null,edgeLocal=V();jaw.traverse(o=>{if(!o.isMesh||!o.geometry.attributes.position)return;const a=o.geometry.attributes.position;for(let i=0;i<a.count;i++){tmp.fromBufferAttribute(a,i);o.localToWorld(tmp);const r=tmp.distanceToSquared(handPos);if(best<r){best=r;edge=o;edgeLocal.fromBufferAttribute(a,i)}}})
 function pt(x,y,z,clr,a){if(n>=N)return;const i=n*3,j=n*4;p[i]=x;p[i+1]=y;p[i+2]=z;c[j]=clr[0];c[j+1]=clr[1];c[j+2]=clr[2];c[j+3]=sat(a);n++}
 function tapePt(v,clr,a){pt(v.x,v.y,v.z,clr,a)}
 // Two-dimensional soft shoulders with an irregular contour, stacked in world depth.
 function puff(x,y,z,w,h,a,seed,ink){
  const rightX=.77,rightZ=-.64,ph=rng(seed)*TAU,L=7;
  for(let j=0;j<L;j++){const a1=ph+TAU*j/L,a2=ph+TAU*(j+1)/L,ra=.83+.25*rng(seed+j%L),rb=.83+.25*rng(seed+(j+1)%L),dx=w*Math.cos(a1)*ra,dy=h*Math.sin(a1)*ra,ex=w*Math.cos(a2)*rb,ey=h*Math.sin(a2)*rb;
   pt(x,y,z,ink,a);pt(x+dx*rightX,y+dy,z+dx*rightZ,ink,0);pt(x+ex*rightX,y+ey,z+ex*rightZ,ink,0)}
 }
 function chips(q,age,count,mode,idx,span,duration){if(age<0||age>=duration)return
  const u=sat(age/duration),fade=sat((1-u)*3),seed=31+idx*47,wood=mode==='wood',stone=mode==='stone',bite=!(wood||stone);
  for(let i=0;i<count;i++){const r=rng(i+seed),b=rng(i+seed+71),a=TAU*(i*.6180339+r*.16),horiz=span*(.25+.76*r)*(1-(1-u)**2),dx=Math.cos(a),dz=Math.sin(a),x=q.x+dx*horiz,z=q.z+dz*horiz,ground=hill(x,z),y=Math.max(ground+.03,q.y+(ground+.03-q.y)*u+4*u*(1-u)*(.20+(wood?.35:stone?.48:.28)*b));
   const mul=(.6+.6*r)*fade,half=(bite?.074:wood?.14:.083)*mul,w=(wood?.020:.035)*mul,angle=i*1.7+(i%2===0?1:-1)*u*(wood?3.8:5.4),rx=half*Math.cos(angle)*.78,ry=half*Math.sin(angle),rz=half*Math.cos(angle)*-.63;
   const ink=bite?(i%4===0?palette.cut:mode==='boss'?palette.scale:i%3===0?palette.leaf:palette.bark):wood?(i%7===0?palette.iron:palette.wood):(i%3?palette.cream:palette.earth);
   pt(x-rx,y-ry,z-rz,ink,fade);pt(x+rx,y+ry,z+rz,ink,fade);pt(x+dz*w,y+w,z-dx*w,ink,.87*fade);}
 }
 function compression(q,age,idx,wood){if(age<0||age>.57)return;groundCount++;
  const u=age/.57,e=1-(1-u)**2,fade=(1-u)**1.18*Math.min(1,u*27),scale=wood?.83:1;
  for(let j=0;j<(reduced?5:12);j++){const r=rng(j+idx*33+11),a=j*2.40+idx*.91,dist=(.05+e*(.75+.33*r))*scale,x=q.x+Math.cos(a)*dist,z=q.z+Math.sin(a)*dist,y=hill(x,z)+(.085+.38*Math.sin(Math.PI*u)*(.5+r));puff(x,y,z,(.29+.35*u)*(.73+.55*r)*scale,(.14+.22*u)*(.72+.55*r),fade*(wood?.58:.72),j+idx,wood?palette.earth:j%3===0?palette.earth:palette.cream)}
  chips(q,age,reduced?6:14,wood?'wood':'stone',idx,wood?.90:1.0,.48)
 }
 function reset(){n=count=head=0;k=-1;last=-1;matched=false;groundCount=0;mesh.visible=false;geo.setDrawRange(0,0)}
 function frame(t,a){if(!a){reset();return}
  if(t<last-1e-6||a.kind!==k){reset();k=a.kind}
  n=groundCount=0;
  if(a.kind===0){
   if(edge&&t>=.55&&t<=.867&&t>last+1e-5){
    hand.getWorldPosition(handPos);tip.copy(edgeLocal);edge.localToWorld(tip);
    const v=tape[head];v.far.copy(tip);v.near.lerpVectors(handPos,tip,.57);v.time=t;head=(head+1)%tape.length;count=Math.min(tape.length,count+1)}
   if(!reduced&&t>.63&&t<.95){const oldest=(head-count+tape.length)%tape.length;for(let i=1;i<count;i++){
    const p=tape[(oldest+i-1)%tape.length],q=tape[(oldest+i)%tape.length];
    const aa=sat(1-(t-p.time)/.115)*.50,ab=sat(1-(t-q.time)/.115)*.50;if(ab===0)continue;
    tapePt(p.far,palette.bone,aa);tapePt(p.near,palette.cut,0);tapePt(q.far,palette.bone,ab);
    tapePt(p.near,palette.cut,0);tapePt(q.near,palette.cut,0);tapePt(q.far,palette.bone,ab);}}
   if(t>=a.contact&&!matched){const hit=a.enemy.plantImpact223?.(tmp);if(hit)contact.copy(hit);else contact.copy(a.center).y+=a.enemy.castHeight;matched=true}
   if(matched){const age=t-a.contact;chips(contact,age,reduced?5:11,a.enemy.boss224?'boss':'plant',1,.78,.34);
    if(age>=0&&age<.137){const u=age/.137,f=(1-u)**1.65;const x=contact.x,y=contact.y,z=contact.z;
     puff(x,y,z,.16+.24*u,.14+.12*u,.84*f,6,palette.cut);
     // Irregular tooth-sized strike splinters, placed ON the registered skin
     // and not on the floor. No star sprite, screen flash, or pre-emptive hit.
     for(let j=0;j<(reduced?2:4);j++){const r=[-.57,.54,-.31,.30][j],h=[.31,.48,-.21,-.19][j],len=(.59+.54*u),bx=.77*r*len,bz=-.64*r*len,wide=(.04+.025*(j===0))*f,dx=.77*wide,dz=-.64*wide;
      pt(x-dx,y+.01,z-dz,palette.bone,.82*f);pt(x+dx,y-.025,z+dz,palette.wood,.75*f);pt(x+bx,y+h*len,z+bz,palette.cut,.33*f)}
    }}
  } else if(a.kind===1){const e=a.pillars;if(e)for(let i=0;i<e.floors.length;i++){const f=e.floors[i];compression(f.contact,t-a.contact-f.delay,i,false)}}
  else {const f=a.gate?.floor;if(f)compression(f.contact,t-a.contact-.145,2,true)}
  last=t;geo.setDrawRange(0,n);mesh.visible=n>0;if(n)for(const a of [geo.attributes.position,geo.attributes.color]){a.clearUpdateRanges();a.addUpdateRange(0,n*a.itemSize);a.needsUpdate=true}
 }
 reset();return {frame,clear:reset,mesh,tipAt(out){return edge?edge.localToWorld(out.copy(edgeLocal)):hand.getWorldPosition(out)},metrics:()=>({vertices:n,budget:N,groundCount,matched,point:contact.toArray(),role:k}),dispose(){reset();mesh.removeFromParent();geo.dispose();m.dispose()}}
}
