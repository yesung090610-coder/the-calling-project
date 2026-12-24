// Original game-only masonry and timber surfaces. Small deterministic tiles,
// baked once in memory: no media fetch, no canvas and no shader recompilation.
import * as T from 'three'
const tau=Math.PI*2,sat=x=>Math.max(0,Math.min(1,x)),fract=x=>x-Math.floor(x)
const hash=(x,y)=>fract(Math.sin(x*127.1+y*311.7)*43758.5453)
const mix=(a,b,t)=>a+(b-a)*t
function noise(x,y){const ix=Math.floor(x),iy=Math.floor(y),u=fract(x),v=fract(y),sx=u*u*(3-2*u),sy=v*v*(3-2*v);return mix(mix(hash(ix,iy),hash(ix+1,iy),sx),mix(hash(ix,iy+1),hash(ix+1,iy+1),sx),sy)}
const cache={}
export function craftMap226(type){
 if(cache[type])return cache[type];const W=128,H=192,data=new Uint8Array(W*H*4)
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  const u=x/W,v=y/H,n=noise(u*5.6,v*7.4),p=noise(u*40,v*32),grain=hash(x,y),j=(y*W+x)*4;let r,g,b
  if(type==='cedar'){
   const kn=(u-.47)**2/.026+(v-.56)**2/.039,knot=Math.exp(-kn*1.27),warp=.045*Math.sin(v*tau+.8)+.024*Math.sin(v*13.4+u*8.4)+.115*knot*Math.sin(v*17.7);
   const long=u+warp,heart=.5+.5*Math.sin(tau*(long*3.75+.33*n)),fiber=Math.abs(Math.sin(tau*(long*17+.24*n+.27*heart))),
    deep=Math.exp(-34*fiber*fiber),pore=grain>.93?.065:0,pith=Math.exp(-kn*8.9),k=.77+.19*heart+.09*n-.15*deep-.20*pith-.07*knot+.05*p-pore;
   r=251*k+3;g=231*k+4;b=204*k+2
  }else{
   const bedding=.5+.5*Math.sin(v*79+u*.65+n*4),vein=Math.exp(-17*(Math.sin(v*24+n*3.2+u*4))**2),pit=grain>.978&&p>.52?.19:0;
   const k=.83+.085*n+.058*p+.03*bedding+.033*grain-.077*vein-pit;r=250*k+2;g=240*k+2;b=219*k+2
  }
  data[j]=Math.max(0,Math.min(255,r));data[j+1]=Math.max(0,Math.min(255,g));data[j+2]=Math.max(0,Math.min(255,b));data[j+3]=255
 }
 const tex=new T.DataTexture(data,W,H,T.RGBAFormat);tex.name='Samson 226 / '+type;tex.colorSpace=T.SRGBColorSpace;tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.generateMipmaps=true;tex.minFilter=T.LinearMipmapLinearFilter;tex.magFilter=T.LinearFilter;tex.needsUpdate=true;cache[type]=tex;return tex
}
export function shaftRadius226(theta,y,H,radius){
 const beds=[-1.14,-.46,.23,.98],bed=Math.min(...beds.map(b=>Math.abs(y-b))),cut=sat(1-bed/.043),flute=.5+.5*Math.cos(8*theta),wear=.0034*Math.sin(theta*3+y*4)+.0018*Math.sin(theta*9-y*5);
 const cap=sat((Math.abs(y)-(H-.32))/.32),lip=cap*cap*(3-2*cap),reed=Math.abs(Math.cos(4*theta)),bud=sat((cap-.20)/.80)*reed;
 return Math.min(.397,radius*(1-.08*(y+H)/(2*H))*(1-.087*flute**2-.045*cut+.31*lip+.043*bud)+wear);
}
// Constant outer envelope; the flutes/cut beds recede INTO the approved shaft.
// The authored drum joints cut continuous shadow grooves, not extra bright rings.
export function shaft226(radius,length){
 const pos=[],norm=[],uv=[],color=[],idx=[],N=32,c=new T.Color(),H=(length-.35)*.5,ys=[-H,H]
 for(const s of [-1,1])for(const gap of [.045,.105,.24,.33])ys.push(s*(H-gap))
 for(let y=-H+.12;y<H-.08;y+=.16)ys.push(y)
 const beds=[-1.14,-.46,.23,.98];for(const y of beds)for(const o of [-.045,-.020,.011,.046])ys.push(y+o);ys.sort((a,b)=>a-b)
 for(let j=0;j<ys.length;j++)for(let i=0;i<=N;i++){
  const theta=tau*i/N,y=ys[j],bed=Math.min(...beds.map(b=>Math.abs(y-b))),cut=Math.max(0,1-bed/.043),flute=.5+.5*Math.cos(8*theta),wear=(.0034*Math.sin(theta*3+y*4)+.0018*Math.sin(theta*9-y*5));
  // The flaring bell is carved from the same shaft. It never exceeds the
  // original square cap's envelope or changes either extreme impact socket.
  const cap=sat((Math.abs(y)-(H-.32))/.32),lip=cap*cap*(3-2*cap),reed=Math.abs(Math.cos(4*theta)),bud=Math.max(0,(cap-.20)/.80)*reed;
  const rv=shaftRadius226(theta,y,H,radius);
  pos.push(Math.cos(theta)*rv,y,Math.sin(theta)*rv);uv.push(i/N,(y+H)/(2*H));
  const groove=lip*(1-reed)**2,course=[.99,.84,1.03,.88,1.04][beds.filter(b=>y>b).length];c.setRGB(.73,.57,.385);c.multiplyScalar(course*(.78+.26*(1-flute)+.035*Math.sin(theta*9+y*6.3))*(1-.59*cut)*(1-.32*groove));color.push(c.r,c.g,c.b)
  if(j<ys.length-1&&i<N){const a=j*(N+1)+i,b=a+N+1;idx.push(a,b,a+1,b,b+1,a+1)}
 }
 const g=new T.BufferGeometry();g.name='Samson 226 / recessed flutes and horizontal stone courses';g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setAttribute('color',new T.Float32BufferAttribute(color,3));g.setIndex(idx);g.computeVertexNormals();return g
}
export function localUv226(geo){
 const a=geo.attributes.position,n=geo.attributes.normal,uv=[]
 for(let i=0;i<a.count;i++){const x=a.getX(i),y=a.getY(i),z=a.getZ(i);
  if(Math.abs(n.getY(i))>.8)uv.push(x*1.3+.5,z*1.3+.5);else uv.push(.5+Math.atan2(z,x)/tau,(y+1.79)/3.58)}
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));return geo
}
