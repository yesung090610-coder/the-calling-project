const vm=require('node:vm'),fs=require('node:fs'),A=require('node:assert/strict')
let current={},j={party:[13]},doc={querySelector:()=>null},context=vm.createContext({MosesRigReady143:true,exhibition56:false,journey:()=>j,document:doc,battleCurrent105:f=>f===current,clearTimeout})
vm.runInContext(fs.readFileSync('web/mosesBattle144.js','utf8'),context)
const battle=(mode='story',chapter=0,edenStage106=1)=>({mode,chapter,edenStage106,field:{hp:{13:3}}}),f=battle()
A.equal(context.mosesEligible144(f),true)
for(const x of [null,battle('dungeon'),battle('story',1),battle('story',0,2),battle('story',0,10),battle('boss')])A.equal(context.mosesEligible144(x),false)
context.exhibition56=true;A.equal(context.mosesEligible144(f),false);context.exhibition56=false
j.party=[5];A.equal(context.mosesEligible144(f),false);j.party=[5,13]
A.match(context.mosesBattleToggle144(f,false),/aria-pressed="false"/)
A.equal(context.mosesBattleToggle144(f,true),'')
const f2=battle();f2.field.hp[13]=0;A.equal(context.mosesBattleToggle144(f2,false),'')
context.MosesRigReady143=false;A.equal(context.mosesBattleToggle144(f,false),'')
A.doesNotMatch(JSON.stringify(f),/moses|144/)
console.log('PASS trial limited to Eden 1-1 + living Moses, off by default, absent in generic rehearsal/other stages')
context.exhibition56=['82'];context.location={search:'?arena=82&meadow=1'};context.URLSearchParams=URLSearchParams
context.MosesRigReady143=true;A.equal(context.mosesEligible144(f),true)
context.location.search='?arena=82';A.equal(context.mosesEligible144(f),false)
