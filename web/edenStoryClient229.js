import {partyShape229} from './edenPartyProjection229.js'
export const EDEN_STORY_ROSTER229=Object.freeze([26,4,13,5,28])
export const compatibleEdenStory229=partyShape229

// A single worker per preview. IDs allow renderer-side correlation without
// sharing the app state. send() accepts an explicit ID or assigns the next ID.
export function connectEdenStory229(onMessage) {
  if(typeof onMessage!=='function')throw new TypeError('A fixture receiver is required')
  let worker,closed=false,sequence=0
  const pending=new Map()
  const receive=({data})=>{
    if(closed||!data||!pending.has(data.id))return
    clearTimeout(pending.get(data.id));pending.delete(data.id)
    if(data.type==='fallback'&&data.reason==='kernel-unavailable')close()
    onMessage(data)
  }
  const failure=(id,reason)=>{
    if(closed)return
    close()
    onMessage({id,type:'fallback',reason})
  }
  function close(){
    if(closed)return
    closed=true
    for(const timeout of pending.values())clearTimeout(timeout)
    pending.clear()
    worker?.removeEventListener('message',receive)
    worker?.terminate()
  }
  try{
    worker=new Worker(new URL('./edenStoryWorker229.js?v=229',import.meta.url),{type:'module',name:'EdenStoryFixture229'})
    worker.addEventListener('message',receive)
    worker.addEventListener('error',event=>{event.preventDefault();failure(pending.keys().next().value??0,'worker-unavailable')})
    worker.addEventListener('messageerror',()=>failure(pending.keys().next().value??0,'worker-protocol'))
  }catch{
    queueMicrotask(()=>failure(0,'worker-unavailable'))
  }
  function send(message){
    if(closed||!worker||!message||typeof message!=='object')return null
    const id=message.id??sequence+1
    if(!Number.isSafeInteger(id)||id<=sequence||id>Number.MAX_SAFE_INTEGER)return null
    sequence=id
    pending.set(id,setTimeout(()=>failure(id,'worker-timeout'),8000))
    try{
      worker.postMessage({...message,id})
    }catch{
      failure(id,'worker-protocol')
      return null
    }
    return id
  }
  return {send,close}
}
