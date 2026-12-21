// Software preview for browsers without WebGL2. Private format contract: this single
// self-contained, validated Moses GLB, rotation clips, RGB textures and rigid staff.
// A capped orthographic z-buffer, not an image sequence. No full scene engine, no
// remote decoders; only the selected preview owns a canvas and animation loop.
const unit=[0,0,0,1],zero=[0,0,0],one=[1,1,1],saturate=(a,l,h)=>Math.max(l,Math.min(h,a))
let assetPromise
function mul(o,a,b){for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o}
function compose(o,t,q,s){
 const [x,y,z,w]=q,[a,b,c]=s
 o[0]=(1-2*(y*y+z*z))*a;o[1]=2*(x*y+w*z)*a;o[2]=2*(x*z-w*y)*a;o[3]=0
 o[4]=2*(x*y-w*z)*b;o[5]=(1-2*(x*x+z*z))*b;o[6]=2*(y*z+w*x)*b;o[7]=0
 o[8]=2*(x*z+w*y)*c;o[9]=2*(y*z-w*x)*c;o[10]=(1-2*(x*x+y*y))*c;o[11]=0
 o[12]=t[0];o[13]=t[1];o[14]=t[2];o[15]=1;return o
}
async function load(src){
 const abort=new AbortController(),timer=setTimeout(()=>abort.abort(),14000)
 let b
 try{
  const r=await fetch(src,{credentials:'same-origin',signal:abort.signal});if(!r.ok)throw Error('model unavailable')
  b=await r.arrayBuffer()
 }finally{clearTimeout(timer)}
 const v=new DataView(b),n=v.getUint32(12,true),base=28+n
 const g=JSON.parse(new TextDecoder().decode(new Uint8Array(b,20,n))),types={5126:Float32Array,5125:Uint32Array,5123:Uint16Array,5121:Uint8Array},dims={VEC2:2,VEC3:3,VEC4:4,SCALAR:1,MAT4:16}
 const attr=i=>{const a=g.accessors[i],bv=g.bufferViews[a.bufferView],C=types[a.componentType];if(!C||bv.byteStride||a.sparse)throw Error('unsupported accessor');return new C(b,base+(bv.byteOffset||0)+(a.byteOffset||0),a.count*dims[a.type])}
 const image=g.images[0],bv=g.bufferViews[image.bufferView],blob=new Blob([new Uint8Array(b,base+(bv.byteOffset||0),bv.byteLength)],{type:image.mimeType})
 const u=URL.createObjectURL(blob),im=new Image(),c=document.createElement('canvas');let tex,decodeTimer
 try{
  // WebKit can reject decode() for a blob URL even though normal image load
  // succeeds. Fall back to the load event, retaining the URL through drawing.
  const loaded=new Promise((ok,bad)=>{im.onload=ok;im.onerror=bad});loaded.catch(()=>{})
  im.src=u
  const decode=typeof im.decode==='function'?im.decode().catch(()=>loaded):loaded
  const limit=new Promise((_,bad)=>{decodeTimer=setTimeout(()=>bad(Error('skin decode timeout')),6000)})
  await Promise.race([decode,limit])
  if(!im.naturalWidth||!im.naturalHeight)throw Error('empty skin')
  c.width=Math.min(1024,im.naturalWidth);c.height=Math.min(1024,im.naturalHeight)
  const ct=c.getContext('2d',{willReadFrequently:true});ct.drawImage(im,0,0,c.width,c.height)
  tex=ct.getImageData(0,0,c.width,c.height)
 }finally{clearTimeout(decodeTimer);im.onload=im.onerror=null;URL.revokeObjectURL(u)}
 const prim=[]
 for(let i=0;i<g.nodes.length;i++){const nd=g.nodes[i];if(nd.mesh==null)continue
  for(const p of g.meshes[nd.mesh].primitives){const a=p.attributes,m=g.materials[p.material].pbrMetallicRoughness,cl=(m.baseColorFactor||[1,1,1]).slice(0,3).map(f=>Math.round(255*Math.pow(f,1/2.2)))
   prim.push({node:i,pos:attr(a.POSITION),uv:a.TEXCOORD_0==null?null:attr(a.TEXCOORD_0),joints:a.JOINTS_0==null?null:attr(a.JOINTS_0),weights:a.WEIGHTS_0==null?null:attr(a.WEIGHTS_0),indices:attr(p.indices),cl})
  }
 }
 const skin=g.skins[0],ib=attr(skin.inverseBindMatrices),clips={}
 for(const a of g.animations){const tracks=a.channels.map(ch=>{if(!['rotation','translation'].includes(ch.target.path))throw Error('unexpected track');const s=a.samplers[ch.sampler];return {move:ch.target.path==='translation',node:ch.target.node,t:attr(s.input),q:attr(s.output)}})
  clips[a.name]={tracks,end:Math.max(...tracks.map(t=>t.t.at(-1)))}
 }
 return {g,prim,ib,skin,clips,tex}
}
const mat=()=>new Float32Array(16)
function renderer(data,canvas,battle=false){
 const {g,prim,skin,ib,tex}=data,ctx=canvas.getContext('2d',{alpha:true}),world=g.nodes.map(mat),local=g.nodes.map(mat),jmat=skin.joints.map(mat),points=prim.map(p=>new Float32Array(p.pos.length))
 const rest=g.nodes.map(n=>new Float32Array(n.rotation||unit)),qr=rest.map(v=>v.slice()),iby=skin.joints.map((_,i)=>ib.subarray(i*16,i*16+16))
 let rgba,depth,width=0,height=0,tip={x:0,y:0}
 const offset=new Float32Array(3)
 function pose(clip,t){
  let moved=-1
  for(let i=0;i<qr.length;i++)qr[i].set(rest[i])
  for(const tr of clip.tracks){
   let k=0;while(k<tr.t.length-2&&tr.t[k+1]<t)k++;const j=Math.min(k+1,tr.t.length-1),d=tr.t[j]-tr.t[k],s=d?saturate((t-tr.t[k])/d,0,1):0
   if(tr.move){
    moved=tr.node
    for(let c=0;c<3;c++)offset[c]=(1-s)*tr.q[3*k+c]+s*tr.q[3*j+c]
    continue
   }
   let dot=0;for(let c=0;c<4;c++)dot+=tr.q[4*k+c]*tr.q[4*j+c]
   let q=qr[tr.node],sg=dot<0?-1:1,nm=0;for(let c=0;c<4;c++){const x=(1-s)*tr.q[4*k+c]+sg*s*tr.q[4*j+c];q[c]=x;nm+=x*x}
   nm=Math.sqrt(nm)||1;for(let c=0;c<4;c++)q[c]/=nm
  }
  function walk(i,parent){const nd=g.nodes[i],l=local[i],w=world[i];compose(l,i===moved?offset:nd.translation||zero,qr[i],nd.scale||one);if(parent)mul(w,parent,l);else w.set(l);for(const ch of nd.children||[])walk(ch,w)}
  for(const i of g.scenes[g.scene||0].nodes)walk(i,null)
  for(let i=0;i<skin.joints.length;i++)mul(jmat[i],world[skin.joints[i]],iby[i])
 }
 return {get tip(){return tip},draw(clip,t,yaw,pitch){
  const cssw=canvas.clientWidth,cssh=canvas.clientHeight;if(!cssw||!cssh)return false
  const dpr=battle?Math.min(1.65,devicePixelRatio||1,185/cssw,190/cssh):Math.min(1.45,devicePixelRatio||1,360/cssw,440/cssh)
  const w=Math.max(2,Math.round(cssw*dpr)),h=Math.max(2,Math.round(cssh*dpr))
  if(w!==width||h!==height){canvas.width=width=w;canvas.height=height=h;rgba=ctx.createImageData(w,h);depth=new Float32Array(w*h)}
  const out=rgba.data,tx=tex.data,tw=tex.width,th=tex.height;out.fill(0);depth.fill(-Infinity);pose(clip,t)
  const sy=Math.sin(yaw),cy=Math.cos(yaw),sp=Math.sin(pitch),cp=Math.cos(pitch),zscale=battle?Math.min(h/2.66,w/2.18):Math.min(h/2.64,w/2.46),cx=w*(battle?.46:.45),midY=h*(battle?.525:.52)
  for(let pi=0;pi<prim.length;pi++){const p=prim[pi],pj=points[pi],a=p.pos,js=p.joints,ws=p.weights,wm=world[p.node]
   for(let j=0,q=0;j<a.length;j+=3,q+=4){
    const x=a[j],y=a[j+1],z=a[j+2];let X=0,Y=0,Z=0
    if(js){for(let k=0;k<4;k++){const wt=ws[q+k];if(wt<=0)continue;const M=jmat[js[q+k]];X+=wt*(M[0]*x+M[4]*y+M[8]*z+M[12]);Y+=wt*(M[1]*x+M[5]*y+M[9]*z+M[13]);Z+=wt*(M[2]*x+M[6]*y+M[10]*z+M[14])}}
    else{X=wm[0]*x+wm[4]*y+wm[8]*z+wm[12];Y=wm[1]*x+wm[5]*y+wm[9]*z+wm[13];Z=wm[2]*x+wm[6]*y+wm[10]*z+wm[14]}
    const dx=X-.04,dy=Y-1.19,zr=dx*sy+Z*cy;pj[j]=cx+(dx*cy-Z*sy)*zscale;pj[j+1]=midY-(dy*cp-zr*sp)*zscale;pj[j+2]=(zr*cp+dy*sp)*zscale
   }
   if(pi===1){const I=[190*3,191*3,201*3];tip={x:I.reduce((s,i)=>s+pj[i],0)/(3*dpr),y:I.reduce((s,i)=>s+pj[i+1],0)/(3*dpr)}}
   const ix=p.indices,uv=p.uv,col=p.cl
   for(let k=0;k<ix.length;k+=3){
    const A=ix[k]*3,B=ix[k+1]*3,C=ix[k+2]*3,ax=pj[A],ay=pj[A+1],az=pj[A+2],abx=pj[B]-ax,aby=pj[B+1]-ay,abz=pj[B+2]-az,acx=pj[C]-ax,acy=pj[C+1]-ay,acz=pj[C+2]-az,det=abx*acy-aby*acx
    if(Math.abs(det)<.008)continue
    const left=Math.max(0,Math.ceil(Math.min(ax,ax+abx,ax+acx)-.5)),right=Math.min(w-1,Math.floor(Math.max(ax,ax+abx,ax+acx)-.5)),top=Math.max(0,Math.ceil(Math.min(ay,ay+aby,ay+acy)-.5)),bot=Math.min(h-1,Math.floor(Math.max(ay,ay+aby,ay+acy)-.5))
    if(left>right||top>bot)continue
    const inv=1/det,b1=acy*inv,b2=-acx*inv,c1=-aby*inv,c2=abx*inv
    let u0=0,v0=0,ub=0,vb=0,uc=0,vc=0
    if(uv){const i=2*ix[k],j=2*ix[k+1],z=2*ix[k+2];u0=uv[i];v0=uv[i+1];ub=uv[j]-u0;vb=uv[j+1]-v0;uc=uv[z]-u0;vc=uv[z+1]-v0}
    const nx=aby*acz-abz*acy,ny=abz*acx-abx*acz,nz=det,face=nz<0?-1:1,norm=Math.sqrt(nx*nx+ny*ny+nz*nz)||1
    const lit=.815+.225*Math.max(0,face*(-.25*nx-.6*ny+.72*nz)/norm)
    for(let yy=top;yy<=bot;yy++){let b=(left+.5-ax)*b1+(yy+.5-ay)*b2,c=(left+.5-ax)*c1+(yy+.5-ay)*c2
     for(let xx=left;xx<=right;xx++,b+=b1,c+=c1){if(b<0||c<0||b+c>1)continue;const at=yy*w+xx,Z=az+b*abz+c*acz;if(Z<depth[at])continue;depth[at]=Z;const d=at*4
      if(uv){const su=saturate((u0+b*ub+c*uc)*(tw-1),0,tw-1.001),sv=saturate((v0+b*vb+c*vc)*(th-1),0,th-1.001),tu=su|0,tv=sv|0,fx=su-tu,fy=sv-tv,pix=(tv*tw+tu)*4,down=pix+tw*4
       for(let ch=0;ch<3;ch++)out[d+ch]=lit*((tx[pix+ch]+fx*(tx[pix+4+ch]-tx[pix+ch]))*(1-fy)+(tx[down+ch]+fx*(tx[down+4+ch]-tx[down+ch]))*fy)}
      else{out[d]=col[0]*lit;out[d+1]=col[1]*lit;out[d+2]=col[2]*lit}out[d+3]=255
     }
    }
   }
  }ctx.putImageData(rgba,0,0);return true
 }}
}
function getMoses143(){
 if(!assetPromise)assetPromise=load('/mosesCast143.glb?v=150').catch(e=>{assetPromise=null;throw e})
 return assetPromise
}
export async function lightActor(host,clipName,pace,reduced,ready,fail){
 const data=await getMoses143();if(!host.isConnected)return null
 const clip=data.clips[clipName];if(!clip)throw Error('missing motion')
 const canvas=document.createElement('canvas');canvas.className='mosesGL143';canvas.setAttribute('role','img');canvas.setAttribute('aria-label','모세 3D 모형, 좌우 방향키나 드래그로 회전');canvas.tabIndex=0;host.append(canvas)
 const render=renderer(data,canvas),start=performance.now();let yaw=-.64,pitch=.115,id=0,last=-Infinity,t=0,dirty=true,closed=false
 function draw(ms){if(closed||!canvas.isConnected)return;const next=reduced?0:Math.min(clip.end,(ms-start)/1000*pace),change=next!==t
  if((dirty||change)&&(next===clip.end||ms-last>1000/30-1)){try{t=next;if(render.draw(clip,t,yaw,pitch)){dirty=false;last=ms;canvas.dataset.seconds=t.toFixed(3)}}catch{closed=true;fail();return}}
  if(next<clip.end&&!reduced||dirty)id=requestAnimationFrame(draw)
 }
 function touch(){if(closed)return;dirty=true;cancelAnimationFrame(id);id=requestAnimationFrame(draw)}
 let drag=null
 canvas.onpointerdown=e=>{drag=[e.clientX,e.clientY,yaw,pitch];canvas.setPointerCapture(e.pointerId)}
 canvas.onpointermove=e=>{if(!drag)return;yaw=drag[2]-(e.clientX-drag[0])*.014;pitch=saturate(drag[3]+(e.clientY-drag[1])*.007,-.32,.62);touch()}
 canvas.onpointerup=canvas.onpointercancel=()=>{drag=null}
 canvas.onkeydown=e=>{if(!['ArrowLeft','ArrowRight'].includes(e.key))return;e.preventDefault();yaw+=e.key==='ArrowRight'?.20:-.20;touch()}
 const ro=new ResizeObserver(touch);ro.observe(host);canvas.dataset.clip=clipName;canvas.dataset.duration=String(clip.end);canvas.dataset.pace=String(pace)
 const ctl={get tip(){return render.tip},canvas,dispose(){closed=true;ro.disconnect();cancelAnimationFrame(id);canvas.remove()}}
 if(!render.draw(clip,0,yaw,pitch)){ctl.dispose();throw Error('zero canvas')}
 ready(ctl);id=requestAnimationFrame(draw);return ctl
}

// A single battle-sized CPU surface per active fight. It draws only on mount,
 // resize, or its visible casting frames; there is no idle/battle background loop.
export async function mosesBattleFactory144(){
 const data=await getMoses143(),idle=data.clips.Moses_Staff
 return ()=>{
  const canvas=document.createElement('canvas');canvas.dataset.renderer144='skinned-glb'
  const render=renderer(data,canvas,true),yaw=-.64,pitch=.115
  let slot,raf=0,clip=idle,t=0,last=0,measured=0,sum=0,peak=0
  const paint=()=>{
   const before=performance.now()
   if(!render.draw(clip,t,yaw,pitch))return false
   const elapsed=performance.now()-before;measured++;sum+=elapsed;peak=Math.max(peak,elapsed)
   canvas.dataset.frame144=t.toFixed(3);canvas.dataset.renderMean144=(sum/measured).toFixed(2);canvas.dataset.renderMax144=peak.toFixed(2);canvas.dataset.frames144=String(measured)
   return true
  }
  function reset(){
   cancelAnimationFrame(raf);raf=0;canvas.getAnimations?.().forEach(v=>v.cancel());clip=idle;t=0;canvas.dataset.clip144='idle'
   delete canvas.dataset.pace144;delete canvas.dataset.impact144
  }
  const visible=()=>{if(!document.hidden&&canvas.isConnected&&canvas.dataset.clip144==='idle')paint()}
  return {
   canvas,get tip(){return render.tip},
   mount(host){reset();slot?.remove();slot=host;slot.append(canvas);document.removeEventListener('visibilitychange',visible);document.addEventListener('visibilitychange',visible)},
   redraw:paint,
   play(name,pace,opt){
    reset();clip=data.clips[name];canvas.dataset.clip144=opt.basic?'basic':opt.assist?'assist':name;canvas.dataset.pace144=String(pace);canvas.dataset.impact144=String(opt.impact)
    const start=performance.now(),end=opt.basic||opt.assist?opt.impact+(opt.basic?210:380):clip.end*1000
    last=start-40
    function frame(now){
     raf=0;if(!canvas.isConnected||document.hidden){reset();return}
     const elapsed=Math.min(end,(now-start)*pace)
     if(now-last>=1000/30-1||elapsed>=end){
      last=now
      t=opt.basic||opt.assist?(elapsed<=opt.impact?1.58*saturate(elapsed/opt.impact,0,1):1.58+(clip.end-1.58)*saturate((elapsed-opt.impact)/(end-opt.impact),0,1)):elapsed/1000
      try{paint()}catch{reset();opt.fail?.();return}
     }
     if(elapsed<end)raf=requestAnimationFrame(frame)
     else{reset();paint()}
    }
    raf=requestAnimationFrame(frame)
   },
   dispose(){reset();document.removeEventListener('visibilitychange',visible);slot?.remove();slot=null}
  }
 }
}
