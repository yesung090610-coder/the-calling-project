// Read-only numeric bridge: a private fight has enough information to reconstruct
// combat, never the account record, account identity, text, dates, money or history.
export const HEROES229=Object.freeze([26,4,13,5,28])
export function partyShape229(r){return Array.isArray(r)&&r.length===5&&r.every(i=>i===null||HEROES229.includes(i))&&r.some(i=>i!==null)&&new Set(r.filter(i=>i!==null)).size===r.filter(i=>i!==null).length}
const N=(n,lo,hi)=>Number.isSafeInteger(n)&&n>=lo&&n<=hi
const vector=(a,n,lo,hi)=>Array.isArray(a)&&a.length===n&&a.every(i=>N(i,lo,hi))
const gearOK=a=>a===null||Array.isArray(a)&&a.length===2&&N(a[0],0,6)&&N(a[1],0,9999)
export function validatePartyProjection229(d){
 const keys=(o,k)=>o&&Object.keys(o).length===k.length&&k.every(x=>Object.hasOwn(o,x))
 if(!keys(d,['line','order','metCount','units','hand','armor','sacred','training'])||!partyShape229(d.line)||!Array.isArray(d.order)||d.order.length!==d.line.filter(i=>i!==null).length||new Set(d.order).size!==d.order.length||!d.order.every(i=>i!==null&&d.line.includes(i))||!N(d.metCount,d.line.filter(i=>i!==null).length,32)||!Array.isArray(d.units)||d.units.length!==d.line.length||!gearOK(d.hand)||!gearOK(d.armor)||!vector(d.training,6,0,3)||!Array.isArray(d.sacred)||d.sacred.length>17||!d.sacred.every(x=>Array.isArray(x)&&x.length===2&&N(x[0],0,16)&&N(x[1],1,4))||new Set(d.sacred.map(x=>x[0])).size!==d.sacred.length)return false
 return d.units.every((u,k)=>d.line[k]===null?u===null:keys(u,['id','lv','star','bond','rank','wins','exalt','kit'])&&u.id===d.line[k]&&N(u.lv,1,50)&&N(u.star,1,6)&&N(u.bond,0,12)&&N(u.rank,0,5)&&N(u.wins,0,50)&&N(u.exalt,0,3)&&Array.isArray(u.kit)&&u.kit.length===6&&u.kit.every((x,i)=>i===0||i===3?gearOK(x):x===null||x===1))
}
export function currentLine229(g){
 const j=g?.journey
 if(!j||j.fight||!Array.isArray(j.party)||!j.party.length||j.party.length>5||!Array.isArray(j.met)||!j.party.every(i=>j.met.includes(i))||new Set(j.party).size!==j.party.length)return null
 const line=Array.isArray(j.line)&&j.line.length===5&&j.party.every(i=>j.line.includes(i))&&j.line.filter(i=>i!==null).length===j.party.length?j.line.slice():Array.from({length:5},(_,k)=>j.party[k]??null)
 return partyShape229(line)?line:null
}
export function projectParty229(g,training=[0,0,0,0,0,0]){
 const line=currentLine229(g);if(!line)return null
 const p=g.progress||{},l=p.fellow25||{},bag=g.bag||[],item=k=>Number.isInteger(k)&&k>=0&&bag[k]?[bag[k].k,bag[k].l]:null
 const d={line,order:[...g.journey.party],metCount:g.journey.met.length,units:line.map(id=>id===null?null:{id,lv:l.levels?.[id]??1,star:l.stars?.[id]??1,
 bond:Math.min(12,p.bond?.[id]??0),rank:p.relicRanks?.[id]??0,wins:Math.min(50,l.ascent?.wins?.[id]??0),exalt:l.ascent?.exalt?.[id]??0,
 kit:Array.from({length:6},(_,i)=>{const k=g.load59?.[id]?.[i];return i===0||i===3?item(k):k==null?null:1})}),
 hand:item(g.equip),armor:item(g.armor),sacred:Object.values(p.slots||{}).map(i=>[i,p.pieces?.[i]??0]),training:[...training]}
 return validatePartyProjection229(d)?d:null
}
