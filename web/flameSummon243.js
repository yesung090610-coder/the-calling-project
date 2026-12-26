/* The native rate/free sheet was a visual overlay within the summon dialog,
   not a separate modal. Isolate underlying controls while it is open so a
   keyboard cannot accidentally activate a paid summon behind the sheet.
   Only the original presentation function is wrapped; no draw, cost, save,
   inventory, reward, animation or payment function is called or replaced. */
(()=>{
 const hall=document.getElementById('hall25')
 if(!hall||typeof hall.addEventListener!=='function'||typeof panel74!=='function')return
 const nativePanel=panel74
 let record=null
 function clear(restore){
  const old=record;record=null
  if(!old)return
  for(const entry of old.under){
   const {node,inert,marker}=entry
   if(inert!==undefined)node.inert=inert
   else if(!marker)node.removeAttribute('data-summon-hidden243')
  }
  if(restore&&hall.open&&old.opener?.isConnected&&hall.contains(old.opener))old.opener.focus?.({preventScroll:true})
 }
 panel74=function(n){
  const sheet=hall.querySelector('.sheet74'),opening=!!n
  if(opening&&(!record||record.sheet!==sheet)){
   clear(false)
   if(sheet){const from=document.activeElement
    record={sheet,opener:hall.contains(from)?from:null,under:[]}
   }
  }
  const result=nativePanel.apply(this,arguments)
  if(!opening){clear(true);return result}
  if(record&&sheet&&!sheet.hidden){
   if(!record.under.length)for(const node of sheet.parentElement.children){
    if(node===sheet)continue
    const inert='inert' in node?node.inert:undefined,marker=node.hasAttribute('data-summon-hidden243')
    record.under.push({node,inert,marker})
    if(inert!==undefined)node.inert=true
    else node.setAttribute('data-summon-hidden243','')
   }
   const heading=sheet.querySelector('h3')
   sheet.setAttribute('role','dialog');sheet.setAttribute('aria-modal','true')
   if(heading){heading.id='summonSheetTitle243';heading.tabIndex=-1;sheet.setAttribute('aria-labelledby',heading.id);heading.focus({preventScroll:true})}
   else sheet.querySelector('button')?.focus({preventScroll:true})
  }
  return result
 }
 hall.addEventListener('cancel',e=>{
  if(record&&record.sheet.isConnected&&!record.sheet.hidden){e.preventDefault();panel74(0)}
 })
 hall.addEventListener('close',()=>{if(!hall.open)clear(false)})
})()
