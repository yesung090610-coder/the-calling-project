// One world-space protective canopy, driven by the existing personal ward state.
// Rendering may react to an absorption; only team212 can create/spend a ward.
import * as T from 'three'
const V=(...a)=>new T.Vector3(...a),Sat=n=>Math.max(0,Math.min(1,n)),ramp=(x,a,b)=>{const t=Sat((x-a)/(b-a));return t*t*(3-2*t)}
export const WARD_VERTEX228=`
varying vec3 localP,viewN,eye;
void main(){localP=position;vec4 m=modelViewMatrix*vec4(position,1.);viewN=normalize(normalMatrix*normal);eye=-m.xyz;gl_Position=projectionMatrix*m;}`
export const WARD_FRAGMENT228=`
uniform float strength,opening,beat,hitAge,layer;
uniform vec3 strike;
varying vec3 localP,viewN,eye;
void main(){
 float h=max(0.,localP.y);
 float reveal=1.-smoothstep(opening-.035,opening+.055,h);
 float edge=pow(1.-abs(dot(normalize(viewN),normalize(eye))),2.45);
 float b=atan(localP.z,localP.x);
 float az=pow(abs(sin(b*4.+h*2.4)),38.0);
 float arcs=az*smoothstep(.04,.26,h)*(1.-smoothstep(.73,.995,h));
 float bands=pow(abs(sin(13.5*asin(clamp(h,0.,1.)))),38.)*.53;
 float rim=exp(-h*65.)*.92;
 vec3 shellDir=normalize(vec3(localP.x,localP.y*.95,localP.z));
 float sep=acos(clamp(dot(shellDir,normalize(strike)), -1.,1.));
 float pulse=clamp(1.-hitAge/.36,0.,1.);
 float d1=(sep-hitAge*5.6)/.12,d2=(sep-max(0.,hitAge-.05)*4.6)/.14;
 float shock=exp(-d1*d1)*pulse;
 float echo=exp(-d2*d2)*pulse*.35;
 float glint=exp(-sep*sep*35.)*pulse*pulse;
 float seams=max(arcs*.89,bands*.31);
 float body=layer<.5?(.021+edge*.20+seams*.20+rim*.36):(.010+edge*.105+seams*.060+rim*.17);
 float a=reveal*strength*clamp(body+shock*.47+echo*.19+glint*.30,0.,.61);
 vec3 amber=vec3(.97,.69,.26),light=vec3(1.,.91,.62);
 float lit=clamp(edge*.58+rim+seams*.47+shock+glint+beat*.035,0.,1.);
 vec3 shade=mix(amber,light,lit);
 gl_FragColor=vec4(shade,a);
 #include <colorspace_fragment>
}`
export function createAaronWard228(scene,hill,allies,{compact=false,reduced=false}={}){
 const group=new T.Group();group.name='Aaron 228 / one persistent personal ward';scene.add(group)
 const geom=new T.SphereGeometry(1,compact?24:36,compact?12:18,0,Math.PI*2,0,Math.PI/2)
 const p=geom.attributes.position
 // Tall, rounded canopy: body is enclosed by high straight-ish sides and a
 // cap, rather than a tiny chest bubble. Locally y=0 is the actual ground.
 for(let i=0;i<p.count;i++)p.setY(i,Math.pow(Math.max(0,p.getY(i)),1/3));geom.computeVertexNormals()
 const make=(layer)=>{
  const u={strength:{value:0},opening:{value:0},beat:{value:0},hitAge:{value:9},strike:{value:V(0,.46,1)},layer:{value:layer}}
  const m=new T.ShaderMaterial({vertexShader:WARD_VERTEX228,fragmentShader:WARD_FRAGMENT228,uniforms:u,transparent:true,depthWrite:false,side:T.FrontSide,toneMapped:false})
  const o=new T.Mesh(geom,m);o.name=layer?'Aaron 228 / inner gold canopy':'Aaron 228 / grounded gold canopy';o.visible=false;o.frustumCulled=false;o.renderOrder=3+layer*.1;o.raycast=()=>{};o.userData.nonSolid=true;group.add(o);return o
 }
 const outer=make(0),inner=make(1),point=V(),from=V(),localDir=V(),center=V(),bounds=new T.Box3()
 let selected=null,owned=null,preview=null,lastWard=null,protectedAt=-Infinity,lastAbsorb=-Infinity,absorbUnit=null,absorbAmount=0,wasBroken=false,clock=0,wave=-1
 const dims=new Map()
 // Authored in world metres for the shipped five rigs. Anchor from the feet
 // each frame, with no synchronous skinned-vertex scan on the protection hit.
 const extents=[[.88,2.78,.90],[1.04,2.84,1.03],[.79,2.39,.79],[.99,2.81,.97],[.91,2.73,.93]]
 function dimensions(unit){let s=dims.get(unit);if(!s){s=V(...(extents[allies.indexOf(unit)]||[.94,2.8,.94]));dims.set(unit,s)}return s}
 const hide=()=>{selected=null;group.visible=false;outer.visible=inner.visible=false}
 function clear(){owned=lastWard=preview=absorbUnit=null;protectedAt=lastAbsorb=-Infinity;absorbAmount=0;wasBroken=false;wave=-1;dims.clear();hide()}
 function paint(unit,open,power,now){
  if(!unit?.hp||!unit.root||power<.002||open<.002){hide();return}
  selected=unit;const s=dims.get(unit)||dimensions(unit)
  unit.root.getWorldPosition(center);center.y=hill(center.x,center.z)+.028
  for(const o of [outer,inner]){o.position.copy(center);o.scale.copy(s).multiplyScalar(o===inner?.963:1);o.visible=o===outer||!compact||power>.62
   const u=o.material.uniforms;u.strength.value=power;u.opening.value=open;u.beat.value=reduced?0:.5+.5*Math.sin(now*4.2);u.hitAge.value=absorbUnit===unit?Math.max(0,now-lastAbsorb):9;u.strike.value.copy(localDir.lengthSq()>.1?localDir:V(0,.4,1))
  }
  group.visible=true
 }
 function previewAt(unit,open){preview=unit?.hp&&open>.001?{unit,open}:null
  if(!owned&&!wasBroken){if(preview)paint(unit,open+.039,.78*open,clock);else hide()}}
 function clearPreview(){preview=null;if(!owned&&!wasBroken)hide()}
 function event(e,st){
  const now=st.clock
  if(e.type==='wave'||e.type==='end'){clear();wave=st.wave;return}
  if(e.type==='protection'&&e.unit?.hp){owned=e.unit;lastWard=st.ward;protectedAt=now;lastAbsorb=-Infinity;absorbUnit=null;wasBroken=false;dimensions(owned)}
  if(e.type==='personalGuard'&&e.unit?.hp&&e.absorbed>0){absorbUnit=e.unit;absorbAmount=e.absorbed;lastAbsorb=now;wasBroken=!st.ward||st.ward.unit!==e.unit;localDir.set(0,.40,1)}
  // The following existing enemyHit215 event identifies the attacking real
  // unit. Surface rings originate on that side of the actual dome, not HUD.
  if(e.type==='enemyHit215'&&e.unit===absorbUnit&&now===lastAbsorb&&e.attacker?.root){
   e.attacker.root.getWorldPosition(from);e.unit.root.getWorldPosition(point);localDir.copy(from).sub(point);localDir.y=0;if(localDir.lengthSq()>1e-5)localDir.normalize();localDir.y=.39
  }
 }
 function update(st){
  clock=st.clock
  if(wave>=0&&st.wave!==wave||st.phase==='won'||st.phase==='lost'){clear();wave=st.wave;return}
  wave=st.wave
  const active=st.ward?.unit?.hp>0&&st.ward.amount>0&&st.ward.hits>0?st.ward.unit:null
  if(active&&(lastWard!==st.ward||owned!==active)){owned=active;lastWard=st.ward;protectedAt=clock;lastAbsorb=-Infinity;absorbUnit=null;wasBroken=false;dimensions(owned)}
  if(active){
   const fade=.62+.38*Sat(st.ward.amount/24)
   paint(active,1.05,fade,clock);return
  }
  if(wasBroken&&absorbUnit?.hp&&clock-lastAbsorb<.29){
   owned=null;paint(absorbUnit,1.06,(1-ramp(clock-lastAbsorb,.055,.29))*.77,clock);return
  }
  owned=null;lastWard=null;wasBroken=false
  if(preview?.unit?.hp)paint(preview.unit,preview.open+.039,.78*preview.open,clock);else hide()
 }
 const dispose=()=>{clear();group.removeFromParent();geom.dispose();outer.material.dispose();inner.material.dispose()}
 clear();return{group,outer,inner,previewAt,clearPreview,event,update,clear,dispose,recipient:()=>selected,shielded:()=>owned,absorption:()=>({unit:absorbUnit,at:lastAbsorb,amount:absorbAmount,broken:wasBroken})}
}
