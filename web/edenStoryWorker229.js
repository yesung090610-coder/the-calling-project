import {createEdenStoryKernel229} from './edenStoryKernel229.js?v=232'
const run=createEdenStoryKernel229()
let closed=false
// The worker runs no account boot, cloud or persistence API, and its only
// external capability is this pair of bounded messages to the owning page.
globalThis.addEventListener('message',({data})=>{
  if(closed||!data||typeof data!=='object'||Array.isArray(data))return
  try{
    globalThis.postMessage(run(data))
    if(data.type==='exit'){closed=true;globalThis.close()}
  }catch(error){
    closed=true
    console.error('Eden Story fixture stopped',error)
    globalThis.postMessage({id:Number.isSafeInteger(data.id)?data.id:0,type:'fallback',reason:'kernel-unavailable'})
    globalThis.close()
  }
})
