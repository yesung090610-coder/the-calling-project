// A single exact drawing-buffer resize. The former setPixelRatio + setSize
// sequence allocates/clears two buffers even with an unchanged viewport.
// Keep exactly the existing DPR/1.9M-pixel cap and camera projection.
export function createViewport239(renderer,camera){
 let w=0,h=0,dpr=0,closed=false
 return{
  resize(width,height,density){
   if(closed||!Number.isFinite(width)||!Number.isFinite(height)||width<1||height<1)return false
   const ratio=Math.min(2,density||1,Math.sqrt(1900000/(width*height)))
   if(w===width&&h===height&&dpr===ratio)return false
   if(w!==width||h!==height){camera.aspect=width/height;camera.updateProjectionMatrix()}
   renderer.setDrawingBufferSize(width,height,ratio)
   w=width;h=height;dpr=ratio;return true
  },
  close(){closed=true}
 }
}
