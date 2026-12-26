// The identical six visual assets used in the companion and classic battle UI.
// No simulation, targeting, or save state is owned here.
const src253=Object.freeze({'불':'/element-fire253.webp','물':'/element-water253.webp','땅':'/element-earth253.webp','바람':'/element-wind253.webp','빛':'/element-light253.webp','어둠':'/element-dark253.webp'})
export function makeElementArt253(doc){
 const root=doc.createElement('span'),img=doc.createElement('img'),fallback=doc.createElement('bdi')
 root.className='elementArt253';root.hidden=true
 img.className='elementImage253';img.alt='';img.width=16;img.height=16;img.decoding='async'
 fallback.className='elementFallback253';fallback.setAttribute('aria-hidden','true')
 root.setAttribute('role','img');root.append(img,fallback)
 img.onload=()=>{root.dataset.ready253='1'}
 img.onerror=()=>{root.dataset.ready253='0'}
 let current
 function update(element){
  if(current===element)return
  current=element;root.hidden=!src253[element];root.dataset.ready253='0'
  if(root.hidden)return
  root.dataset.element253=element;root.setAttribute('aria-label','속성 '+element)
  fallback.textContent=element;img.src=src253[element]
  if(img.complete&&img.naturalWidth)root.dataset.ready253='1'
 }
 return{root,update}
}
