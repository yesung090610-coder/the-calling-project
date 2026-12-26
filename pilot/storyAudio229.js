// Audio is subordinate to the Story action, never an action clock.
// Only the original user-recorded Red Sea, Ela and pillars cues are reused.
// Their release, skin contact and ground contact align with the physical poses.
import {createUserCues227} from './userCues227.js'
export function storyAudio229(on=true){
 let ctx,master,halted=false,off=!on,idle=false,kind=null,speed=1,release=false,contact=false,ground=false
 const user=createUserCues227({context:()=>ctx,output:()=>master,muted:()=>off||idle||halted})
 function unlock(){if(halted||off)return;try{const A=globalThis.AudioContext||globalThis.webkitAudioContext;if(!A)return;if(!ctx){ctx=new A();master=ctx.createGain();master.gain.value=.44;master.connect(ctx.destination)}if(ctx.state==='suspended')ctx.resume()?.catch(()=>{});user.stage()}catch{}}
 function stop(){user.stop(false)}
 function mute(v){off=!!v;if(off)stop();else unlock();if(master)master.gain.value=off?0:.44}
 function pause(v){idle=!!v;if(idle)stop()}
 return{unlock,mute,pause,speed(x){speed=x===2?2:1},begin(v){kind=v;release=contact=ground=false;user.begin(v)},
 sample(age,m){if(halted||off||idle)return
  if(!release&&age>=(kind==='sea'?.59:kind==='ela'?.85:m.contact)){release=true;if(kind==='sea'||kind==='ela')user.play('225:'+kind+':release',speed)}
  if(!contact&&age>=m.contact){contact=true;if(kind==='sea'||kind==='ela')user.play('225:'+kind+':contact',speed);else if(kind==='pillars')user.play('pillar',speed)}
  if(!ground&&kind==='pillars'&&age>=m.contact+.115){ground=true;user.play('225:pillars:ground',speed)}
 },stop,close(){if(halted)return;halted=true;stop();user.close();ctx?.close()?.catch(()=>{})}}
}
