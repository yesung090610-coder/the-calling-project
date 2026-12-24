// Exact-input cache. No rounding, throttle, changed collision math or input
// delay. Caller can mutate its projected-point scratch array on the next frame.
export function memoStoryChips229(solve){
 let w=-1,h=-1,output=null,previous=[]
 return (points,width,height)=>{
  let same=output!==null&&w===width&&h===height&&previous.length===points.length
  for(let i=0;same&&i<points.length;i++){const p=points[i],s=previous[i];same=s.i===p.i&&s.hidden===p.hidden&&(p.hidden||s.x===p.x&&s.y===p.y)}
  if(same)return output
  w=width;h=height;previous.length=points.length
  for(let i=0;i<points.length;i++){const p=points[i],s=previous[i]??(previous[i]={});s.i=p.i;s.x=p.x;s.y=p.y;s.hidden=p.hidden}
  return output=solve(points,width,height)
 }
}
