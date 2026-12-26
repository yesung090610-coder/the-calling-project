const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(process.env.EDEN_SOURCE||path.join(__dirname,'..')),read=n=>fs.readFileSync(path.join(root,'web',n),'utf8');
const el=()=>({style:{setProperty(){}},classList:{add(){},remove(){},toggle(){}},querySelector(){return null},dataset:{},close(){},showModal(){}});
const ctx=vm.createContext({assert,console,URLSearchParams,location:{search:''},window:{scrollTo(){},addEventListener(){}},localStorage:{getItem(){return null},setItem(){}},document:{getElementById:()=>null,addEventListener(){},body:el(),querySelector:()=>null},setInterval(){},setTimeout(){},clearTimeout(){},matchMedia:()=>({matches:true})});
for(const [,f] of read('index.html').matchAll(/<script src="(\w+\.js)\?v=\d+"/g)){
 if(f==='art.js')ctx.sky={getContext:()=>({fillRect(){},createLinearGradient:()=>({addColorStop(){}}),createRadialGradient:()=>({addColorStop(){}})})};
 vm.runInContext(read(f).replace('\nbootGame()','\n'),ctx,{filename:f});
}
const seeds=Number(process.env.SEEDS||20),decks={solo:[10],duo:[10,1],common:[10,7,1],mixed:[10,5,1],guard:[9,7,1,3],strong:[10,5,13,0,24]};
const stages=(process.env.STAGES||'1,2,3,4,5,6,7,8,9,10').split(',').map(Number), offsets=(process.env.OFFSETS||'0').split(',').map(Number), policies=(process.env.POLICIES||'auto').split(',');
ctx.options={seeds,stages,offsets,policies,decks:Object.fromEntries((process.env.DECKS||Object.keys(decks).join(',')).split(',').map(k=>[k,decks[k]]))};
const cases=vm.runInContext("("+(function(options){
 // All damage, targeting, enemy intent, skills, flags, turns and victory use the shipping code.
 // No real save, account, DOM rendering, animations or network used.
 go=t=>{tab=t;migrate25()};turnEffects=()=>{};routeGate21=()=>go(8);redrawEdenTurn146=()=>true;save=()=>{};
 const fresh=JSON.stringify(s),out=[];
 for(const [label,ids] of Object.entries(options.decks))for(const n of options.stages)for(const off of options.offsets)for(const policy of options.policies){
  const rows=[];
  for(let seed=1;seed<=options.seeds;seed++){
   s=JSON.parse(fresh);let rng=Math.imul(seed,2654435761)>>>0;Math.random=()=>((rng=(Math.imul(rng,1664525)+1013904223)>>>0)/4294967296);
   const p=progression(),j=journey(),level=Math.max(1,edenLevelAt108(n)+off);j.met=[...ids];j.party=[...ids];
   for(const i of ids)ledger25().levels[i]=level;
   formation();p.edenCleared106=n-1;initHero();mission('story',0,true,n);const f=j.fight;
   assert(f&&f.front44.wave===1&&f.field.escorts.length===6);
   let peak=0,fullKo=0;
   while(f.turn<160&&f.enemy&&f.hp){
    const m=intent31(f),key=m.edenAnchor;
    f.field.mark=policy==='mark'&&m.special&&Number.isInteger(key)&&canAim32(f,key)?key:autoMark(f);
    const a=chooseMove(f),turn=f.turn,hp={...f.field.hp};
    act(a.i,a.skill,a.pair,a.moses??a.kit47);assert.equal(f.turn,turn+1);
    for(const id of ids){const dmg=hp[id]-f.field.hp[id];peak=Math.max(peak,dmg/unitMax(id));if(dmg>0&&hp[id]===unitMax(id)&&!f.field.hp[id])fullKo++;}
   }
   assert(f.hp===0||f.enemy===0);
   rows.push({win:Number(!f.enemy),survive:Number(ids.every(i=>f.field.hp[i]>0)),hp:f.hp/teamMax25(),turn:f.turn,peak,fullKo,stars:countStars37(f.stageRun112||0)});
  }
  const med=key=>{const a=rows.map(r=>r[key]).sort((x,y)=>x-y);return Math.round((a[(a.length-1)>>1]+a[a.length>>1])*500)/1000;};
  out.push({label,n,off,policy,N:rows.length,W:rows.filter(r=>r.win).length,S:rows.filter(r=>r.survive).length,H:med('hp'),T:med('turn'),biggest:Math.round(100*Math.max(...rows.map(r=>r.peak))),oneShots:rows.reduce((s,r)=>s+r.fullKo,0),star3:rows.filter(r=>r.stars===3).length});
 }
 return out;
}).toString()+")(options)",ctx);
if(process.env.JSON_OUT)fs.writeFileSync(process.env.JSON_OUT,JSON.stringify(cases,null,2));
for(const c of cases)console.log([c.label,c.n,c.off,c.policy,c.W+'/'+c.N,c.S,c.H,c.T,c.biggest+'%',c.oneShots,c.star3].join('\t'));
