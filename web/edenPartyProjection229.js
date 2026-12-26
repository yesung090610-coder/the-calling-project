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
 return d.units.every((u,k)=>d.line[k]===null?u===null:keys(u,['id','lv','star','bond','rank','wins','exalt','kit',...(u&&Object.hasOwn(u,'bonus256')?['bonus256']:[]),...(u&&Object.hasOwn(u,'exclusiveBonus257')?['exclusiveBonus257']:[])])&&(!Object.hasOwn(u,'bonus256')||Array.isArray(u.bonus256)&&u.bonus256.length===3&&u.bonus256.every((n,i)=>N(n,0,i===2?3:9)))&&(!Object.hasOwn(u,'exclusiveBonus257')||N(u.exclusiveBonus257,0,12))&&u.id===d.line[k]&&N(u.lv,1,50)&&N(u.star,1,6)&&N(u.bond,0,12)&&N(u.rank,0,5)&&N(u.wins,0,50)&&N(u.exalt,0,3)&&Array.isArray(u.kit)&&u.kit.length===6&&u.kit.every((x,i)=>i===0||i===3?gearOK(x):x===null||x===1))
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
 const gear=g.gear256?.version===1?g.gear256:null,by=gear?new Map(gear.items.map(a=>[a.id,a])):null
 const newItem=(id,slot)=>{const a=by?.get(id),m=/^([0-5]):([0-3])$/.exec(a?.key);return m&&+m[1]===slot&&N(a.level,0,15)?{rank:+m[2],level:a.level}:null}
 const power=(a,slot)=>!a?0:slot===0||slot===3?1+a.rank+Math.floor(a.level/5):1+Number(a.level>=[15,12,8,4][a.rank])
 const player=slot=>{const a=newItem(gear?.owners.player[slot],slot);return a?[a.rank*2,a.level]:null}
 const bonus=id=>{const row=gear.owners.companions[id]||{},p=slot=>power(newItem(row[slot],slot),slot);return [p(0)+p(2),p(3)+p(4),Math.min(3,p(1)+p(5))]}
 const exclusive=g.exclusive257?.version===1?g.exclusive257:null,exclusiveIds=[13,26,5,4,28,11,18,14,0,24]
 const ex=id=>exclusive&&exclusiveIds.includes(id),eq=id=>ex(id)&&exclusive.equipped[id]===true?exclusive.owned[id]:null
 const d={line,order:[...g.journey.party],metCount:g.journey.met.length,units:line.map(id=>id===null?null:{id,lv:l.levels?.[id]??1,star:l.stars?.[id]??1,
 bond:Math.min(12,p.bond?.[id]??0),rank:ex(id)?eq(id)?.rank||0:p.relicRanks?.[id]??0,wins:Math.min(50,l.ascent?.wins?.[id]??0),exalt:ex(id)?eq(id)?.exalt||0:l.ascent?.exalt?.[id]??0,
 kit:gear?Array(6).fill(null):Array.from({length:6},(_,i)=>{const k=g.load59?.[id]?.[i];return i===0||i===3?item(k):k==null?null:1}),...(gear?{bonus256:bonus(id)}:{}),...(ex(id)?{exclusiveBonus257:eq(id)?1+eq(id).rank+2*eq(id).exalt:0}:{})}),
 hand:gear?player(0):item(g.equip),armor:gear?player(3):item(g.armor),sacred:[],training:[...training]}
 return validatePartyProjection229(d)?d:null
}
