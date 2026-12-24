export class E{
 constructor(tag='div'){this.tag=tag;this.kids=[];this.classes=new Set;this.classList={toggle:(k,b)=>b?this.classes.add(k):this.classes.delete(k),add:(...k)=>k.forEach(x=>this.classes.add(x)),remove:(...k)=>k.forEach(x=>this.classes.delete(x))};this.props={};this.attrs={};this.dataset={};this.style={setProperty:(k,v)=>this.props[k]=v,getPropertyValue:k=>this.props[k]??'',removeProperty:k=>delete this.props[k]};this.hidden=false;this.disabled=false;this.textContent='';this.innerHTML=''}
 cloneNode(deep){const o=new E(this.tag);o.className=this.className;o.classes=new Set(this.classes);o.attrs={...this.attrs};o.props={...this.props};o.dataset={...this.dataset};o.textContent=this.textContent;o.innerHTML=this.innerHTML;if(deep)this.kids.forEach(c=>o.append(c.cloneNode(true)));return o}
 append(...x){this.kids.push(...x)}appendChild(x){this.append(x);return x}get lastElementChild(){return this.kids.at(-1)}
 setAttribute(k,v){this.attrs[k]=v}getAttribute(k){return this.attrs[k]}getAnimations(){return []}
 querySelectorAll(q){const matches=o=>q==='.life211 i'?o.tag==='i':q.startsWith('[data-member=')?o.dataset.member===q.split('"')[1]:q[0]==='.'?(o.className??'').split(/\s+/).includes(q.slice(1)):o.tag===q
  return this.kids.flatMap(c=>[...(matches(c)?[c]:[]),...c.querySelectorAll(q)])}
 querySelector(q){return this.querySelectorAll(q)[0]??null}
}
export const bar=()=>{const x=new E();for(const t of ['span','em','b','small']){const el=new E(t);if(t==='small')el.className='venom';x.append(el)}return x}
