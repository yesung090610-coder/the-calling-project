// Real Three.js light objects; tests the exact native presentation adapter,
// not device GPU pixels or gameplay-derived damage.
import assert from 'node:assert/strict'
import * as T from 'three'
import {createEdenFinale238} from './edenFinale238.js'
const close=(a,b)=>assert(Math.abs(a-b)<1e-8,JSON.stringify([a,b]))
for(const reduced of [false,true]){
 const scene=new T.Scene();scene.background=new T.Color(0xc0dfeb);scene.fog=new T.Fog(0xb6c6ac,9,38)
 const sun=new T.DirectionalLight(0xffe7bf,2.06),hemi=new T.HemisphereLight(0xfff7e6,0x93a48a,1.34);scene.add(sun,hemi)
 const fingerprint=()=>[scene.background.getHex(),scene.fog.color.getHex(),sun.color.getHex(),hemi.color.getHex(),hemi.groundColor.getHex(),sun.intensity,hemi.intensity,scene.fog.near,scene.fog.far,scene.children.length]
 const base=fingerprint(),draw=createEdenFinale238({scene,sun,sunStrength:2.06,reduced})
 const st={story234:{stage:10},wave:1,clock:0,boss224:null}
 assert.deepEqual(draw.frame(st),{dark:0,restored:false,banner:''});assert.deepEqual(fingerprint(),base)
 st.wave=3;st.boss224={phase:1};st.clock=8;assert.equal(draw.frame(st).dark,0);assert.deepEqual(fingerprint(),base)
 st.boss224.phase=2;st.edenPhase238={at:10};st.clock=10
 const transition=draw.frame(st);assert.equal(transition.banner,'phase');assert.equal(transition.dark,reduced?1:0)
 st.clock=11;const dark=draw.frame(st),dusk=fingerprint();assert.equal(dark.dark,1);assert.notDeepEqual(dusk.slice(0,5),base.slice(0,5));close(sun.intensity,2.06*.64);close(hemi.intensity,1.34*.7);assert.deepEqual(dusk.slice(7),base.slice(7))
 draw.frame(st,{sky:true});assert.deepEqual(fingerprint(),base,'original Joshua daylight exact during sky cut')
 draw.frame(st);assert.deepEqual(fingerprint(),dusk)
 // A loss only retains the current light. It never enters a victory dawn.
 st.phase='lost';st.clock=12;assert.equal(draw.frame(st).restored,false);assert.deepEqual(fingerprint(),dusk)
 st.phase='cast';st.edenDawn238={at:13};st.clock=13;assert.equal(draw.frame(st).banner,'dawn')
 if(!reduced){assert.deepEqual(fingerprint(),dusk);st.clock=13.43;close(draw.frame(st).dark,.5)}
 st.clock=14.1;const dawn=draw.frame(st);assert.equal(dawn.restored,true);assert.equal(dawn.dark,0);assert.deepEqual(fingerprint(),base,'original forest light fully restored')
 st.story234={stage:1};st.edenDawn238=null;st.edenPhase238=null;assert.deepEqual(draw.frame(st),{dark:0,restored:false,banner:''})
 draw.restore();assert.deepEqual(fingerprint(),base)
}
console.log('PASS real Three.js light adapter: 1-10 W3 exact phase cue, dusk, original sky-cut light, win-only restoration, defeat, reduced motion, original fog ranges/light count; no GPU/FPS claim')
