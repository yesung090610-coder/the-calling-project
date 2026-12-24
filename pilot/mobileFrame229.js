// Stable active cadence and no background work during pause, hidden tabs,
// or a parked battle result. One pending callback, including BFCache resume.
export function createBattleFrame229(draw,{request=requestAnimationFrame,cancel=cancelAnimationFrame}={}){
 let running=false,suspended=false,closed=false,pending=null,epoch=0
 function invalidate(){
  epoch++
  if(pending!==null){cancel(pending);pending=null}
 }
 function schedule(){
  if(!running||suspended||closed||pending!==null)return
  const stamp=epoch
  pending=request(now=>{
   if(stamp!==epoch||closed)return
   pending=null
   draw(now)
   schedule()
  })
 }
 return {
  start(){if(!closed){running=true;schedule()}},
  stop(){if(running){running=false;invalidate()}},
  suspend(value){
   if(closed||suspended===value)return
   suspended=value
   if(value)invalidate();else schedule()
  },
  dispose(){if(!closed){closed=true;running=false;invalidate()}}
 }
}
