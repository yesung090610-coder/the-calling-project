import * as T from 'three'
import {EDEN_SCENERY_YAW} from './battleView207.js'

// Separate angular scales let nearby ridges move faster than high clouds.
export async function horizon(scene,clock,skyURL,ridgeURL){
 const loader=new T.TextureLoader()
 const [sky,ridge]=await Promise.all([skyURL,ridgeURL].map(url=>loader.loadAsync(url)))
 for(const map of [sky,ridge]){
  map.colorSpace=T.SRGBColorSpace
  map.wrapS=T.MirroredRepeatWrapping
 }
 const material=new T.ShaderMaterial({
  depthWrite:false,depthTest:false,
  uniforms:{mist:{value:scene.fog.color},sky:{value:sky},ridge:{value:ridge},artYaw:{value:EDEN_SCENERY_YAW},clock},
  vertexShader:`
   varying vec3 ray;
   void main(){
    ray=vec3(position.x/projectionMatrix[0][0],position.y/projectionMatrix[1][1],-1.)*mat3(viewMatrix);
    gl_Position=vec4(position.xy,1.,1.);
   }`,
  fragmentShader:`
   varying vec3 ray;
   uniform sampler2D sky,ridge;
   uniform float clock,artYaw;uniform vec3 mist;
   void main(){
    vec3 dir=normalize(ray);
    float raw=atan(dir.x,-dir.z)+artYaw;
    float yaw=atan(sin(raw),cos(raw)),alt=asin(dir.y)+max(0.,viewMatrix[1][2]-.09)*.80;
    vec2 cloudUV=vec2(.5+yaw*.74+.014*sin(clock*.11),.12+alt*3.55);
    vec2 hillUV=vec2(.5+yaw*.92,max(.24,.31+alt*3.45));
    vec3 clouds=texture2D(sky,cloudUV).rgb;
    vec3 ranges=texture2D(ridge,hillUV).rgb;
    float haze=smoothstep(.52,.68,hillUV.y);
    vec3 color=mix(ranges,clouds,haze);
    float foot=(1.5-cameraPosition.y)/max(30.,length(cameraPosition)+27.);
    color=mix(mist,color,smoothstep(foot-.012,foot+.083,asin(dir.y)));
    float sun=exp(-9.*length(vec2(yaw+.33,alt-.14)));
    color+=vec3(1.,.72,.32)*sun*.32;
    gl_FragColor=vec4(color,1.);
    #include <colorspace_fragment>
   }`
 })
 const backdrop=new T.Mesh(new T.PlaneGeometry(2,2),material)
 backdrop.renderOrder=-100
 backdrop.frustumCulled=false
 scene.add(backdrop)
 return backdrop
}
