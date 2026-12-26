// QA only: live code in its own in-memory JS realm, nonnetworked DOM/child window.
// Calls the actual stage button handler and its authorized local frame. Never reads a user's data.
import vm from 'node:vm';import {readFileSync as read} from 'node:fs';import {resolve} from 'node:path'
export function officialFixture234(core,stage=1,party=[13,26,5,4,28],options={}){
 const origin=options.elijahLocal247?'http://127.0.0.1':'https://stage-test.invalid',web=resolve(core,'web'),eMap=new Map(),kids=[],ctxWrites=[],events={}
 class E{constructor(tag){this.tag=tag;this.children=[];this.open=false;this.dataset={};this.style={setProperty(){}};this.classList={add(){},remove(){},toggle(){}};if(tag==='iframe')this.contentWindow={location:{origin}}}append(...n){this.children.push(...n);for(const e of n)e.isConnected=true}remove(){this.isConnected=false}close(){this.open=false}showModal(){this.open=true}setAttribute(){}removeAttribute(){}addEventListener(){}querySelector(){return null}getAnimations(){return[]}set innerHTML(t){this.text=t;this.children=[new E(),new E(),new E(),new E()]}}
 const el=()=>new E(),body=el(),V=vm.createContext({console,AbortController,HTMLDialogElement:E,crypto:{getRandomValues:a=>{a.fill(155234);return a}},URLSearchParams,location:{origin,hostname:new URL(origin).hostname,search:options.force2D?'?story3d=off':options.elijahLocal247?'?elijahLocal=247':''},matchMedia:()=>({matches:true}),window:{addEventListener(k,f){(events[k]??=[]).push(f)},scrollTo(){},confirm:()=>true},localStorage:{getItem:()=>null,setItem:()=>{throw Error('unexpected persistent write')}},sessionStorage:{getItem:()=>null,setItem:()=>{throw Error('unexpected persistent write')}},fetch(){throw Error('no external fetch in synthetic test')},document:{body,createElement(tag){const x=new E(tag);if(tag==='iframe')kids.push(x);return x},addEventListener(){},querySelector:()=>null,querySelectorAll:()=>[],getElementById(id){if(['intro50','bgmNow102'].includes(id))return null;if(!eMap.has(id))eMap.set(id,el());return eMap.get(id)}},sky:{getContext:()=>({fillRect(){},createLinearGradient:()=>({addColorStop(){}}),createRadialGradient:()=>({addColorStop(){}})})},setTimeout:()=>1,setInterval:()=>1,clearTimeout(){},clearInterval(){},ctxWrites})
 const js=s=>vm.runInContext(s,V)
 for(const m of read(resolve(web,'index.html'),'utf8').matchAll(/<script src="(\w+\.js)\?v=\d+/g))js(read(resolve(web,m[1]),'utf8').replace('\nbootGame()','\n'))
 V.opts={stage,party,...options}
 js(`let rn234=1;Math.random=()=>{rn234=(Math.imul(rn234,1664525)+1013904223)>>>0;return rn234/4294967296};
 s={start:true,free:true,xp:0,g:0,days:{},bag:[],n:1,items:[],notes:{},fav:[],pity:0,rare:0,fx:true};
 save=()=>ctxWrites.push(JSON.stringify(progressOnly126(s)));msg=()=>{};go=t=>{tab=t;migrate25()};chapterIntro=()=>{};sound22=()=>{};lobbyMusicContext100=()=>{};cue34=()=>{};redrawEdenTurn146=()=>true;
 if(opts.saved)Object.assign(s,JSON.parse(opts.saved));const j234=journey(),p234=progression();if(!opts.saved){j234.met=j234.party=opts.party.slice();j234.line=opts.line?opts.line.slice():opts.party.concat(Array(5-opts.party.length).fill(null));p234.edenCleared106=opts.stage-1;for(const a of j234.party)ledger25().levels[a]=(opts.level??Math.max(1,edenLevelAt108(opts.stage)-2))}enterEdenStage106(opts.stage)`)
 if(options.stubExitMap239)js('openEdenStages106=()=>{};selectEdenNode107=()=>{}')
 const inspect=()=>JSON.parse(js('JSON.stringify({stage:journey().fight?.edenStage106??null,turn:journey().fight?.turn??null,wave:journey().fight?.front44?.wave??null,official:!!journey().fight?.cinOfficial234,chapter:progression().chapter,cleared:edenCleared106(progression()),stars:bestStage112(0,opts.stage)})'))
 const attach=()=>{const frame=kids.at(-1);if(!frame){if(options.expect2D)return{inspect,wallet:()=>JSON.parse(js('JSON.stringify([s.g,s.xp,ledger25().words])')),ctxWrites};throw Error('main Story handler did not mount native frame')}
 const url=new URL(frame.src,origin);frame.contentWindow.location=new URL(url)
 // Execute the shipped boot file in the child's own realm. Only window/document/timers are fakes.
 const win=frame.contentWindow,nonce=new URLSearchParams(url.hash.slice(1)).get('story234')
 if(V.edenOfficialBridge234('wrong',win)!==null||V.edenOfficialBridge234(nonce,{location:{origin,pathname:'/eden184.html'}})!==null)throw Error('forged bridge identity accepted')
 const good=win.location;win.location={origin:'https://different.invalid',pathname:'/eden184.html'};if(V.edenOfficialBridge234(nonce,win)!==null)throw Error('wrong origin accepted');win.location=good
 let raw=null;win.parent={edenOfficialBridge234:(...args)=>(raw=V.edenOfficialBridge234(...args))};win.addEventListener=()=>{}
 const els=new Map(),childEl=k=>{if(!els.has(k))els.set(k,new E());return els.get(k)},childCtx=vm.createContext({window:win,document:{getElementById:childEl,querySelector:childEl,referrer:origin+'/'},setTimeout:()=>1,clearTimeout(){},location:win.location,history:{length:1},URL,URLSearchParams,console})
 vm.runInContext(read(resolve(web,'edenBoot232.js'),'utf8'),childCtx,{filename:'edenBoot232.js'})
 const wire=childCtx.edenAuthority234,boot=win.edenBoot232;if(!wire||url.pathname!=='/eden184.html')throw Error('Boot unable to establish official authority')
 let gotInit=false,shown=false;const send=(tag,p={})=>{if(tag==='init'&&!gotInit){gotInit=true;return {ok:true,state:wire.state,sound:wire.sound,prefs:wire.prefs}}if(tag==='shown'&&!shown){shown=true;boot.ready();return {ok:true}}return JSON.parse(JSON.stringify(wire.send(tag,p)))}
 return{send,src:url.pathname+url.search,stage,ctxWrites,wallet:()=>JSON.parse(js('JSON.stringify([s.g,s.xp,ledger25().words])')),checkpoint:()=>js('JSON.stringify(progressOnly126(s))'),frame:frame.contentWindow,boot,wire,raw,inspect,lock:()=>js('lockedTab=true'),pagehide:()=>{for(const f of events.pagehide||[])f()},reopen:()=>{if(kids.at(-1)===frame)throw Error('No new child');return attach()}}
 };return attach()
}
