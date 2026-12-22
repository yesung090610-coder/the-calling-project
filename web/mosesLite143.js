// Battle and preview share one skinned GLB, animation clock and orthographic camera.
// WebGL2 skinning and contour pass with a bounded software rasterizer on context loss.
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
   prim.push({node:i,pos:attr(a.POSITION),norm:attr(a.NORMAL),uv:a.TEXCOORD_0==null?null:attr(a.TEXCOORD_0),joints:a.JOINTS_0==null?null:attr(a.JOINTS_0),weights:a.WEIGHTS_0==null?null:attr(a.WEIGHTS_0),indices:attr(p.indices),cl})
  }
 }
 const skin=g.skins[0],ib=attr(skin.inverseBindMatrices),clips={}
 const decodeClip=a=>{const tracks=a.channels.map(ch=>{if(!['rotation','translation'].includes(ch.target.path))throw Error('unexpected track');const s=a.samplers[ch.sampler];return {move:ch.target.path==='translation',node:ch.target.node,t:attr(s.input),q:attr(s.output)}})
  return {tracks,end:Math.max(...tracks.map(t=>t.t.at(-1)))}
 }
 for(const a of g.animations)clips[a.name]=decodeClip(a);
 const assist=g.extras?.assistStaff158?decodeClip(g.extras.assistStaff158):clips.Moses_Staff
 return {g,prim,ib,skin,clips,tex,assist}
}
const mat=()=>new Float32Array(16)
// Same matrices and camera as the software path, including the rigid staff.
const skinVS152=`#version 300 es
precision highp float;
layout(location=0) in vec3 pos;
layout(location=1) in vec3 normal;
layout(location=2) in vec2 uv;
layout(location=3) in vec4 joints;
layout(location=4) in vec4 weights;
layout(std140) uniform Rig {mat4 bones[72];};
uniform mat4 prop;
uniform bool body;
uniform vec4 angle,screen;
out vec3 N;
out vec2 texUV;
vec3 view(vec3 v){
 float z=v.x*angle.x+v.z*angle.y;
 return vec3(v.x*angle.y-v.z*angle.x,v.y*angle.w-z*angle.z,z*angle.w+v.y*angle.z);
}
void main(){
 mat4 skin=prop;
 if(body){
  ivec4 j=ivec4(joints);
  skin=bones[j.x]*weights.x+bones[j.y]*weights.y+bones[j.z]*weights.z+bones[j.w]*weights.w;
 }
 vec3 p=view((skin*vec4(pos,1.)).xyz-vec3(.04,1.19,0.));
 gl_Position=vec4(p.xy*screen.xy+screen.zw,-p.z*.25,1.);
 N=view(mat3(skin)*normal);
 texUV=uv;
}`
const paintFS152=`#version 300 es
precision highp float;
in vec3 N;
in vec2 texUV;
uniform sampler2D albedo;
uniform vec3 wood;
uniform bool body;
out vec4 color;
void main(){
 vec3 n=normalize(N);
 vec3 base=body?texture(albedo,texUV).rgb:wood;
 float l=dot(n,normalize(vec3(.42,.76,.54)));
 float w=max(.045,.55*fwidth(l));
 float halfLight=smoothstep(-.18-w,-.18+w,l);
 float sun=smoothstep(.47-w,.47+w,l);
 vec3 tint=mix(vec3(.70,.66,.78),vec3(.97,.94,.97),halfLight);
 tint=mix(tint,vec3(1.12,1.075,1.015),sun);
 float rim=smoothstep(.54,.90,1.-abs(n.z))*smoothstep(-.27,.64,n.y+.42*n.x);
 float gray=dot(base,vec3(.299,.587,.114));
 vec3 paint=mix(vec3(gray),base,1.12)*tint+vec3(.045,.032,.028);
 color=vec4(paint+vec3(1.,.78,.43)*rim*(body?.33:.48),1.);
}`
const edgeVS152=`#version 300 es
out vec2 coord;
void main(){
 coord=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));
 gl_Position=vec4(coord*2.-1.,0.,1.);
}`
const edgeFS152=`#version 300 es
precision highp float;
uniform sampler2D scene;
uniform vec2 stepSize;
in vec2 coord;
out vec4 color;
void main(){
 vec4 p=texture(scene,coord);
 float cover=p.a;
 for(int i=0;i<8;i++){
  float a=float(i)*.78539816;
  cover=max(cover,texture(scene,coord+stepSize*vec2(cos(a),sin(a))).a);
 }
 // MSAA resolves against transparent black. Keep output premultiplied.
 float ink=max(0.,cover-p.a)*.92;
 color=vec4(p.rgb+ink*vec3(.155,.080,.090),p.a+ink);
}`
function toon152(data){
 const surface=document.createElement('canvas')
 const gl=surface.getContext('webgl2',{alpha:true,antialias:true,premultipliedAlpha:true,depth:true})
 if(!gl)return null
 const dispose=()=>gl.getExtension('WEBGL_lose_context')?.loseContext()
 try{
  function program(vs,fs){
   const p=gl.createProgram()
   for(const [type,src] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){
    const shader=gl.createShader(type)
    gl.shaderSource(shader,src);gl.compileShader(shader)
    if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader))
    gl.attachShader(p,shader);gl.deleteShader(shader)
   }
   gl.linkProgram(p)
   if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p))
   return p
  }
  const model=program(skinVS152,paintFS152),edge=program(edgeVS152,edgeFS152)
  const u=Object.fromEntries(['prop','body','wood','angle','screen'].map(k=>[k,gl.getUniformLocation(model,k)]))
  const step=gl.getUniformLocation(edge,'stepSize')
  const palette=new Float32Array(72*16),ubo=gl.createBuffer()
  gl.bindBuffer(gl.UNIFORM_BUFFER,ubo);gl.bufferData(gl.UNIFORM_BUFFER,palette.byteLength,gl.DYNAMIC_DRAW)
  gl.uniformBlockBinding(model,gl.getUniformBlockIndex(model,'Rig'),0)
  gl.bindBufferBase(gl.UNIFORM_BUFFER,0,ubo)
  const T=gl.TEXTURE_2D
  function texture(){
   const t=gl.createTexture();gl.bindTexture(T,t)
   for(const k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(T,k,gl.CLAMP_TO_EDGE)
   gl.texParameteri(T,gl.TEXTURE_MIN_FILTER,gl.LINEAR)
   return t
  }
  const scene=texture(),skin=texture()
  gl.texImage2D(T,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,data.tex)
  gl.generateMipmap(T);gl.texParameteri(T,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)
  const batches=data.prim.map(p=>{
   const vao=gl.createVertexArray();gl.bindVertexArray(vao)
   function attr(id,n,a){
    if(!a)return
    gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER,a instanceof Float32Array?a:Float32Array.from(a),gl.STATIC_DRAW)
    gl.enableVertexAttribArray(id);gl.vertexAttribPointer(id,n,gl.FLOAT,false,0,0)
   }
   attr(0,3,p.pos);attr(1,3,p.norm);attr(2,2,p.uv);attr(3,4,p.joints);attr(4,4,p.weights)
   gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer())
   gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,p.indices,gl.STATIC_DRAW)
   return {vao,p,type:[0,gl.UNSIGNED_BYTE,gl.UNSIGNED_SHORT,0,gl.UNSIGNED_INT][p.indices.BYTES_PER_ELEMENT],wood:p.cl.map(c=>c/255)}
  })
  gl.bindVertexArray(null)
  if(gl.getError()!==gl.NO_ERROR)throw Error('Moses GPU upload')
  let firstDraw=true
  return {dispose,draw(ctx,w,h,radius,world,jmat,sy,cy,sp,cp,zscale,cx,midY,visibleStaff=true){
   if(gl.isContextLost())throw Error('Moses context lost')
   if(surface.width!==w||surface.height!==h){
    surface.width=w;surface.height=h
    gl.bindTexture(T,scene);gl.texImage2D(T,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null)
   }
   gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
   gl.enable(gl.DEPTH_TEST);gl.useProgram(model)
   gl.uniform4f(u.angle,sy,cy,sp,cp);gl.uniform4f(u.screen,2*zscale/w,2*zscale/h,2*cx/w-1,1-2*midY/h)
   for(let i=0;i<jmat.length;i++)palette.set(jmat[i],16*i)
   gl.bindBuffer(gl.UNIFORM_BUFFER,ubo);gl.bufferSubData(gl.UNIFORM_BUFFER,0,palette)
   gl.bindTexture(T,skin)
   for(const {vao,p,type,wood} of batches){
    if(!visibleStaff&&!p.joints)continue
    gl.bindVertexArray(vao);gl.uniform1i(u.body,p.joints?1:0)
    gl.uniformMatrix4fv(u.prop,false,world[p.node]);gl.uniform3fv(u.wood,wood)
    gl.drawElements(gl.TRIANGLES,p.indices.length,type,0)
   }
   gl.bindVertexArray(null);gl.disable(gl.DEPTH_TEST)
   gl.bindTexture(T,scene);gl.copyTexSubImage2D(T,0,0,0,0,0,w,h)
   gl.useProgram(edge);gl.uniform2f(step,radius/w,radius/h);gl.drawArrays(gl.TRIANGLES,0,3)
   if(firstDraw&&gl.getError()!==gl.NO_ERROR)throw Error('Moses GPU draw')
   firstDraw=false
   ctx.clearRect(0,0,w,h);ctx.drawImage(surface,0,0)
  }}
 }catch(err){dispose();throw err}
}

function renderer(data,canvas,battle=false){
 const {g,prim,skin,ib,tex}=data,ctx=canvas.getContext('2d',{alpha:true}),world=g.nodes.map(mat),local=g.nodes.map(mat),jmat=skin.joints.map(mat),points=prim.map(p=>new Float32Array(p.pos.length))
 const rest=g.nodes.map(n=>new Float32Array(n.rotation||unit)),qr=rest.map(v=>v.slice()),iby=skin.joints.map((_,i)=>ib.subarray(i*16,i*16+16))
 let gpu=null
 try{if(typeof document!=='undefined')gpu=toon152(data)}catch{}
 const dispose=()=>{gpu?.dispose();gpu=null}
 let rgba,depth,width=0,height=0,tip={x:0,y:0},butt={x:0,y:0},visibleStaff=true
 const offset=new Float32Array(3),staffOffset=new Float32Array(3)
 function pose(clip,t,guard,blend){
  let moved=-1,staffMoved=false
  for(let i=0;i<qr.length;i++)qr[i].set(rest[i])
  for(const tr of clip.tracks){
   let k=0;while(k<tr.t.length-2&&tr.t[k+1]<t)k++;const j=Math.min(k+1,tr.t.length-1),d=tr.t[j]-tr.t[k],s=d?saturate((t-tr.t[k])/d,0,1):0
   if(tr.move){
    const packed=tr.node===68?staffOffset:offset
    if(tr.node===68)staffMoved=true;else moved=tr.node
    for(let c=0;c<3;c++)packed[c]=(1-s)*tr.q[3*k+c]+s*tr.q[3*j+c]
    continue
   }
   let dot=0;for(let c=0;c<4;c++)dot+=tr.q[4*k+c]*tr.q[4*j+c]
   let q=qr[tr.node],sg=dot<0?-1:1,nm=0;for(let c=0;c<4;c++){const x=(1-s)*tr.q[4*k+c]+sg*s*tr.q[4*j+c];q[c]=x;nm+=x*x}
   nm=Math.sqrt(nm)||1;for(let c=0;c<4;c++)q[c]/=nm
  }
  // Wind the chest and free shoulder back, releasing before the keyed plant.
  if(clip===data.clips.Moses_Sea&&t>.38&&t<1.08){
   const load=Math.sin(Math.PI*((t-.38)/.70)**1.65)**2
   for(const [joint,angle] of [[52,.048],[53,.022],[51,-.062]]){
    const q=qr[joint],[x,y,z,w]=q,c=Math.cos(angle*load),s=Math.sin(angle*load)
    q[0]=x*c-z*s;q[1]=y*c+w*s;q[2]=z*c+x*s;q[3]=w*c-y*s
   }
  }
  if(clip===data.clips.Moses_Sea&&g.nodes[70]?.name==='RobeTrail')robe174(qr[70],t)
  // Both render paths use the same local pose. These short transitions begin
  // and end on the battle guard, not on the gallery clip's frontal rest.
  if(guard&&blend>0)for(const tr of guard.tracks){
   if(tr.move){
    moved=tr.node
    for(let c=0;c<3;c++)offset[c]+=(tr.q[c]-offset[c])*blend
   }else{
    const q=qr[tr.node];let dot=0,nm=0
    for(let c=0;c<4;c++)dot+=q[c]*tr.q[c]
    for(let c=0;c<4;c++){q[c]=q[c]*(1-blend)+(dot<0?-1:1)*tr.q[c]*blend;nm+=q[c]*q[c]}
    nm=Math.sqrt(nm)||1
    for(let c=0;c<4;c++)q[c]/=nm
   }
  }
  function walk(i,parent){const nd=g.nodes[i],l=local[i],w=world[i];compose(l,i===moved?offset:i===68&&staffMoved?staffOffset:nd.translation||zero,qr[i],nd.scale||one);if(parent)mul(w,parent,l);else w.set(l);for(const ch of nd.children||[])walk(ch,w)}
  for(const i of g.scenes[g.scene||0].nodes)walk(i,null)
  for(let i=0;i<skin.joints.length;i++)mul(jmat[i],world[skin.joints[i]],iby[i])
 }
 return {dispose,get tip(){return tip},draw(clip,t,yaw,pitch,grounded=0,guard=null){
  const cssw=canvas.clientWidth,cssh=canvas.clientHeight;if(!cssw||!cssh)return false
  const dpr=gpu?(battle?Math.min(2,Math.max(1.5,devicePixelRatio),330/cssw,340/cssh):Math.min(2,Math.max(1.5,devicePixelRatio),640/cssw,720/cssh)):battle?Math.min(1.65,Math.max(1.4,devicePixelRatio||1),185/cssw,190/cssh):Math.min(1.45,devicePixelRatio||1,360/cssw,440/cssh)
  const w=Math.max(2,Math.round(cssw*dpr)),h=Math.max(2,Math.round(cssh*dpr))
  if(w!==width||h!==height){canvas.width=width=w;canvas.height=height=h;rgba=depth=null}
  pose(clip,t,guard,grounded)
  const sy=Math.sin(yaw),cy=Math.cos(yaw),sp=Math.sin(pitch),cp=Math.cos(pitch),zscale=battle?Math.min(h/2.66,w/2.18):Math.min(h/2.64,w/2.46),cx=w*(battle?.46:.45),midY=h*(battle?.525-.011*grounded:.52)
  // One staff mesh: omit its draw only while the floor cue owns the snake.
  visibleStaff=clip!==data.clips.Moses_Staff||t<.90||t>=1.84
  if(canvas.dataset)canvas.dataset.staff158=visibleStaff?'held-or-flight':'snake'
  const m=world[prim[1].node],X=m[12]-m[4]*1.1905825-.04,Y=m[13]-m[5]*1.1905825-1.19,Z=m[14]-m[6]*1.1905825
  const scale=zscale/dpr;
  butt={x:cx/dpr+(X*cy-Z*sy)*scale,y:midY/dpr-(Y*cp-(X*sy+Z*cy)*sp)*scale}
  if(gpu){
   try{
    gpu.draw(ctx,w,h,Math.max(1,dpr*(battle?.88:1.18)),world,jmat,sy,cy,sp,cp,zscale,cx,midY,visibleStaff)
    // Project the same three crook vertices as the software renderer.
    const staff=prim[1],M=world[staff.node],v=staff.pos
    let px=0,py=0
    for(const i of [570,573,603]){
     const x=v[i],y=v[i+1],z=v[i+2]
     const dx=M[0]*x+M[4]*y+M[8]*z+M[12]-.04
     const dy=M[1]*x+M[5]*y+M[9]*z+M[13]-1.19
     const Z=M[2]*x+M[6]*y+M[10]*z+M[14]
     px+=cx+(dx*cy-Z*sy)*zscale
     py+=midY-(dy*cp-(dx*sy+Z*cy)*sp)*zscale
    }
    tip={x:px/(3*dpr),y:py/(3*dpr)}
    canvas.dataset.renderer144='webgl2-toon'
    return true
   }catch{dispose()}
  }
  if(canvas.dataset)canvas.dataset.renderer144='skinned-glb'
  if(!rgba){rgba=ctx.createImageData(w,h);depth=new Float32Array(w*h)}
  const out=rgba.data,tx=tex.data,tw=tex.width,th=tex.height
  out.fill(0);depth.fill(-Infinity)
  for(let pi=0;pi<prim.length;pi++){const p=prim[pi],pj=points[pi],a=p.pos,js=p.joints,ws=p.weights,wm=world[p.node]
   for(let j=0,q=0;j<a.length;j+=3,q+=4){
    const x=a[j],y=a[j+1],z=a[j+2];let X=0,Y=0,Z=0
    if(js){for(let k=0;k<4;k++){const wt=ws[q+k];if(wt<=0)continue;const M=jmat[js[q+k]];X+=wt*(M[0]*x+M[4]*y+M[8]*z+M[12]);Y+=wt*(M[1]*x+M[5]*y+M[9]*z+M[13]);Z+=wt*(M[2]*x+M[6]*y+M[10]*z+M[14])}}
    else{X=wm[0]*x+wm[4]*y+wm[8]*z+wm[12];Y=wm[1]*x+wm[5]*y+wm[9]*z+wm[13];Z=wm[2]*x+wm[6]*y+wm[10]*z+wm[14]}
    const dx=X-.04,dy=Y-1.19,zr=dx*sy+Z*cy;pj[j]=cx+(dx*cy-Z*sy)*zscale;pj[j+1]=midY-(dy*cp-zr*sp)*zscale;pj[j+2]=(zr*cp+dy*sp)*zscale
   }
   if(pi===1){const I=[190*3,191*3,201*3];tip={x:I.reduce((s,i)=>s+pj[i],0)/(3*dpr),y:I.reduce((s,i)=>s+pj[i+1],0)/(3*dpr)}}
   if(!js&&!visibleStaff)continue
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
    const shade=face*(.42*nx-.76*ny+.54*nz)/norm,lit=shade<-.18?.74:shade<.47?.99:1.12
    for(let yy=top;yy<=bot;yy++){let b=(left+.5-ax)*b1+(yy+.5-ay)*b2,c=(left+.5-ax)*c1+(yy+.5-ay)*c2
     for(let xx=left;xx<=right;xx++,b+=b1,c+=c1){if(b<0||c<0||b+c>1)continue;const at=yy*w+xx,Z=az+b*abz+c*acz;if(Z<depth[at])continue;depth[at]=Z;const d=at*4
      if(uv){const su=saturate((u0+b*ub+c*uc)*(tw-1),0,tw-1.001),sv=saturate((v0+b*vb+c*vc)*(th-1),0,th-1.001),tu=su|0,tv=sv|0,fx=su-tu,fy=sv-tv,pix=(tv*tw+tu)*4,down=pix+tw*4
       for(let ch=0;ch<3;ch++)out[d+ch]=lit*((tx[pix+ch]+fx*(tx[pix+4+ch]-tx[pix+ch]))*(1-fy)+(tx[down+ch]+fx*(tx[down+4+ch]-tx[down+ch]))*fy)}
      else{out[d]=col[0]*lit;out[d+1]=col[1]*lit;out[d+2]=col[2]*lit}out[d+3]=255
     }
    }
   }
  }
  // One physical pixel of ink on the low-power path. Test depth so that
  // newly added outline pixels never become seeds for more ink.
  for(let i=w+1;i<depth.length-w-1;i++){
   if(depth[i]!==-Infinity||i%w===0||i%w===w-1)continue
   if(depth[i-1]===-Infinity&&depth[i+1]===-Infinity&&depth[i-w]===-Infinity&&depth[i+w]===-Infinity)continue
   const k=4*i
   out[k]=42;out[k+1]=21;out[k+2]=24;out[k+3]=196
  }
  ctx.putImageData(rgba,0,0);return true
 },get butt(){return butt},get staffVisible(){return visibleStaff}}
}
// Baked animation inputs are Float32, while an authored effect clock ends
// on an integral millisecond. Snap only that numerical sliver to the same
// terminal sample so the model does not keep repainting after contact.
function mappedClipMs143(ms,end,clock){
 const whole=Math.round(end)
 return clock&&Math.abs(end-whole)<.001&&ms>=whole?end:Math.min(end,ms)
}
const groundedKeys171=name=>name==='Moses_Staff'?[840,1840]:name==='Moses_Sea'?[1080]:[]
function getMoses143(){
 if(!assetPromise)assetPromise=load('/mosesCast143.glb?v=171').catch(e=>{assetPromise=null;throw e})
 return assetPromise
}
export async function lightActor(host,clipName,pace,reduced,ready,fail,clock=null){
 const data=await getMoses143();if(!host.isConnected)return null
 const clip=data.clips[clipName];if(!clip)throw Error('missing motion')
 const canvas=document.createElement('canvas');canvas.className='mosesGL143';canvas.setAttribute('role','img');canvas.setAttribute('aria-label','모세 3D 모형, 좌우 방향키나 드래그로 회전');canvas.tabIndex=0;host.append(canvas)
 const render=renderer(data,canvas),start=performance.now();let yaw=-.64,pitch=.115,id=0,last=-Infinity,t=0,dirty=true,closed=false,grounded=0
 const keys=groundedKeys171(clipName)
 function draw(ms){if(closed||!canvas.isConnected)return;const next=reduced?0:mappedClipMs143(clock?clock.clipMs(ms-start):(ms-start)*pace,clip.end*1000,clock)/1000,change=next!==t
  const key=keys[grounded];const mark=key&&next*1000>=key;
  if((dirty||change)&&(mark||next===clip.end||ms-last>1000/30-1)){try{
   t=mark?key/1000:next;if(render.draw(clip,t,yaw,pitch)){
    if(mark)grounded++;dirty=false;last=ms;canvas.dataset.seconds=t.toFixed(3)
   }
  }catch{closed=true;fail();return}}
  if(next<clip.end&&!reduced||dirty||mark)id=requestAnimationFrame(draw)

 }
 function touch(){if(closed)return;dirty=true;cancelAnimationFrame(id);id=requestAnimationFrame(draw)}
 let drag=null
 canvas.onpointerdown=e=>{drag=[e.clientX,e.clientY,yaw,pitch];canvas.setPointerCapture(e.pointerId)}
 canvas.onpointermove=e=>{if(!drag)return;yaw=drag[2]-(e.clientX-drag[0])*.014;pitch=saturate(drag[3]+(e.clientY-drag[1])*.007,-.32,.62);touch()}
 canvas.onpointerup=canvas.onpointercancel=()=>{drag=null}
 canvas.onkeydown=e=>{if(!['ArrowLeft','ArrowRight'].includes(e.key))return;e.preventDefault();yaw+=e.key==='ArrowRight'?.20:-.20;touch()}
 const ro=new ResizeObserver(touch);ro.observe(host);canvas.dataset.clip=clipName;canvas.dataset.duration=String(clip.end);canvas.dataset.pace=String(pace)
 const ctl={get tip(){return render.tip},get butt(){return render.butt},get staffVisible(){return render.staffVisible},get time(){return t},introDelay:clock?.delay||0,canvas,dispose(){closed=true;render.dispose();ro.disconnect();cancelAnimationFrame(id);canvas.remove()}}
 if(!render.draw(clip,0,yaw,pitch)){ctl.dispose();throw Error('zero canvas')}
 ready(ctl);id=requestAnimationFrame(draw);return ctl
}

// A single battle-sized surface per active fight. It draws only on mount,
 // resize, or its visible casting frames; there is no idle/battle background loop.
export async function mosesBattleFactory144(){
 const [data,guard]=await Promise.all([getMoses143(),import('./mosesGuard155.js?v=171')]); const idle=guard.makeGuard155()
 return ()=>{
  const canvas=document.createElement('canvas');canvas.dataset.renderer144='skinned-glb'
  const render=renderer(data,canvas,true)
  let slot,raf=0,clip=idle,t=0,last=0,measured=0,sum=0,peak=0,presented=false,presentedGuard=false
  const paint=()=>{
   const before=performance.now()
   const e=clip===idle?0:saturate(Math.min(t/.31,(clip.end-t)/.43),0,1)
   const blend=1-e*e*(3-2*e)
   if(!render.draw(clip,t,-.64-.56*blend,.115+.165*blend,blend,clip===idle?null:idle))return false
   const elapsed=performance.now()-before;presented=true;presentedGuard=clip===idle&&t===0;measured++;sum+=elapsed;peak=Math.max(peak,elapsed)
   canvas.dataset.frame144=t.toFixed(3);canvas.dataset.renderMean144=(sum/measured).toFixed(2);canvas.dataset.renderMax144=peak.toFixed(2);canvas.dataset.frames144=String(measured)
   return true
  }
  function reset(){
   cancelAnimationFrame(raf);raf=0;canvas.getAnimations?.().forEach(v=>v.cancel());clip=idle;t=0;canvas.dataset.clip144='idle'
   delete canvas.dataset.pace144;delete canvas.dataset.impact144
  }
  const visible=()=>{if(!document.hidden&&canvas.isConnected&&canvas.dataset.clip144==='idle')paint()}
  return {
   canvas,get tip(){return render.tip},get butt(){return render.butt},get staffVisible(){return render.staffVisible},get time(){return t},
   mount(host,preserve=false){
    // The visible 2D presentation canvas retains its pixels and cue points
    // across DOM moves. Only the completed guard or an explicit live handoff
    // is valid after reset; resetting a mid-clip raster is not enough to reuse it.
    const samePose=presented&&(preserve||presentedGuard)
    if(!preserve)reset()
    slot?.remove();slot=host;slot.append(canvas)
    document.removeEventListener('visibilitychange',visible);document.addEventListener('visibilitychange',visible)
    return samePose
   },
   redraw:paint,
   play(name,pace,opt){
    reset();clip=opt.basic?idle:opt.assist?data.assist:data.clips[name];canvas.dataset.clip144=opt.basic?'basic':opt.assist?'assist':name;canvas.dataset.pace144=String(pace);canvas.dataset.impact144=String(opt.impact)
    let start=performance.now(),played=0,previous=start;const end=opt.basic||opt.assist?opt.impact+(opt.basic?210:380):clip.end*1000
    let contactDrawn=false,handover158=0
    const keys=opt.basic||opt.assist?[]:groundedKeys171(name)
    last=start-40
    function frame(now){
     raf=0;if(!canvas.isConnected){reset();return}
     if(opt.paused?.()||document.hidden&&opt.paused){
      previous=now;raf=requestAnimationFrame(frame);return
     }
     if(document.hidden){reset();return}
     played+=saturate(now-previous,0,70);previous=now
     const elapsed=mappedClipMs143(opt.clock?opt.clock.clipMs(opt.paused?played:now-start):(opt.paused?played:now-start)*pace,end,opt.clock)
     // Show the keyed contact once if a 2× frame steps over it, without increasing the frame budget.
     const cross=(opt.basic||name==='Moses_Plague'||name==='Moses_Staff'&&!opt.assist)&&!contactDrawn&&elapsed>=opt.impact
     const staffKey=keys[handover158]&&elapsed>=keys[handover158]?keys[handover158++]:0
     if(now-last>=1000/30-1||elapsed>=end||cross||staffKey){
      last=now
      if(cross)contactDrawn=true
      t=opt.basic?(cross?.175:elapsed<=opt.impact?.175*saturate(elapsed/opt.impact,0,1):.175+.210*saturate((elapsed-opt.impact)/(end-opt.impact),0,1)):opt.assist?(elapsed<=opt.impact?1.58*saturate(elapsed/opt.impact,0,1):1.58+(clip.end-1.58)*saturate((elapsed-opt.impact)/(end-opt.impact),0,1)):(cross?opt.impact:staffKey||elapsed)/1000
      try{paint()}catch{reset();opt.fail?.();return}
     }
     if(elapsed<end)raf=requestAnimationFrame(frame)
     else{reset();paint()}
    }
    raf=requestAnimationFrame(frame)
   },
   dispose(){reset();render.dispose();document.removeEventListener('visibilitychange',visible);slot?.remove();slot=null}
  }
 }
}

// Add a local pitch to the keyed cloth joint, leaving grip, root and feet intact.
function robe174(q,t){
 if(t<=1.08||t>=3.55)return
 const age=t-1.08,wave=Math.sin(Math.PI*Math.min(1,age/1.91))**2
 const kick=Math.max(0,t-2.77),settle=Math.min(1,(3.55-t)/.23)
 const a=(wave*(.088+.038*Math.sin(age*12))+.15*Math.sin(kick*14)*Math.exp(-kick*4))*settle**2
 const [x,y,z,w]=q,c=Math.cos(a),s=Math.sin(a)
 q[0]=x*c+w*s;q[1]=y*c+z*s;q[2]=z*c-y*s;q[3]=w*c-x*s
}
