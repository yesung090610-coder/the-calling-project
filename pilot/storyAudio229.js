// Audio is subordinate to the Story action, never an action clock.
// The original two recorded cues are reused only when the original Story kit
// actually performs Red Sea/Ela. Story Samson uses a jawbone, not the pillars.
import {createUserCues227} from './userCues227.js'
export function storyAudio229(on=true){
 let ctx,master,halted=false,off=!on,idle=false,kind=null,speed=1,release=false,contact=false
 const user=createUserCues227({context:()=>ctx,output:()=>master,muted:()=>off||idle||halted})
 function unlock(){if(halted||off)return;try{const A=globalThis.AudioContext||globalThis.webkitAudioContext;if(!A)return;if(!ctx){ctx=new A();master=ctx.createGain();master.gain.value=.44;master.connect(ctx.destination)}if(ctx.state==='suspended')ctx.resume()?.catch(()=>{});user.stage()}catch{}}
 function stop(){user.stop(false)}
 function mute(v){off=!!v;if(off)stop();else unlock();if(master)master.gain.value=off?0:.44}
 function pause(v){idle=!!v;if(idle)stop()}
 return{unlock,mute,pause,speed(x){speed=x===2?2:1},begin(v){kind=v;release=contact=false;user.begin(v)},
 sample(age,m){if(halted||off||idle)return
  if(!release&&age>=Math.max(0,m.contact-.31)){release=true;if(kind==='sea'||kind==='ela')user.play('225:'+kind+':release',speed)}
  if(!contact&&age>=m.contact){contact=true;if(kind==='sea'||kind==='ela')user.play('225:'+kind+':contact',speed)}
 },stop,close(){if(halted)return;halted=true;stop();user.close();ctx?.close()?.catch(()=>{})}}
}
