// Native v244/v245 source realms: original routes, states, caption, stage panels,
// exact adventure tail, simple/Bible-map identity and new Story navigation.
// Memory-only fixtures, no user storage, network, audio or actual data.
import vm from 'node:vm'
import assert from 'node:assert/strict'
import {readFileSync as read,existsSync} from 'node:fs'
import {resolve} from 'node:path'
import {createHash} from 'node:crypto'
const base=resolve(process.env.BASELINE244||'../v244-combat-polish'),now=resolve('.')
function fixture(root){
 const mem=new Map(),events=[],dom=new Map()
 const el=()=>({isConnected:true,style:{setProperty(){}},classList:{add(){},remove(){},toggle(){},contains(){return false}},dataset:{},
  innerHTML:'',querySelector(){return null},querySelectorAll(){return []},scrollIntoView(){},insertAdjacentHTML(){},showModal(){this.open=true},close(){this.open=false},setAttribute(){},removeAttribute(){},addEventListener(){}})
 const get=id=>{if(['intro50','bgmNow102','sides18'].includes(id))return null;if(!dom.has(id))dom.set(id,el());return dom.get(id)}
 const stage=el(),ctx=vm.createContext({console,assert,URLSearchParams,location:{search:'',origin:'https://synthetic.invalid'},matchMedia:()=>({matches:true}),scrollY:0,scrollTo(){},confirm:()=>true,
  window:{scrollTo(){},addEventListener(){},scrollY:0,confirm:()=>true},
  localStorage:{getItem:k=>mem.get(k)||null,setItem:(k,v)=>mem.set(k,v)},sessionStorage:{getItem:()=>null,setItem(){}},
  document:{body:el(),getElementById:get,addEventListener(){},querySelector:q=>q==='.anvil'||q==='#moment .relicView'?stage:null,querySelectorAll:()=>[]},toast:get('toast'),
  setInterval(){},setTimeout(){},clearTimeout(){},fetch(){throw Error('network prohibited')},
  sky:{getContext:()=>({fillRect(){},createLinearGradient:()=>({addColorStop(){}}),createRadialGradient:()=>({addColorStop(){}})})}})
 const run=code=>vm.runInContext(code,ctx)
 run('let r241=11;Math.random=()=>{r241=(Math.imul(r241,1664525)+1013904223)>>>0;return r241/4294967296}')
 for(const m of read(resolve(root,'web/index.html'),'utf8').matchAll(/<script src="(\w+\.js)\?v=\d+"/g))run(read(resolve(root,'web',m[1]),'utf8').replace('\nbootGame()','\n'))
 ctx.events=events
 run(`s={start:true,free:false,xp:0,xpCurve:1,g:12450,days:{},bag:[{n:'희귀 · 새벽의 검',k:2,l:0,fresh:true},{n:'일반 · 은빛 기사 갑옷',k:0,l:0},{n:'고급 · 새벽의 검',k:1,l:0}],equip:2,armor:1,heroVersion:1,n:1,items:[],notes:{},fav:[],pity:0,rare:0,fx:false};
  const j241=journey(),p241=progression(),l241=ledger25();j241.met=[26,4,13,5,28,0];j241.party=j241.met.slice(0,5);j241.line=j241.party.slice();
  for(const id of j241.met)l241.levels[id]=12;l241.words=320;l241.bits={26:1};l241.stars={26:1};l241.wild=10;p241.ore=7;p241.energy=8;p241.shards=2;p241.pieces[0]=1;
  s.extras59=[1,2,4,5];s.load59={4:{0:0},26:{0:2,3:1}};ascent27();migrate25();setup();
  save=()=>events.push(JSON.stringify(progressOnly126(s)));cue34=()=>{};signal34=()=>{};sound22=()=>{};msg=()=>{};
  lobbyMusicContext100=()=>{};noteHz=()=>{throw Error('audio prohibited in tests')};go=t=>{tab=t;return {4:bag,11:collection,12:deckPage}[t]?.()};tab=10 `)
 return {run,events,snapshot:()=>JSON.parse(run('JSON.stringify(progressOnly126(s))'))}
}
const old=fixture(base),cur=fixture(now),a=old.run,b=cur.run;const norm=s=>s.replace(/metal\d+/gi,'metal-uid');let regions=0,captions=0,tails=0,stages=0,stateChecks=0;
for(let c=0;c<=12;c++){
 for(const z of[a,b])z(`progression().chapter=${c};progression().edenCleared106=3;progression().regionClears110={${c}:4};progression().chapterStars37={0:7,1:3,2:1,3:7,4:5,5:1,6:7,7:3,8:1,9:7,10:5,11:7}`)
 const prev=norm(a('campaign()')),originalMap=norm(a('roadMap22()')),next=norm(b('campaign()')),prefix='<div class="flameStory242">';assert(prev.startsWith(prefix+originalMap),'exact original road map prefix '+c)
 assert(next.startsWith(prefix+'<section id="storyIslands245"'));const exactTail=prev.slice(prefix.length+originalMap.length,-6);assert(next.includes('<div>'+exactTail+'</div></details></div>'),'original entire adventure tail intact '+c);tails++;
 assert.equal((next.match(/data-island245="\d+"/g)||[]).length,12);assert.equal((next.match(/onclick="storyOpen245\(\d+\)"/g)||[]).length,12);assert.equal((next.match(/<option value="\d+">/g)||[]).length,12);assert.match(next,/src="\/story-world245.webp\?v=245"/);assert.match(next,/width="1600" height="900"/);
 for(let i=0;i<12;i++){
  const kind=i<c?'done':i===c?'now':'locked',state=JSON.parse(b(`JSON.stringify(storyIslandState245(${i}))`));assert.equal(state.kind,kind);assert.match(next,new RegExp('data-island245="'+i+'" data-status245="'+kind+'"'));assert.equal(state.stars,Number(a(`countStars37(chapterStars37(${i}))`)));assert.equal(state.cleared,Number(a(i===0?`progression().chapter>0?10:edenCleared106(progression())`:`regionClear110(${i},progression())`)));regions++;
  assert.equal(norm(b(`caption22(${i})`)),norm(a(`caption22(${i})`)));captions++;
  for(let n=1;n<=10;n++){const expr=i?`regionPanel110(${i},${n},progression(),null)`:`edenStageInfo107(${n},progression(),null)`;assert.equal(norm(b(expr)),norm(a(expr)));stages++}
 }
 assert.deepEqual(old.snapshot(),cur.snapshot());stateChecks++;
}
// Other pages and original simple fallback keep their actual source markup.
for(const t of [0,1,2,3,4,5,6,7,8,9,11,12])assert.equal(norm(b(`gameFrame20(${t})`)),norm(a(`gameFrame20(${t})`)),'unrelated '+t)
assert.equal(norm(b('atlas()')),norm(a('atlas()')),'separate Bible geography untouched');for(const z of[a,b])z('s.simple=true');assert.equal(norm(b('campaign()')),norm(a('campaign()')),'simple story fallback exact');for(const z of[a,b])z('s.simple=false;progression().chapter=0')
// Run the real new click/quick-select/pan/detail UI with the original native
// stage dialog creation and selection code using a controlled DOM sink.
const routeProof=JSON.parse(b(`(()=>{
 const originalGet=document.getElementById,focus=[],opened=[],scrolls=[];let infoOpens=0;const nodes=Array.from({length:12},(_,i)=>({dataset:{island245:String(i),selected245:'false'},focus(){focus.push(i)},getBoundingClientRect(){const [x,y]=storyIslandPoints245[i];return{left:x*7.2-pan.scrollLeft,top:y*4.05-pan.scrollTop,width:96,height:44}}}));
 const pan={scrollLeft:0,scrollTop:0,getBoundingClientRect:()=>({left:0,top:0,width:320,height:290}),scrollTo(v){this.scrollLeft=v.left;this.scrollTop=v.top;scrolls.push(v)}};
 const title={textContent:''},caption={style:{setProperty(){}},innerHTML:''},box={open:false,showModal(){this.open=true;infoOpens++},querySelector:q=>q==='#storyDetailsTitle245'?title:caption,scrollTop:0};const info={setAttribute(){}};const selected={innerHTML:''};
 const host={dataset:{},querySelectorAll:()=>nodes,querySelector(q){if(q==='.storyMapPan245')return pan;if(q==='.storyInfo245')return info;if(q==='.storySelected245')return selected;if(q==='#storyDetails245')return box;const m=q.match(/data-island245="(\\d+)"/);return m?nodes[+m[1]]:null}};
 const makeDialog=(id)=>{const panel={innerHTML:'',contains(){return false},querySelector(){return null}},nav={querySelector(){return {}}},fakePan={scrollLeft:0,scrollTop:0,clientWidth:900,clientHeight:500,scrollHeight:450,getBoundingClientRect(){return{left:0,top:0,bottom:500}}},list=Array.from({length:10},(_,i)=>({dataset:{node110:String(i+1)},offsetWidth:44,setAttribute(k,v){this.pressed=v==='true'},focus(){},getBoundingClientRect(){return{left:100,top:100,bottom:144,height:44}}}));return {open:false,innerHTML:'',dataset:{},classList:{remove(){},contains(){return false},add(){}},showModal(){this.open=true;opened.push(id==='edenStages106'?0:Number(this.dataset.region))},close(){this.open=false},querySelectorAll(){return list},querySelector(q){if(q==='#regionPanel110'||q==='#edenStagePanel107')return panel;if(q==='.edenMapNav107')return nav;if(q==='.edenMapPan107')return fakePan;if(q==='.edenMapArt107'||q==='.regionRoute110'||q==='.regionHero110')return null;return list.find(x=>x.pressed)??list[0]}}};
 const e=makeDialog('edenStages106'),r=makeDialog('regionStages110');document.getElementById=id=>id==='storyIslands245'?host:id==='edenStages106'?e:id==='regionStages110'?r:originalGet(id);
 for(let i=0;i<12;i++){storyOpen245(i);storyOpen245(i);if(!i)e.close();else r.close()}
 storyCenter245(9,true);const last=focus.at(-1);const ev={key:'ArrowRight',target:{closest:()=>nodes[0]},currentTarget:pan,preventDefault(){this.prevented=true}};storyMapKey245(ev);const arrow=focus.at(-1);storyJump245({value:'8'});r.close();storyOpenInfo245();storyOpenInfo245();const detail=caption.innerHTML,expected=caption22(8);const selectionBefore=host.dataset.selected245;storyFocusCurrent245(0);const currentSelected=host.dataset.selected245;document.getElementById=originalGet;
 return JSON.stringify({opened,selected:selectionBefore,currentSelected,last,arrow,prevented:ev.prevented,scrolls,info:title.textContent,detailExact:detail===expected,detailOpen:box.open,infoOpens})
})()`));
assert.deepEqual(routeProof.opened,[0,1,2,3,4,5,6,7,8,9,10,11,8],'all12 native modal routes incl locked plus quick selector');assert(routeProof.detailExact&&routeProof.detailOpen&&routeProof.infoOpens===1);assert.equal(routeProof.selected,'8');assert.equal(routeProof.currentSelected,'0');assert.equal(routeProof.last,9);assert.equal(routeProof.arrow,1);assert(routeProof.prevented);assert(routeProof.scrolls.length>=3);assert.deepEqual(old.snapshot(),cur.snapshot());assert.equal(cur.events.length,0);
const fitFallback=JSON.parse(b(`(()=>{
 const oldGet=document.getElementById,oldQuery=document.querySelector,oldCreate=document.createElement,oldH=window.innerHeight;let replaced=0,fallback=null,limit=null;
 const pan={getBoundingClientRect:()=>({top:205})},guide={getBoundingClientRect:()=>({height:25})},img={closest:()=>host};
 const host={isConnected:true,dataset:{},style:{setProperty(k,v){if(k==='--storyPanMax245')limit=v}},contains(x){return x===img},querySelector(q){return q==='.storyMapPan245'?pan:q==='.storyMapGuide245'?guide:null},replaceWith(x){replaced++;fallback=x;this.isConnected=false}};
 document.getElementById=id=>id==='storyIslands245'?host:oldGet(id);document.querySelector=q=>q==='#app .flameDock241'?{getBoundingClientRect:()=>({top:498})}:oldQuery(q);document.createElement=()=>({innerHTML:''});window.innerHeight=568;
 storyFit245();storyArtFailed245(img);storyArtFailed245(img);const legacy=storyRoadBefore245();const normalize=x=>x.replace(/metal\\d+/gi,'metal-uid');const originalExact=normalize(fallback.innerHTML).endsWith(normalize(legacy));document.getElementById=oldGet;document.querySelector=oldQuery;document.createElement=oldCreate;window.innerHeight=oldH;
 return JSON.stringify({limit,replaced,originalExact,notice:fallback.innerHTML.includes('새 지도 불러오기 실패'),className:fallback.className})
})()`));assert.equal(fitFallback.limit,'262px');assert.equal(fitFallback.replaced,1);assert(fitFallback.originalExact&&fitFallback.notice&&fitFallback.className==='storyFallback245');assert.deepEqual(old.snapshot(),cur.snapshot());assert.equal(cur.events.length,0);
const resumeProof=JSON.parse(b(`(()=>{const j=journey(),old=j.fight;j.fight={hp:1,enemy:1};const active=storyIslandsMarkup245();j.fight={hp:0,enemy:0};const terminal=storyIslandsMarkup245();j.fight=old;return JSON.stringify({active:active.includes('class="storyResume245"')&&active.includes('진행 중인 전투 →')&&active.includes('onclick="openPage(8)"'),terminal:terminal.includes('class="storyResume245"')&&terminal.includes('전투 결과 →')&&terminal.includes('onclick="openPage(8)"'),activeQuick:active.includes('지역 바로가기'),terminalQuick:terminal.includes('지역 바로가기')})})()`));assert(Object.values(resumeProof).every(Boolean));assert.deepEqual(old.snapshot(),cur.snapshot());const report={regions,captions,tails,stages,stateChecks,routeProof,fitFallback,resumeProof,simpleAndBibleExact:true,actualWrites:0};console.log(JSON.stringify(report,null,2));
