// Authored combat score. All deadlines are fractions of the EXISTING actor's
// registered contact, never new game events. The last entry is Aaron's solo staff.
import {davidPcm227} from './davidFoley227.js'
export const CUES225=[['wind','sea','hail','fang'],['jaw','pillars','gate'],['sling','ela','goliath'],['commander','jericho','sun'],['encourage','ward','almond']]
const rows={
wind:['helix',0x43cddd,0xd6fff5,.70,.42,.68,0,'air'], sea:['crest',0x3396bb,0xf4ffec,1.12,.61,.57,.009,'water'],hail:['ice',0x659cbf,0xeaf9ff,.84,.49,.63,.007,'crystal'],fang:['fang',0x799a44,0xdeeda5,.46,.30,.72,0,'leather'],
jaw:['slash',0xb08c59,0xffe1a9,.80,.34,.63,.010,'bone'],pillars:['quarry',0x98734d,0xe2c091,1.16,.65,.70,.025,'rock'],gate:['timber',0x95653a,0xe0b56d,1.26,.61,.73,.022,'timber'],
sling:['stone',0xc3a775,0xffe6b1,.46,.27,.56,0,'pebble'],ela:['pierce',0x92796a,0xe8dfbc,.83,.41,.70,.007,'sling'],goliath:['cleave',0x93a8ae,0xffe1a0,1.09,.48,.74,.017,'steel'],
commander:['thrust',0x95afb0,0xffd78e,.78,.32,.76,.006,'bronze'],jericho:['fault',0xaf8964,0xf0d2a3,1.10,.65,.44,.020,'masonry'],sun:['sunrise',0xe8b859,0xfff4c6,.77,1.26,.62,0,'hymn'],
encourage:['petal',0xb09362,0xf6e5a0,.48,.53,.55,0,'reed'],ward:['ward',0x61b5ae,0xe2efcf,.74,.60,.61,0,'glass'],almond:['bloom',0x83bb75,0xf7ead7,.84,.72,.52,0,'flower'],staff:['stave',0xa38f59,0xffe8a8,.57,.34,.73,.005,'wood']}
export const SCORE225=Object.fromEntries(Object.entries(rows).map(([id,[shape,base,light,radius,tail,release,kick,timbre]])=>[id,Object.freeze({id,shape,base,light,radius,tail,release,kick,timbre})]))
export function score225(a){return SCORE225[a?.finalStand?'staff':CUES225[a?.actor]?.[a?.kind]]}
// Compact procedural instrument bank. No remote file, music bus, or persistent
// setting. Midrange texture remains audible on a phone at modest volume.
const specs={
 air:[530,212,.21,.24,.93,1.3],water:[223,105,.33,.43,.88,1.36],crystal:[1060,610,.22,.74,.28,2.72],leather:[245,113,.13,.57,.73,1.6],bone:[520,163,.17,.66,.63,2.2],rock:[178,73,.33,.66,.86,1.47],timber:[302,112,.26,.70,.70,1.69],pebble:[720,335,.13,.66,.45,2.17],sling:[540,171,.23,.74,.53,1.76],steel:[897,315,.28,.72,.36,2.62],bronze:[698,310,.21,.68,.30,1.93],masonry:[208,83,.31,.68,.76,1.71],hymn:[396,396,.54,.76,.04,1.50],reed:[477,504,.28,.70,.07,1.34],glass:[737,720,.34,.83,.03,1.50],flower:[560,672,.42,.76,.05,1.25],wood:[393,127,.16,.65,.56,1.62]}
const cache=new Map()
export function pcmImpact225(key,rate=24000){if(cache.has(key+'@'+rate))return cache.get(key+'@'+rate)
 const [,id,part]=key.split(':');if(['sling','ela','goliath'].includes(id)){const out=davidPcm227(id,part,rate);cache.set(key+'@'+rate,out);return out}
 const [f0,f1,dur,tone,grit,partial]=specs[SCORE225[id].timbre],soft=['hymn','glass','reed','flower'].includes(SCORE225[id].timbre),lead=part==='release'
 const time=lead?Math.min(.22,dur*.80):dur,out=new Float32Array(Math.ceil(time*rate));let seed=3917+id.length*117,lp=0,lp2=0,phase=0,ph2=0;
 for(let i=0;i<out.length;i++){const t=i/rate,k=t/time,n=((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2147483648-1);lp+=(n-lp)*(.06+.19*(1-k));lp2+=(lp-lp2)*.12
  const f=lead?f0*(.52+.58*k):f1+(f0-f1)*Math.exp(-t*(soft?7:23));phase+=2*Math.PI*f/rate;ph2+=2*Math.PI*f*partial/rate
  const env=(1-Math.exp(-t*(lead?55:soft?68:780)))*Math.exp(-(soft?3.2:lead?2.6:5.3)*k)*Math.min(1,(1-k)*16),spark=Math.sin(phase)+.32*Math.sin(ph2)+.13*Math.sin(phase*2.997)
  const wave=lead?soft?.21*spark+.04*lp:.81*(lp-lp2)+.13*Math.sin(phase):tone*.55*spark+grit*((lp-lp2)*2.4+.16*n)*Math.exp(-k*.9)
  out[i]=Math.tanh(wave*(soft?.60:.79))*env*(lead?.58:.79)
 }cache.set(key+'@'+rate,out);return out}
