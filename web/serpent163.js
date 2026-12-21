// The rig lives in stage pixels. Z points toward the camera, Y points down.
// Rings follow the centreline with parallel transport, including the neck turn.
const serpent163=(()=>{
 const {sin,cos,PI,hypot}=Math,clamp=x=>Math.min(1,Math.max(0,x))
 const smooth=x=>(x=clamp(x),x*x*(3-2*x))
 const mix=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k)
 const sub=(a,b)=>a.map((v,i)=>v-b[i])
 const cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a]
 const norm=a=>{const d=hypot(...a)||1;return a.map(x=>x/d)}
 const add=(a,b,k)=>a.map((v,i)=>v+k*b[i])
 function spine(t,tip,base,target,s){
  const live=smooth((t-.91)/.30)*(1-smooth((t-1.65)/.18))
  const coil=smooth((t-1.10)/.20)*(1-smooth((t-1.42)/.15))
  const pull=smooth((t-1.30)/.11)*(1-smooth((t-1.41)/.10))
  const reach=smooth((t-1.41)/.17),back=smooth((t-1.605)/.205)
  const lift=(36*coil+12*live*(1-reach)-11*pull)*s
  const [sx,sy]=tip,dx=target[0]-sx,dy=target[1]-sy
  const r=[],lagLimit=Math.min(1,92/Math.max(1,hypot(dx,dy)))
  for(let i=0;i<=48;i++){
   const u=i/48,lag=.056*u*lagLimit,phase=t-lag
   const run=.53*smooth((phase-1.06)/.25)+.47*smooth((phase-1.41)/.17)
   const travel=run*(1-smooth((t-1.605-.021*u*lagLimit)/.205))
   const bend=sin(PI*u),wave=sin(u*9+phase*18)*bend
   const length=Math.min(128*s,Math.max(78*s,hypot(sx-base[0],sy-base[1])))
   const neck=clamp(u/.46),loop=clamp((u-.46)/.54)*PI*2.10
   const coilX=u<.46?-18*neck-15*sin(neck*PI*1.65)-13*pull*(1-neck):
    -18-15*sin(PI*1.65)-32*sin(loop)-45*loop/(2*PI)
   const x=sx+dx*travel-9*s*reach*(1-back)+(base[0]-sx)*u*(1-live)+live*(-length*u*(1-coil)+coilX*s*coil)
   const z=s*live*(u<.46?6*sin(neck*PI):22*(cos(loop)-1))*coil
   const y=sy+dy*travel+(base[1]-sy)*u*(1-live)+live*(s*wave*(10-8*coil)-lift*(1-smooth(neck))-.44*z)
   r.push([x,y,z])
  }
  return {r,live,coil,reach,back}
 }
 function mesh(t,tip,base,target,s){
  const {r,live,coil,reach,back}=spine(t,tip,base,target,s)
  const vertices=[],indices=[]
  function vertex(p,n,color){
   const light=-.35*n[0]-.72*n[1]+.56*n[2]
   const l=light>.67?1.24:light>.16?1:light>-.42?.68:.45
   const id=vertices.length/6
   vertices.push(...p,...color.map(v=>Math.min(255,v*l)))
   return id
  }
  function stitch(a,b,N){
   for(let j=0;j<N;j++){
    const q=(j+1)%N
    indices.push(a+j,b+j,b+q,a+j,b+q,a+q)
   }
  }
  let axis=[0,0,1],prev
  for(let i=0;i<=48;i++){
   const u=i/48,p=r[i],forward=norm(sub(r[Math.max(i-1,0)],r[Math.min(48,i+1)]))
   let down=norm(cross(axis,forward))
   if(hypot(...down)<.1)down=[0,1,0]
   axis=norm(cross(forward,down))
   const grow=smooth((t-.94-u*.19)/.085)*(1-smooth((t-1.66+u*.065)/.165))
   const radius=s*(1.7+grow*(3.9+1.2*sin(PI*u)-5.15*u**3))
   const start=vertices.length/6
   for(let j=0;j<16;j++){
    const a=j*PI/8,n=add(down.map(v=>v*cos(a)),axis,sin(a))
    const diamond=Math.abs((i%8)-4)+Math.abs(j-6)
    const scales=cos(a)>.38?[247,209-(i%2)*18,144]:diamond===3?[242,191,79]:[72+(i+j)%2*14,100+(i+j)%2*14,43]
    const wood=(i+Math.floor(j/3))%6===0?[108,57,31]:[148,90,48]
    const color=mix(wood,scales,grow)
    if(grow>.04&&grow<.85&&(i+j)%3===0)color.splice(0,3,255,197,63)
    vertex(add(p,n,radius),n,color)
   }
   if(i)stitch(prev,start,16)
   prev=start
  }
  // Hinged jaw, folding fangs, tongue and eyes in a shared head frame.
  const head=smooth((t-.90)/.09)*(1-smooth((t-1.70)/.135))
  const open=smooth((t-1.33)/.13)*(1-smooth((t-1.535)/.045))
  const angle=(-.18*coil+Math.atan2(target[1]-tip[1],Math.abs(target[0]-tip[0]))*reach*(1-smooth((t-1.53)/.05)))*(1-back)
  const gold=[255,177,36],ivory=[255,235,190],dark=[28,23,17]
  const green=mix([141,86,46],[89,122,54],smooth((t-.96)/.08)*(1-back))
  function part(x,y,z,rx,ry,rz,color,turn=0,taper=false){
   const rotate=([a,b,c],q)=>[a*cos(q)-b*sin(q),a*sin(q)+b*cos(q),c]
   let last
   for(let i=0;i<=8;i++){
    const b=PI*i/8,start=vertices.length/6
    for(let j=0;j<12;j++){
     const a=PI*j/6,n=[sin(b)*cos(a),cos(b),sin(b)*sin(a)]
     const f=taper?(1-n[1])*.65:1
     const local=rotate([x+rx*n[0]*f,y+ry*n[1],z+rz*n[2]*f],turn)
     vertex(add(r[0],rotate(local,angle),head*s),rotate(n,angle+turn),color)
    }
    if(i)stitch(last,start,12)
    last=start
   }
  }
  part(1,-2,0,11,6.2,7,green)
  part(7,-1.6,0,6,3.7,5,green)
  part(5.5,2,0,8.2,2.25,5.1,ivory,open*.98)
  if(open>.02){
   part(5.5,.65,0,7.7,1.5,5.1,[155,54,56],open*.95)
   part(3,2.3,0,3.8,3.5*open,4.2,[100,32,36],open*.51)
  }
  for(const side of [-1,1]){
   part(3,-3.7,side*5.72,2.52,2.48,1.44,dark)
   part(3,-3.7,side*6.12,2.05,2.04,1.3,gold)
   part(3.32,-3.7,side*7.35,.46,1.78,.35,dark)
   part(2.48,-4.45,side*7.35,.51,.51,.42,ivory)
   part(10,-2,side*4,.7,.44,.71,dark)
   if(open>.03)part(10,1.3+2.25*open,side*4,1.55,3.65*open,1.18,ivory,.08,true)
  }
  if(t>1.19&&t<1.32){
   const l=sin(PI*(t-1.19)/.13)*5
   part(12+l,1,0,l+1,.46,.58,[206,74,62])
   for(const k of [-1,1])part(13+2*l,1,0,2,.36,.4,[206,74,62],k*.085)
  }
  return {v:new Float32Array(vertices),idx:new Uint16Array(indices),r,open,live}
 }
 const vs=`attribute vec3 pos,col;uniform vec4 box;varying vec3 tint;
 void main(){vec2 q=(pos.xy-box.xy)/box.zw;gl_Position=vec4(q.x*2.-1.,1.-2.*q.y,-pos.z/256.,1.);tint=col/255.;}`
 const fs=`precision mediump float;varying vec3 tint;void main(){gl_FragColor=vec4(tint,1.);}`
 // Reuse one GPU surface across casts. Copy the cropped frame so the
 // displayed canvas survives a context loss or a transition between stages.
 let shared
 function gpu(){
  const canvas=document.createElement('canvas')
  const gl=canvas.getContext('webgl',{alpha:true,antialias:true,depth:true})
  if(!gl)return null
  const p=gl.createProgram()
  for(const [type,src] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){
   const shader=gl.createShader(type);gl.shaderSource(shader,src);gl.compileShader(shader)
   gl.attachShader(p,shader);gl.deleteShader(shader)
  }
  gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))return null
  gl.useProgram(p);gl.enable(gl.DEPTH_TEST);gl.clearColor(0,0,0,0)
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer())
  for(const [name,offset] of [['pos',0],['col',12]]){
   const id=gl.getAttribLocation(p,name);gl.enableVertexAttribArray(id);gl.vertexAttribPointer(id,3,gl.FLOAT,false,24,offset)
  }
  const box=gl.getUniformLocation(p,'box')
  canvas.addEventListener('webglcontextlost',()=>{shared=null})
  return (m,x,y,w,h,W,H)=>{
   if(gl.isContextLost())return null
   if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H}
   gl.viewport(0,0,W,H);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
   gl.uniform4f(box,x,y,w,h);gl.bufferData(gl.ARRAY_BUFFER,m.v,gl.STREAM_DRAW)
   gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,m.idx,gl.STREAM_DRAW)
   gl.drawElements(gl.TRIANGLES,m.idx.length,gl.UNSIGNED_SHORT,0)
   return canvas
  }
 }
 function software(ctx,{v,idx},x,y,w,h,W,H){
  const frame=ctx.createImageData(W,H),z=new Float32Array(W*H).fill(-Infinity)
  for(let i=0;i<v.length;i+=6){v[i]=(v[i]-x)*W/w;v[i+1]=(v[i+1]-y)*H/h}
  for(let i=0;i<idx.length;i+=3){
   const a=idx[i]*6,b=idx[i+1]*6,c=idx[i+2]*6
   const ax=v[a],ay=v[a+1],bx=v[b],by=v[b+1],cx=v[c],cy=v[c+1]
   const d=(bx-ax)*(cy-ay)-(by-ay)*(cx-ax)
   if(Math.abs(d)<.001)continue
   const x0=Math.max(0,Math.floor(Math.min(ax,bx,cx))),x1=Math.min(W-1,Math.ceil(Math.max(ax,bx,cx)))
   const y0=Math.max(0,Math.floor(Math.min(ay,by,cy))),y1=Math.min(H-1,Math.ceil(Math.max(ay,by,cy)))
   for(let j=y0;j<=y1;j++)for(let k=x0;k<=x1;k++){
    const u=((k-ax)*(cy-ay)-(j-ay)*(cx-ax))/d,l=((j-ay)*(bx-ax)-(k-ax)*(by-ay))/d,r=1-u-l
    if(u<0||l<0||r<0)continue
    const h0=r*v[a+2]+u*v[b+2]+l*v[c+2],q=j*W+k
    if(z[q]>=h0)continue
    z[q]=h0
    for(let f=0;f<3;f++)frame.data[q*4+f]=r*v[a+3+f]+u*v[b+3+f]+l*v[c+3+f]
    frame.data[q*4+3]=255
   }
  }
  ctx.putImageData(frame,0,0)
 }
 function mount(stage){
  const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d')
  if(!ctx)return null
  canvas.className='serpent163';canvas.setAttribute('aria-hidden','true')
  if(shared===undefined)try{shared=gpu()}catch{shared=null}
  return {canvas,draw(t,tip,base,to,current){
   stage=current
   if(canvas.parentNode!==stage)stage.append(canvas)
   const s=Math.min(1.6,Math.max(.78,stage.clientWidth/660)),m=mesh(t,tip,base,to,s)
   const xs=m.r.map(p=>p[0]),ys=m.r.map(p=>p[1]),pad=25*s
   const x=Math.floor(Math.min(...xs)-pad),y=Math.floor(Math.min(...ys)-pad)
   const w=Math.ceil((Math.max(...xs)-x+pad)/32)*32,h=Math.ceil((Math.max(...ys)-y+pad)/32)*32
   const W=w*2,H=h*2
   if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H}
   canvas.style.cssText='left:'+x+'px;top:'+y+'px;width:'+w+'px;height:'+h+'px'
   const args=[m,x,y,w,h,W,H],surface=shared?.(...args)
   ctx.clearRect(0,0,W,H)
   if(surface)ctx.drawImage(surface,0,0)
   else software(ctx,...args)
   canvas.dataset.renderer=surface?'webgl':'software'
   return m.r
  }}
 }
 return {mesh,mount,software,vs,fs}
})()
