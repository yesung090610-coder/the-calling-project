// Read-only, targeted DOM assist for the official 3D field. Never reads
// account state or writes battle state. No render-loop allocations for
// unchanged content. All parts come from typed event/attribute callers.
export const affinityTone260=p=>p>0?'positive':p<0?'negative':'neutral'
export function markTone260(node,tone){
 if(node&&node.getAttribute('data-tone260')!==tone)node.setAttribute('data-tone260',tone)
}
const rendered260=new WeakMap()
export function renderParts260(node,parts){
 const live=parts.filter(v=>v?.text)
 const signature=JSON.stringify(live)
 if(rendered260.get(node)===signature)return
 rendered260.set(node,signature)
 const doc=node.ownerDocument||globalThis.document
 if(!doc?.createElement){node.textContent=live.map(v=>v.text).join(' · ');return}
 node.textContent=''
 live.forEach((v,k)=>{const el=doc.createElement('span');el.textContent=(k?' · ':'')+v.text;if(v.tone){el.className='meaning260 compactMeaning260';markTone260(el,v.tone)}node.append(el)})
}
// The combat feedback component exposes a finite grammar from the actual
// impact events. "적 유리" is intentionally not green from player viewpoint.
export function feedbackParts260(value,targetIsAlly=false){
 return String(value??'').split(' · ').filter(Boolean).map(text=>{
  let tone='neutral'
  if(text.startsWith('공격 '))tone=targetIsAlly?'negative':'damage'
  else if(text.startsWith('독 '))tone='negative'
  else if(text.startsWith('회복 '))tone='positive'
  else if(['방패 ','보호 ','막음 '].some(v=>text.startsWith(v)))tone='shield'
  else if(text.startsWith('적 유리 '))tone='negative'
  else if(text.startsWith('적 불리 '))tone='positive'
  else if(text.startsWith('유리 ')||text.startsWith('사명 '))tone='positive'
  else if(text.startsWith('불리 '))tone='negative'
  return{text,tone}
 })
}
