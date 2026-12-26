// General equipment schema v1. Disabled for real accounts pending separate
// migration approval. Core rules are shared by the native game and story worker.
const AUTO_ENABLE_GEAR256=false
const GEAR_CONFIG256=Object.freeze({rates:Object.freeze([60,27,11,2]),ssrPity:30,urPity:100,price:100,upgrade:20,maxLevel:15,maxItems:10000,archiveBytes:262144,maxGameBytes:1450000})
const GEAR_TIERS256=Object.freeze(['R','SR','SSR','UR'])
const GEAR_SLOTS256=Object.freeze(['무기','목걸이','장갑','갑옷','허리띠','신발'])
const GEAR_OLD_RANK256=Object.freeze([0,0,1,1,2,2,3])
const GEAR_TONE256=Object.freeze(['#7bbaff','#d298ff','#ffdc81','#ff7955'])
const GEAR_CATALOG256=Object.freeze([
 ['목자의 지팡이','shepherd-staff','시편 23:4','지팡이의 보호 비유','비유'],
 ['용사의 활','hero-bow','시편 18:34','놋 활을 당기는 힘의 묘사','영감'],
 ['믿음의 방패','faith-shield','에베소서 6:16','믿음으로 악한 화살을 막는 방패 비유','비유'],
 ['성령의 검','spirit-sword','에베소서 6:17','하나님의 말씀을 성령의 검으로 표현','비유'],
 ['인장 목걸이','signet-necklace','창세기 38:18','인장과 끈은 본문에 나오며 목걸이 형태는 창작','영감'],
 ['지혜의 목걸이','wisdom-necklace','잠언 3:21–22','지혜와 근신이 목의 장식이라는 비유','비유'],
 ['금사슬 목걸이','gold-chain','창세기 41:42','바로가 요셉에게 금사슬을 걸어 줌','본문 장신구'],
 ['왕의 금목걸이','kings-gold-necklace','다니엘 5:29','다니엘에게 금사슬을 걸어 줌','본문 장신구'],
 ['섬김의 장갑','service-gloves','잠언 31:13,19–20','부지런한 손과 섬김을 장갑으로 표현; 장갑은 창작','영감'],
 ['힘의 장갑','strength-gloves','시편 18:34','힘 있는 손의 묘사; 장갑은 창작','영감'],
 ['토기장이의 장갑','potter-gloves','예레미야 18:2–6','토기장이의 작업에서 영감; 장갑은 창작','영감'],
 ['의로운 오른손 장갑','righteous-right-hand-gloves','이사야 41:10','하나님의 의로운 오른손 비유; 장갑은 창작','영감'],
 ['전사의 갑옷','warrior-armor','사무엘상 17:5–6','전사의 비늘 갑옷 묘사에서 일반 장비 디자인','본문 장비'],
 ['믿음과 사랑의 흉배','faith-love-breastplate','데살로니가전서 5:8','믿음과 사랑을 흉배로 표현','비유'],
 ['의의 흉배','righteous-breastplate','에베소서 6:14','의를 흉배로 표현','비유'],
 ['빛의 갑옷','light-armor','로마서 13:12','빛의 갑옷을 입으라는 비유','비유'],
 ['가죽 허리띠','leather-belt','열왕기하 1:8; 마태복음 3:4','가죽 띠를 두른 인물의 옷차림','본문 의복'],
 ['나그네의 띠','traveler-sash','출애굽기 12:11','허리에 띠를 띠고 떠날 준비, 명칭은 창작','영감'],
 ['진리의 허리띠','truth-belt','에베소서 6:14','진리를 허리띠로 표현','비유'],
 ['성실의 띠','faithfulness-belt','이사야 11:5','성실함을 몸의 띠로 표현','비유'],
 ['출애굽의 신','exodus-sandals','출애굽기 12:11','발에 신을 신고 떠날 준비; 명칭은 창작','본문 의복'],
 ['사도의 신','apostle-sandals','사도행전 12:8','천사가 베드로에게 신을 신으라 명함','본문 의복'],
 ['평안의 신','peace-sandals','에베소서 6:15','평안의 복음이 준비한 신의 비유','비유'],
 ['복음의 길','gospel-path','이사야 52:7; 로마서 10:15','좋은 소식을 전하는 발의 비유; 신발은 창작','영감']
].map(([name,art,verse,source,kind],i)=>Object.freeze({key:Math.floor(i/4)+':'+i%4,slot:Math.floor(i/4),rank:i%4,name,art,verse,source,kind})))
const gearDefinition256=key=>GEAR_CATALOG256.find(a=>a.key===key)
const gearEnabled256=g=>g?.gear256?.version===1
const gearNat256=(n,min=0,max=Number.MAX_SAFE_INTEGER)=>Number.isSafeInteger(n)&&n>=min&&n<=max
const gearDict256=o=>o&&typeof o==='object'&&!Array.isArray(o)
const gearRecord256=g=>gearEnabled256(g)?g.gear256:null
const gearItem256=(g,id)=>gearRecord256(g)?.items.find(a=>a.id===id)
const gearMeta256=a=>a&&gearDefinition256(a.key)
const gearMaxLevel256=d=>d.slot===0||d.slot===3?15:[15,12,8,4][d.rank]
function enableGear256(g){
 if(gearEnabled256(g))return true
 if(g?.journey?.fight)return false
 const archive=JSON.parse(JSON.stringify(Object.fromEntries(['bag','equip','armor','extras59','load59','pity','rare','heroVersion'].filter(k=>Object.hasOwn(g,k)).map(k=>[k,g[k]]))))
 if(new TextEncoder().encode(JSON.stringify(archive)).length>GEAR_CONFIG256.archiveBytes)return false
 // Only these equipment fields are archived/cleared. No study, roster, stage,
 // expedition, currency, or signature progression is changed.
 const gear256={version:1,next:1,items:[],owners:{player:{},companions:{}},pity:{ssr:0,ur:0},legacyArchive:archive}
 const equipment={gear256,bag:[],equip:-1,armor:-1,extras59:[],load59:{},pity:0,rare:0,heroVersion:1}
 // Cloud currently accepts up to 1.5 MB; keep conservative room for the clock.
 if(new TextEncoder().encode(JSON.stringify({...g,...equipment})).length>GEAR_CONFIG256.maxGameBytes)return false
 Object.assign(g,equipment)
 return true
}
function validateGear256(g){
 if(g.gear256==null)return true
 const a=g.gear256
 if(!gearEnabled256(g)||!gearDict256(a)||!gearNat256(a.next,1)||!Array.isArray(a.items)||a.items.length>GEAR_CONFIG256.maxItems||!gearDict256(a.owners)||!gearDict256(a.owners.player)||!gearDict256(a.owners.companions)||!gearDict256(a.pity)||!gearNat256(a.pity.ssr,0,GEAR_CONFIG256.ssrPity-1)||!gearNat256(a.pity.ur,0,GEAR_CONFIG256.urPity-1))return false
 const lookup=new Map()
 for(const item of a.items){
  if(!gearDict256(item)||!gearNat256(item.id,1,a.next-1)||lookup.has(item.id)||!gearDefinition256(item.key)||!gearNat256(item.level,0,gearMaxLevel256(gearDefinition256(item.key)))||typeof item.fresh!=='boolean')return false
  lookup.set(item.id,item)
 }
 const seen=new Set()
 const goodRow=(row,player)=>gearDict256(row)&&Object.entries(row).every(([slot,id])=>{
  const d=gearMeta256(lookup.get(id));if(!d||String(d.slot)!==slot||player&&![0,3].includes(d.slot)||seen.has(id))return false
  seen.add(id);return true
 })
 if(!goodRow(a.owners.player,true)||!Object.entries(a.owners.companions).every(([id,row])=>String(+id)===id&&g.journey?.met.includes(+id)&&goodRow(row,false)))return false
 if(a.legacyArchive!=null&&(!gearDict256(a.legacyArchive)||Object.keys(a.legacyArchive).some(k=>!['bag','equip','armor','extras59','load59','pity','rare','heroVersion'].includes(k))||new TextEncoder().encode(JSON.stringify(a.legacyArchive)).length>GEAR_CONFIG256.archiveBytes))return false
 // Legacy fields must stay empty under v1; prevents parallel grants.
 return Array.isArray(g.bag)&&g.bag.length===0&&(!g.extras59||!g.extras59.length)&&(!g.load59||Object.keys(g.load59).length===0)&&(g.equip??-1)===-1&&(g.armor??-1)===-1
}
function gearCanGrant256(g,n=1){const a=gearRecord256(g);return !!a&&a.items.length+n<=GEAR_CONFIG256.maxItems&&Number.isSafeInteger(a.next+n)&&new TextEncoder().encode(JSON.stringify(g)).length+n*128<=GEAR_CONFIG256.maxGameBytes}
function grantGear256(g,key,level=0){
 if(!gearDefinition256(key)||!gearNat256(level,0,gearMaxLevel256(gearDefinition256(key)))||!gearCanGrant256(g))return null
 const a=gearRecord256(g),item={id:a.next++,key,level,fresh:true}
 a.items.unshift(item);return item
}
function gearRollRank256(record,rng=Math.random){
 const cfg=GEAR_CONFIG256,v=rng()*100
 if(!Number.isFinite(v)||v<0||v>=100)throw Error('invalid gear RNG')
 let sum=0,rank=cfg.rates.findIndex(n=>{sum+=n;return v<sum})
 if(record.pity.ur+1>=cfg.urPity)rank=3
 else if(record.pity.ssr+1>=cfg.ssrPity)rank=Math.max(2,rank)
 record.pity.ssr=rank>=2?0:record.pity.ssr+1
 record.pity.ur=rank===3?0:record.pity.ur+1
 return rank
}
function rollGear256(g,rng=Math.random){
 if(!gearCanGrant256(g))return null
 const rank=gearRollRank256(gearRecord256(g),rng),slot=Math.floor(rng()*6)
 return grantGear256(g,slot+':'+rank)
}
function gearOwner256(g,id){
 const a=gearRecord256(g);if(!a)return null
 if(Object.values(a.owners.player).includes(id))return 'player'
 const k=Object.keys(a.owners.companions).find(i=>Object.values(a.owners.companions[i]).includes(id))
 return k==null?null:+k
}
function gearEquipPure256(g,who,id){
 const a=gearRecord256(g),item=gearItem256(g,id),d=gearMeta256(item)
 if(!a||!d||who==='player'&&![0,3].includes(d.slot)||who!=='player'&&!g.journey?.met.includes(who))return false
 const prior=gearOwner256(g,id)
 const row=k=>k==='player'?a.owners.player:(a.owners.companions[k]??={})
 if(prior!==null)delete row(prior)[d.slot]
 if(prior!==who)row(who)[d.slot]=id
 item.fresh=false;return true
}
function gearLevelPower256(a){
 const d=gearMeta256(a);if(!d)return 0
 if(d.slot===0||d.slot===3)return 1+d.rank+Math.floor(a.level/5)
 return 1+Number(a.level>=gearMaxLevel256(d))
}
function gearCompBonus256(g,i){
 const a=gearRecord256(g);if(!a)return null
 const row=a.owners.companions[i]||{},p=k=>gearLevelPower256(gearItem256(g,row[k]))
 return [p(0)+p(2),p(3)+p(4),Math.min(3,p(1)+p(5))]
}
let fixtureGearBonus256=null
function gearPlayer256(g,slot){return gearItem256(g,gearRecord256(g)?.owners.player[slot])}
function playerLevel256(g,slot){return gearEnabled256(g)?gearPlayer256(g,slot)?.level||0:g.bag[slot===0?g.equip:g.armor]?.l||0}
function gearPlayerSet256(g){return [0,3].every(slot=>gearMeta256(gearPlayer256(g,slot))?.rank===3)}
function gearLegacyView256(g,slot){
 const a=gearPlayer256(g,slot),d=gearMeta256(a);if(!d)return undefined
 const k=[0,2,4,6][d.rank],w=slot===3?[4,4,5,6][d.rank]:[2,1,3,0][d.rank]
 return {n:ranks[k]+' · '+weapons[w],k,l:a.level}
}
function gearName256(item){const d=gearMeta256(item);return d?GEAR_TIERS256[d.rank]+' · '+d.name:''}
function gearResult256(item,note='무기고에 추가'){const d=gearMeta256(item);return {title:gearName256(item),rank:d.rank,art:gearArt256(d),tone:GEAR_TONE256[d.rank],note,gearV256:true}}
function gearArt256(d){return '<img class="gearArt256" src="/gear-'+d.art+'.webp" alt="'+d.name+'" decoding="async">'}
function gearLegacyKey256(name,k){
 const w=weapons.findIndex(v=>name.endsWith(v)),slot=w>=4?3:0
 return slot+':'+(GEAR_OLD_RANK256[k]??0)
}

function gearTerms256(text){return gearEnabled256(s)?text.replaceAll('희귀 이상','SR 이상').replaceAll('전설 이상','SSR 이상').replaceAll('전설 장비','SSR 장비'):text}
// Offline rollback preview only; never writes a live account. Keep new gear
// separately if a legacy restoration is ever explicitly authorized.
function recoverLegacyGearPreview256(g){
 const a=gearRecord256(g);if(!a?.legacyArchive)return null
 const fresh=JSON.parse(JSON.stringify(g)),newGear=JSON.parse(JSON.stringify(a))
 delete fresh.gear256
 for(const k of ['bag','equip','armor','extras59','load59','pity','rare','heroVersion']){
  if(Object.hasOwn(a.legacyArchive,k))fresh[k]=JSON.parse(JSON.stringify(a.legacyArchive[k]))
  else delete fresh[k]
 }
 return {game:fresh,newGear}
}
