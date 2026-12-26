// Stable active cadence and no background work during pause, hidden tabs,
// or a parked battle result. One pending callback, including BFCache resume.
export function createBattleFrame229(draw,{request=requestAnimationFrame,cancel=cancelAnimationFrame,snapshot=null}={}){
 let running=false,suspended=false,closed=false,pending=null,epoch=0,redraw=false
 function invalidate(){
  epoch++;redraw=false
  if(pending!==null){cancel(pending);pending=null}
 }
 function schedule(){
  if(closed||pending!==null||(!running||suspended)&&!redraw)return
  const stamp=epoch
  pending=request(now=>{
   if(stamp!==epoch||closed)return
   pending=null
   const live=running&&!suspended,again=redraw;redraw=false
   if(live)draw(now);else if(again)snapshot?.(now)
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
  // A visible paused or finished viewport resize redraws the same pose once.
  // Never restarts a parked animation loop or advances its battle clock.
  redraw(){if(!closed&&snapshot){redraw=true;schedule()}},
  cancelRedraw(){if(redraw&&(!running||suspended))invalidate();else redraw=false},
  dispose(){if(!closed){closed=true;running=false;invalidate()}}
 }
}
