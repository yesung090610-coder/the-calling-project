// GPU tabs. Native hit areas preserve focus, keyboard navigation and screen readers.
const menuLayers62=new Map()
function navLayer62(){
 const canvas=document.createElement('canvas'),atlas=document.createElement('canvas')
 const gl=canvas.getContext('webgl',{alpha:false,antialias:false})
 if(!gl)return null
 const program=gl.createProgram()
 for(const [kind,source] of [
  [gl.VERTEX_SHADER,'attribute vec2 p;varying vec2 uv;void main(){uv=vec2(p.x,-p.y)*.5+.5;gl_Position=vec4(p,0.,1.);}'],
  [gl.FRAGMENT_SHADER,`precision mediump float;
   varying vec2 uv;uniform sampler2D icons;uniform float count,selected,hovered;
   void main(){
    float idx=floor(uv.x*count);
    float x=fract(uv.x*count);
    float hot=1.-step(.4,abs(idx-selected));
    float over=1.-step(.4,abs(idx-hovered));
    vec3 ink=mix(vec3(.112,.168,.255),vec3(.036,.060,.123),uv.y);
    float glow=1.-smoothstep(.0,.76,length(vec2(x-.5,(1.-uv.y)*.46)));
    ink+=hot*glow*vec3(.39,.21,.061)+over*vec3(.068,.076,.093);
    ink+=vec3(.19,.16,.115)*(1.-step(.006,x))*sin(uv.y*3.14);
    ink=mix(ink,vec3(1.,.76,.35),hot*step(.937,uv.y)*smoothstep(.0,.15,min(x,1.-x)));
    vec4 glyph=texture2D(icons,uv);
    gl_FragColor=vec4(mix(ink,glyph.rgb,glyph.a),1.);
   }`]]){
  const sh=gl.createShader(kind);gl.shaderSource(sh,source);gl.compileShader(sh);gl.attachShader(program,sh)
 }
 gl.linkProgram(program)
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))return null
 gl.useProgram(program)
 const point=gl.getAttribLocation(program,'p')
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer())
 gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW)
 gl.enableVertexAttribArray(point);gl.vertexAttribPointer(point,2,gl.FLOAT,false,0,0)
 gl.bindTexture(gl.TEXTURE_2D,gl.createTexture())
 for(const k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE)
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR)
 const uniform=(key,n)=>gl.uniform1f(gl.getUniformLocation(program,key),n)
 canvas.setAttribute('aria-hidden','true')
 canvas.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;object-fit:fill;image-rendering:auto'
 const icons75=new Image();icons75.onload=()=>render();icons75.src="icons75.webp"
 let nav
 function draw(over=-1){
  uniform('hovered',over)
  gl.drawArrays(gl.TRIANGLE_STRIP,0,4)
 }
 function render(){
  if(!nav?.isConnected||!nav.clientWidth||gl.isContextLost())return
  const w=nav.clientWidth,h=nav.clientHeight,d=Math.min(devicePixelRatio,2)
  const buttons=Array.from(nav.querySelectorAll('button')),cell=w/buttons.length
  canvas.width=atlas.width=w*d;canvas.height=atlas.height=h*d
  const c=atlas.getContext('2d');c.scale(d,d)
  const active=buttons.findIndex(b=>b.getAttribute('aria-pressed')==='true')
  buttons.forEach((b,i)=>{
   const path=b.querySelector('path')?.getAttribute('d'),center=(i+.5)*cell
   const tall=cell<130
   c.fillStyle=c.strokeStyle=i===active?'#ffda8b':'#d8e6fa'
   const icon=b.dataset.art75
   if(path&&!(icon&&paintIcon75(c,icons75,+icon,center-(tall?0:44),tall?18:h/2,tall?34:42))){
    c.save();c.translate(center-(tall?10:53),tall?6:h/2-10);c.scale(.84,.84)
    c.lineWidth=1.9;c.lineJoin='round';c.lineCap='round';c.stroke(new Path2D(path));c.restore()
   }
   c.textAlign='center';c.textBaseline='middle';c.font='700 15px Guild65,system-ui,sans-serif'
   c.fillText(b.textContent.trim(),center+(tall?0:12),tall?h-15:h/2,cell-(tall?5:36))
  })
  gl.viewport(0,0,canvas.width,canvas.height)
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,atlas)
  uniform('selected',active);uniform('count',buttons.length);draw()
  nav.classList.add('gpu62')
 }
 document.fonts?.load('700 15px Guild65').then(render,render)
 const resize=new ResizeObserver(render)
 canvas.onwebglcontextlost=()=>nav?.classList.remove('gpu62')
 document.fonts?.ready.then(render)
 return el=>{
  resize.disconnect();nav=el
  if(!el){canvas.remove();return}
  const buttons=[...el.querySelectorAll('button')]
  if(!buttons.length)return
  buttons.forEach((b,i)=>{
   b.onpointerenter=b.onfocus=()=>draw(i)
   b.onpointerleave=b.onblur=()=>draw()
  })
  el.prepend(canvas);el.classList.add('layout62');resize.observe(el);render()
 }
}
function mount62(){
 if(typeof window==='undefined'||!window.WebGLRenderingContext||!window.ResizeObserver)return
 for(const key of ['dock','subnav']){
  const el=!s.simple&&tab!==9&&app.dataset.zone!=='battle'?app.querySelector('nav.'+key):null
  if(el&&!menuLayers62.has(key))menuLayers62.set(key,navLayer62())
  menuLayers62.get(key)?.(el)
 }
}
